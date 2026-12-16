#!/usr/bin/env python3
"""
Apply all 14 Pre-Press Remediations to src/data/fullPdfBook.json,
reformat every .gs Apps Script block cleanly (<= 78 chars, zero col-0 wraps),
verify 100% of .gs blocks compile under Node vm.Script, and generate
generated_books/AIT_Complete_Handbook_2027_Edition_PrePress.md.
"""

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
PREPRESS_MD = ROOT / "generated_books" / "AIT_Complete_Handbook_2027_Edition_PrePress.md"

OLD_RUN_APP_REGEX = re.compile(
    r"https://ais-pre-[a-z0-9-]+(?:\.[a-z0-9-]+)*\.run\.app", re.IGNORECASE
)
CUSTOM_DOMAIN = "https://[YOUR-CUSTOM-DOMAIN.ORG]"
PREPRESS_QR_ACTION = "[PRE-PRESS ACTION: Regenerate 11 QR bitmaps for final URLs]"


def sanitize_html_artifacts(text: str) -> str:
    """Strip stray HTML table tag fragments that might leak into prose or table cells."""
    if not text:
        return text
    text = re.sub(r"</?(?:td|tr|table|th|tbody|thead)\b[^>]*>", "", text, flags=re.IGNORECASE)
    text = re.sub(r'\bcolspan\s*=\s*["\']?\d+["\']?', "", text, flags=re.IGNORECASE)
    return text


def clean_global_strings(s: str, is_code: bool = False) -> str:
    if not isinstance(s, str):
        return s

    # Item 1: Replace ephemeral Cloud Run URLs everywhere
    s = OLD_RUN_APP_REGEX.sub(CUSTOM_DOMAIN, s)

    # Item 14: Global spacing & kerning typo fixes
    typo_map = {
        "staffrequests": "staff requests",
        "Automaticallyarchives everymerged": "Automatically archives every merged",
        "Depa rtment_Directory": "Department_Directory",
        "withreal-time": "with real-time",
        "/yrstationery": "/yr stationery",
        "ISO/IEC42001": "ISO/IEC 42001",
        "annualsavings": "annual savings",
        "ordoPost": "or doPost",
        "Blame- Shifting": "Blame-Shifting",
        "tophysical": "to physical",
        "routestiered": "routes tiered",
        "responsesonly": "responses only",
        "PDFgenerated": "PDF generated",
        "/Clinical": "/ Clinical",
        "/Pending IRB": "/ Pending IRB",
        "/≤ KES": "/ ≤ KES",
        "Account_Number (Bank Account Identifier)": "Bank_Account_Number",
        '"REJECTED.</h2>"': '" REJECTED.</h2>"',
    }
    for bad, good in typo_map.items():
        if bad in s:
            s = s.replace(bad, good)

    if not is_code:
        # Item 4: Strip raw HTML table tag artifacts from non-code text
        s = sanitize_html_artifacts(s)

    return s


def strip_nested_naira_outside_bm4(s: str) -> str:
    """Remove awkward ($0.00 USD (₦0.00)) and $X USD equiv. (₦Y) outside localized callouts."""
    if not isinstance(s, str):
        return s
    s = s.replace("($0.00 USD (₦0.00))", "($0.00 USD)")
    s = s.replace("$0.00 USD (₦0.00)", "$0.00 USD")
    s = re.sub(r"(\$[\d,]+(?:\.\d+)?[MK]?\s+USD)\s+equiv\.\s*\(₦[^)]+\)", r"\1", s)
    s = re.sub(r"\s*equiv\.\s*\(₦[^)]+\)", "", s)
    return s


# ---------------------------------------------------------------------------
# Apps Script (.gs) Formatter: Fixes col-0 PDF wraps & wraps cleanly <= 78 chars
# ---------------------------------------------------------------------------

def _is_top_level_or_block_start(ln: str) -> bool:
    s = ln.lstrip()
    if not s:
        return True
    starters = (
        "function ", "const ", "var ", "let ", "if ", "if(", "else", "for ", "for(",
        "while ", "while(", "try ", "try{", "catch ", "catch(", "finally", "return",
        "throw ", "switch ", "case ", "default:", "break;", "continue;",
        "/**", " *", "*/", "//", "}", "<!", "<html", "</html", "<head", "</head",
        "<body", "</body", "<style", "</style", "<script", "</script", "<div", "</div",
        "<p", "</p", "<h", "</h", "<form", "</form", "<input", "<textarea", "<button",
        "</button", "<label", "</label", "<br", "<hr",
    )
    return s.startswith(starters)


def _ends_unfinished(ln: str) -> bool:
    s = ln.rstrip()
    if not s:
        return False
    # Comments don't trigger code-concatenation unless JSDoc body
    if s.lstrip().startswith("//"):
        return False
    return s.endswith(("+", ",", "(", "=", "||", "&&", "?", ":", "`")) or bool(
        re.search(r"<[a-zA-Z][^>]*$", s)
    )


def rejoin_broken_pdf_wraps(lines: list[str]) -> list[str]:
    """Rejoin lines that were artificially split at column 0 by PDF line extraction."""
    out: list[str] = []
    i = 0
    while i < len(lines):
        curr = lines[i]
        # Clean stray box-border asterisks in JSDoc comments: " *  *  *  *  *"
        curr = re.sub(r"^(\s*\*)\s+(?:\*\s+){2,}", r"\1 ", curr)
        while i + 1 < len(lines):
            nxt = lines[i + 1]
            nxt_s = nxt.strip()
            if not nxt_s:
                break
            curr_s = curr.strip()
            if curr_s.startswith("/**") and not curr_s.endswith("*/") and nxt_s in (". */", "*/"):
                curr = curr.rstrip() + nxt_s
                i += 1
                continue
            # Special case: orphaned docblock wrap like "Africa/Lagos)."
            if curr_s.startswith("*") and nxt_s and not nxt_s.startswith("*") and not nxt_s.startswith("*/") and not _is_top_level_or_block_start(nxt):
                if nxt_s == "Africa/Lagos).":
                    # Drop duplicated fragment already on previous line
                    if "Africa/Lagos" in curr_s:
                        i += 1
                        continue
                curr = curr.rstrip() + " " + nxt_s
                i += 1
                continue
            # Column-0 continuation (not indented and not starting a statement/tag)
            is_col0_frag = (not nxt.startswith(" ")) and (not _is_top_level_or_block_start(nxt))
            # Also handle quoted fragment at col 0 like '"REJECTED_VIA_PORTAL_POST");'
            if is_col0_frag:
                join_sep = "" if (curr.rstrip().endswith("/") or nxt_s.startswith((")", ".", ";", ","))) else " "
                if curr.rstrip().endswith('"') and nxt_s.startswith('"'):
                    join_sep = " "
                curr = curr.rstrip() + join_sep + nxt_s
                i += 1
                continue
            # Template literal HTML attribute wrapped mid-tag onto unindented or misaligned line
            if re.search(r"<[a-zA-Z][^>]*$", curr.rstrip()) and not _is_top_level_or_block_start(nxt):
                curr = curr.rstrip() + " " + nxt_s
                i += 1
                continue
            break
        out.append(curr)
        i += 1
    return out


def _split_long_string_concat(indent: str, line: str, max_len: int = 76) -> list[str]:
    """Split a long JS line into <= max_len chunks cleanly without breaking syntax."""
    if len(line) <= max_len:
        return [line]

    stripped = line.lstrip()
    leading = line[: len(line) - len(stripped)]
    cont_indent = leading + "  "

    # Trim banner separator lines cleanly to max_len
    if re.match(r"^(?:\s*\*|\s*//)\s*=+\s*$", line):
        prefix = re.match(r"^((?:\s*\*|\s*//)\s*)=+", line).group(1)
        return [prefix + "=" * max(10, max_len - len(prefix))]

    # Convert long single-line /** ... */ into wrapped multi-line JSDoc
    if stripped.startswith("/**") and stripped.endswith("*/"):
        inner = stripped[3:-2].strip()
        words = inner.split(" ")
        res = [leading + "/**"]
        buf = leading + " * "
        for w in words:
            cand = (buf + w) if buf == (leading + " * ") else (buf + " " + w)
            if len(cand) <= max_len or buf == (leading + " * "):
                buf = cand
            else:
                res.append(buf)
                buf = leading + " * " + w
        if buf:
            res.append(buf)
        res.append(leading + " */")
        return res

    # Preserve standalone JSDoc / single-line comments cleanly by word-wrapping comment text
    if stripped.startswith("* ") and not stripped.startswith("*/"):
        prefix = leading + "* "
        text = stripped[2:].strip()
        words = text.split(" ")
        res = []
        buf = prefix
        for w in words:
            cand = (buf + w) if buf == prefix else (buf + " " + w)
            if len(cand) <= max_len or buf == prefix:
                buf = cand
            else:
                res.append(buf)
                buf = prefix + w
        if buf:
            res.append(buf)
        return res

    if stripped.startswith("// "):
        prefix = leading + "// "
        text = stripped[3:].strip()
        words = text.split(" ")
        res = []
        buf = prefix
        for w in words:
            cand = (buf + w) if buf == prefix else (buf + " " + w)
            if len(cand) <= max_len or buf == prefix:
                buf = cand
            else:
                res.append(buf)
                buf = prefix + w
        if buf:
            res.append(buf)
        return res

    # Don't mangle regex literals
    if re.search(r"/[^/\n]+/[gimsuy]*", stripped) and "replace(" in stripped:
        idx = stripped.find(".replace(")
        if idx > 10 and len(leading + stripped[:idx]) <= max_len:
            part1 = leading + stripped[:idx]
            part2 = cont_indent + stripped[idx:]
            return _split_long_string_concat(indent, part1, max_len) + _split_long_string_concat(indent, part2, max_len)
        return [line]

    # Wrap CSS rule lines cleanly inside <style> blocks
    if (":" in stripped and ";" in stripped) and not stripped.startswith(("function", "if", "for", "const", "var", "let", "return", "throw", "Logger", "Spreadsheet", "MailApp", "DriveApp", "DocumentApp", "PropertiesService", "LockService", "HtmlService", "Utilities", "body.")):
        if "{" in stripped or "}" in stripped or re.match(r"^[a-zA-Z-]+\s*:", stripped) or stripped.startswith("sans-serif;"):
            css_chunks = _wrap_html_line(leading, stripped, max_len)
            if len(css_chunks) > 1 or len(css_chunks[0]) <= max_len:
                return css_chunks

    # Wrap pure HTML prose lines (no quotes/JS ops, just plain text like footer title)
    if "&bull;" in stripped and '"' not in stripped and "'" not in stripped:
        words = stripped.split(" ")
        res, buf = [], leading
        for w in words:
            cand = (buf + w) if buf == leading else (buf + " " + w)
            if len(cand) <= max_len or buf == leading:
                buf = cand
            else:
                res.append(buf)
                buf = leading + w
        if buf:
            res.append(buf)
        return res

    # Split backtick template single-line property strings like subject: `...`
    m_bt = re.match(r"^([a-zA-Z0-9_]+\s*:\s*)`([^`]+)`(,?)$", stripped)
    if m_bt and len(line) > max_len:
        key_part, body, comma = m_bt.groups()
        # Convert `foo ${bar}` into wrapped plain concatenation or split inside template
        mid = body.rfind(" ", 12, max(13, max_len - len(leading) - len(key_part) - 4))
        if mid > 8:
            # Build safe quoted pieces if no ${} in first half, or keep template literal across lines only if clean
            if "${" not in body:
                return [
                    f'{leading}{key_part}"{body[:mid]}" +',
                    f'{cont_indent}"{body[mid:]}"{comma}',
                ]
            else:
                parts = re.split(r"(\$\{[^}]+\})", body)
                exprs = []
                for p in parts:
                    if not p:
                        continue
                    if p.startswith("${") and p.endswith("}"):
                        exprs.append(p[2:-1])
                    else:
                        exprs.append(json.dumps(p))
                joined = f"{leading}{key_part}" + " + ".join(exprs) + comma
                return _wrap_js_statement(leading, joined[len(leading):], cont_indent, max_len)

    # Split HTML template literal lines between tags or CSS semicolons or attributes
    if ("<" in stripped and ">" in stripped) and not stripped.startswith(("if", "for", "return", "const", "var", "let", "function")):
        html_chunks = _wrap_html_line(leading, stripped, max_len)
        if html_chunks:
            return html_chunks

    parts = _wrap_js_statement(leading, stripped, cont_indent, max_len)
    return parts


def _wrap_html_line(leading: str, stripped: str, max_len: int) -> list[str]:
    if len(leading + stripped) <= max_len:
        return [leading + stripped]
    cont = leading + "  "
    # CSS single-line rule like ".container { max-width: 700px; margin: 0 auto; ... }"
    if "{" in stripped and "}" in stripped and ";" in stripped and not stripped.startswith("<"):
        m_css = re.match(r"^([^{]+\{)\s*(.+?)\s*(\})$", stripped)
        if m_css:
            head_c, body_c, tail_c = m_css.groups()
            decls = [d.strip() + ";" for d in body_c.split(";") if d.strip()]
            res = []
            buf = leading + head_c
            for d in decls:
                if len(buf + " " + d) <= max_len:
                    buf += " " + d
                else:
                    res.append(buf)
                    buf = cont + d
            if len(buf + " " + tail_c) <= max_len:
                res.append(buf + " " + tail_c)
            else:
                res.append(buf)
                res.append(leading + tail_c)
            return res

    # Break cleanly at "><" or "> <"
    if "><" in stripped:
        segs = stripped.split("><")
        res = []
        buf = leading + segs[0] + ">"
        for seg in segs[1:-1]:
            nxt = "<" + seg + ">"
            if len(buf + nxt) <= max_len:
                buf += nxt
            else:
                res.append(buf)
                buf = cont + nxt
        last = "<" + segs[-1]
        if len(buf + last) <= max_len:
            buf += last
            res.append(buf)
        else:
            res.append(buf)
            res.append(cont + last)
        if all(len(r) <= max_len for r in res):
            return res

    # Break CSS rules on '; ' or attributes on space outside ${...}
    res = []
    cur = leading
    i = 0
    in_brace = 0
    in_dq = False
    last_safe = -1
    cur_start = 0
    n = len(stripped)
    while i < n:
        ch = stripped[i]
        if ch == '"' and (i == 0 or stripped[i - 1] != "\\"):
            in_dq = not in_dq
        elif ch == "$" and i + 1 < n and stripped[i + 1] == "{":
            in_brace += 1
        elif ch == "}" and in_brace > 0:
            in_brace -= 1

        if in_brace == 0 and ch == " " and i > cur_start + 8:
            # Safe break inside style="..." or between attributes or between words
            last_safe = i

        cur_len = len(cur) + (i - cur_start) + 1
        if cur_len > max_len and last_safe > cur_start:
            res.append(cur + stripped[cur_start:last_safe])
            cur = cont
            cur_start = last_safe + 1
            last_safe = -1
        i += 1
    tail = cur + stripped[cur_start:]
    if tail.strip():
        res.append(tail)
    return res if res else [leading + stripped]


def _find_safe_js_break_positions(code: str) -> list[tuple[int, str]]:
    """
    Return list of (index, kind) safe split positions in JS code outside strings/regexes,
    plus safe inside-string split positions when a literal itself is huge.
    """
    out = []
    n = len(code)
    i = 0
    quote = None
    in_template_expr = 0
    while i < n:
        ch = code[i]
        if quote:
            if ch == "\\" and i + 1 < n:
                i += 2
                continue
            if quote == "`" and ch == "$" and i + 1 < n and code[i + 1] == "{":
                in_template_expr += 1
                i += 2
                continue
            if ch == quote and (quote != "`" or in_template_expr == 0):
                quote = None
                i += 1
                continue
            # Inside plain "..." or '...' string literal: allow break after space if string > 35 chars
            if quote in ('"', "'") and ch == " ":
                out.append((i, f"STR_{quote}"))
            i += 1
            continue

        if ch in ('"', "'", "`"):
            quote = ch
            i += 1
            continue
        if ch == "}" and in_template_expr > 0:
            in_template_expr -= 1
            i += 1
            continue
        # Stop before inline // comment
        if ch == "/" and i + 1 < n and code[i + 1] == "/":
            break

        # Outside strings: check operators / delimiters
        two = code[i : i + 2]
        if two in ("||", "&&"):
            out.append((i + 2, "OP"))
            i += 2
            continue
        if ch in (",", "+", "?") and i > 4:
            # Avoid unary ++ or compound +=
            if ch == "+" and i + 1 < n and code[i + 1] in ("+", "="):
                i += 2
                continue
            if ch == "+" and i > 0 and code[i - 1] in ("+", "="):
                i += 1
                continue
            out.append((i + 1, "OP"))
        elif ch == "(" and i > 8 and not code[i - 1].isspace():
            # e.g., function signature or call args
            if i + 1 < n and code[i + 1] != ")":
                out.append((i + 1, "OPEN"))
        elif ch == "." and i > 10 and not code[i - 1].isdigit():
            out.append((i, "DOT"))
        i += 1
    return out


def _wrap_js_statement(leading: str, stripped: str, cont_indent: str, max_len: int) -> list[str]:
    full = leading + stripped
    if len(full) <= max_len:
        return [full]

    # Split trailing inline // comment cleanly onto line above if helpful
    # First check break candidates
    res: list[str] = []
    cur_prefix = leading
    cur_text = stripped
    safety = 0
    while len(cur_prefix + cur_text) > max_len and safety < 25:
        safety += 1
        breaks = _find_safe_js_break_positions(cur_text)
        budget = max_len - len(cur_prefix)
        # Prefer OP/OPEN/DOT before STR_ splits; avoid breaking too early if better OP exists
        chosen = None
        for pos, kind in breaks:
            if kind in ("OP", "OPEN", "DOT") and 6 <= pos <= budget:
                chosen = (pos, kind)
        if not chosen:
            for pos, kind in breaks:
                if kind.startswith("STR_") and 10 <= pos <= budget - 4:
                    chosen = (pos, kind)
        if not chosen:
            # Take earliest break > 4 even if slightly past budget so we still split
            for pos, kind in breaks:
                if kind in ("OP", "OPEN", "DOT") and pos >= 6:
                    chosen = (pos, kind)
                    break
        if not chosen:
            for pos, kind in breaks:
                if pos >= 8:
                    chosen = (pos, kind)
                    break
        if not chosen:
            break

        pos, kind = chosen
        if kind.startswith("STR_"):
            q = kind[-1]
            left = cur_text[: pos + 1].rstrip()
            # Keep space inside first half
            left_piece = cur_prefix + cur_text[: pos + 1] + q + " +"
            right_piece = q + cur_text[pos + 1 :]
            if len(left_piece) <= max_len + 4 and cur_text[:pos + 1].strip():
                res.append(left_piece)
                cur_prefix = cont_indent
                cur_text = right_piece
            else:
                break
        elif kind == "DOT":
            res.append((cur_prefix + cur_text[:pos]).rstrip())
            cur_prefix = cont_indent
            cur_text = cur_text[pos:].lstrip()
        else:
            res.append((cur_prefix + cur_text[:pos]).rstrip())
            cur_prefix = cont_indent
            cur_text = cur_text[pos:].lstrip()

    if cur_text:
        res.append(cur_prefix + cur_text)
    return res


def format_gs_lines(raw_lines: list[str]) -> list[str]:
    """Rejoin col-0 broken wraps, normalize indentation slightly if needed, and wrap <= 78 chars."""
    # Step 1: Join broken column-0 PDF wraps cleanly
    rejoined = rejoin_broken_pdf_wraps(raw_lines)

    # Step 2: Wrap lines cleanly <= 78 chars
    formatted: list[str] = []
    for ln in rejoined:
        if len(ln) <= 78:
            formatted.append(ln)
            continue
        indent = ln[: len(ln) - len(ln.lstrip())]
        wrapped = _split_long_string_concat(indent, ln, max_len=76)
        formatted.extend(wrapped)
    return formatted


def build_native_pdf_fallback_code() -> list[str]:
    return [
        "/**",
        " * NATIVE APPS SCRIPT PDF FALLBACK (ENTERPRISE ADD-ON BLOCKED ENVIRONMENTS)",
        " * Use this utility when organisational Workspace policy disables",
        " * third-party add-ons such as AutoCrat (referenced across Ch. 0–4 & Ch. 8).",
        " */",
        "function escapeReplacement_(val) {",
        "  return String(val == null ? \"\" : val).replace(/\\$/g, \"$$$$\");",
        "}",
        "",
        "function generateNativePdfFallback_(templateDocId, outFolderId, pdfName, tags) {",
        "  const tpl = DriveApp.getFileById(templateDocId);",
        "  const outFolder = DriveApp.getFolderById(outFolderId);",
        "  const draftFile = tpl.makeCopy(\"DRAFT_\" + pdfName, outFolder);",
        "  const doc = DocumentApp.openById(draftFile.getId());",
        "  const body = doc.getBody();",
        "  Object.keys(tags || {}).forEach(function (k) {",
        "    body.replaceText(\"<<\" + k + \">>\", escapeReplacement_(tags[k]));",
        "  });",
        "  doc.saveAndClose();",
        "  const pdf = outFolder.createFile(draftFile.getAs(MimeType.PDF));",
        "  pdf.setName(pdfName);",
        "  draftFile.setTrashed(true);",
        "  return pdf;",
        "}",
    ]


def apply_remediations():
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)

    # Track per-item fixes for verification
    # ------------------------------------------------------------------
    # Walk entire JSON for global cleanups (Item 1, Item 4, clean USD, Item 14)
    # ------------------------------------------------------------------
    def transform_recursive(obj, in_bm4=False, in_code=False):
        if isinstance(obj, dict):
            is_code_blk = in_code or (obj.get("type") == "code")
            new_d = {}
            for k, v in obj.items():
                new_d[k] = transform_recursive(v, in_bm4=in_bm4, in_code=is_code_blk)
            return new_d
        if isinstance(obj, list):
            return [transform_recursive(x, in_bm4=in_bm4, in_code=in_code) for x in obj]
        if isinstance(obj, str):
            s = clean_global_strings(obj, is_code=in_code)
            if not in_bm4 and not in_code:
                s = strip_nested_naira_outside_bm4(s)
            return s
        return obj

    data = transform_recursive(data)

    # Restore Table BM.4 cleanly untouched regarding regional examples
    # (Already preserved; ensure BM[21] stays intact as 8-jurisdiction matrix)

    # ------------------------------------------------------------------
    # FRONT MATTER FIXES (Items 1, 12, 13, 14) - content-based & idempotent
    # ------------------------------------------------------------------
    fm = data["frontMatter"]

    # Fix Table FM.0 17-section -> 16-section pedagogical arc
    for b in fm:
        if b.get("type") == "table":
            for r in b["rows"]:
                if len(r) > 1 and "17-section" in r[1]:
                    r[1] = (
                        "Identical 16-section pedagogical arc (Sections 1–16) with one "
                        "consolidated Unified Master Glossary in End Matter plus 18-part "
                        "Build Lab (Subsections A–R)."
                    )
        if b.get("type") == "paragraph" and "millions of Naira" in b.get("text", ""):
            b["text"] = b["text"].replace("millions of Naira", "millions in institutional funds")

    # Update FM.1 Callout with canonical domain, pre-press notice, and multi-locale CSV guide
    for idx, b in enumerate(fm):
        if b.get("type") == "callout" and b.get("lines") and "COMPANION STARTER KIT PORTAL" in b["lines"][0]:
            fm[idx] = {
                "type": "callout",
                "lines": [
                    "COMPANION STARTER KIT PORTAL — ZERO-PASSWORD CHAPTER-LOCKED QR ARCHITECTURE",
                    f"Master Portal URL: {CUSTOM_DOMAIN}/starter-kit  |  "
                    f"Per-Chapter URLs: {CUSTOM_DOMAIN}/kit/ch00 through /kit/ch10",
                    f"Pre-Press Notice: {PREPRESS_QR_ACTION} once your permanent domain is bound in production.",
                    "Zero Cross-Chapter Leaks: Scan the Starter Kit QR Card at the start of Section 7 "
                    "(AIT Implementation Lab) in any chapter (0–10) with zero password to unlock ONLY that "
                    "chapter's turnkey Drive folder: (a) complete debugged .gs script (+ Sidebar.html in Ch. 4), "
                    "(b) pre-built Google Sheet CSV Row-1 schema, and (c) pre-tagged Google Docs merge template.",
                    "International CSV Separator Onboarding (Step 2): Inside Google Sheets click Cell A1 -> "
                    "Edit -> Paste -> Data -> Split text to columns -> choose 'Detect automatically', 'Comma' "
                    "(US/UK/Nigeria), 'Semicolon' (continental Europe/Francophone Africa), or 'Custom'.",
                ],
            }
            break

    # Update Table FM.5 & Table FM.6 Naira references -> USD Multi-Currency
    for b in fm:
        if b.get("type") == "table":
            for row in b["rows"]:
                for idx, cell in enumerate(row):
                    row[idx] = cell.replace("Live Naira Budget Guard", "Live USD Budget Guard (Multi-Currency)")
                    row[idx] = row[idx].replace("Concurrent Naira Budget Guard", "Concurrent USD Budget Guard (Multi-Currency)")

    # Item 13: Add "Instructor & Enterprise L&D Adoption Kit" inside Preliminary Matter (right before FRONT MATTER)
    ld_callout_title = "INSTRUCTOR & ENTERPRISE L&D ADOPTION KIT — ZERO-COST DIGITAL OFFICE (VOLUME 1)"
    already_ld = any(
        b.get("type") == "callout" and b.get("lines") and "INSTRUCTOR & ENTERPRISE L&D ADOPTION KIT" in b["lines"][0]
        for b in fm
    )
    if not already_ld:
        ld_callout = {
            "type": "callout",
            "lines": [
                ld_callout_title,
                "Built for University Faculties, Civil Service Academies & Corporate L&D Teams:",
                "1) Ready-Made Assessment Pack (Back Matter Sec. 6): Complete diagnostic answer keys "
                "(Table BM.6), live Google Sheets QUERY() audit scripts (Table BM.6A), and a standardised "
                "100-Point Capstone Production Code Grading Rubric (Table BM.7).",
                "2) 8-Jurisdiction Multi-Currency & Statutory Matrix (Table BM.4): 2-minute CONFIG localisation "
                "across USD ($ Default), GBP (£ / UK GDPR), EUR (€ / EU AI Act), NGN (₦ / NDPA 2023), ZAR "
                "(R / POPIA), KES (Kenya DPA), CAD (PIPEDA), and SGD (Singapore PDPA).",
                f"3) Zero-Password Chapter-Locked QR Architecture ({CUSTOM_DOMAIN}/kit/ch00–ch10): "
                "Scanning any chapter's Section 7 QR unlocks ONLY that chapter's files with zero passwords "
                "and zero cross-chapter leaks—ready for classroom cohorts and enterprise onboarding.",
            ],
        }
        fm_split = next((i for i, b in enumerate(fm) if b.get("type") == "heading" and b.get("text", "").strip().upper() == "FRONT MATTER"), 16)
        fm.insert(fm_split, ld_callout)

    # ------------------------------------------------------------------
    # CHAPTER 0: Add generateNativePdfFallback_() utility (Item 7) & Sec 7 QR link (Item 1)
    # ------------------------------------------------------------------
    ch0 = data["chapters"]["0"]
    # Add Sec 7 QR callout / pre-press notice if not already explicit in prose, and add Item 7 utility
    already_fallback_ch0 = False
    for b in ch0:
        if b.get("type") == "code" and "generateNativePdfFallback_" in "\n".join(b.get("lines", [])):
            b["lines"] = build_native_pdf_fallback_code()
            already_fallback_ch0 = True
            break
    if not already_fallback_ch0:
        # Insert right before "N. Trigger & Event Setup"
        n_idx = next(i for i, b in enumerate(ch0) if b.get("type") == "heading" and b.get("text", "").startswith("N. Trigger"))
        ch0.insert(n_idx, {
            "type": "code",
            "title": "GOOGLE APPS SCRIPT UTILITY — generateNativePdfFallback_() (Zero-Add-On PDF Engine)",
            "lines": build_native_pdf_fallback_code(),
        })
        ch0.insert(n_idx, {
            "type": "callout",
            "lines": [
                "ENTERPRISE FALLBACK — When Workspace Admin Policy Blocks Third-Party Add-Ons (AutoCrat)",
                "Some corporate, hospital, or government Google Workspace tenants restrict Marketplace add-ons.",
                "If AutoCrat cannot be installed in Chapters 0–4 or Chapter 8, invoke generateNativePdfFallback_()",
                "(modeled on Chapter 9's generatePurchaseOrderPdf_()) directly inside onFormSubmit or a button",
                "handler. It merges <<Merge_Tags>> via DocumentApp, exports MimeType.PDF natively, and cleans",
                "up draft Docs with zero third-party OAuth scopes. See Back Matter Section 5 for setup details.",
            ],
        })

    # ------------------------------------------------------------------
    # CHAPTERS 1, 2, 3, 4, 8: Add cross-reference callouts to Ch. 0 Sec 7.M (Item 7)
    # ------------------------------------------------------------------
    for ch_key in ("1", "2", "3", "4", "8"):
        ch_blocks = data["chapters"][ch_key]
        already_xref = any(
            b.get("type") == "callout" and "generateNativePdfFallback_" in "\n".join(b.get("lines", []))
            for b in ch_blocks
        )
        if not already_xref:
            target_idx = next(
                (i for i, b in enumerate(ch_blocks) if b.get("type") == "heading" and b.get("text", "").startswith("M. ")),
                None,
            )
            if target_idx is not None:
                ch_blocks.insert(
                    target_idx + 1,
                    {
                        "type": "callout",
                        "lines": [
                            f"ENTERPRISE ADD-ON FALLBACK (CHAPTER {ch_key}) — AutoCrat-Restricted Workspaces",
                            "If your organisation blocks third-party Google Workspace add-ons such as AutoCrat, "
                            "paste the 15-line native generateNativePdfFallback_() utility from Chapter 0, Section 7.M "
                            "(and Back Matter Section 5) directly into this script to generate and archive PDFs via "
                            "built-in DocumentApp + DriveApp with zero external Marketplace permissions.",
                        ],
                    },
                )

    # ------------------------------------------------------------------
    # CHAPTERS 5, 6, 7, 8 CLEANUPS (Items 2, 8, 14)
    # ------------------------------------------------------------------
    for ch_key in ("5", "6", "7", "8"):
        for b in data["chapters"][ch_key]:
            if b.get("type") in ("paragraph", "bullet", "numbered", "heading"):
                txt = b.get("text", "")
                txt = txt.replace("Naira budget variances", "budget variances")
                txt = txt.replace("in Naira (₦)", "in currency ($ / Table BM.4)")
                txt = txt.replace("Variance (₦)", "Variance ($)")
                txt = txt.replace("(Cost ₦ |", "(Cost $ |")
                txt = txt.replace("exact Naira (₦) budget", "exact departmental budget")
                txt = txt.replace("IMPLICATIONS (₦)", "IMPLICATIONS ($)")
                txt = txt.replace("Exact Naira Compensation", "Exact Compensation")
                txt = txt.replace("[$XXX USD / ₦XXX,XXX]", "[$XXX USD / Table BM.4 Currency]")
                txt = txt.replace("and Naira cost savings", "and operational cost savings")
                txt = txt.replace("Naira through rework", "institutional funds through rework")
                b["text"] = txt
            elif b.get("type") == "code":
                # Fix escapeReplacement_ in Ch 5 & Ch 6 (Item 8)
                new_lines = []
                for ln in b.get("lines", []):
                    ln = ln.replace('.replace(/\\$/g, "$$")', '.replace(/\\$/g, "$$$$")')
                    ln = ln.replace("Exact Naira Compensation", "Exact Compensation")
                    ln = ln.replace("[$XXX USD / ₦XXX,XXX]", "[$XXX USD / Table BM.4]")
                    ln = ln.replace("Naira budget variances", "budget variances")
                    ln = ln.replace("in Naira (₦)", "in USD ($) / Table BM.4")
                    ln = ln.replace("Variance (₦)", "Variance ($)")
                    ln = ln.replace("(Cost ₦ |", "(Cost $ |")
                    ln = ln.replace("exact Naira (₦) budget", "exact departmental budget")
                    ln = ln.replace("IMPLICATIONS (₦)", "IMPLICATIONS ($)")
                    new_lines.append(ln)
                b["lines"] = new_lines

    # ------------------------------------------------------------------
    # CHAPTER 9 REMEDIATIONS (Items 2, 8, 10, 14)
    # ------------------------------------------------------------------
    ch9 = data["chapters"]["9"]
    for b in ch9:
        t = b.get("type")
        if t in ("paragraph", "bullet", "numbered", "heading"):
            txt = b.get("text", "")
            txt = txt.replace("Concurrent Naira Budget Checks", "Concurrent USD ($) Budget Checks (Multi-Currency)")
            txt = txt.replace("Naira value-tiered authorisation thresholds", "USD ($) value-tiered authorisation thresholds")
            txt = txt.replace("Concurrent Naira balance verification", "Concurrent USD ($) budget balance verification")
            txt = txt.replace("₦1,000,000 and ₦5,000,000 defaults", "$5,000 USD (Tier 1) and $25,000 USD (Tier 2) defaults")
            txt = txt.replace("$645 USD equiv. (₦1,000,000)", "$5,000 USD")
            txt = txt.replace("$3,226 USD equiv. (₦5,000,000)", "$25,000 USD")
            txt = txt.replace("₦1,000,000", "$5,000 USD")
            txt = txt.replace("₦5,000,000", "$25,000 USD")
            txt = txt.replace('CONFIG.CURRENCY_SYMBOL = "₦ "', 'CONFIG.CURRENCY_SYMBOL = "$"')
            txt = txt.replace("Account_Number (Bank Account Identifier)", "Bank_Account_Number")
            b["text"] = txt
        elif t == "table":
            new_rows = []
            for r_idx, row in enumerate(b["rows"]):
                new_row = []
                for c in row:
                    c = c.replace("Naira (₦) multi-tier approval thresholds", "USD ($) multi-tier approval thresholds ($5,000 / $25,000; multi-currency via Table BM.4)")
                    c = c.replace("unit cost (₦)", "unit cost ($)")
                    c = c.replace("regardless of Naira value", "regardless of transaction value")
                    c = c.replace("≤ $645 USD equiv. (₦1,000,000)", "≤ $5,000 USD")
                    c = c.replace("$645 USD equiv. (₦1,000,001)–$3,226 USD equiv. (₦5,000,000)", "$5,001–$25,000 USD")
                    c = c.replace("> $3,226 USD equiv. (₦5,000,000)", "> $25,000 USD")
                    c = c.replace("> $645 USD equiv. (₦1,000,000) and > $3,226 USD equiv. (₦5,000,000)", "> $5,000 USD (Tier 1) and > $25,000 USD (Tier 2)")
                    new_row.append(c)
                new_rows.append(new_row)
            b["rows"] = new_rows

    # Restore Figure 9.1 numbered stage prefixes cleanly
    fig91_tbl = ch9[35]
    if fig91_tbl.get("type") == "table":
        for idx in range(1, min(6, len(fig91_tbl["rows"]))):
            if fig91_tbl["rows"][idx][0].startswith(". "):
                fig91_tbl["rows"][idx][0] = f"{idx}{fig91_tbl['rows'][idx][0]}"
            fig91_tbl["rows"][idx][1] = fig91_tbl["rows"][idx][1].replace(
                "(CONFIG.CURRENCY_SYMBOL)", "($ via CONFIG.CURRENCY_SYMBOL)"
            )

    # Update Ch. 9 Sec 7.A (9[44]) to explicitly frame USD baseline + Nigerian localized calibration note
    for b in ch9:
        if b.get("type") == "paragraph" and "As Lead Financial Systems Consultant" in b.get("text", ""):
            b["text"] = re.sub(
                r"\$[\d,]+ USD and \$[\d,]+ USD defaults[^)]*\)",
                "$5,000 USD (Tier 1) and $25,000 USD (Tier 2) defaults (Nigerian regional example: ₦1,000,000 / ₦5,000,000 per Table BM.4)",
                b["text"],
            )
            if "Nigerian" not in b["text"]:
                b["text"] += " (Localized Nigerian calibration example: Tier 1 ≤ ₦1,000,000 / Tier 2 ≤ ₦5,000,000 per Table BM.4.)"

    # Fix Ch. 9 Sec 7.H (9[58]) Budget_Ledger ownership & Bank_Account_Number (Item 10 & Item 14)
    for b in ch9:
        if b.get("type") == "paragraph" and "Budget_Ledger (" in b.get("text", ""):
            b["text"] = (
                "Inside 02_Databases/, create Procurement_Master_Register with three structured tabs: "
                "(1) Requisitions (Columns A–P: Timestamp | Requisition_ID | Requester_Email | Department | "
                "Vendor_Name | Item_Description | Quantity | Unit_Cost | Total_Amount | Budget_Check_Status | "
                "Approval_Status | PO_Number | Approved_By | PDF_Link | Vendor_TIN | Currency); "
                "(2) Budget_Ledger (Department | Annual_Allocation ($) | Committed_Spend ($) [Script-owned via "
                "commitBudgetSpend() under LockService] | Actual_Disbursed ($) [Treasury settlement ledger] | "
                "Remaining_Balance [=B2-C2-D2]; see Section 10 Template 1 for Formula-Only Alternative if disabling "
                "commitBudgetSpend()); and (3) Vendor_Master (Vendor_Name | Tax_ID | Category | Bank_Name | "
                "Bank_Account_Number | Compliance_Status)."
            )

    # Fix Ch. 9 Sec 7.M intro (9[72]) (Items 2, 10)
    for b in ch9:
        if b.get("type") == "paragraph" and "Procurement_Fiscal_Engine.gs" in b.get("text", "") and "CONFIG.CURRENCY_SYMBOL" in b.get("text", ""):
            b["text"] = (
                'Open Procurement_Master_Register -> Extensions -> Apps Script -> rename the file to '
                'Procurement_Fiscal_Engine.gs and paste the hardened script below. Key enterprise safeguards include: '
                '(1) primary USD baseline (CONFIG.CURRENCY_SYMBOL = "$", TIER1_THRESHOLD = 5000, TIER2_THRESHOLD = 25000; '
                'adaptable in 2 minutes to NGN ₦1,000,000 / ₦5,000,000 or UK/EU/ZAR tiers per Table BM.4), '
                '(2) atomic PropertiesService REQ/PO counters and LockService commitBudgetSpend() updates to Budget_Ledger '
                'Column C (Remaining_Balance =B2-C2-D2), and (3) bot-immune doGet(e) -> doPost(e) one-time token confirmation '
                'so automated corporate email security link-scanners can never approve Purchase Orders prematurely.'
            )

    # Fix Ch. 9 Table 9.7 (9[78]) with clean synchronized USD tests + Nigerian calibration caption note
    for idx, b in enumerate(ch9):
        if b.get("type") == "table" and b.get("rows") and b["rows"][0][0] == "Test Case":
            b["rows"] = [
                ["Test Case", "Submission Input Parameters", "Expected System Behaviour"],
                [
                    "Test 1: Tier-0 Auto-Approve",
                    "Dept: Information Technology | Qty: 2 | Unit Cost: $1,200.00 ($2,400.00 USD total)",
                    "Auto-approves (<= $5,000 USD Tier 1 ceiling), assigns atomic REQ/PO, locks $2,400.00 in Budget_Ledger Col C.",
                ],
                [
                    "Test 2: Tier-1 Dept Head",
                    "Dept: Human Resources | Qty: 1 | Unit Cost: $12,500.00 USD",
                    "Sets PENDING_APPROVAL; emails tokenised link opening doGet -> doPost confirmation card for Dept Head ($5,001–$25,000 tier).",
                ],
                [
                    "Test 3: Tier-2 Finance Director",
                    "Dept: Facilities & Engineering | Qty: 1 | Unit Cost: $30,000.00 USD",
                    "Sets PENDING_APPROVAL (> $25,000 USD Tier 2 threshold); routes tokenised doGet -> doPost card to Finance Director.",
                ],
                [
                    "Test 4: Over-Budget Block",
                    "Dept: Human Resources | Qty: 50 | Unit Cost: $1,000.00 ($50,000.00 USD total vs. Remaining Balance)",
                    "Sets REJECTED_EXCEEDS_BUDGET; emails instant budget rejection without mutating Budget_Ledger Col C.",
                ],
            ]
            # Add localized Nigerian calibration note right after Table 9.7 if not present
            if idx + 1 >= len(ch9) or "Nigeria Calibration Note" not in (ch9[idx + 1].get("text") or ""):
                ch9.insert(
                    idx + 1,
                    {
                        "type": "paragraph",
                        "text": (
                            "Nigeria Calibration Note (Table BM.4): When deploying in NGN (₦), set "
                            'CONFIG.CURRENCY_SYMBOL = "₦ ", CURRENCY_CODE = "NGN", LOCALE = "en-NG", '
                            "TIER1_THRESHOLD = 1000000 (Tier 1), and TIER2_THRESHOLD = 5000000 (Tier 2)."
                        ),
                        "bold": False,
                        "italic": True,
                    },
                )
            break

    # Fix Ch. 9[73] Procurement_Fiscal_Engine.gs: "$$$$" + commitBudgetSpend JSDoc
    for b in ch9:
        if b.get("type") == "code" and "Procurement_Fiscal_Engine.gs" in b.get("title", ""):
            code_joined = "\n".join(b["lines"])
            has_commit_doc = "Script-owned mutation: atomically adds approved spend" in code_joined
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace('.replace(/\\$/g, "$$")', '.replace(/\\$/g, "$$$$")')
                if not has_commit_doc and ln.strip().startswith("function commitBudgetSpend("):
                    new_lns.append("/**")
                    new_lns.append(" * Script-owned mutation: atomically adds approved spend to Budget_Ledger Col C")
                    new_lns.append(" * (Committed_Spend) under LockService. Do NOT mix with Col C SUMIFS formulas.")
                    new_lns.append(" */")
                new_lns.append(ln)
            b["lines"] = new_lns

    # Fix Ch. 9 Sec. 10 Template 1 (Budget_Ledger reconciliation - Item 10)
    for b in ch9:
        if b.get("type") == "code" and "Template 1" in b.get("title", ""):
            b["lines"] = [
                "QUICK PO MERGE TAG REFERENCE",
                "OFFICIAL PURCHASE ORDER: <<PO_Number>> | REQ REF: <<Requisition_ID>> | DATE: <<Timestamp>>",
                "SUPPLIER: <<Vendor_Name>> (TIN: <<Tax_ID>>) | DEPARTMENT: <<Department>>",
                "ITEM: <<Item_Description>> | QTY: <<Quantity>> | UNIT PRICE: <<Currency>><<Unit_Cost>> |",
                "TOTAL: <<Currency>><<Total_Amount>>",
                "AUTHORISATION: <<Approved_By>> | VERIFICATION CODE: <<PO_Number>>-AUTH-VERIFIED",
                "",
                "BUDGET LEDGER OWNERSHIP OPTIONS (Budget_Ledger Sheet — Choose Option A OR Option B)",
                "Option A (Default Script-Managed Mode — Enabled by commitBudgetSpend() under LockService):",
                "  Col C (Committed_Spend): Leave raw numeric column; written atomically by commitBudgetSpend().",
                "  Col D (Actual_Disbursed): Updated upon Finance/Treasury wire settlement (or cleared against Col C).",
                "  Col E (Remaining_Balance): =B2 - (C2 + D2)",
                "",
                "Option B (Formula-Only Alternative — ONLY if you disable commitBudgetSpend() in the script):",
                "  Col C (Pending Reserve): =SUMIFS(Requisitions!$I$2:$I, Requisitions!$D$2:$D, A2,",
                '    Requisitions!$K$2:$K, "PENDING_APPROVAL")',
                "  Col D (Actual Approved): =SUMIFS(Requisitions!$I$2:$I, Requisitions!$D$2:$D, A2,",
                '    Requisitions!$K$2:$K, "APPROVED")',
                "  Col E (Remaining_Balance): =B2 - (C2 + D2)",
            ]

    # Fix Ch. 9 Capstone & Exercises (Items 2)
    for b in ch9:
        if b.get("type") in ("paragraph", "bullet"):
            txt = b["text"]
            txt = txt.replace("$3,226 USD", "$25,000 USD").replace("$3,097 USD", "$4,800 USD")
            txt = txt.replace("$161 USD", "$1,500 USD").replace("$645 USD", "$5,000 USD")
            txt = txt.replace("$32 USD", "$250 USD").replace("$32–$161 USD", "$251–$1,500 USD")
            txt = txt.replace("50,001–", "").replace("$250–$1,500", "$251–$1,500")
            if "Capstone Build Challenge" in txt:
                txt = (
                    "Capstone Build Challenge — Automated Petty Cash Imprest & Expense Disbursement System: "
                    "Central administration operates a $25,000 USD monthly petty cash imprest hampered by paper "
                    "chits and missing receipts. Engineer a zero-cost replacement featuring: (1) Google Form "
                    "capturing Staff Name, Department, Category, Requested Amount ($), and mandatory Receipt "
                    "Image Upload; (2) Apps Script rejecting single claims > $1,500 USD and verifying cumulative "
                    "monthly departmental claims stay <= $5,000 USD; (3) Auto-routing <= $250 USD to Cashier and "
                    "$251–$1,500 USD via token-secured email confirmation to Finance Manager; and (4) AutoCrat "
                    "issuing PDF Payment Voucher (PV-2027-XXXX). (Localise thresholds via Table BM.4 for NGN/GBP/EUR.)"
                )
            elif "Exercise 9.2" in txt:
                txt = (
                    "Exercise 9.2 (Split-Requisition Fraud Detection): An officer submits four separate requisitions "
                    "of $4,800 USD each to the same vendor over five days to dodge the $5,000 USD Tier 1 and "
                    "$25,000 USD Finance Director thresholds. Write Apps Script rolling 14-day vendor/department "
                    "aggregation logic that freezes matching orders for forensic review."
                )
            b["text"] = txt

    # ------------------------------------------------------------------
    # CHAPTER 10 REMEDIATIONS (Items 3, 5, 9, 14)
    # ------------------------------------------------------------------
    ch10 = data["chapters"]["10"]
    for b in ch10:
        t = b.get("type")
        if t in ("paragraph", "bullet", "numbered", "heading"):
            txt = b.get("text", "")
            txt = txt.replace("Weighted Naira IRB Risk Routing", "Weighted USD ($) IRB Risk Routing")
            txt = txt.replace("weighted Naira grant risk", "weighted USD ($) grant risk")
            txt = txt.replace("weighted Naira risk", "weighted USD ($) risk")
            txt = txt.replace("weighted Naira funding (> $64,516 USD/ > $322,581 USD)", "weighted USD funding (> $100,000 USD / > $500,000 USD)")
            txt = txt.replace("weighted Naira funding", "weighted USD ($) funding")
            txt = txt.replace("($ > $100,000 USD / > $500,000 USD)", "(> $100,000 USD / > $500,000 USD)")
            txt = txt.replace("and > $322,581 USD)", "")
            txt = txt.replace("verify ₦ thresholds", "verify $100,000 / $500,000 thresholds")
            b["text"] = txt

    # Explicit clean Chapter 10 Sec 7.A (10[48]) & Sec 7.B (10[52])
    for b in ch10:
        if b.get("type") == "paragraph" and "St. Elizabeth Academic Health & Research Centre requires" in b.get("text", ""):
            b["text"] = (
                "St. Elizabeth Academic Health & Research Centre requires a unified, low-code system governing "
                "two workflows: ingesting research grants with weighted USD ($) funding (> $100,000 USD and "
                "> $500,000 USD) and human-subject screening to route IRB tiers and PDF clearance certificates; "
                "and logging clinical/staff accommodation requests with strict 2-day (Critical/High) and "
                "5-day (Medium/Low) SLA tracking."
            )
        elif b.get("type") == "bullet" and "Compute weighted risk scores" in b.get("text", ""):
            b["text"] = (
                "Compute weighted risk scores combining requested grant amounts "
                "(> $100,000 USD [+30 pts] and > $500,000 USD [+20 pts]) with human-subject participation (+40 pts)."
            )

    # Fix Ch. 10 Table 10.6 (10[63]) Requested Amount ($)
    for b in ch10:
        if b.get("type") == "table" and b["rows"][0][1].startswith("Tab 1: Grant_Research_Log"):
            for r in b["rows"]:
                r[1] = r[1].replace("Requested Amount (₦)", "Requested Amount ($)")
                r[3] = r[3].replace("Physical Access /Clinical", "Physical Access / Clinical")

    # Fix Ch. 10 Table 10.7 (10[66]) + insert localized Nigerian calibration callout note
    for idx, b in enumerate(ch10):
        if b.get("type") == "table" and b["rows"][0][1].startswith("Grant_Research_Log Header"):
            for r in b["rows"]:
                if "100M" in r[2] or "500M" in r[2]:
                    r[2] = "+30 if > Tier 1 ($100,000); +20 if > Tier 2 ($500,000)"
                if "default ₦" in r[2]:
                    r[2] = r[2].replace("default ₦", "default $")
                r[2] = r[2].replace("/Pending IRB", "/ Pending IRB")
            if idx + 1 >= len(ch10) or "Localized Nigerian Calibration" not in "\n".join(ch10[idx + 1].get("lines", [])):
                ch10.insert(
                    idx + 1,
                    {
                        "type": "callout",
                        "lines": [
                            "LOCALIZED REGIONAL CALIBRATION NOTE — GRANT RISK THRESHOLDS (TABLE BM.4)",
                            "Primary handbook tables calibrate Risk Thresholds in US Dollars (RISK_THRESHOLD_1 = 100000 "
                            "[+30 pts]; RISK_THRESHOLD_2 = 500000 [+20 pts]). For Nigerian institutional deployments "
                            '(NGN ₦), set CONFIG.CURRENCY_SYMBOL = "₦ ", LOCALE = "en-NG", RISK_THRESHOLD_1 = 100000000 '
                            "(₦100,000,000), and RISK_THRESHOLD_2 = 500000000 (₦500,000,000).",
                        ],
                    },
                )
            break

    # Fix Ch. 10[75] Clinical_Grant_Inclusion_Engine.gs: docblock & certUrl JSDoc (Items 3 & 9)
    for b in ch10:
        if b.get("type") == "code" and "Clinical_Grant_Inclusion_Engine.gs" in b.get("title", ""):
            code_joined = "\n".join(b["lines"])
            has_cert_doc = "certUrl is reserved" in code_joined
            new_lns = []
            for ln in b["lines"]:
                # Item 3: remove stray extra asterisks & orphaned Africa/Lagos).
                if ln.strip() == "Africa/Lagos).":
                    continue
                ln = ln.replace(" *  *  *  *  * Note:", " * Note:")
                # Item 9: JSDoc explaining certUrl reservation
                if not has_cert_doc and ln.strip().startswith("function sendDirectApprovalNotification("):
                    new_lns.append("/**")
                    new_lns.append(" * Dispatches immediate Tier 1 Exempt notice. Note: certUrl is reserved for the")
                    new_lns.append(" * post-merge 5-minute AutoCrat batch dispatch (pass null on immediate trigger).")
                    new_lns.append(" */")
                new_lns.append(ln)
            b["lines"] = new_lns

    # Fix Ch. 10 Table 10.8 Test 1 & Test 2 math (Item 5)
    for b in ch10:
        if b.get("type") == "table" and b["rows"][0][0] == "Verification Test Case":
            b["rows"] = [
                ["Verification Test Case", "Test Input Parameters", "Expected System Behaviour"],
                [
                    "Test 1: Exempt Grant Proposal",
                    "Amount: $45,000 USD | Human Subjects: No",
                    "Assigns GRT-2027-0001, Risk = 10 (base), Tier 1 Exempt, Approved email + PDF generated.",
                ],
                [
                    "Test 2: High-Risk IRB Proposal",
                    "Amount: $600,000 USD | Human Subjects: Yes",
                    "Assigns GRT-2027-0002, Risk = 100 (10 + 30 + 20 + 40), Tier 3 Full IRB Review, Pending IRB email sent.",
                ],
                [
                    "Test 3: Critical Accommodation",
                    "Category: Assistive Tech | Urgency: Critical",
                    "Assigns ACC-2027-0001, sets Status = Logged / In Progress, calculates +2 day SLA.",
                ],
            ]
            break

    # Fix Ch. 10 Tables 10.9/10.10/Implementation checklist references to ₦
    for b in ch10:
        if b.get("type") == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace("weighted ₦ risk scoring", "weighted USD ($) risk scoring")
                    val = val.replace("grant portfolio (₦)", "grant portfolio ($)")
                    val = val.replace("verify ₦ thresholds", "verify $100,000 / $500,000 thresholds")
                    r[ci] = val

    # ------------------------------------------------------------------
    # BACK MATTER FIXES (Items 1, 6, 7, 11) - content-based
    # ------------------------------------------------------------------
    bm = data["backMatter"]
    for b in bm:
        if b.get("type") == "paragraph" and "currency symbols, number formatting locales" in b.get("text", ""):
            b["text"] = (
                "All worked budgets, monetary approval ceilings, and Apps Script thresholds across this handbook default to "
                "US Dollars (USD $)—using Tier 1 <= $5,000 / Tier 2 <= $25,000 in Chapter 9 and Risk Tier 1 > $100,000 / "
                "Tier 2 > $500,000 in Chapter 10—paired with GDPR/NDPA/HIPAA governance principles. Every production script "
                "externalises currency symbols, number formatting locales, and statutory thresholds into a single CONFIG object "
                "at the top of the file (CURRENCY_SYMBOL, CURRENCY_CODE, LOCALE, TIER1_THRESHOLD, TIER2_THRESHOLD). "
                "Follow the two-minute calibration matrix below (including the Nigerian Naira ₦1,000,000 / ₦5,000,000 "
                "regional example) to adapt Chapters 0–10 to any country or institutional standard."
            )
        if b.get("type") == "callout" and b.get("lines") and "Sorry, unable to open the file at this time" in b["lines"][0]:
            if "generateNativePdfFallback_()" not in "\n".join(b["lines"]):
                b["lines"].append(
                    "Enterprise Add-On Restriction Tip: If Workspace Admin disables AutoCrat (Chapters 0–4 or 8), deploy "
                    "the 15-line native generateNativePdfFallback_() utility documented in Chapter 0, Section 7.M."
                )
        if b.get("type") == "paragraph" and "Workbook Exercises" in b.get("text", ""):
            b["text"] = b["text"].replace("Section 15 Workbook Exercises", "Section 14 Workbook Exercises")
        if b.get("type") == "table" and b.get("rows"):
            for r in b["rows"]:
                if r and ("Permanent Print-Edition" in r[0] or "Redirect Domain" in r[0]):
                    r[2] = (
                        f"Before locking physical print plates, configure an institution-owned permanent custom domain in "
                        f"Author Studio's QR Base URL field routing permanent chapter-locked URLs ({CUSTOM_DOMAIN}/kit/ch00 "
                        f"through {CUSTOM_DOMAIN}/kit/ch10) to the live portal host, ensuring printed QR codes never expire. "
                        f"{PREPRESS_QR_ACTION}."
                    )
                if r and ("Procurement" in r[0] or "High-Value" in r[0]) and len(r) >= 3 and "QUERY" in r[1]:
                    r[1] = (
                        '=QUERY(Procurement_Master_Register!A1:M, '
                        '"SELECT B, D, F, I, K WHERE I > 5000 AND K = \'PENDING_APPROVAL\' ORDER BY I DESC", 1)'
                    )
                    r[2] = "Isolates pending requisitions above $5,000 USD ranked by highest financial exposure."

    # ------------------------------------------------------------------
    # END MATTER FIXES (Items 2, 5, 13)
    # ------------------------------------------------------------------
    em = data["endMatter"]
    for b in em:
        if b.get("type") == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace("and Naira figures", "and exact financial figures")
                    val = val.replace("and Naira salary figures", "and salary/compensation figures")
                    val = val.replace(
                        "combining Naira funding thresholds (> $64,516 USD/> $322,581 USD)",
                        "combining USD funding thresholds (> $100,000 USD / > $500,000 USD; localised per Table BM.4)",
                    )
                    r[ci] = val

    # Item 13: Add Back Cover Copy & ASCII Architecture Diagram at the end of End Matter
    em[:] = [
        b for b in em
        if not (b.get("type") == "heading" and "Back Cover Copy" in b.get("text", ""))
        and not (b.get("type") == "callout" and b.get("lines") and "BACK COVER COPY" in b["lines"][0])
        and not (b.get("type") == "code" and "ZERO-PASSWORD QR" in b.get("title", ""))
    ]
    em.append({
        "type": "heading",
        "level": 2,
        "text": "Back Cover Copy — Zero-Cost Digital Office (Volume 1)",
    })
    em.append({
        "type": "callout",
        "lines": [
            "BACK COVER COPY — ADMINISTRATIVE INFORMATION TECHNOLOGY (AIT) · ZERO-COST DIGITAL OFFICE (VOLUME 1)",
            "Stop losing institutional hours to paper ledgers, manual mail merges, and brittle spreadsheet row math.",
            "Administrative Information Technology (AIT) (2027 Edition, Complete Chapters 0–10) delivers a complete, "
            "$0.00-software-licence blueprint uniting academic rigour (30% scholarly governance & ISO/IEC compliance) "
            "with production-hardened implementation (70% copy-paste Google Workspace engines).",
            "Key Edition Assets for Practitioners, Professors & Enterprise L&D Leaders:",
            "• 100-Point Capstone Assessment Rubric & Instructor Answer Key (Back Matter Section 6, Tables BM.6–BM.7).",
            "• 8-Jurisdiction Multi-Currency & Statutory Calibration Matrix (Back Matter Table BM.4): USD ($), GBP (£), "
            "EUR (€), NGN (₦ / NDPA 2023), ZAR (R / POPIA), KES, CAD, and SGD in two minutes.",
            f"• Zero-Password Signed Chapter-Locked QR Architecture ({CUSTOM_DOMAIN}/kit/ch00–ch10): Every chapter QR "
            "unlocks strictly its own isolated scripts, CSV schemas, and Docs templates without cross-chapter leaks.",
        ],
    })
    em.append({
        "type": "code",
        "title": "REFERENCE ARCHITECTURE — ZERO-PASSWORD SIGNED CHAPTER-LOCKED QR FLOW",
        "lines": [
            "  +---------------------------+      +---------------------------------------+",
            "  | Printed / Digital Chapter |      | Companion Portal /kit/chXX (No Login) |",
            "  |  Sec. 7 QR Access Card    | ---> | Unlocks ONLY Chapter XX Kit Files:    |",
            f"  |  {CUSTOM_DOMAIN}/kit/chXX  |      |  - [Script].gs (+ Ch.4 Sidebar.html)  |",
            "  +---------------------------+      |  - Row-1 CSV Schema (All Separators)  |",
            "                                     |  - Google Docs Merge Template & Prompts |",
            "                                     +---------------------------------------+",
            f"  {PREPRESS_QR_ACTION}",
        ],
    })

    # ------------------------------------------------------------------
    # FORMAT EVERY .GS CODE BLOCK ACROSS CHAPTERS 0-10 & VERIFY WITH NODE VM
    # ------------------------------------------------------------------
    gs_checked = 0
    for ch_key in [str(i) for i in range(11)]:
        for blk in data["chapters"][ch_key]:
            if blk.get("type") != "code":
                continue
            title = blk.get("title", "")
            raw_lines = blk.get("lines", [])
            is_gs = title.upper().startswith("GOOGLE APPS SCRIPT") or (
                ".gs" in title and "AI SYSTEM PROMPT" not in title.upper()
            )
            if is_gs:
                formatted_lines = format_gs_lines(raw_lines)
                code_str = "\n".join(formatted_lines)
                # Verify syntax directly in Node vm.Script
                proc = subprocess.run(
                    ["node", "-e", "const fs=require('fs'), vm=require('vm'); new vm.Script(fs.readFileSync(0,'utf8'));"],
                    input=code_str,
                    text=True,
                    capture_output=True,
                )
                if proc.returncode != 0:
                    raise RuntimeError(
                        f"Node vm.Script failed on Ch{ch_key} '{title}':\n{proc.stderr}\n--- CODE ---\n{code_str[:800]}"
                    )
                blk["lines"] = formatted_lines
                gs_checked += 1
            elif title.upper().startswith(("HTML FILE", "AI SYSTEM PROMPT", "DOCUMENT TEMPLATE")):
                # Also safely wrap oversized HTML/Prompt/Template lines without column-0 code bugs
                blk["lines"] = format_gs_lines(raw_lines) if title.upper().startswith("HTML FILE") else raw_lines

    # Re-write fullPdfBook.json cleanly
    with open(BOOK_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    # Write full unabridged Markdown export from fullPdfBook.json
    write_full_prepress_markdown(data)
    print(f"Pre-press remediation complete: {gs_checked} Google Apps Script blocks formatted & vm.Script verified.")


def write_full_prepress_markdown(data: dict):
    lines: list[str] = [
        "# Administrative Information Technology (AIT)",
        "## Zero-Cost Cloud Workflows, No-Code Automation, and Responsible AI for Modern Organisations",
        "**Series**: Zero-Cost Digital Office (Volume 1) · **Edition**: 2027 Edition (Complete Chapters 0–10) · **Author**: Christopher O. Edeyoe",
        "",
        "---",
        "",
    ]

    def emit_blocks(blocks):
        for blk in blocks:
            bt = blk.get("type")
            if bt == "heading":
                lvl = min(6, max(1, int(blk.get("level", 3))))
                lines.append(f"{'#' * lvl} {blk.get('text', '')}")
                lines.append("")
            elif bt == "paragraph":
                txt = blk.get("text", "")
                if blk.get("bold"):
                    lines.append(f"**{txt}**")
                elif blk.get("italic"):
                    lines.append(f"*{txt}*")
                else:
                    lines.append(txt)
                lines.append("")
            elif bt == "bullet":
                lines.append(f"- {blk.get('text', '')}")
            elif bt == "numbered":
                lines.append(blk.get("text", ""))
                lines.append("")
            elif bt == "callout":
                for cl in blk.get("lines", []):
                    lines.append(f"> {cl}")
                lines.append("")
            elif bt == "table":
                rows = blk.get("rows", [])
                if rows:
                    hdr = [str(c).replace("\n", " ").replace("|", "\\|") for c in rows[0]]
                    lines.append("| " + " | ".join(hdr) + " |")
                    lines.append("| " + " | ".join([":---"] * len(hdr)) + " |")
                    for r in rows[1:]:
                        cells = [str(c).replace("\n", " ").replace("|", "\\|") for c in r]
                        lines.append("| " + " | ".join(cells) + " |")
                    lines.append("")
            elif bt == "code":
                title = blk.get("title", "")
                lang = "javascript" if "GOOGLE APPS SCRIPT" in title.upper() else ("html" if "HTML FILE" in title.upper() else "text")
                if title:
                    lines.append(f"**{title}**")
                lines.append(f"```{lang}")
                lines.extend(blk.get("lines", []))
                lines.append("```")
                lines.append("")

    emit_blocks(data["frontMatter"])
    for ch_key in [str(i) for i in range(11)]:
        ch_num = int(ch_key)
        lines.append("---")
        lines.append(
            f"> **CHAPTER {ch_num} STARTER KIT QR ACCESS**: `{CUSTOM_DOMAIN}/kit/ch{ch_num:02d}` "
            f"(Zero Password · Unlocks ONLY Chapter {ch_num} · {PREPRESS_QR_ACTION})"
        )
        lines.append("")
        emit_blocks(data["chapters"][ch_key])
    lines.append("---")
    emit_blocks(data["backMatter"])
    lines.append("---")
    emit_blocks(data.get("endMatter", []))

    PREPRESS_MD.parent.mkdir(parents=True, exist_ok=True)
    with open(PREPRESS_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print(f"Wrote unabridged Pre-Press Markdown export: {PREPRESS_MD} ({PREPRESS_MD.stat().st_size} bytes)")


if __name__ == "__main__":
    apply_remediations()
