export type CompetencyLevel = 1 | 2 | 3 | 4 | number;

export interface Competency {
  id: string;
  name: string;
  category: 'Domain' | 'Functional' | 'Behavioral';
  description: string;
  currentLevel: CompetencyLevel;
  requiredLevel: CompetencyLevel;
  isVerified: boolean;
  verifiedAt?: string;
  badgeCode?: string;
  lastPracticedDaysAgo: number;
  lastDemonstrated?: string;
  recommendedReinforcement?: string;
  nextSuggestedReviewDate?: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Rarely';
  decayRisk: 'Critical' | 'High' | 'Medium' | 'Moderate' | 'Low' | 'Safe';
  iGotCourseUrl?: string;
  iGotCourseTitle?: string;
}

export interface OfficerProfile {
  id: string;
  name: string;
  designation: string;
  cadre: 'SSS' | 'ISS' | 'DES' | 'NSSTA';
  division: string;
  location: string;
  avatarUrl?: string;
  employeeId: string;
  iGotId: string;
  competencyScore: number; // 0-100
  verifiedBadgesCount: number;
  competencies: Competency[];
}

export interface TrainingDocument {
  id: string;
  title: string;
  category: string;
  version: string;
  publishedYear: string;
  summary: string;
  excerpt: string;
  keyTopics: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  citation: string;
  explanation: string;
  bloomsLevel: 'Remember' | 'Understand' | 'Apply' | 'Analyze' | 'Evaluate';
  confidenceScore: number;
}

export interface PracticalTask {
  id: string;
  title: string;
  competencyId: string;
  competencyName: string;
  targetLevel: CompetencyLevel;
  scenario: string;
  datasetSummary: string;
  sampleInput: string;
  submissionPlaceholder: string;
  rubric: string[];
  timeEstimate: string;
  isCompleted?: boolean;
  evaluation?: TaskEvaluation;
}

export interface TaskEvaluation {
  overallScore: number;
  competencyLevelAwarded: string;
  competencyLevelNumeric: CompetencyLevel;
  isPassed: boolean;
  status: 'VERIFIED' | 'NEEDS_REVISION';
  criteriaScores: {
    criterion: string;
    score: number;
    maxScore: number;
    comment: string;
  }[];
  strengths: string[];
  areasForImprovement: string[];
  verifierSummary: string;
  badgeAwarded?: {
    title: string;
    issuer: string;
    code: string;
    verifiedAt: string;
  };
}

export interface FutureSkill {
  id: string;
  skillName: string;
  domain: string;
  relevanceScore: number;
  horizon: string;
  description: string;
  iGOTModuleAvailable: boolean;
  suggestedPreparation: string;
}

export interface CadreHeatmapRegion {
  regionName: string;
  zone: 'North' | 'South' | 'East' | 'West' | 'North-East';
  officersCount: number;
  avgCompetencyScore: number;
  topGapCompetency: string;
  verifiedRate: number; // percentage
}

export interface RegionalGapData {
  regionName: string;
  totalOfficers: number;
  officersWithCriticalGaps: number;
  averageCompetencyScore: number;
  topGapCompetencies: string[];
}

export interface CourseItem {
  id: string;
  title: string;
  provider: 'iGOT Karmayogi' | 'NSSTA Greater Noida' | 'MoSPI Training Division';
  competencyTargeted: string;
  targetLevel: CompetencyLevel;
  durationHours: number;
  format: 'e-Learning' | 'Residential Workshop' | 'Blended' | 'Interactive Simulator';
  enrollmentStatus: 'Enrolled' | 'Not Started' | 'Completed';
  progressPercentage: number;
  mandatoryForCadre: boolean;
  thumbnailBadge: string;
  description: string;
  syllabusHighlights: string[];
  courseUrl: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  type: 'decay_warning' | 'task_approved' | 'new_course' | 'system';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface AuditLogItem {
  id: string;
  officerName: string;
  cadre: string;
  action: string;
  competency: string;
  result: string;
  timestamp: string;
  verifier: string;
}

export type UserRole = 'employee' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  designation?: string;
  cadreNumber?: string;
  department?: string;
  avatarUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CompetencyPriority = 'Critical' | 'High' | 'Medium' | 'Low' | 'None';

export interface UserCompetency {
  id: string;
  userId: string;
  competencyId: string;
  requiredLevel: number;
  currentLevel: number;
  gap: number;
  confidence: number;
  priority: CompetencyPriority;
  lastDemonstrated: string;
  decayRisk: 'Critical' | 'High' | 'Medium' | 'Moderate' | 'Low' | 'Safe';
  evidenceIds: string[];
  // Intelligence metadata for "Why is this a gap?" panel
  departmentPriority?: 'Critical' | 'High' | 'Medium' | 'Low';
  diagnosticScore?: number;
  previousQuizScore?: number;
  practicalTaskScore?: number;
  missingTraining?: string;
  updatedAt?: string;
}

export interface Evidence {
  id: string;
  competencyId: string;
  userId?: string;
  sourceType: 'Diagnostic Assessment' | 'Quiz' | 'Practical Task' | 'Supervisor Evaluation' | 'Field Scrutiny Audit';
  sourceName: string;
  score: number;
  date: string;
  description: string;
  confidence: number;
}

export interface Course {
  id: string;
  title: string;
  provider: 'iGOT' | 'NSSTA' | 'NSSTA/TPAC' | string;
  competency: string;
  competencyId?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  durationHours?: number;
  roleRelevance?: 'High' | 'Medium' | 'Low';
  departmentRelevance?: 'High' | 'Medium' | 'Low';
  prerequisites?: string[];
  futureSkillRelevance?: string;
  description?: string;
  isSimulatedCatalogue?: boolean;
}

export interface CourseRecommendation {
  course: Course;
  score: number; // 0-100 recommendation fit score
  gapAddressed: string;
  whyRecommended: string;
  roleRelevance: string;
  departmentRelevance: string;
  prerequisiteMatch: string;
  expectedImprovement: string;
}

export interface AssessmentRecord {
  id: string;
  userId: string;
  title: string;
  score: number;
  date: string;
  competencyId?: string;
  competenciesEvaluated?: { competencyId: string; score: number; levelAchieved: number }[];
}

export interface QuizAttemptRecord {
  id: string;
  userId: string;
  competencyId: string;
  documentTitle: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  date: string;
  status: 'passed' | 'failed' | 'in_progress';
}

export interface PracticalEvaluationRecord {
  id: string;
  userId: string;
  taskId: string;
  competencyId: string;
  score: number;
  isPassed: boolean;
  status: 'VERIFIED' | 'NEEDS_REVISION';
  evaluationDate: string;
  verifierSummary: string;
  badgeCode?: string;
}

export interface SkillHealthRecord {
  id: string;
  userId: string;
  competencyId: string;
  retentionRate: number;
  riskCategory: 'Safe' | 'Moderate' | 'High' | 'Critical';
  lastPracticedDaysAgo: number;
  prescribedIntervention: string;
  lastVerifiedDate?: string;
}

export interface RAGChunk {
  id: string;
  docId: string;
  sourceDocument: string;
  sourcePage: number;
  text: string;
  embedding?: number[];
  keywords?: string[];
}

export interface RAGGeneratedQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  correctIndex: number;
  explanation: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  bloomsLevel: 'Remember' | 'Understand' | 'Apply' | 'Analyze';
  sourceDocument: string;
  sourcePage: number;
  sourceText: string;
  competency: string;
}

export interface AgriculturalSurveyRecord {
  recordId: string;
  farmerId: string;
  surveyDate: string;
  stateDistrict: string;
  landHoldingAcres: string | number;
  cropName: string;
  cropCategory: string;
  irrigationType: string;
  yieldQuintalsPerAcre: string | number;
  fertilizerExpenditureInr: string | number;
  hasError: boolean;
  errorType: 'Missing Values' | 'Duplicate Records' | 'Invalid Category' | 'Incorrect Classification' | 'Inconsistent Date' | 'Impossible Numeric' | 'None';
  errorDescription: string;
}

export interface PracticalTaskRubricScores {
  issueIdentification: { score: number; maxScore: number; comment: string };
  correctnessExplanation: { score: number; maxScore: number; comment: string };
  correctionStrategy: { score: number; maxScore: number; comment: string };
  validationRules: { score: number; maxScore: number; comment: string };
  completenessClarity: { score: number; maxScore: number; comment: string };
}

export interface PracticalTaskEvaluationResult {
  totalScore: number;
  rubricScores: PracticalTaskRubricScores;
  strengths: string[];
  mistakes: string[];
  missingIssues: string[];
  recommendedImprovements: string[];
  evidence: string;
  warning: string;
}


