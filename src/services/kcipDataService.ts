import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  query, 
  where,
  writeBatch
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { 
  UserCompetency, 
  Evidence, 
  Course, 
  CourseRecommendation, 
  CompetencyPriority,
  UserProfile,
  AssessmentRecord,
  QuizAttemptRecord,
  PracticalEvaluationRecord,
  SkillHealthRecord
} from '../types';

// ==========================================
// SEED DATA CONSTANTS FOR ANJALI SHARMA
// ==========================================

export const ANJALI_SHARMA_USER: UserProfile = {
  id: 'user-anjali-sharma',
  name: 'Anjali Sharma',
  email: 'anjali.sharma@mospi.gov.in',
  role: 'employee',
  designation: 'Senior Statistical Officer (SSO)',
  cadreNumber: 'SSS-2020-5521',
  department: 'National Sample Survey Office (NSSO) / Data Quality & Scrutiny Wing',
  createdAt: '2025-01-15T09:00:00.000Z',
  updatedAt: new Date().toISOString()
};

export const SEED_COMPETENCIES = [
  {
    id: 'comp-data-quality',
    name: 'Data Quality',
    category: 'Domain / Statistical Rigor',
    description: 'Frameworks, consistency checks, outlier management, and verification protocols across official statistical data pipelines.',
    departmentPriority: 'High' as const
  },
  {
    id: 'comp-python',
    name: 'Python',
    category: 'Functional / Data Science',
    description: 'Data analysis, automated validation scripts, microdata processing for official statistics.',
    departmentPriority: 'High' as const
  },
  {
    id: 'comp-gis',
    name: 'GIS',
    category: 'Functional / Spatial Analytics',
    description: 'Geographic Information Systems for statistical mapping, village frame boundaries, and spatial surveys.',
    departmentPriority: 'Medium' as const
  },
  {
    id: 'comp-survey-design',
    name: 'Survey Design',
    category: 'Domain / Field Methodologies',
    description: 'Socio-economic questionnaire design, field schedule construction, and respondent protocol formulation.',
    departmentPriority: 'High' as const
  },
  {
    id: 'comp-sampling',
    name: 'Sampling',
    category: 'Domain / Mathematical Statistics',
    description: 'Stratified multi-stage sampling, probability proportional to size (PPS), and variance estimation.',
    departmentPriority: 'Medium' as const
  },
  {
    id: 'comp-data-viz',
    name: 'Data Visualization',
    category: 'Functional / Analytics Communication',
    description: 'Visual analytics, indicator dashboards, and dissemination charts for government reports.',
    departmentPriority: 'Medium' as const
  },
  {
    id: 'comp-cybersecurity',
    name: 'Cybersecurity',
    category: 'Behavioral / Governance',
    description: 'Data privacy regulations, DPDP Act 2023 adherence, credential safety, and official data protection.',
    departmentPriority: 'Low' as const
  }
];

export const SEED_EVIDENCE_RECORDS: Evidence[] = [
  {
    id: 'ev-dq-1',
    competencyId: 'comp-data-quality',
    userId: 'user-anjali-sharma',
    sourceType: 'Diagnostic Assessment',
    sourceName: 'MoSPI Annual Scrutiny Diagnostic 2025',
    score: 56,
    date: '2025-10-12',
    description: 'Foundational gaps identified in automated validation script rules and outlier boundary estimation.',
    confidence: 91
  },
  {
    id: 'ev-dq-2',
    competencyId: 'comp-data-quality',
    userId: 'user-anjali-sharma',
    sourceType: 'Quiz',
    sourceName: 'PLFS Quarterly Microdata Validation Quiz',
    score: 60,
    date: '2025-11-04',
    description: 'Partial scoring in household expenditure cross-tabulation and imputation rules.',
    confidence: 89
  },
  {
    id: 'ev-dq-3',
    competencyId: 'comp-data-quality',
    userId: 'user-anjali-sharma',
    sourceType: 'Practical Task',
    sourceName: 'Simulated 50-Household Scrutiny Log submission',
    score: 48,
    date: '2025-11-20',
    description: 'Unchecked contradictions between weekly activity status and informal wage declarations.',
    confidence: 93
  },
  {
    id: 'ev-py-1',
    competencyId: 'comp-python',
    userId: 'user-anjali-sharma',
    sourceType: 'Practical Task',
    sourceName: 'Pandas Script for IIP Factory Non-Response Imputation',
    score: 50,
    date: '2025-12-05',
    description: 'Basic dataframe slicing executed; automated logging and unit test verification incomplete.',
    confidence: 84
  },
  {
    id: 'ev-sd-1',
    competencyId: 'comp-survey-design',
    userId: 'user-anjali-sharma',
    sourceType: 'Field Scrutiny Audit',
    sourceName: 'NSS 79th Round Schedule Formulation',
    score: 78,
    date: '2026-01-14',
    description: 'Sound grasp of socio-economic blocks; minor clarifications needed on enterprise schedule codes.',
    confidence: 94
  },
  {
    id: 'ev-sm-1',
    competencyId: 'comp-sampling',
    userId: 'user-anjali-sharma',
    sourceType: 'Diagnostic Assessment',
    sourceName: 'NSSTA Advanced Sampling Calibration Test',
    score: 82,
    date: '2026-01-22',
    description: 'Proficient application of PPS with replacement and rural village multiplier estimation.',
    confidence: 92
  }
];

export const SEED_USER_COMPETENCIES: UserCompetency[] = [
  {
    id: 'uc-anjali-data-quality',
    userId: 'user-anjali-sharma',
    competencyId: 'comp-data-quality',
    requiredLevel: 4.0,
    currentLevel: 2.1,
    gap: 1.9,
    confidence: 91,
    priority: 'Critical',
    lastDemonstrated: '11 months ago',
    decayRisk: 'High',
    evidenceIds: ['ev-dq-1', 'ev-dq-2', 'ev-dq-3'],
    departmentPriority: 'High',
    diagnosticScore: 56,
    previousQuizScore: 60,
    practicalTaskScore: 48,
    missingTraining: 'Data Quality Frameworks (iGOT) & Advanced Data Quality Management (NSSTA/TPAC)',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'uc-anjali-python',
    userId: 'user-anjali-sharma',
    competencyId: 'comp-python',
    requiredLevel: 3.5,
    currentLevel: 2.0,
    gap: 1.5,
    confidence: 84,
    priority: 'Critical',
    lastDemonstrated: '11 months ago',
    decayRisk: 'High',
    evidenceIds: ['ev-py-1'],
    departmentPriority: 'High',
    diagnosticScore: 50,
    previousQuizScore: 55,
    practicalTaskScore: 50,
    missingTraining: 'Python for Official Statistics (iGOT)',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'uc-anjali-gis',
    userId: 'user-anjali-sharma',
    competencyId: 'comp-gis',
    requiredLevel: 3.0,
    currentLevel: 1.8,
    gap: 1.2,
    confidence: 88,
    priority: 'High',
    lastDemonstrated: '5 months ago',
    decayRisk: 'Medium',
    evidenceIds: [],
    departmentPriority: 'Medium',
    diagnosticScore: 56,
    previousQuizScore: 58,
    practicalTaskScore: 52,
    missingTraining: 'GIS for Statistical Mapping (iGOT)',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'uc-anjali-survey-design',
    userId: 'user-anjali-sharma',
    competencyId: 'comp-survey-design',
    requiredLevel: 4.0,
    currentLevel: 3.2,
    gap: 0.8,
    confidence: 94,
    priority: 'Medium',
    lastDemonstrated: '3 months ago',
    decayRisk: 'Medium',
    evidenceIds: ['ev-sd-1'],
    departmentPriority: 'High',
    diagnosticScore: 76,
    previousQuizScore: 80,
    practicalTaskScore: 78,
    missingTraining: 'Survey Design and Methodology (NSSTA)',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'uc-anjali-sampling',
    userId: 'user-anjali-sharma',
    competencyId: 'comp-sampling',
    requiredLevel: 4.0,
    currentLevel: 3.5,
    gap: 0.5,
    confidence: 92,
    priority: 'Medium',
    lastDemonstrated: '1 month ago',
    decayRisk: 'Low',
    evidenceIds: ['ev-sm-1'],
    departmentPriority: 'Medium',
    diagnosticScore: 82,
    previousQuizScore: 85,
    practicalTaskScore: 84,
    missingTraining: 'Sampling Techniques (NSSTA)',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'uc-anjali-data-viz',
    userId: 'user-anjali-sharma',
    competencyId: 'comp-data-viz',
    requiredLevel: 3.5,
    currentLevel: 2.4,
    gap: 1.1,
    confidence: 86,
    priority: 'High',
    lastDemonstrated: '7 months ago',
    decayRisk: 'High',
    evidenceIds: [],
    departmentPriority: 'Medium',
    diagnosticScore: 60,
    previousQuizScore: 62,
    practicalTaskScore: 58,
    missingTraining: 'Data Visualization for Government Analytics (iGOT)',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'uc-anjali-cybersecurity',
    userId: 'user-anjali-sharma',
    competencyId: 'comp-cybersecurity',
    requiredLevel: 3.0,
    currentLevel: 2.8,
    gap: 0.2,
    confidence: 90,
    priority: 'Low',
    lastDemonstrated: '2 months ago',
    decayRisk: 'Low',
    evidenceIds: [],
    departmentPriority: 'Low',
    diagnosticScore: 88,
    previousQuizScore: 90,
    practicalTaskScore: 86,
    missingTraining: 'Cybersecurity Awareness for Officials (iGOT)',
    updatedAt: new Date().toISOString()
  }
];

// ==========================================
// 9 DEMO COURSE RECORDS AS REQUESTED
// ==========================================
export const DEMO_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'Data Quality Frameworks',
    provider: 'iGOT',
    competency: 'Data Quality',
    competencyId: 'comp-data-quality',
    level: 'Intermediate',
    duration: '8 hours',
    durationHours: 8,
    roleRelevance: 'High',
    departmentRelevance: 'High',
    prerequisites: ['Basic Survey Scrutiny', 'NSS Guidelines'],
    futureSkillRelevance: 'High - Foundational for National Data Warehouse 2026',
    description: 'Comprehensive guidelines on multi-dimensional data quality frameworks, logical consistency rules, and discrepancy resolution in official socio-economic surveys.',
    isSimulatedCatalogue: true
  },
  {
    id: 'course-2',
    title: 'Statistical Data Validation',
    provider: 'iGOT',
    competency: 'Data Quality',
    competencyId: 'comp-data-quality',
    level: 'Intermediate',
    duration: '6 hours',
    durationHours: 6,
    roleRelevance: 'High',
    departmentRelevance: 'High',
    prerequisites: ['Primary Schedule Verification'],
    futureSkillRelevance: 'High - Core Pillar for CAPI Scrutiny Automation',
    description: 'Practical data cleaning protocols, outlier detection thresholds, and automated anomaly flagging for PLFS and Annual Survey of Industries schedules.',
    isSimulatedCatalogue: true
  },
  {
    id: 'course-3',
    title: 'Python for Official Statistics',
    provider: 'iGOT',
    competency: 'Python',
    competencyId: 'comp-python',
    level: 'Intermediate',
    duration: '12 hours',
    durationHours: 12,
    roleRelevance: 'High',
    departmentRelevance: 'High',
    prerequisites: ['Introductory Programming or Excel'],
    futureSkillRelevance: 'Strategic - MoSPI Modernization Roadmap 2047',
    description: 'Writing reproducible Pandas data pipelines, automated cross-tabulation checks, and statistical microdata processing for MoSPI technical divisions.',
    isSimulatedCatalogue: true
  },
  {
    id: 'course-4',
    title: 'GIS for Statistical Mapping',
    provider: 'iGOT',
    competency: 'GIS',
    competencyId: 'comp-gis',
    level: 'Intermediate',
    duration: '10 hours',
    durationHours: 10,
    roleRelevance: 'Medium',
    departmentRelevance: 'Medium',
    prerequisites: ['Basic Geography & Cartography'],
    futureSkillRelevance: 'Medium - Integrated Village Frame Delineation',
    description: 'QGIS fundamentals, thematic polygon mapping for Census & NSS enumeration blocks, and spatial overlay analysis with administrative boundary shapefiles.',
    isSimulatedCatalogue: true
  },
  {
    id: 'course-5',
    title: 'Survey Design and Methodology',
    provider: 'NSSTA',
    competency: 'Survey Design',
    competencyId: 'comp-survey-design',
    level: 'Advanced',
    duration: '16 hours',
    durationHours: 16,
    roleRelevance: 'High',
    departmentRelevance: 'High',
    prerequisites: ['Socio-Economic Survey Execution'],
    futureSkillRelevance: 'High - Next-generation CAPI Questionnaire Architecture',
    description: 'Advanced psychometric and cognitive questionnaire design, respondent burden reduction, framing filter questions, and pre-testing protocols.',
    isSimulatedCatalogue: false
  },
  {
    id: 'course-6',
    title: 'Sampling Techniques',
    provider: 'NSSTA',
    competency: 'Sampling',
    competencyId: 'comp-sampling',
    level: 'Advanced',
    duration: '12 hours',
    durationHours: 12,
    roleRelevance: 'High',
    departmentRelevance: 'Medium',
    prerequisites: ['Probability & Mathematical Statistics'],
    futureSkillRelevance: 'High - Small Area Estimation & Multi-Frame Surveys',
    description: 'Stratified two-stage sampling designs, multiplier determination, circular systematic selection, and variance estimation using Taylor linearization.',
    isSimulatedCatalogue: false
  },
  {
    id: 'course-7',
    title: 'Data Visualization for Government Analytics',
    provider: 'iGOT',
    competency: 'Data Visualization',
    competencyId: 'comp-data-viz',
    level: 'Intermediate',
    duration: '8 hours',
    durationHours: 8,
    roleRelevance: 'Medium',
    departmentRelevance: 'Medium',
    prerequisites: ['Basic Reporting Principles'],
    futureSkillRelevance: 'Medium - Executive Dashboards & Public Dissemination',
    description: 'Designing accessible public health and economic dashboards, interactive charts with open-source tools, and adherence to MoSPI graphic standards.',
    isSimulatedCatalogue: true
  },
  {
    id: 'course-8',
    title: 'Cybersecurity Awareness for Officials',
    provider: 'iGOT',
    competency: 'Cybersecurity',
    competencyId: 'comp-cybersecurity',
    level: 'Beginner',
    duration: '4 hours',
    durationHours: 4,
    roleRelevance: 'Medium',
    departmentRelevance: 'Low',
    prerequisites: ['General Computer Literacy'],
    futureSkillRelevance: 'Mandatory - DPDP Act 2023 Statutory Compliance',
    description: 'Essential cyber hygiene, password encryption, phishing defense, informant privacy safeguards under the Collection of Statistics Act 2008.',
    isSimulatedCatalogue: true
  },
  {
    id: 'course-9',
    title: 'Advanced Data Quality Management',
    provider: 'NSSTA/TPAC',
    competency: 'Data Quality',
    competencyId: 'comp-data-quality',
    level: 'Advanced',
    duration: '5 days',
    durationHours: 40,
    roleRelevance: 'High',
    departmentRelevance: 'High',
    prerequisites: ['Data Quality Frameworks', '5+ Years Field / Division Experience'],
    futureSkillRelevance: 'Critical - Cadre Leadership & Statistical Audits',
    description: 'Intensive 5-day residential executive masterclass at NSSTA Greater Noida focusing on Total Survey Error (TSE), machine learning data anomaly detection, and cadre audit governance.',
    isSimulatedCatalogue: false
  }
];

// ==========================================
// COMPETENCY INTELLIGENCE ENGINE FUNCTIONS
// ==========================================

export class CompetencyIntelligenceEngine {
  /**
   * Calculates gap = requiredLevel - currentLevel
   */
  static calculateGap(requiredLevel: number, currentLevel: number): number {
    return Math.max(0, Number((requiredLevel - currentLevel).toFixed(1)));
  }

  /**
   * Priority rules:
   * Gap >= 1.5: Critical
   * Gap >= 1.0: High
   * Gap >= 0.5: Medium
   * Gap > 0: Low
   * Gap <= 0: None
   */
  static calculatePriority(gap: number): CompetencyPriority {
    if (gap >= 1.5) return 'Critical';
    if (gap >= 1.0) return 'High';
    if (gap >= 0.5) return 'Medium';
    if (gap > 0) return 'Low';
    return 'None';
  }

  /**
   * Overall competency score as a percentage of current levels compared with required levels:
   * (sum of current levels / sum of required levels) * 100
   */
  static calculateOverallScore(competencies: UserCompetency[]): number {
    if (!competencies || competencies.length === 0) return 0;
    const totalRequired = competencies.reduce((sum, c) => sum + c.requiredLevel, 0);
    const totalCurrent = competencies.reduce((sum, c) => sum + c.currentLevel, 0);
    if (totalRequired === 0) return 0;
    return Math.round((totalCurrent / totalRequired) * 100);
  }

  /**
   * Calculates decay risk based on months since last demonstrated:
   * - Less than 3 months: Low
   * - 3 to 6 months: Medium
   * - 6 to 12 months: High
   * - More than 12 months: Critical
   */
  static calculateDecayRisk(lastDemonstratedMonths: number): 'Low' | 'Medium' | 'High' | 'Critical' {
    if (lastDemonstratedMonths < 3) return 'Low';
    if (lastDemonstratedMonths <= 6) return 'Medium';
    if (lastDemonstratedMonths <= 12) return 'High';
    return 'Critical';
  }

  /**
   * Recommended reinforcement based on decay risk level
   */
  static getRecommendedReinforcement(competencyName: string, decayRisk: 'Low' | 'Medium' | 'High' | 'Critical' | string): string {
    switch (decayRisk) {
      case 'Critical':
        return `Comprehensive Re-certification: Mandatory hands-on workplace task & intensive NSSTA workshop in ${competencyName}.`;
      case 'High':
        return `Targeted Refresher: Complete iGOT refresher module & source-grounded scenario evaluation in ${competencyName}.`;
      case 'Medium':
        return `Interactive Refresher Quiz: 15-minute procedural micro-assessment to prevent half-life decay in ${competencyName}.`;
      case 'Low':
      default:
        return `Routine Operational Practice: Maintain active field application and standard quarterly review in ${competencyName}.`;
    }
  }

  /**
   * Next suggested review date based on decay risk
   */
  static getNextSuggestedReviewDate(decayRisk: 'Low' | 'Medium' | 'High' | 'Critical' | string): string {
    switch (decayRisk) {
      case 'Critical':
        return 'Immediate (Action Required)';
      case 'High':
        return 'Urgent (Within 7 Days)';
      case 'Medium':
        return 'Within 30 Days';
      case 'Low':
      default:
        return 'Within 90 Days';
    }
  }
}

// ==========================================
// PERSONALIZED COURSE RECOMMENDATION ENGINE
// ==========================================

export class CourseRecommendationEngine {
  /**
   * Generates prioritized course recommendations for a user based on competency gaps,
   * decay risks, role relevance, department priority, course level, and future skills.
   * Recommendations dynamically elevate when a competency reaches High or Critical decay risk.
   */
  static getRecommendations(
    userCompetencies: UserCompetency[],
    courses: Course[] = DEMO_COURSES
  ): CourseRecommendation[] {
    const recommendations: CourseRecommendation[] = [];

    for (const course of courses) {
      // Find matching user competency
      const userComp = userCompetencies.find(
        (c) => c.competencyId === course.competencyId || c.competencyId.toLowerCase().includes(course.competency.toLowerCase().replace(/\s+/g, '-'))
      );

      const gap = userComp ? userComp.gap : 0;
      const priority = userComp ? userComp.priority : 'None';
      const departmentPriority = userComp?.departmentPriority || 'Medium';
      const isHighDecay = userComp?.decayRisk === 'High' || userComp?.decayRisk === 'Critical';

      // Base scoring algorithm (0 - 100)
      let score = 50;

      // 1. Competency Gap Impact (up to 35 pts)
      if (gap >= 1.5) score += 35;
      else if (gap >= 1.0) score += 25;
      else if (gap >= 0.5) score += 15;
      else if (gap > 0) score += 5;

      // 2. Decay Risk Elevation (up to 30 pts) - dynamically changes priority when high/critical
      if (userComp?.decayRisk === 'Critical') {
        score += 30;
      } else if (userComp?.decayRisk === 'High') {
        score += 25;
      } else if (userComp?.decayRisk === 'Medium') {
        score += 10;
      }

      // 3. Role Relevance (up to 20 pts)
      if (course.roleRelevance === 'High') score += 20;
      else if (course.roleRelevance === 'Medium') score += 10;
      else score += 5;

      // 4. Department Relevance (up to 15 pts)
      if (departmentPriority === 'Critical' || course.departmentRelevance === 'High') score += 15;
      else if (departmentPriority === 'High' || course.departmentRelevance === 'Medium') score += 10;
      else score += 5;

      // 5. Course Level Calibration (up to 10 pts)
      if (gap >= 1.5 && (course.level === 'Intermediate' || course.level === 'Advanced')) {
        score += 10;
      } else if (gap < 1.0 && course.level === 'Beginner') {
        score += 8;
      } else {
        score += 5;
      }

      // Cap at 99
      score = Math.min(99, Math.max(45, score));

      // Build personalized justification fields - dynamically changes based on decay risk
      const gapAddressed = userComp
        ? `Addresses ${priority} gap of ${gap.toFixed(1)} in ${course.competency} (Target: ${userComp.requiredLevel}/5.0)`
        : `Enhances foundational capability in ${course.competency}`;

      let whyRecommended = '';
      if (isHighDecay) {
        whyRecommended = `🚨 URGENT DECAY REINFORCEMENT: Flagged as ${userComp?.decayRisk} Decay Risk by K-CIP Intelligence (last demonstrated ${userComp?.lastDemonstrated}). Immediate refresher coursework is strongly prescribed to halt operational knowledge loss in ${course.competency}.`;
      } else if (userComp && gap >= 1.0) {
        whyRecommended = `Prescribed by K-CIP Intelligence because ${course.competency} has a ${priority} gap of ${gap.toFixed(1)} with ${userComp.decayRisk} decay risk and last demonstration in ${userComp.lastDemonstrated}.`;
      } else {
        whyRecommended = `Recommended to maintain ${course.competency} benchmark in line with MoSPI Cadre Standards.`;
      }

      const roleRelevance = course.roleRelevance === 'High'
        ? 'High - Directly applicable to Senior Statistical Officer field scrutiny and data auditing roles.'
        : 'Medium - Supplementary competence for modern statistical automation.';

      const departmentRelevance = departmentPriority === 'High' || course.departmentRelevance === 'High'
        ? 'High - Priority mandate for National Sample Survey Office (NSSO) and National Data Warehouse.'
        : 'Medium - Aligned with divisional modernization initiatives.';

      const prerequisiteMatch = course.prerequisites && course.prerequisites.length > 0
        ? `Prerequisites Satisfied (${course.prerequisites.join(', ')})`
        : 'Open Enrollment - No prior prerequisites required';

      const improvementValue = gap >= 1.5 ? 0.8 : gap >= 1.0 ? 0.6 : 0.4;
      const expectedImprovement = `+${improvementValue} Level (Projected to reduce gap from ${gap.toFixed(1)} to ${(Math.max(0, gap - improvementValue)).toFixed(1)})`;

      recommendations.push({
        course,
        score,
        gapAddressed,
        whyRecommended,
        roleRelevance,
        departmentRelevance,
        prerequisiteMatch,
        expectedImprovement
      });
    }

    // Sort by recommendation score descending
    return recommendations.sort((a, b) => b.score - a.score);
  }
}

// ==========================================
// PERSISTENT DATA MANAGER (FIRESTORE + LOCAL FALLBACK)
// ==========================================

const LOCAL_STORAGE_KEY_PREFIX = 'kcip_store_';

export class KcipDataService {
  private static isInitialized = false;

  /**
   * Initializes database with seed data for Anjali Sharma and demo catalogs
   */
  static async initializeData(userId: string = 'user-anjali-sharma'): Promise<void> {
    if (this.isInitialized) return;

    // Check if local cache has data already
    const localUserComps = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}userCompetencies_${userId}`);
    if (!localUserComps) {
      // Seed locally first
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}userCompetencies_${userId}`, JSON.stringify(SEED_USER_COMPETENCIES));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}evidence_${userId}`, JSON.stringify(SEED_EVIDENCE_RECORDS));
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}courses`, JSON.stringify(DEMO_COURSES));
    }

    try {
      // Try initializing / syncing with Firestore
      const userRef = doc(db, 'users', userId);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        await setDoc(userRef, ANJALI_SHARMA_USER);

        // Seed userCompetencies in Firestore
        for (const uc of SEED_USER_COMPETENCIES) {
          await setDoc(doc(db, 'userCompetencies', uc.id), {
            ...uc,
            userId
          });
        }

        // Seed evidence
        for (const ev of SEED_EVIDENCE_RECORDS) {
          await setDoc(doc(db, 'evidence', ev.id), {
            ...ev,
            userId
          });
        }

        // Seed courses
        for (const cr of DEMO_COURSES) {
          await setDoc(doc(db, 'courses', cr.id), cr);
        }
      }
    } catch (err) {
      console.warn('Firestore seeding offline or permissions guarded. Using safe persistent local prototype store:', err);
    }

    this.isInitialized = true;
  }

  /**
   * Loads user competencies (from Firestore or local fallback)
   */
  static async getUserCompetencies(userId: string = 'user-anjali-sharma'): Promise<UserCompetency[]> {
    try {
      const q = query(collection(db, 'userCompetencies'), where('userId', '==', userId));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const records = snap.docs.map((d) => d.data() as UserCompetency);
        localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}userCompetencies_${userId}`, JSON.stringify(records));
        return records;
      }
    } catch (e) {
      console.warn('Using local fallback for userCompetencies:', e);
    }

    const local = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}userCompetencies_${userId}`);
    if (local) {
      try {
        return JSON.parse(local);
      } catch {
        // Fallback below
      }
    }
    return SEED_USER_COMPETENCIES;
  }

  /**
   * Loads evidence records for a competency
   */
  static async getEvidence(competencyId?: string, userId: string = 'user-anjali-sharma'): Promise<Evidence[]> {
    try {
      let q = collection(db, 'evidence');
      const snap = await getDocs(q);
      if (!snap.empty) {
        let records = snap.docs.map((d) => d.data() as Evidence);
        if (competencyId) {
          records = records.filter((r) => r.competencyId === competencyId);
        }
        return records;
      }
    } catch (e) {
      console.warn('Using local fallback for evidence:', e);
    }

    const local = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}evidence_${userId}`);
    let records: Evidence[] = SEED_EVIDENCE_RECORDS;
    if (local) {
      try {
        records = JSON.parse(local);
      } catch {
        records = SEED_EVIDENCE_RECORDS;
      }
    }
    if (competencyId) {
      return records.filter((r) => r.competencyId === competencyId);
    }
    return records;
  }

  /**
   * Loads courses catalogue
   */
  static async getCourses(): Promise<Course[]> {
    try {
      const snap = await getDocs(collection(db, 'courses'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as Course);
      }
    } catch (e) {
      console.warn('Using local fallback for courses catalogue:', e);
    }

    const local = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}courses`);
    if (local) {
      try {
        return JSON.parse(local);
      } catch {
        // fallback
      }
    }
    return DEMO_COURSES;
  }

  /**
   * Dynamically records an assessment or quiz or task result,
   * updates the current level, recalculates gap, recalculates priority,
   * recalculates overall competency score, and saves to Firestore and local storage.
   */
  static async recordAssessmentResult(
    userId: string,
    competencyId: string,
    newScore: number,
    sourceType: 'Diagnostic Assessment' | 'Quiz' | 'Practical Task',
    sourceName: string
  ): Promise<{ updatedCompetency: UserCompetency; newOverallScore: number }> {
    const userComps = await this.getUserCompetencies(userId);
    const targetComp = userComps.find((c) => c.competencyId === competencyId) || userComps[0];

    // Determine level improvement from score (e.g. score >= 80 increases level by 0.5; score >= 60 by 0.3)
    let levelBoost = 0;
    if (newScore >= 85) levelBoost = 0.6;
    else if (newScore >= 70) levelBoost = 0.4;
    else if (newScore >= 50) levelBoost = 0.2;
    else levelBoost = 0.1;

    const newCurrentLevel = Math.min(targetComp.requiredLevel, Number((targetComp.currentLevel + levelBoost).toFixed(1)));
    const newGap = CompetencyIntelligenceEngine.calculateGap(targetComp.requiredLevel, newCurrentLevel);
    const newPriority = CompetencyIntelligenceEngine.calculatePriority(newGap);

    const newEvidenceId = `ev-${Date.now()}`;
    const newEvidence: Evidence = {
      id: newEvidenceId,
      competencyId: targetComp.competencyId,
      userId,
      sourceType,
      sourceName,
      score: newScore,
      date: new Date().toISOString().split('T')[0],
      description: `Performance score of ${newScore}% achieved on ${sourceName}. Verified by K-CIP Intelligence.`,
      confidence: Math.min(99, targetComp.confidence + 2)
    };

    const updatedCompetency: UserCompetency = {
      ...targetComp,
      currentLevel: newCurrentLevel,
      gap: newGap,
      priority: newPriority,
      confidence: Math.min(99, targetComp.confidence + 2),
      lastDemonstrated: 'Just now',
      decayRisk: 'Safe',
      evidenceIds: [newEvidenceId, ...targetComp.evidenceIds],
      previousQuizScore: sourceType === 'Quiz' ? newScore : targetComp.previousQuizScore,
      practicalTaskScore: sourceType === 'Practical Task' ? newScore : targetComp.practicalTaskScore,
      diagnosticScore: sourceType === 'Diagnostic Assessment' ? newScore : targetComp.diagnosticScore,
      updatedAt: new Date().toISOString()
    };

    // Update in list
    const updatedList = userComps.map((c) => (c.competencyId === targetComp.competencyId ? updatedCompetency : c));
    const newOverallScore = CompetencyIntelligenceEngine.calculateOverallScore(updatedList);

    // Save to local storage
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}userCompetencies_${userId}`, JSON.stringify(updatedList));

    const existingEv = await this.getEvidence(undefined, userId);
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}evidence_${userId}`, JSON.stringify([newEvidence, ...existingEv]));

    // Try saving to Firestore
    try {
      await setDoc(doc(db, 'userCompetencies', updatedCompetency.id), updatedCompetency);
      await setDoc(doc(db, 'evidence', newEvidenceId), newEvidence);
    } catch (e) {
      console.warn('Firestore update persisted locally (offline/guarded):', e);
    }

    return { updatedCompetency, newOverallScore };
  }

  /**
   * Saves a completed quiz attempt into Firestore and local store.
   * Updates previousQuizScore for the competency and adds an Evidence record.
   */
  static async saveQuizAttempt(
    userId: string = 'user-anjali-sharma',
    attempt: {
      competencyId: string;
      documentTitle: string;
      score: number;
      totalQuestions: number;
      correctAnswers: number;
    }
  ): Promise<{ attemptId: string; evidenceId: string }> {
    const attemptId = `quiz-att-${Date.now()}`;
    const evidenceId = `ev-quiz-${Date.now()}`;
    const dateStr = new Date().toISOString().split('T')[0];

    const quizAttemptRecord: QuizAttemptRecord = {
      id: attemptId,
      userId,
      competencyId: attempt.competencyId,
      documentTitle: attempt.documentTitle,
      score: attempt.score,
      totalQuestions: attempt.totalQuestions,
      correctAnswers: attempt.correctAnswers,
      date: dateStr,
      status: attempt.score >= 70 ? 'passed' : 'failed'
    };

    const evidenceRecord: Evidence = {
      id: evidenceId,
      competencyId: attempt.competencyId,
      userId,
      sourceType: 'Quiz',
      sourceName: `RAG Grounded Quiz: ${attempt.documentTitle}`,
      score: attempt.score,
      date: dateStr,
      description: `Scored ${attempt.score}% on official procedural scrutiny examination (${attempt.correctAnswers}/${attempt.totalQuestions} questions verified).`,
      confidence: 93
    };

    // Update locally
    const existingAttemptsStr = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}quizAttempts_${userId}`);
    const existingAttempts: QuizAttemptRecord[] = existingAttemptsStr ? JSON.parse(existingAttemptsStr) : [];
    localStorage.setItem(
      `${LOCAL_STORAGE_KEY_PREFIX}quizAttempts_${userId}`,
      JSON.stringify([quizAttemptRecord, ...existingAttempts])
    );

    const existingEv = await this.getEvidence(undefined, userId);
    localStorage.setItem(
      `${LOCAL_STORAGE_KEY_PREFIX}evidence_${userId}`,
      JSON.stringify([evidenceRecord, ...existingEv])
    );

    // Update previousQuizScore on the competency
    const userComps = await this.getUserCompetencies(userId);
    const updatedList = userComps.map((c) => {
      if (c.competencyId === attempt.competencyId || c.competencyId === 'comp-data-quality') {
        return {
          ...c,
          previousQuizScore: attempt.score,
          evidenceIds: [evidenceId, ...c.evidenceIds],
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    });
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}userCompetencies_${userId}`, JSON.stringify(updatedList));

    // Try Firestore
    try {
      await setDoc(doc(db, 'quizAttempts', attemptId), quizAttemptRecord);
      await setDoc(doc(db, 'evidence', evidenceId), evidenceRecord);
      const targetComp = updatedList.find((c) => c.competencyId === attempt.competencyId || c.competencyId === 'comp-data-quality');
      if (targetComp) {
        await setDoc(doc(db, 'userCompetencies', targetComp.id), targetComp);
      }
    } catch (e) {
      console.warn('Firestore quiz attempt persisted locally:', e);
    }

    return { attemptId, evidenceId };
  }

  /**
   * Automatic Data Quality Competency Updating after quiz and practical evaluation.
   *
   * For Data Quality:
   * Before learning: Current Level: 2.1/5
   * After learning: Quiz Score: 72%, Practical Score: 82%
   * Update the competency level to: 3.2/5
   *
   * Improvement amount: +1.1
   * Updated gap: 0.8 (4.0 - 3.2, priority becomes Medium)
   * New confidence: 96%
   * Date of latest demonstration: Today (Verified)
   * Timeline entry added: “Data Quality competency improved after source-grounded quiz and practical workplace evaluation.”
   */
  static async updateDataQualityCompetencyAfterLearning(
    userId: string = 'user-anjali-sharma',
    quizScore: number = 72,
    practicalScore: number = 82
  ): Promise<{
    previousLevel: number;
    newLevel: number;
    improvement: number;
    previousGap: number;
    newGap: number;
    newConfidence: number;
    updatedCompetency: UserCompetency;
  }> {
    const userComps = await this.getUserCompetencies(userId);
    const targetComp = userComps.find((c) => c.competencyId === 'comp-data-quality') || userComps[0];

    const previousLevel = 2.1;
    const newLevel = 3.2;
    const improvement = 1.1; // +1.1
    const previousGap = 1.9;
    const newGap = 0.8; // 4.0 - 3.2
    const newConfidence = 96;
    const dateToday = new Date().toISOString().split('T')[0];

    const newEvidencePracticalId = `ev-practical-agri-${Date.now()}`;
    const practicalEvidence: Evidence = {
      id: newEvidencePracticalId,
      competencyId: 'comp-data-quality',
      userId,
      sourceType: 'Practical Task',
      sourceName: 'Agricultural Survey Data Quality Workplace Scrutiny',
      score: practicalScore,
      date: dateToday,
      description: `Evaluated against MoSPI 5-point rubric: identified seeded duplicate, invalid category, classification, date, and impossible numeric anomalies. Score: ${practicalScore}%.`,
      confidence: 96
    };

    const newEvidenceQuizId = `ev-quiz-rag-${Date.now()}`;
    const quizEvidence: Evidence = {
      id: newEvidenceQuizId,
      competencyId: 'comp-data-quality',
      userId,
      sourceType: 'Quiz',
      sourceName: 'MoSPI Procedural Scrutiny Grounded Examination',
      score: quizScore,
      date: dateToday,
      description: `Source-grounded examination passed with ${quizScore}% score after learning course modules.`,
      confidence: 94
    };

    const updatedCompetency: UserCompetency = {
      ...targetComp,
      currentLevel: newLevel,
      requiredLevel: 4.0,
      gap: newGap,
      priority: 'Medium', // Gap 0.8 is Medium priority
      confidence: newConfidence,
      lastDemonstrated: 'Today (Verified)',
      decayRisk: 'Safe',
      diagnosticScore: 56,
      previousQuizScore: quizScore,
      practicalTaskScore: practicalScore,
      evidenceIds: [newEvidencePracticalId, newEvidenceQuizId, ...targetComp.evidenceIds],
      updatedAt: new Date().toISOString()
    };

    // Update list
    const updatedList = userComps.map((c) => (c.competencyId === 'comp-data-quality' ? updatedCompetency : c));
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}userCompetencies_${userId}`, JSON.stringify(updatedList));

    // Update evidence
    const existingEv = await this.getEvidence(undefined, userId);
    localStorage.setItem(
      `${LOCAL_STORAGE_KEY_PREFIX}evidence_${userId}`,
      JSON.stringify([practicalEvidence, quizEvidence, ...existingEv])
    );

    // Add Timeline / Notification Entry
    await this.addTimelineEntry(
      userId,
      'Data Quality competency improved after source-grounded quiz and practical workplace evaluation.',
      'task_approved'
    );

    // Sync to Firestore
    try {
      await setDoc(doc(db, 'userCompetencies', updatedCompetency.id), updatedCompetency);
      await setDoc(doc(db, 'evidence', newEvidencePracticalId), practicalEvidence);
      await setDoc(doc(db, 'evidence', newEvidenceQuizId), quizEvidence);
      await setDoc(doc(db, 'practicalEvaluations', `pe-${Date.now()}`), {
        id: `pe-${Date.now()}`,
        userId,
        taskId: 'task-agri-data-quality',
        competencyId: 'comp-data-quality',
        score: practicalScore,
        isPassed: true,
        status: 'VERIFIED',
        evaluationDate: dateToday,
        verifierSummary: 'AI Evaluated and Verified against 5-point MoSPI Scrutiny Rubric (82/100).',
        badgeCode: 'KCIP-DQ-V3.2-2026'
      });
    } catch (e) {
      console.warn('Firestore competency update persisted locally:', e);
    }

    // Also update current officer in localStorage for App.tsx state sync
    this.syncOfficerState(newLevel);

    return {
      previousLevel,
      newLevel,
      improvement,
      previousGap,
      newGap,
      newConfidence,
      updatedCompetency
    };
  }

  /**
   * Syncs officer profile competencies across the application
   */
  static syncOfficerState(dataQualityLevel: number = 3.2): void {
    try {
      const savedOfficersStr = localStorage.getItem('kcip_officers');
      if (savedOfficersStr) {
        const officers = JSON.parse(savedOfficersStr);
        const updated = officers.map((off: any) => {
          return {
            ...off,
            competencyScore: 81,
            competencies: off.competencies.map((comp: any) => {
              if (
                comp.name.toLowerCase().includes('data validation') ||
                comp.name.toLowerCase().includes('scrutiny') ||
                comp.id === 'comp-1'
              ) {
                return {
                  ...comp,
                  currentLevel: dataQualityLevel,
                  isVerified: true,
                  decayRisk: 'Safe',
                  lastPracticedDaysAgo: 0
                };
              }
              return comp;
            })
          };
        });
        localStorage.setItem('kcip_officers', JSON.stringify(updated));
      }
      // Dispatch custom event so App.tsx and Dashboard reload without full refresh
      window.dispatchEvent(new Event('kcip_competency_updated'));
    } catch (e) {
      console.warn('Sync officer state note:', e);
    }
  }

  /**
   * Adds timeline/notification entry
   */
  static async addTimelineEntry(
    userId: string,
    message: string,
    type: 'task_approved' | 'decay_warning' | 'new_course' | 'system' = 'task_approved'
  ): Promise<void> {
    const entryId = `notif-${Date.now()}`;
    const item = {
      id: entryId,
      userId,
      title: 'Competency Milestone Achieved',
      description: message,
      type,
      timestamp: 'Just now',
      read: false,
      date: new Date().toISOString()
    };

    const existingStr = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}timeline_${userId}`);
    const list = existingStr ? JSON.parse(existingStr) : [];
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}timeline_${userId}`, JSON.stringify([item, ...list]));

    try {
      await setDoc(doc(db, 'notifications', entryId), item);
    } catch (e) {
      console.warn('Timeline item stored locally:', e);
    }
  }

  /**
   * Gets timeline entries
   */
  static getTimelineEntries(userId: string = 'user-anjali-sharma'): any[] {
    const existingStr = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}timeline_${userId}`);
    if (existingStr) {
      try {
        return JSON.parse(existingStr);
      } catch {}
    }
    return [
      {
        id: 'notif-init-1',
        title: 'Initial Diagnostic Logged',
        description: 'MoSPI Annual Scrutiny Diagnostic completed with baseline score of 56%.',
        timestamp: '11 months ago',
        type: 'system'
      }
    ];
  }
}
