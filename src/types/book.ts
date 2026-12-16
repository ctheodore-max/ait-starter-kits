export type PartNumber = 1 | 2;

export interface MetricComparison {
  metric: string;
  baselineManual: string;
  postAitAutomated: string;
  impactDelta: string;
}

export interface SheetTabSchema {
  tabName: string;
  purpose: string;
  columns: {
    col: string;
    header: string;
    typeAndValidation: string;
  }[];
}

export interface BuildLabSubsection {
  code: string; // 'A' through 'R'
  title: string;
  summary: string;
  instructions: string[];
}

export interface AiPromptSpec {
  id: string;
  title: string;
  framework: 'R-T-C-O' | 'C-P-R-O' | 'R.O.C.E.';
  useCase: string;
  redactionTargets: string[];
  promptText: string;
}

export interface PrivacyShieldGate {
  gateNumber: 1 | 2 | 3 | 4;
  gateName: string;
  protocolAction: string;
  chapterExample: string;
}

export interface ReferenceItem {
  citation: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface ChapterData {
  id: string; // 'ch00'..'ch10'
  chapterNumber: number; // 0..10
  part: PartNumber; // 1 for Ch 0-5, 2 for Ch 6-10
  title: string;
  subtitle: string;
  bookPages: string;
  pdfPages: string;
  sectorDomain: string;
  caseStudyOrg: string;
  isoStandards: string[];
  maturityTarget: string;
  starterKitFolder: string; // e.g., 'Ch00_Registry_Requests'
  driveRootFolder: string; // e.g., '/AIT_Registry_Requests_System/'
  workbookName: string;
  sheetSchemas: SheetTabSchema[];
  docTemplateName: string;
  docTemplateContent: string;
  scriptFilename: string;
  scriptDescription: string;
  scriptCode: string;
  triggerType: string;
  idFormat: string;
  learningObjectives: string[];
  introduction: string[];
  conceptualFoundations: {
    heading: string;
    points: string[];
  }[];
  manualVsDigital: {
    bottleneck: string;
    manualFailure: string;
    aitSolution: string;
  }[];
  roiMetrics: MetricComparison[];
  annualSavingsHeadline: string;
  buildLabSubsections: BuildLabSubsection[];
  aiPrompts: AiPromptSpec[];
  privacyShield: PrivacyShieldGate[];
  capstoneChallenge: string;
  exercises: string[];
  maturityBenchmark: {
    level: string;
    descriptor: string;
  }[];
  keyTakeaways: string[];
  references: ReferenceItem[];
  glossary: GlossaryItem[];
}

export interface CurrencyPreset {
  id: string;
  countryOrRegion: string;
  currencyCode: string;
  currencySymbol: string;
  localeString: string;
  statutoryFramework: string;
  sampleThreshold: string;
}

export interface StarterKitFile {
  relativePath: string; // e.g. 'Ch00_Registry_Requests/generateReferenceID.gs'
  chapterNumber: number | null; // null for root files
  category: 'script' | 'template' | 'schema' | 'prompt' | 'guide';
  filename: string;
  content: string;
}

export interface CalibrationConfig {
  organisationName: string;
  adminEmail: string;
  currencyCode: string;
  currencySymbol: string;
  localeString: string;
  yearPrefix: string;
}

export interface ImplementationStep {
  id: string;
  phase: string;
  stepNumber: string;
  title: string;
  criticalRule: string;
  description: string;
  checklistItems: string[];
  troubleshootingTip: string;
  beginnerWhyItMatters?: string;
  estimatedMinutes?: string;
  whatSuccessLooksLike?: string;
}

export interface ExecutiveFlowNode {
  step: number;
  stageLabel: string; // e.g., 'Trigger', 'Automated Logic', 'Document Output', 'Governance Guard'
  plainEnglishTitle: string;
  executiveSummary: string;
}

export interface ChapterBestsellerEnhancement {
  chapterNumber: number;
  openingStoryHook: string;
  bestsellerGoldenRule: string;
  quickWinChallenge: string;
  timeSavedMetric: string;
  beforeSnapshot: string[];
  afterSnapshot: string[];
  complianceTrapTitle: string;
  complianceTrapDetail: string;
  complianceTrapFix: string;
  executiveFlowchart: ExecutiveFlowNode[];
  starterKitDirectUrl: string;
}

export interface ReaderUnlockedPayload {
  chapterNumber: number;
  part: PartNumber;
  title: string;
  subtitle: string;
  sectorDomain: string;
  caseStudyOrg: string;
  idFormat: string;
  triggerType: string;
  driveRootFolder: string;
  workbookName: string;
  docTemplateName: string;
  starterKitFolder: string;
  scriptFilename: string;
  files: StarterKitFile[];
  enhancement: Omit<ChapterBestsellerEnhancement, 'starterKitDirectUrl'> | null;
  currencyPresets: CurrencyPreset[];
  beginnerSteps: ImplementationStep[];
}

export interface BeginnerQuickConcept {
  label: string;
  plainEnglish: string;
  timeRequired: string;
}

export interface BookMetadataSummary {
  seriesTitle?: string;
  title: string;
  subtitle: string;
  author: string;
  edition: string;
  publisher: string;
  totalBookPages: string;
  canonicalPortalUrl: string;
  qrPayload: string;
  roiBenchmarkNote: string;
  publisherPromise: string;
  manifestoQuotes: string[];
  formalDefinition: string;
  fiveCoreCapabilities: string[];
}

export interface AuthorWorkspacePayload {
  chapters: ChapterData[];
  enhancements: Record<number, ChapterBestsellerEnhancement>;
  beginnerQuickConcepts: BeginnerQuickConcept[];
  bookMetadata: BookMetadataSummary;
  currencyPresets: CurrencyPreset[];
  implementationSteps: ImplementationStep[];
  starterKitFiles: StarterKitFile[];
  tables: {
    fm0: { bottleneck: string; chapter: string; systemBuilt: string; timeToDeploy: string }[];
    fm0a: { chapter: string; caseInstitution: string; baseline: string; afterAit: string; savings: string }[];
    fm2: { group: string; number: string; pillar: string; focus: string }[];
    fm3: { level: string; characteristics: string; controlPosture: string }[];
    fm5: { folder: string; chapter: string; script: string; template: string; sheet: string; idFormat: string }[];
    bm1: { chapter: string; script: string; trigger: string; sequenceKey: string }[];
    bm2: { framework: string; expansion: string; chapters: string; focus: string }[];
    bm3: { standard: string; domain: string; chapters: string; control: string }[];
    bm5: { safeguard: string; failurePrevented: string }[];
  };
  chapterTokens: Record<number, string>;
  hasSigningSecret: boolean;
}

