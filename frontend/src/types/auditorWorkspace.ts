// Auditor Workspace Types

export type WorkspaceView = 'excel' | 'analysis' | 'sampling' | 'testing';
export type SampleMethod = 'random' | 'systematic' | 'stratified' | 'monetary-unit';
export type TestType = 'control' | 'substantive' | 'analytical';

// Excel Integration
export interface ExcelFile {
  id: string;
  name: string;
  path: string;
  size: number;
  sheets: ExcelSheet[];
  version: number;
  createdAt: Date;
  modifiedAt: Date;
  modifiedBy: string;
  isLocked: boolean;
}

export interface ExcelSheet {
  id: string;
  name: string;
  rowCount: number;
  columnCount: number;
  data: CellData[][];
  formulas: FormulaInfo[];
  charts: ChartInfo[];
}

export interface CellData {
  value: any;
  formula?: string;
  format?: string;
  style?: CellStyle;
  comment?: string;
  validation?: CellValidation;
}

export interface CellStyle {
  bold?: boolean;
  italic?: boolean;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number;
  alignment?: 'left' | 'center' | 'right';
}

export interface CellValidation {
  type: 'list' | 'number' | 'date' | 'custom';
  criteria: any;
  errorMessage?: string;
}

export interface FormulaInfo {
  cell: string;
  formula: string;
  result: any;
  dependencies: string[];
}

export interface ChartInfo {
  id: string;
  type: 'line' | 'bar' | 'pie' | 'scatter';
  title: string;
  dataRange: string;
  position: { x: number; y: number };
}

export interface AuditFormula {
  id: string;
  name: string;
  category: 'financial-ratios' | 'statistical' | 'audit-specific' | 'custom';
  formula: string;
  description: string;
  parameters: FormulaParameter[];
  example: string;
}

export interface FormulaParameter {
  name: string;
  type: 'number' | 'range' | 'text';
  description: string;
  required: boolean;
  defaultValue?: any;
}

export interface ExcelTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  previewUrl?: string;
  sheets: ExcelSheet[];
  auditArea: string;
}

export interface VersionHistory {
  version: number;
  modifiedAt: Date;
  modifiedBy: string;
  changes: string[];
  comment?: string;
}

// Document Analysis
export interface DocumentComparison {
  id: string;
  document1: ComparisonDocument;
  document2: ComparisonDocument;
  differences: Difference[];
  similarityScore: number;
  comparedAt: Date;
}

export interface ComparisonDocument {
  id: string;
  name: string;
  period: string;
  data: any;
}

export interface Difference {
  field: string;
  value1: any;
  value2: any;
  variance: number;
  variancePercent: number;
  isMaterial: boolean;
  explanation?: string;
}

export interface RatioAnalysis {
  ratioName: string;
  currentYear: number;
  priorYear: number;
  change: number;
  changePercent: number;
  industryBenchmark?: number;
  interpretation: string;
  isFavorable: boolean;
}

export interface TrendAnalysis {
  metric: string;
  periods: string[];
  values: number[];
  trend: 'increasing' | 'decreasing' | 'stable' | 'volatile';
  trendLine: number[];
  prediction?: number;
  confidence?: number;
}

export interface AnomalyDetection {
  field: string;
  value: any;
  expectedRange: { min: number; max: number };
  deviation: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  explanation: string;
  suggestedAction: string;
}

export interface AutoComment {
  id: string;
  context: string;
  comment: string;
  references: string[];
  confidence: number;
  createdAt: Date;
}

// Sampling Module
export interface SampleCalculation {
  populationSize: number;
  confidenceLevel: number;
  expectedError: number;
  tolerableError: number;
  sampleSize: number;
  method: SampleMethod;
  calculatedAt: Date;
}

export interface SampleSelection {
  id: string;
  populationId: string;
  method: SampleMethod;
  sampleSize: number;
  selectedItems: SampleItem[];
  selectionCriteria: string;
  randomSeed?: number;
  stratificationKey?: string;
}

export interface SampleItem {
  id: string;
  originalIndex: number;
  value: any;
  stratum?: string;
  selected: boolean;
  tested: boolean;
  result?: 'pass' | 'fail' | 'exception';
  notes?: string;
}

export interface StratifiedSampling {
  strata: Stratum[];
  totalSampleSize: number;
  allocationMethod: 'proportional' | 'optimal' | 'manual';
}

export interface Stratum {
  name: string;
  populationSize: number;
  populationValue: number;
  sampleSize: number;
  items: any[];
}

export interface MonetaryUnitSampling {
  populationValue: number;
  samplingInterval: number;
  sampleSize: number;
  selectedItems: MUSItem[];
  tolerableMisstatement: number;
}

export interface MUSItem {
  id: string;
  cumulativeValue: number;
  bookValue: number;
  auditValue?: number;
  difference?: number;
}

export interface SampleDocumentation {
  objective: string;
  population: string;
  method: SampleMethod;
  justification: string;
  calculation: SampleCalculation;
  selection: SampleSelection;
  results: SampleResult;
  conclusion: string;
}

export interface SampleResult {
  itemsTested: number;
  errorCount: number;
  errorValue: number;
  projectedError: number;
  conclusion: string;
}

// Testing Workbench
export interface AuditTest {
  id: string;
  name: string;
  type: TestType;
  objective: string;
  procedure: string;
  auditArea: string;
  assignedTo?: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'reviewed';
  priority: 'low' | 'medium' | 'high';
  dueDate: Date;
  completedAt?: Date;
  evidenceLinks: string[];
  exceptions: TestException[];
  conclusion?: string;
  reviewNotes?: string;
}

export interface TestOfControl {
  controlId: string;
  controlDescription: string;
  controlObjective: string;
  testDescription: string;
  sampleSize: number;
  deviations: number;
  deviationRate: number;
  conclusion: string;
  reliability: 'high' | 'moderate' | 'low';
}

export interface SubstantiveTest {
  accountBalance: string;
  assertion: 'existence' | 'completeness' | 'accuracy' | 'valuation' | 'rights' | 'presentation';
  testProcedure: string;
  populationValue: number;
  testedValue: number;
  differences: number;
  materialityThreshold: number;
  conclusion: string;
}

export interface TestException {
  id: string;
  testId: string;
  description: string;
  impact: 'low' | 'medium' | 'high' | 'material';
  rootCause?: string;
  managementResponse?: string;
  followUpRequired: boolean;
  followUpAction?: string;
  status: 'open' | 'in-progress' | 'resolved' | 'accepted';
  identifiedAt: Date;
  resolvedAt?: Date;
}

export interface EvidenceLink {
  id: string;
  testId: string;
  documentId: string;
  documentName: string;
  description: string;
  linkType: 'source' | 'supporting' | 'corroborating';
  pageNumber?: number;
  relevance: string;
}

export interface WorkpaperReference {
  workpaperId: string;
  section: string;
  pageNumber: number;
  description: string;
  linkedTests: string[];
}

export interface TestTemplate {
  id: string;
  name: string;
  type: TestType;
  category: string;
  description: string;
  procedure: string;
  sampleProcedure?: string;
  commonExceptions: string[];
}

// Workspace Configuration
export interface WorkspaceConfig {
  userId: string;
  preferences: WorkspacePreferences;
  recentFiles: string[];
  favoriteTemplates: string[];
  savedFormulas: AuditFormula[];
}

export interface WorkspacePreferences {
  defaultView: WorkspaceView;
  autoSave: boolean;
  autoSaveInterval: number;
  showGridLines: boolean;
  showFormulas: boolean;
  enableCollaboration: boolean;
  notificationSettings: NotificationSettings;
}

export interface NotificationSettings {
  emailOnCompletion: boolean;
  emailOnException: boolean;
  desktopNotifications: boolean;
}
