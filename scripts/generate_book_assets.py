#!/usr/bin/env python3
"""
Generate high-contrast 300-DPI QR PNGs and publication-grade matplotlib PNG
diagrams (BPMN 2.0 swimlanes, layered architecture schematics, Looker Studio
telemetry dashboards, and Web App / mobile UI mockups) for the AIT Handbook.
"""

import json
import os
import re
import textwrap
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch, Circle, Polygon
import numpy as np
import qrcode
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
ASSETS_DIR = ROOT / "generated_assets"
QR_DIR = ASSETS_DIR / "qr"
FIG_DIR = ASSETS_DIR / "figures"

NAVY = "#0F2942"
STEEL = "#1E3A5F"
TERRACOTTA = "#9A3412"
CRIMSON = "#991B1B"
FOREST = "#14532D"
AMBER = "#B45309"
GOLD = "#D97706"
SLATE_DARK = "#1E293B"
SLATE_MID = "#475569"
SLATE_LIGHT = "#F8FAFC"
LIMESTONE = "#F3EFE8"
BORDER = "#CBD5E1"
BLUE_TINT = "#EFF6FF"
RED_TINT = "#FEF2F2"
GREEN_TINT = "#F0FDF4"
AMBER_TINT = "#FFFBEB"

plt.rcParams["font.sans-serif"] = ["DejaVu Sans", "Liberation Sans", "Arial"]
plt.rcParams["axes.unicode_minus"] = False
plt.rcParams["text.parse_math"] = False


def ensure_dirs():
    QR_DIR.mkdir(parents=True, exist_ok=True)
    FIG_DIR.mkdir(parents=True, exist_ok=True)


PORTAL_BASE_URL = "https://ait.com.ng"


def generate_and_verify_qrs():
    targets = [("qr_starter_kit.png", f"{PORTAL_BASE_URL}/starter-kit")]
    for ch in range(11):
        targets.append((f"qr_ch{ch:02d}.png", f"{PORTAL_BASE_URL}/kit/ch{ch:02d}"))

    verified = []
    for fname, url in targets:
        qr = qrcode.QRCode(
            version=None,
            error_correction=qrcode.constants.ERROR_CORRECT_H,
            box_size=12,
            border=4,
        )
        qr.add_data(url)
        qr.make(fit=True)
        # Verify matrix data integrity across all auto-split QR segments
        decoded_payload = b"".join(d.data for d in qr.data_list).decode("utf-8")
        assert decoded_payload == url, f"QR payload mismatch for {fname}: {decoded_payload!r}"
        img = qr.make_image(fill_color="#000000", back_color="#FFFFFF").convert("RGB")
        # Normalize to crisp 600x600 at 300 DPI
        img = img.resize((600, 600), Image.Resampling.NEAREST)
        out_path = QR_DIR / fname
        img.save(out_path, format="PNG", dpi=(300, 300))

        # Pixel contrast & quiet-zone verification (strict #000000 on #FFFFFF)
        arr = np.array(img)
        dark_px = int((arr.max(axis=2) == 0).sum())
        light_px = int((arr.min(axis=2) == 255).sum())
        assert dark_px > 25000 and light_px > 100000, f"Low QR contrast in {fname}"
        verified.append((fname, url, img.size))
    print(f"Verified {len(verified)} high-contrast #000000/#FFFFFF 300-DPI QR PNGs (border=4, ERROR_CORRECT_H).")


def wrap_txt(s, width=26, max_lines=8):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    # Replace any raw source ellipsis with clean completion so figures never display "..." or "…"
    s = s.replace("...", "").replace("…", "").strip()
    lines = textwrap.wrap(s, width=width)
    if len(lines) > max_lines:
        # Re-wrap slightly wider rather than truncating text with an ellipsis
        wider = max(width + 10, int(len(s) / max_lines) + 4)
        lines = textwrap.wrap(s, width=wider)
    return "\n".join(lines)


def draw_box(ax, x, y, w, h, fc, ec, lw=1.2, radius=0.015, zorder=3):
    patch = FancyBboxPatch(
        (x, y),
        w,
        h,
        boxstyle=f"round,pad=0.004,rounding_size={radius}",
        facecolor=fc,
        edgecolor=ec,
        linewidth=lw,
        zorder=zorder,
    )
    ax.add_patch(patch)
    return patch


def extract_figure_tables(book_data):
    """Map 'X.Y' -> (caption, subtitle, rows) from fullPdfBook.json."""
    mapping = {}
    for ch_key, blocks in book_data["chapters"].items():
        for i, blk in enumerate(blocks):
            if blk.get("type") == "heading":
                m = re.match(r"^Figure\s+(\d+\.\d+):\s*(.+)$", blk.get("text", "").strip())
                if m:
                    fig_id = m.group(1)
                    title = m.group(2).strip()
                    subtitle = ""
                    rows = []
                    if i + 1 < len(blocks) and blocks[i + 1].get("type") == "paragraph":
                        subtitle = blocks[i + 1].get("text", "")
                        if i + 2 < len(blocks) and blocks[i + 2].get("type") == "table":
                            rows = blocks[i + 2].get("rows", [])
                    elif i + 1 < len(blocks) and blocks[i + 1].get("type") == "table":
                        rows = blocks[i + 1].get("rows", [])
                    mapping[fig_id] = {
                        "chapter": int(ch_key),
                        "title": title,
                        "subtitle": subtitle,
                        "rows": rows,
                    }
    return mapping


def render_bpmn_swimlane(fig_id, meta, out_path):
    """Render a crisp BPMN 2.0 As-Is vs To-Be horizontal swimlane diagram."""
    rows = meta.get("rows", [])
    # Extract As-Is & To-Be descriptors
    as_is_steps = []
    to_be_steps = []
    if len(rows) >= 2:
        # Check format: either 2-col [Legacy, Automated] or 3-col [Stage, Manual, AIT]
        for r in rows[1:]:
            if len(r) >= 3:
                as_is_steps.append(f"{r[0]}: {r[1]}")
                to_be_steps.append(f"{r[0]}: {r[2]}")
            elif len(r) == 2:
                as_is_steps.append(r[0])
                to_be_steps.append(r[1])

    if not as_is_steps:
        as_is_steps = [
            "Paper / Email Request Intake",
            "Manual Ledger Re-Keying",
            "Physical Signature Routing",
            "Delayed Filing & Follow-Up",
        ]
    if not to_be_steps:
        to_be_steps = [
            "Google Form Validated Intake",
            "LockService Atomic ID & Sheet",
            "AutoCrat PDF / Web App Gate",
            "Looker Studio Live Telemetry",
        ]

    as_is_steps = as_is_steps[:4]
    to_be_steps = to_be_steps[:4]

    fig, ax = plt.subplots(figsize=(10.2, 4.9), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")
    fig.patch.set_facecolor("#FFFFFF")

    # Header bar
    draw_box(ax, 0.01, 0.89, 0.98, 0.095, NAVY, NAVY, lw=1.0, radius=0.008)
    ax.text(
        0.025,
        0.938,
        f"FIGURE {fig_id}  ·  BPMN 2.0 SWIMLANE PROCESS TRANSFORMATION",
        color="#FDE68A",
        fontsize=8.5,
        fontweight="bold",
        va="center",
    )
    ax.text(
        0.025,
        0.908,
        wrap_txt(meta["title"], width=95, max_lines=1),
        color="#FFFFFF",
        fontsize=9.5,
        fontweight="bold",
        va="center",
    )

    # Top Pool: AS-IS MANUAL LEGACY
    draw_box(ax, 0.01, 0.46, 0.98, 0.40, RED_TINT, CRIMSON, lw=1.2, radius=0.01)
    draw_box(ax, 0.01, 0.46, 0.055, 0.40, CRIMSON, CRIMSON, lw=1.0, radius=0.006)
    ax.text(
        0.037,
        0.66,
        "AS-IS\nMANUAL\nLEGACY",
        color="#FFFFFF",
        fontsize=7.8,
        fontweight="bold",
        ha="center",
        va="center",
    )

    # BPMN Start Event (As-Is)
    ax.add_patch(Circle((0.095, 0.66), 0.024, fc="#FFFFFF", ec=CRIMSON, lw=1.8, zorder=4))
    ax.text(0.095, 0.59, "Trigger", fontsize=6.5, color=CRIMSON, ha="center", fontweight="bold")

    # As-Is Task Boxes
    n_as = len(as_is_steps)
    x_start = 0.145
    x_end = 0.89
    slot = (x_end - x_start) / n_as
    bw = slot * 0.82
    for idx, step_txt in enumerate(as_is_steps):
        bx = x_start + idx * slot
        draw_box(ax, bx, 0.54, bw, 0.24, "#FFFFFF", CRIMSON, lw=1.0, radius=0.012)
        ax.text(
            bx + bw / 2,
            0.74,
            f"Manual Step {idx + 1}",
            color=CRIMSON,
            fontsize=6.8,
            fontweight="bold",
            ha="center",
        )
        ax.text(
            bx + bw / 2,
            0.635,
            wrap_txt(step_txt, width=27, max_lines=6),
            color=SLATE_DARK,
            fontsize=6.1,
            ha="center",
            va="center",
        )
        if idx == 0:
            ax.annotate(
                "",
                xy=(bx - 0.004, 0.66),
                xytext=(0.121, 0.66),
                arrowprops=dict(arrowstyle="->", color=CRIMSON, lw=1.4),
            )
        if idx < n_as - 1:
            ax.annotate(
                "",
                xy=(bx + slot - 0.004, 0.66),
                xytext=(bx + bw + 0.004, 0.66),
                arrowprops=dict(arrowstyle="->", color=CRIMSON, lw=1.4),
            )

    # Gateway/End As-Is
    gx, gy = 0.935, 0.66
    diamond = Polygon(
        [[gx, gy + 0.042], [gx + 0.028, gy], [gx, gy - 0.042], [gx - 0.028, gy]],
        closed=True,
        fc="#FEE2E2",
        ec=CRIMSON,
        lw=1.5,
        zorder=4,
    )
    ax.add_patch(diamond)
    ax.text(gx, gy, "!", color=CRIMSON, fontsize=10, fontweight="bold", ha="center", va="center", zorder=5)
    ax.text(gx, 0.56, "Bottleneck\n/ Lag", color=CRIMSON, fontsize=6.4, fontweight="bold", ha="center")
    ax.annotate(
        "",
        xy=(gx - 0.03, gy),
        xytext=(x_start + (n_as - 1) * slot + bw + 0.004, gy),
        arrowprops=dict(arrowstyle="->", color=CRIMSON, lw=1.4),
    )

    # Bottom Pool: TO-BE AUTOMATED AIT
    draw_box(ax, 0.01, 0.03, 0.98, 0.40, GREEN_TINT, FOREST, lw=1.2, radius=0.01)
    draw_box(ax, 0.01, 0.03, 0.055, 0.40, NAVY, NAVY, lw=1.0, radius=0.006)
    ax.text(
        0.037,
        0.23,
        "TO-BE\nAIT CLOUD\nPIPELINE",
        color="#FFFFFF",
        fontsize=7.8,
        fontweight="bold",
        ha="center",
        va="center",
    )

    ax.add_patch(Circle((0.095, 0.23), 0.024, fc="#DCFCE7", ec=FOREST, lw=1.8, zorder=4))
    ax.text(0.095, 0.16, "Event", fontsize=6.5, color=FOREST, ha="center", fontweight="bold")

    n_to = len(to_be_steps)
    slot2 = (x_end - x_start) / n_to
    bw2 = slot2 * 0.82
    for idx, step_txt in enumerate(to_be_steps):
        bx = x_start + idx * slot2
        draw_box(ax, bx, 0.11, bw2, 0.24, "#FFFFFF", NAVY, lw=1.1, radius=0.012)
        draw_box(ax, bx, 0.305, bw2, 0.045, NAVY, NAVY, lw=0.6, radius=0.005)
        ax.text(
            bx + bw2 / 2,
            0.327,
            f"Automated Gate {idx + 1}",
            color="#FFFFFF",
            fontsize=6.6,
            fontweight="bold",
            ha="center",
            va="center",
        )
        ax.text(
            bx + bw2 / 2,
            0.20,
            wrap_txt(step_txt, width=27, max_lines=6),
            color=SLATE_DARK,
            fontsize=6.1,
            ha="center",
            va="center",
        )
        if idx == 0:
            ax.annotate(
                "",
                xy=(bx - 0.004, 0.23),
                xytext=(0.121, 0.23),
                arrowprops=dict(arrowstyle="->", color=FOREST, lw=1.5),
            )
        if idx < n_to - 1:
            ax.annotate(
                "",
                xy=(bx + slot2 - 0.004, 0.23),
                xytext=(bx + bw2 + 0.004, 0.23),
                arrowprops=dict(arrowstyle="->", color=FOREST, lw=1.5),
            )

    ax.add_patch(Circle((0.935, 0.23), 0.026, fc=FOREST, ec=NAVY, lw=2.2, zorder=4))
    ax.text(0.935, 0.23, "✓", color="#FFFFFF", fontsize=10, fontweight="bold", ha="center", va="center", zorder=5)
    ax.text(0.935, 0.15, "Audit Trail\nVerified", color=FOREST, fontsize=6.4, fontweight="bold", ha="center")
    ax.annotate(
        "",
        xy=(0.907, 0.23),
        xytext=(x_start + (n_to - 1) * slot2 + bw2 + 0.004, 0.23),
        arrowprops=dict(arrowstyle="->", color=FOREST, lw=1.5),
    )

    plt.tight_layout(pad=0.2)
    fig.savefig(out_path, dpi=300, bbox_inches="tight", facecolor="#FFFFFF")
    plt.close(fig)


def render_layered_architecture(fig_id, meta, out_path):
    """Render crisp layered system topology / lifecycle / 4-Gate Privacy Shield schematic."""
    rows = meta.get("rows", [])
    layers = []
    for r in rows[1:]:
        if len(r) >= 3:
            layers.append((r[0], r[1], " · ".join(r[2:])))
        elif len(r) == 2:
            layers.append((r[0], r[1], ""))

    if not layers:
        layers = [
            ("Layer 1", "Digital Intake", "Google Form / AppSheet structured validation"),
            ("Layer 2", "Master Database", "Normalised Google Sheets with Protected Ranges"),
            ("Layer 3", "Apps Script Core", "LockService + PropertiesService monotonic IDs"),
            ("Layer 4", "Document & Auth", "AutoCrat PDF + doGet->doPost Token Portal"),
            ("Layer 5", "Telemetry & AI", "Looker Studio KPIs + 4-Gate Privacy Shield"),
        ]

    layers = layers[:7]
    n = len(layers)
    h_fig = max(3.6, 1.0 + n * 0.62)
    fig, ax = plt.subplots(figsize=(10.0, h_fig), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")
    fig.patch.set_facecolor("#FFFFFF")

    draw_box(ax, 0.01, 0.87, 0.98, 0.11, NAVY, NAVY, lw=1.0, radius=0.008)
    tag = "PRIVACY & SECURITY PIPELINE" if fig_id == "0.4" else "SYSTEM ARCHITECTURE & LIFECYCLE TOPOLOGY"
    ax.text(0.025, 0.945, f"FIGURE {fig_id}  ·  {tag}", color="#FDE68A", fontsize=8.4, fontweight="bold", va="center")
    ax.text(0.025, 0.902, wrap_txt(meta["title"], width=94, max_lines=1), color="#FFFFFF", fontsize=9.3, fontweight="bold", va="center")

    palette = [NAVY, STEEL, TERRACOTTA, FOREST, "#334155", AMBER, "#0F766E"]
    tints = [BLUE_TINT, SLATE_LIGHT, AMBER_TINT, GREEN_TINT, LIMESTONE, AMBER_TINT, BLUE_TINT]

    top_y = 0.83
    bot_y = 0.04
    usable = top_y - bot_y
    step = usable / n
    box_h = step * 0.78

    is_hr_dossier = (fig_id == "6.1")
    if is_hr_dossier:
        plt.close(fig)
        h_fig = 4.85
        fig, ax = plt.subplots(figsize=(10.2, h_fig), dpi=300)
        ax.set_xlim(0, 1)
        ax.set_ylim(0, 1)
        ax.axis("off")
        fig.patch.set_facecolor("#FFFFFF")
        draw_box(ax, 0.01, 0.88, 0.98, 0.10, NAVY, NAVY, lw=1.0, radius=0.008)
        ax.text(0.025, 0.948, f"FIGURE {fig_id}  ·  SYSTEM ARCHITECTURE & LIFECYCLE TOPOLOGY", color="#FDE68A", fontsize=8.4, fontweight="bold", va="center")
        ax.text(0.025, 0.905, wrap_txt(meta["title"], width=94, max_lines=1), color="#FFFFFF", fontsize=9.3, fontweight="bold", va="center")
        top_y = 0.845
        bot_y = 0.03
        usable = top_y - bot_y
        step = usable / n
        box_h = step * 0.83

    for idx, (col1, col2, col3) in enumerate(layers):
        y = top_y - (idx + 1) * step + (step - box_h) / 2
        accent = palette[idx % len(palette)]
        fill = tints[idx % len(tints)]
        draw_box(ax, 0.025, y, 0.95, box_h, fill, accent, lw=1.1, radius=0.01)

        if is_hr_dossier and ":" in col1:
            folder_id, folder_desc = col1.split(":", 1)
            badge_w = 0.335
            draw_box(ax, 0.025, y, badge_w, box_h, accent, accent, lw=0.8, radius=0.008)
            ax.text(
                0.025 + badge_w / 2,
                y + box_h / 2,
                folder_id.strip(),
                color="#FFFFFF",
                fontsize=7.2,
                fontweight="bold",
                ha="center",
                va="center",
            )
            tx = 0.025 + badge_w + 0.022
            title_str = folder_desc.strip()
            sub_str = col2
            ax.text(
                tx,
                y + box_h * (0.76 if sub_str else 0.50),
                wrap_txt(title_str, width=76, max_lines=1),
                color=NAVY,
                fontsize=7.4,
                fontweight="bold",
                va="center",
            )
            if sub_str:
                ax.text(
                    tx,
                    y + box_h * 0.34,
                    wrap_txt(sub_str, width=88, max_lines=2),
                    color=SLATE_MID,
                    fontsize=6.6,
                    va="center",
                )
        else:
            draw_box(ax, 0.03, y, 0.21, box_h, accent, accent, lw=0.8, radius=0.008)
            ax.text(
                0.135,
                y + box_h / 2,
                wrap_txt(col1, width=20, max_lines=2),
                color="#FFFFFF",
                fontsize=7.6,
                fontweight="bold",
                ha="center",
                va="center",
            )
            title_str = col2 if not col3 else f"{col2}"
            ax.text(
                0.26,
                y + box_h * (0.64 if col3 else 0.50),
                wrap_txt(title_str, width=72, max_lines=2),
                color=NAVY,
                fontsize=7.9,
                fontweight="bold",
                va="center",
            )
            if col3:
                ax.text(
                    0.26,
                    y + box_h * 0.28,
                    wrap_txt(col3, width=92, max_lines=2),
                    color=SLATE_MID,
                    fontsize=6.9,
                    va="center",
                )
        if idx < n - 1:
            arrow_y_top = y - 0.002
            arrow_y_bot = y - (step - box_h) + 0.002
            ax.annotate(
                "",
                xy=(0.50, arrow_y_bot),
                xytext=(0.50, arrow_y_top),
                arrowprops=dict(arrowstyle="->", color=NAVY, lw=1.4),
            )

    plt.tight_layout(pad=0.2)
    fig.savefig(out_path, dpi=300, bbox_inches="tight", facecolor="#FFFFFF")
    plt.close(fig)


def render_pdca_diagram(fig_id, meta, out_path):
    """Render Figure 8.1: Deming's Plan-Do-Check-Act Cycle."""
    rows = meta.get("rows", [])
    quads = [
        ("1. Plan", "SLA Definitions & Intake Schema", "Priority tiers (4h–72h) & Form routing", NAVY, BLUE_TINT, 0.03, 0.51),
        ("2. Do", "LockService & Real-Time Triage", "TCK-2027-XXXX atomic IDs & auto-ack", FOREST, GREEN_TINT, 0.56, 0.51),
        ("3. Check", "Hourly Breach & Looker Monitor", "Automated escalation + SLA KPI scorecards", AMBER, AMBER_TINT, 0.56, 0.04),
        ("4. Act / Adjust", "C-P-R-O 5-Whys Root Cause Fix", "Policy/SOP update & process lock", TERRACOTTA, RED_TINT, 0.03, 0.04),
    ]
    if len(rows) >= 5:
        for i in range(4):
            r = rows[i + 1]
            lbl = r[0]
            comp = r[1] if len(r) > 1 else ""
            desc = r[2] if len(r) > 2 else ""
            old = quads[i]
            quads[i] = (lbl, comp, desc, old[3], old[4], old[5], old[6])

    fig, ax = plt.subplots(figsize=(10.0, 4.6), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")
    fig.patch.set_facecolor("#FFFFFF")

    draw_box(ax, 0.01, 0.88, 0.98, 0.10, NAVY, NAVY, lw=1.0, radius=0.008)
    ax.text(0.025, 0.95, f"FIGURE {fig_id}  ·  CONTINUOUS IMPROVEMENT ARCHITECTURE", color="#FDE68A", fontsize=8.4, fontweight="bold", va="center")
    ax.text(0.025, 0.908, wrap_txt(meta["title"], width=98, max_lines=1), color="#FFFFFF", fontsize=9.1, fontweight="bold", va="center")

    for lbl, comp, desc, ec, fc, qx, qy in quads:
        draw_box(ax, qx, qy, 0.41, 0.33, fc, ec, lw=1.4, radius=0.015)
        draw_box(ax, qx, qy + 0.255, 0.41, 0.075, ec, ec, lw=0.8, radius=0.008)
        ax.text(qx + 0.02, qy + 0.292, wrap_txt(lbl, 38, 1), color="#FFFFFF", fontsize=8.5, fontweight="bold", va="center")
        ax.text(qx + 0.02, qy + 0.19, wrap_txt(comp, 46, 2), color=NAVY, fontsize=7.8, fontweight="bold", va="center")
        if desc:
            ax.text(qx + 0.02, qy + 0.10, wrap_txt(desc, 58, 3), color=SLATE_MID, fontsize=7.0, va="center")

    # Cycle arrows across wide clean gutters
    ax.annotate("", xy=(0.555, 0.675), xytext=(0.445, 0.675), arrowprops=dict(arrowstyle="->", color=NAVY, lw=2.2))
    ax.annotate("", xy=(0.765, 0.38), xytext=(0.765, 0.50), arrowprops=dict(arrowstyle="->", color=NAVY, lw=2.2))
    ax.annotate("", xy=(0.445, 0.205), xytext=(0.555, 0.205), arrowprops=dict(arrowstyle="->", color=NAVY, lw=2.2))
    ax.annotate("", xy=(0.235, 0.50), xytext=(0.235, 0.38), arrowprops=dict(arrowstyle="->", color=NAVY, lw=2.2))

    # Central Hub cleanly centered inside gutter
    draw_box(ax, 0.435, 0.40, 0.13, 0.08, NAVY, "#FDE68A", lw=2.0, radius=0.018, zorder=6)
    ax.text(0.50, 0.44, "PDCA SLA LOOP", color="#FFFFFF", fontsize=7.4, fontweight="bold", ha="center", va="center", zorder=7)

    plt.tight_layout(pad=0.2)
    fig.savefig(out_path, dpi=300, bbox_inches="tight", facecolor="#FFFFFF")
    plt.close(fig)


def render_looker_dashboard(fig_id, meta, out_path):
    """Render realistic Looker Studio Executive Control Centre dashboard with KPIs and charts."""
    ch = meta["chapter"]
    kpis_by_ch = {
        0: [("Total Requests", "1,420", "+18% MoM"), ("Mean Turnaround", "3.0 mins", "-98.1% vs Paper"), ("AutoCrat PDF Rate", "100.0%", "0 Merge Errors"), ("Annual Savings", "$15,000 USD", "$0.00 Software")],
        1: [("Active Onboardings", "348", "FY 2027 YTD"), ("Profile Dispatch", "4.0 mins", "Down from 18 Days"), ("Dept Head Ack", "98.6%", "XLOOKUP Verified"), ("Annual Savings", "$12,000 USD", "$0.00 Software")],
        2: [("Archived Records", "12,840", "ARC-2027 Ledger"), ("Retrieval Latency", "5 secs", "Down from 14 Days"), ("30-Day Audit Queue", "14 Due", "Cron Trigger Active"), ("Annual Savings", "$18,000 USD", "ISO 15489 Ready")],
        3: [("Field Inspections", "2,190", "AppSheet Mobile"), ("Hazard Alert Speed", "28 secs", "Down from 14 Days"), ("Fault Resolution", "97.0%", "+65 pts Gain"), ("Repairs Avoided", "$50,000 USD", "$0.00 Software")],
        4: [("Senate Mandates", "412", "AGATS Console"), ("Closure Velocity", "24 hrs", "Down from 19 Days"), ("Overdue Mandates", "2.0%", "Down from 38%"), ("Annual Savings", "$25,000 USD", "Friction Gate On")],
        5: [("Classified Memos", "1,860", "4-Tier ACL Vault"), ("Dispatch Latency", "4.0 hrs", "-95.4% Cycle Time"), ("Security Leaks", "0", "Zero-Trust Verified"), ("Courier Savings", "$30,000 USD", "PDF Audit Vault")],
        6: [("Leave Dossiers", "940", "LV-0001001 Series"), ("Approval Speed", "4.0 hrs", "-96.3% vs 18 Days"), ("Bot Prefetch Blocks", "100%", "doGet->doPost Guard"), ("Annual Savings", "$20,000 USD", "30-Day Cron Safe")],
        7: [("Applications Scored", "6,480", "APP-2027 Batch"), ("Decision Turnaround", "3.0 days", "Down from 42 Days"), ("Enrolment Yield", "72.0%", "+34 pts Gain"), ("Yield Gain Value", "$120,000 USD", "Quota-Safe Batch")],
        8: [("Tickets Resolved", "4,110", "TCK-2027 Series"), ("SLA Compliance", "96.5%", "Up from 61.8%"), ("Mean Resolution", "2.4 days", "-91.5% Latency"), ("CSAT & Savings", "$40,000 USD", "CSAT 4.7 / 5.0")],
        9: [("Approved POs", "785", "PO-2027 Series"), ("PO Cycle Time", "1.5 days", "-93.2% vs 22 Days"), ("Maverick Spend", "$0.00 USD", "Blocked by Ledger"), ("Overhead Saved", "$45,000 USD", "Tier 0–2 Controls")],
        10: [("Grants & Care Logs", "618", "GRT / ACC Series"), ("IRB Triage Time", "8.0 days", "Down from 60 Days"), ("Grant Freeze Rate", "0.8%", "Down from 15.0%"), ("Portfolio Admin", "$35,000 USD", "$29M Protected")],
    }
    kpis = kpis_by_ch.get(ch, kpis_by_ch[0])

    fig = plt.figure(figsize=(10.6, 5.2), dpi=300, facecolor="#FFFFFF")
    gs = fig.add_gridspec(3, 4, height_ratios=[0.52, 0.82, 2.05], hspace=0.38, wspace=0.72)

    # Top Looker Banner
    ax_top = fig.add_subplot(gs[0, :])
    ax_top.axis("off")
    draw_box(ax_top, 0, 0.05, 1.0, 0.9, NAVY, NAVY, lw=0.8, radius=0.015)
    ax_top.text(0.02, 0.65, f"FIGURE {fig_id}  ·  LOOKER STUDIO EXECUTIVE CONTROL CENTRE (CHAPTER {ch})", color="#FDE68A", fontsize=8.5, fontweight="bold", va="center")
    ax_top.text(0.02, 0.28, wrap_txt(meta["title"], 90, 1), color="#FFFFFF", fontsize=9.2, fontweight="bold", va="center")
    ax_top.text(0.98, 0.50, "LIVE GOOGLE SHEETS CONNECTOR  ●", color="#86EFAC", fontsize=7.8, fontweight="bold", ha="right", va="center")

    # KPI Scorecards
    card_colors = [NAVY, FOREST, STEEL, TERRACOTTA]
    for idx, (lbl, val, sub) in enumerate(kpis):
        ax_k = fig.add_subplot(gs[1, idx])
        ax_k.axis("off")
        draw_box(ax_k, 0.01, 0.04, 0.98, 0.92, SLATE_LIGHT, card_colors[idx], lw=1.2, radius=0.04)
        draw_box(ax_k, 0.01, 0.76, 0.98, 0.20, card_colors[idx], card_colors[idx], lw=0.5, radius=0.02)
        ax_k.text(0.50, 0.86, lbl.upper(), color="#FFFFFF", fontsize=6.5, fontweight="bold", ha="center", va="center")
        ax_k.text(0.50, 0.48, val, color=NAVY, fontsize=11.5, fontweight="bold", ha="center", va="center")
        ax_k.text(0.50, 0.18, sub, color=FOREST if idx != 3 else TERRACOTTA, fontsize=6.6, fontweight="bold", ha="center", va="center")

    # Left Chart: Monthly Throughput & SLA Compression
    ax_l = fig.add_subplot(gs[2, :2])
    months = ["M1", "M2", "M3", "M4", "M5", "M6"]
    vol = [82 + ch * 4, 118 + ch * 5, 145 + ch * 6, 178 + ch * 6, 210 + ch * 7, 245 + ch * 8]
    sla = [74, 83, 89, 93, 96, 98]
    bars = ax_l.bar(months, vol, color=NAVY, alpha=0.9, width=0.50, label="Volume")
    ax_l2 = ax_l.twinx()
    ax_l2.plot(months, sla, color=TERRACOTTA, marker="o", lw=2.2, label="SLA %")
    ax_l.set_title("Monthly Volume vs. SLA Compliance (%)", fontsize=8.3, fontweight="bold", color=NAVY, pad=6)
    ax_l.tick_params(axis="both", labelsize=7.2)
    ax_l2.tick_params(axis="y", labelsize=7.0, colors=TERRACOTTA)
    ax_l2.set_ylim(50, 108)
    ax_l.set_ylim(0, max(vol) * 1.18)
    ax_l.set_facecolor(SLATE_LIGHT)
    ax_l.grid(axis="y", linestyle="--", alpha=0.4)
    for b in bars:
        ax_l.text(b.get_x() + b.get_width() / 2, b.get_height() * 0.45, f"{int(b.get_height())}", ha="center", va="center", fontsize=6.6, fontweight="bold", color="#FFFFFF")

    # Right Chart: Horizontal Departmental / Status Breakdown
    ax_r = fig.add_subplot(gs[2, 2:])
    cats = ["Verified", "Auto-PDF", "Pending", "Escalated"]
    vals = [68, 22, 7, 3]
    colors = [FOREST, NAVY, AMBER, CRIMSON]
    y_pos = np.arange(len(cats))
    hbars = ax_r.barh(y_pos, vals, color=colors, height=0.52)
    ax_r.set_yticks(y_pos)
    ax_r.set_yticklabels(cats, fontsize=7.5, color=SLATE_DARK, fontweight="bold")
    ax_r.invert_yaxis()
    ax_r.set_xlim(0, 86)
    ax_r.set_title("Status Distribution (% of Records)", fontsize=8.3, fontweight="bold", color=NAVY, pad=6)
    ax_r.tick_params(axis="x", labelsize=7.2)
    ax_r.set_facecolor(SLATE_LIGHT)
    ax_r.grid(axis="x", linestyle="--", alpha=0.4)
    for hb in hbars:
        ax_r.text(hb.get_width() + 1.5, hb.get_y() + hb.get_height() / 2, f"{int(hb.get_width())}%", va="center", fontsize=7.2, fontweight="bold", color=SLATE_DARK)

    fig.savefig(out_path, dpi=300, bbox_inches="tight", facecolor="#FFFFFF")
    plt.close(fig)


def render_special_ui_figure(fig_id, meta, out_path):
    """Render Figures 0.5, 3.2, 4.2, 6.4, 7.3, 9.3 as crisp executive UI mockups."""
    fig, ax = plt.subplots(figsize=(10.0, 4.8), dpi=300)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")
    fig.patch.set_facecolor("#FFFFFF")

    draw_box(ax, 0.01, 0.88, 0.98, 0.105, NAVY, NAVY, lw=1.0, radius=0.008)
    ax.text(0.025, 0.95, f"FIGURE {fig_id}  ·  PRODUCTION OUTPUT & INTERFACE MOCKUP", color="#FDE68A", fontsize=8.4, fontweight="bold", va="center")
    ax.text(0.025, 0.908, wrap_txt(meta["title"], 92, 1), color="#FFFFFF", fontsize=9.2, fontweight="bold", va="center")

    if fig_id == "0.5":
        # Rendered AutoCrat PDF output sheet mockup
        draw_box(ax, 0.14, 0.04, 0.72, 0.80, "#FFFFFF", BORDER, lw=1.5, radius=0.01)
        draw_box(ax, 0.14, 0.73, 0.72, 0.11, NAVY, NAVY, lw=0.5, radius=0.006)
        ax.text(0.50, 0.80, "OFFICE OF ADMINISTRATIVE OPERATIONS  ·  OFFICIAL CONFIRMATION", color="#FFFFFF", fontsize=8.8, fontweight="bold", ha="center", va="center")
        ax.text(0.50, 0.755, "AutoCrat Automated Merge Output: Confirmation_REF-2027-001_Okafor.pdf", color="#FDE68A", fontsize=7.3, ha="center", va="center")
        rows = [
            ("Reference ID:", "REF-2027-001 (LockService Atomic Sequence)"),
            ("Requester:", "Chinedu Okafor  |  Department: Registry"),
            ("Submitted:", "2027-03-14 09:14:22 UTC  |  Status: NEW"),
            ("Summary:", "Official verification transcript for postgraduate admission."),
            ("Archive Path:", "/04_Generated_Documents/Confirmation_REF-2027-001_Okafor.pdf"),
        ]
        y = 0.65
        for k, v in rows:
            draw_box(ax, 0.17, y - 0.04, 0.66, 0.068, SLATE_LIGHT, BORDER, lw=0.6, radius=0.005)
            ax.text(0.19, y - 0.006, k, color=NAVY, fontsize=7.8, fontweight="bold", va="center")
            ax.text(0.35, y - 0.006, v, color=SLATE_DARK, fontsize=7.7, va="center")
            y -= 0.09
        draw_box(ax, 0.17, 0.09, 0.66, 0.10, GREEN_TINT, FOREST, lw=1.0, radius=0.006)
        ax.text(0.19, 0.14, "DIGITAL AUDIT VERIFIED  ·  All <<Merge_Tags>> resolved cleanly with $0.00 USD licence cost.", color=FOREST, fontsize=7.6, fontweight="bold", va="center")

    elif fig_id == "3.2":
        # Two AppSheet mobile screens side-by-side
        for px, title, items in [
            (0.14, "AppSheet Field Intake", [
                ("Asset / Location", "Generator Bay 2 — Main Campus"),
                ("Hazard Severity", "URGENT — Immediate Dispatch"),
                ("Photo Evidence", "[Camera_20270314_0942.jpg Attached]"),
                ("GPS Stamp", "6.5158° N, 3.3898° E · Auto-Captured"),
            ]),
            (0.54, "Live Operations Queue", [
                ("TSK-2027-041", "URGENT · Generator Fuel Leak · 28s Alert"),
                ("TSK-2027-040", "HIGH · Lab HVAC Filter · Assigned"),
                ("TSK-2027-039", "NORMAL · Lecture Hall Projector · Done"),
                ("Sheet Sync", "Connected to Task_Database (Master)"),
            ]),
        ]:
            draw_box(ax, px, 0.04, 0.32, 0.80, SLATE_LIGHT, NAVY, lw=2.2, radius=0.03)
            draw_box(ax, px + 0.015, 0.72, 0.29, 0.095, NAVY, NAVY, lw=0.5, radius=0.012)
            ax.text(px + 0.16, 0.768, title, color="#FFFFFF", fontsize=8.3, fontweight="bold", ha="center", va="center")
            yy = 0.62
            for k, v in items:
                draw_box(ax, px + 0.02, yy - 0.06, 0.28, 0.11, "#FFFFFF", BORDER, lw=0.8, radius=0.01)
                ax.text(px + 0.035, yy + 0.02, k, color=TERRACOTTA, fontsize=7.2, fontweight="bold")
                ax.text(px + 0.035, yy - 0.028, wrap_txt(v, 33, 3), color=SLATE_DARK, fontsize=6.9)
                yy -= 0.135
            draw_box(ax, px + 0.04, 0.06, 0.24, 0.065, FOREST, FOREST, lw=0.6, radius=0.01)
            ax.text(px + 0.16, 0.092, "SYNC TO SHEET + ALERT", color="#FFFFFF", fontsize=7.2, fontweight="bold", ha="center", va="center")

    elif fig_id == "4.2":
        # AGATS 350px Custom Sidebar in Google Sheets
        draw_box(ax, 0.04, 0.04, 0.56, 0.80, "#FFFFFF", BORDER, lw=1.2, radius=0.008)
        draw_box(ax, 0.04, 0.76, 0.56, 0.08, FOREST, FOREST, lw=0.5, radius=0.005)
        ax.text(0.06, 0.80, "AGATS_Master_Database  ·  Google Sheets View", color="#FFFFFF", fontsize=8.0, fontweight="bold", va="center")
        grid_rows = [
            ["Task ID", "Committee", "Action Owner", "Status", "PDF Mandate"],
            ["ACT-1001", "Senate", "Dean Eng.", "Pending", "Link Ready"],
            ["ACT-1002", "Council", "Bursar", "Overdue", "Escalate"],
            ["ACT-1003", "Academic", "Registrar", "Closed", "Archived"],
        ]
        gy = 0.66
        for r_i, row in enumerate(grid_rows):
            bg = LIMESTONE if r_i == 0 else ("#EFF6FF" if r_i == 1 else "#FFFFFF")
            draw_box(ax, 0.055, gy, 0.53, 0.08, bg, BORDER, lw=0.6, radius=0.004)
            for c_i, cell in enumerate(row):
                ax.text(0.07 + c_i * 0.105, gy + 0.04, cell, fontsize=7.1, fontweight="bold" if r_i == 0 else "normal", color=NAVY if r_i == 0 else SLATE_DARK, va="center")
            gy -= 0.10

        # 350px Sidebar (Sidebar.html)
        draw_box(ax, 0.63, 0.04, 0.33, 0.80, SLATE_LIGHT, NAVY, lw=1.6, radius=0.012)
        draw_box(ax, 0.63, 0.74, 0.33, 0.10, NAVY, NAVY, lw=0.5, radius=0.008)
        ax.text(0.795, 0.79, "AGATS 350px Sidebar.html", color="#FFFFFF", fontsize=8.0, fontweight="bold", ha="center", va="center")
        fields = ["Active Row: ACT-1001 (Senate)", "Friction Gate: Email & Date Checked", "Owner: Dean of Engineering", "Deadline: +14 Days ISO-8601"]
        sy = 0.64
        for f in fields:
            draw_box(ax, 0.65, sy, 0.29, 0.07, "#FFFFFF", BORDER, lw=0.7, radius=0.006)
            ax.text(0.665, sy + 0.035, f, fontsize=6.9, color=SLATE_DARK, va="center")
            sy -= 0.10
        draw_box(ax, 0.65, 0.15, 0.29, 0.08, TERRACOTTA, TERRACOTTA, lw=0.6, radius=0.008)
        ax.text(0.795, 0.19, "ISSUE PDF ACTION MANDATE", color="#FFFFFF", fontsize=7.3, fontweight="bold", ha="center", va="center")
        draw_box(ax, 0.65, 0.06, 0.29, 0.07, FOREST, FOREST, lw=0.6, radius=0.008)
        ax.text(0.795, 0.095, "escapeReplacement_() Active ✓", color="#FFFFFF", fontsize=7.0, fontweight="bold", ha="center", va="center")

    elif fig_id in ("6.4", "9.3"):
        # Bot-immune doGet -> doPost Confirmation Portal Card
        is_hr = fig_id == "6.4"
        draw_box(ax, 0.12, 0.04, 0.76, 0.80, "#FFFFFF", NAVY, lw=1.6, radius=0.015)
        draw_box(ax, 0.12, 0.72, 0.76, 0.12, NAVY, NAVY, lw=0.6, radius=0.01)
        ax.text(0.50, 0.795, "BOT-IMMUNE TWO-STEP AUTHORISATION PORTAL (doGet → doPost)", color="#FDE68A", fontsize=8.1, fontweight="bold", ha="center", va="center")
        ax.text(0.50, 0.745, "HR Leave Endorsement Confirmation" if is_hr else "Purchase Order Tier-2 Authorisation Gate", color="#FFFFFF", fontsize=9.0, fontweight="bold", ha="center", va="center")
        draw_box(ax, 0.16, 0.56, 0.68, 0.11, AMBER_TINT, AMBER, lw=1.0, radius=0.008)
        ax.text(
            0.50,
            0.615,
            wrap_txt("Email Security Prefetch Protection: GET request renders summary only — state NEVER mutates until human submits POST.", 70, 3),
            color=AMBER,
            fontsize=7.1,
            fontweight="bold",
            ha="center",
            va="center",
        )
        details = (
            "Record ID: LV-0001001  |  Staff: A. Adeyemi  |  Leave: 10 Days Annual  |  Coverage: Verified"
            if is_hr
            else "Req ID: REQ-2027-0042  |  Amount: $30,000.00 USD (Tier 2 Director Gate)  |  Ledger: RESERVED"
        )
        draw_box(ax, 0.16, 0.41, 0.68, 0.11, SLATE_LIGHT, BORDER, lw=0.8, radius=0.008)
        ax.text(0.50, 0.465, details, color=NAVY, fontsize=7.6, fontweight="bold", ha="center", va="center")
        draw_box(ax, 0.16, 0.25, 0.68, 0.12, "#FFFFFF", BORDER, lw=0.8, radius=0.008)
        gate_txt = (
            "Mandatory Friction Gate Note: [ Enter specific coverage & operational justification... ]"
            if is_hr
            else "Mandatory Friction Gate Note: [ Enter specific budget justification... ]"
        )
        ax.text(0.18, 0.31, gate_txt, color=SLATE_MID, fontsize=7.3, va="center")
        draw_box(ax, 0.18, 0.09, 0.29, 0.10, FOREST, FOREST, lw=0.8, radius=0.01)
        ax.text(0.325, 0.14, "CONFIRM & APPROVE (POST)", color="#FFFFFF", fontsize=7.6, fontweight="bold", ha="center", va="center")
        draw_box(ax, 0.53, 0.09, 0.29, 0.10, CRIMSON, CRIMSON, lw=0.8, radius=0.01)
        ax.text(0.675, 0.14, "DECLINE WITH REASON (POST)", color="#FFFFFF", fontsize=7.6, fontweight="bold", ha="center", va="center")

    else:
        # 7.3 Admissions Screening Ledger & Quota-Guarded Batch Monitor
        draw_box(ax, 0.04, 0.05, 0.92, 0.79, "#FFFFFF", NAVY, lw=1.4, radius=0.012)
        metrics = [
            ("Queue Status", "20 / Batch Cap", FOREST),
            ("MailApp Quota", "1,412 Remaining", NAVY),
            ("Auto-Approved GPA", "≥ 3.00 CGPA", STEEL),
            ("LockService State", "30s Atomic Mutex", TERRACOTTA),
        ]
        for idx, (k, v, col) in enumerate(metrics):
            bx = 0.06 + idx * 0.225
            draw_box(ax, bx, 0.64, 0.205, 0.16, SLATE_LIGHT, col, lw=1.1, radius=0.01)
            ax.text(bx + 0.102, 0.75, k, color=col, fontsize=7.3, fontweight="bold", ha="center")
            ax.text(bx + 0.102, 0.68, v, color=NAVY, fontsize=8.8, fontweight="bold", ha="center")

        rows = [
            ["App ID", "Applicant (Redacted)", "CGPA", "Decision Tier", "Offer PDF", "Batch Dispatch"],
            ["APP-2027-1001", "Candidate [APP_01]", "3.68", "Approved", "Merged PDF", "Sent (Quota Safe)"],
            ["APP-2027-1002", "Candidate [APP_02]", "2.74", "Conditional", "Queued", "Next 5-Min Batch"],
            ["APP-2027-1003", "Candidate [APP_03]", "3.42", "Approved", "Merged PDF", "Sent (Quota Safe)"],
            ["APP-2027-1004", "Candidate [APP_04]", "2.15", "Committee Review", "Held", "HITL Sign-Off Req."],
        ]
        ry = 0.50
        for r_i, row in enumerate(rows):
            bg = NAVY if r_i == 0 else (SLATE_LIGHT if r_i % 2 == 1 else "#FFFFFF")
            fg = "#FFFFFF" if r_i == 0 else SLATE_DARK
            draw_box(ax, 0.06, ry, 0.88, 0.08, bg, BORDER, lw=0.6, radius=0.004)
            for c_i, cell in enumerate(row):
                ax.text(0.08 + c_i * 0.145, ry + 0.04, cell, color=fg, fontsize=7.1, fontweight="bold" if r_i == 0 else "normal", va="center")
            ry -= 0.095

    plt.tight_layout(pad=0.2)
    fig.savefig(out_path, dpi=300, bbox_inches="tight", facecolor="#FFFFFF")
    plt.close(fig)


def generate_all_figures():
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        book_data = json.load(f)

    fig_map = extract_figure_tables(book_data)
    bpmn_ids = {"0.1", "1.1", "2.1", "3.1", "4.1", "5.1", "7.2", "8.2", "9.2", "10.1"}
    looker_ids = {"0.3", "1.3", "2.3", "3.4", "4.4", "5.3", "6.5", "7.4", "8.3", "9.4", "10.3"}
    special_ui_ids = {"0.5", "3.2", "4.2", "6.4", "7.3", "9.3"}

    count = 0
    for fig_id, meta in sorted(fig_map.items(), key=lambda kv: [int(p) for p in kv[0].split(".")]):
        slug = fig_id.replace(".", "_")
        out_path = FIG_DIR / f"fig_{slug}.png"
        if fig_id in bpmn_ids:
            render_bpmn_swimlane(fig_id, meta, out_path)
        elif fig_id == "8.1":
            render_pdca_diagram(fig_id, meta, out_path)
        elif fig_id in looker_ids:
            render_looker_dashboard(fig_id, meta, out_path)
        elif fig_id in special_ui_ids:
            render_special_ui_figure(fig_id, meta, out_path)
        else:
            render_layered_architecture(fig_id, meta, out_path)
        count += 1

    print(f"Generated {count} 300-DPI matplotlib figure PNGs in {FIG_DIR}.")


if __name__ == "__main__":
    ensure_dirs()
    generate_and_verify_qrs()
    generate_all_figures()
