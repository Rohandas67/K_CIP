import { 
  OfficerProfile, 
  TrainingDocument, 
  PracticalTask, 
  FutureSkill, 
  CadreHeatmapRegion,
  CourseItem,
  NotificationItem,
  AuditLogItem,
  QuizQuestion,
  RegionalGapData,
} from '../types';

export const initialOfficers: OfficerProfile[] = [
  {
    id: 'off-anjali',
    name: 'Anjali Sharma',
    designation: 'Senior Statistical Officer (SSO)',
    cadre: 'SSS',
    division: 'National Sample Survey Office (NSSO) / Data Quality & Scrutiny Wing',
    location: 'Sardar Patel Bhawan, New Delhi',
    employeeId: 'SSS-2020-5521',
    iGotId: 'KARM-MOSPI-55210',
    competencyScore: 68,
    verifiedBadgesCount: 4,
    competencies: [
      {
        id: 'comp-data-quality',
        name: 'Data Quality',
        category: 'Domain',
        description: 'Frameworks, consistency checks, outlier management, and verification protocols across official statistical data pipelines.',
        currentLevel: 2.1,
        requiredLevel: 4,
        isVerified: false,
        lastPracticedDaysAgo: 330,
        lastDemonstrated: '11 months ago',
        frequency: 'Rarely',
        decayRisk: 'High',
        recommendedReinforcement: 'Targeted iGOT Course Refresher + Grounded MCQ Evaluation & Scrutiny Task',
        nextSuggestedReviewDate: 'Urgent (Within 7 Days)',
        iGotCourseTitle: 'iGOT: Data Quality Frameworks for Official Statistics',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/mospi-data-quality'
      },
      {
        id: 'comp-python',
        name: 'Python',
        category: 'Functional',
        description: 'Data analysis, automated validation scripts, microdata processing for official statistics.',
        currentLevel: 2,
        requiredLevel: 3,
        isVerified: false,
        lastPracticedDaysAgo: 335,
        lastDemonstrated: '11 months ago',
        frequency: 'Rarely',
        decayRisk: 'High',
        recommendedReinforcement: 'Targeted iGOT Course Refresher: Python for Statistical Data Pipelines + Grounded MCQs',
        nextSuggestedReviewDate: 'Urgent (Within 7 Days)',
        iGotCourseTitle: 'iGOT: Python for Official Statistics & Microdata',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/python-statistics'
      },
      {
        id: 'comp-gis',
        name: 'GIS',
        category: 'Functional',
        description: 'Geographic Information Systems for statistical mapping, village frame boundaries, and spatial surveys.',
        currentLevel: 2,
        requiredLevel: 3,
        isVerified: false,
        lastPracticedDaysAgo: 152,
        lastDemonstrated: '5 months ago',
        frequency: 'Monthly',
        decayRisk: 'Medium',
        recommendedReinforcement: 'Interactive Refresher: Geospatial Boundary Mapping & QGIS Lab',
        nextSuggestedReviewDate: 'Within 30 Days',
        iGotCourseTitle: 'iGOT: GIS for Statistical Mapping & Sample Frames',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/gis-mapping'
      },
      {
        id: 'comp-cybersecurity',
        name: 'Cybersecurity',
        category: 'Behavioral',
        description: 'Data privacy regulations, DPDP Act 2023 adherence, credential safety, and official data protection.',
        currentLevel: 3,
        requiredLevel: 3,
        isVerified: true,
        verifiedAt: '2026-01-10',
        badgeCode: 'KCIP-SEC-V3-401',
        lastPracticedDaysAgo: 60,
        lastDemonstrated: '2 months ago',
        frequency: 'Monthly',
        decayRisk: 'Low',
        recommendedReinforcement: 'Periodic review of MoSPI DPDP Act & Data Encryption SOPs',
        nextSuggestedReviewDate: 'Within 90 Days',
        iGotCourseTitle: 'iGOT: Cybersecurity Awareness & DPDP Compliance for Officials',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/cybersecurity'
      },
      {
        id: 'comp-sampling',
        name: 'Sampling',
        category: 'Domain',
        description: 'Stratified multi-stage sampling, probability proportional to size (PPS), and variance estimation.',
        currentLevel: 3,
        requiredLevel: 4,
        isVerified: true,
        verifiedAt: '2026-02-10',
        badgeCode: 'KCIP-SMP-V3-512',
        lastPracticedDaysAgo: 30,
        lastDemonstrated: '1 month ago',
        frequency: 'Daily',
        decayRisk: 'Low',
        recommendedReinforcement: 'Routine operational practice in multi-stage NSS stratified sampling',
        nextSuggestedReviewDate: 'Within 90 Days',
        iGotCourseTitle: 'NSSTA: Advanced Sampling Techniques for NSS Surveys',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/advanced-sampling'
      },
      {
        id: 'comp-survey-design',
        name: 'Survey Design',
        category: 'Domain',
        description: 'Socio-economic questionnaire design, field schedule construction, and respondent protocol formulation.',
        currentLevel: 3,
        requiredLevel: 4,
        isVerified: true,
        verifiedAt: '2025-12-05',
        badgeCode: 'KCIP-SRV-V3-109',
        lastPracticedDaysAgo: 85,
        lastDemonstrated: '3 months ago',
        frequency: 'Monthly',
        decayRisk: 'Low',
        recommendedReinforcement: 'Refresher on questionnaire skip-logic & CAPI pre-testing',
        nextSuggestedReviewDate: 'Within 60 Days',
        iGotCourseTitle: 'NSSTA: Survey Design & Questionnaire Standardization',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/survey-design'
      }
    ]
  },
  {
    id: 'off-1',
    name: 'Shri Rajesh Meena',
    designation: 'Junior Statistical Officer (JSO)',
    cadre: 'SSS',
    division: 'Field Operations Division (FOD)',
    location: 'Regional Office, New Delhi',
    employeeId: 'SSS-2022-8419',
    iGotId: 'KARM-MOSPI-78921',
    competencyScore: 71,
    verifiedBadgesCount: 3,
    competencies: [
      {
        id: 'comp-1',
        name: 'Household Survey Scrutiny & Field Data Validation',
        category: 'Domain',
        description: 'Conducting primary and secondary scrutiny of socio-economic survey schedules, detecting contradictory entries between demographic and activity blocks.',
        currentLevel: 1,
        requiredLevel: 2,
        isVerified: false,
        lastPracticedDaysAgo: 110,
        frequency: 'Quarterly',
        decayRisk: 'Critical',
        iGotCourseTitle: 'iGOT: Principles of Household Survey Scrutiny (NSS/PLFS)',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/mospi-plfs-scrutiny'
      },
      {
        id: 'comp-2',
        name: 'Computer Assisted Personal Interviewing (CAPI) Execution',
        category: 'Functional',
        description: 'Operation of tablet-based enumeration tools, offline sync management, GPS coordinate verification, and validation rule handling.',
        currentLevel: 2,
        requiredLevel: 2,
        isVerified: true,
        verifiedAt: '2025-11-14',
        badgeCode: 'KCIP-CAPI-V2-901',
        lastPracticedDaysAgo: 22,
        frequency: 'Daily',
        decayRisk: 'Safe',
        iGotCourseTitle: 'iGOT: CAPI Tablet Operations in High-Frequency Surveys',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/mospi-capi-tablet'
      },
      {
        id: 'comp-3',
        name: 'Sampling Weight Imputation & Outlier Flagging',
        category: 'Functional',
        description: 'Statistical inspection of extreme household consumption reports, calculation of interquartile ranges, and applying Winsorization thresholds.',
        currentLevel: 1,
        requiredLevel: 3,
        isVerified: false,
        lastPracticedDaysAgo: 145,
        frequency: 'Rarely',
        decayRisk: 'Critical',
        iGotCourseTitle: 'NSSTA: Microdata Error Detection and Non-response Imputation',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/nssta-microdata-imputation'
      },
      {
        id: 'comp-4',
        name: 'Consumer Price Index (CPI) Rural/Urban Price Collection',
        category: 'Domain',
        description: 'Monthly quotation gathering from designated shops, specifications conformity testing, substitution guidelines for obsolete commodities.',
        currentLevel: 2,
        requiredLevel: 2,
        isVerified: true,
        verifiedAt: '2026-01-10',
        badgeCode: 'KCIP-CPI-V2-442',
        lastPracticedDaysAgo: 12,
        frequency: 'Monthly',
        decayRisk: 'Safe',
        iGotCourseTitle: 'iGOT: CPI Price Quotation Gathering & Specifications Standard',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/cpi-price-collection'
      },
      {
        id: 'comp-5',
        name: 'Public Service Integrity & Informant Confidentiality',
        category: 'Behavioral',
        description: 'Adhering to Collection of Statistics Act 2008 provisions regarding informant data privacy and professional ethical standards.',
        currentLevel: 3,
        requiredLevel: 3,
        isVerified: true,
        verifiedAt: '2025-08-19',
        badgeCode: 'KCIP-ETH-V3-108',
        lastPracticedDaysAgo: 45,
        frequency: 'Daily',
        decayRisk: 'Safe',
        iGotCourseTitle: 'iGOT: Ethics & Statutory Privacy under Collection of Statistics Act',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/stat-act-privacy'
      }
    ]
  },
  {
    id: 'off-2',
    name: 'Smt. Priya Sundaram',
    designation: 'Senior Statistical Officer (SSO)',
    cadre: 'SSS',
    division: 'National Accounts Division (NAD)',
    location: 'Sardar Patel Bhawan, New Delhi',
    employeeId: 'SSS-2018-4122',
    iGotId: 'KARM-MOSPI-55104',
    competencyScore: 84,
    verifiedBadgesCount: 5,
    competencies: [
      {
        id: 'comp-10',
        name: 'Gross Value Added (GVA) Compilation from MCA-21 & ASI',
        category: 'Domain',
        description: 'Processing corporate balance sheets, converting private financial accounts to National Accounts aggregates following SNA 2008 / 2025 framework.',
        currentLevel: 2,
        requiredLevel: 3,
        isVerified: true,
        verifiedAt: '2025-06-15',
        badgeCode: 'KCIP-GVA-V2-771',
        lastPracticedDaysAgo: 70,
        frequency: 'Weekly',
        decayRisk: 'Moderate',
        iGotCourseTitle: 'NSSTA: Corporate Sector GVA Estimation via MCA-21 Database',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/mca21-gva-estimation'
      },
      {
        id: 'comp-11',
        name: 'Index of Industrial Production (IIP) Base Weighting & Deflators',
        category: 'Domain',
        description: 'Compiling Laspeyres production indices, factory non-response imputation, and linking historical series across base revisions.',
        currentLevel: 3,
        requiredLevel: 3,
        isVerified: true,
        verifiedAt: '2026-01-28',
        badgeCode: 'KCIP-IIP-V3-205',
        lastPracticedDaysAgo: 18,
        frequency: 'Monthly',
        decayRisk: 'Safe',
        iGotCourseTitle: 'iGOT: Industrial Statistics Compilation & Base Re-basing Methods',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/iip-base-weighting'
      },
      {
        id: 'comp-12',
        name: 'Econometric Modeling & Automated R/Python Pipelines',
        category: 'Functional',
        description: 'Writing reproducible scripts for quarterly GDP nowcasting, seasonal adjustment (X-13ARIMA-SEATS), and automated outlier detection.',
        currentLevel: 2,
        requiredLevel: 4,
        isVerified: false,
        lastPracticedDaysAgo: 95,
        frequency: 'Monthly',
        decayRisk: 'Moderate',
        iGotCourseTitle: 'iGOT: Modern Data Science & R Scripting for NSO Economists',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/r-python-nso'
      }
    ]
  },
  {
    id: 'off-3',
    name: 'Dr. Arvind Swaminathan',
    designation: 'Assistant Director',
    cadre: 'ISS',
    division: 'Price & Cost of Living Division',
    location: 'MoSPI HQ, New Delhi',
    employeeId: 'ISS-2015-1109',
    iGotId: 'KARM-MOSPI-10492',
    competencyScore: 92,
    verifiedBadgesCount: 7,
    competencies: [
      {
        id: 'comp-20',
        name: 'Multi-Stage Sampling Design & Stratified Estimation',
        category: 'Domain',
        description: 'Designing district-level sample frames, calculating Horvitz-Thompson estimators, and jackknife variance estimation for official releases.',
        currentLevel: 4,
        requiredLevel: 4,
        isVerified: true,
        verifiedAt: '2025-10-05',
        badgeCode: 'KCIP-SMP-V4-991',
        lastPracticedDaysAgo: 25,
        frequency: 'Weekly',
        decayRisk: 'Safe',
        iGotCourseTitle: 'NSSTA Advanced: Master Sampling Design for National Surveys',
        iGotCourseUrl: 'https://igotkarmayogi.gov.in/course/nssta-master-sampling'
      }
    ]
  }
];

export const trainingDocuments: TrainingDocument[] = [
  {
    id: 'doc-plfs-2025',
    title: 'Periodic Labour Force Survey (PLFS) Scrutiny Manual 2025-26',
    category: 'Socio-Economic Surveys',
    version: 'Rev 4.2',
    publishedYear: '2025',
    summary: 'Comprehensive instruction manual for primary and supervisory scrutiny of household schedules, activity status codes, and wage compensation blocks.',
    keyTopics: ['Usual Principal Status (UPS)', 'Current Weekly Status (CWS)', 'Block 5.1 Scrutiny Checks', 'Non-sampling Error Audit'],
    excerpt: `Chapter 4: Scrutiny Rules for Household Schedule 10.4 (PLFS)
Section 4.2.1: Demographic vs Economic Activity Consistency:
Every investigator and scrutinizer must verify that for any individual reported as attending educational institutions full-time (Activity Code 91), the hours worked in economic activity during the 7 days reference period must not exceed 20 hours unless specific subsidiary economic activity has been recorded in Block 5.2.
Section 4.3: Income and Wage Imputation:
Where an informal sector casual labourer (Activity Code 51) fails to disclose gross remuneration, the scrutinizer must NOT assign zero. Imputation must follow the rural/urban gender-matched median wage of the sub-sample district cluster. Directly entering zero violates data integrity rules.`
  },
  {
    id: 'doc-cpi-2024',
    title: 'Consumer Price Index (CPI) Compilation & Imputation Guidelines 2024',
    category: 'Price Indices',
    version: 'Manual Series 14',
    publishedYear: '2024',
    summary: 'Standard operational protocol for monthly collection, seasonal item price imputation, specifications substitution, and Laspeyres geometric aggregation.',
    keyTopics: ['Item Specifications Conformity', 'Seasonal Imputation Formulae', 'Price Relative Ratios', 'Market Substitution Thresholds'],
    excerpt: `Section 5: Treatment of Missing Price Quotations in All-India CPI
Paragraph 5.14: In case of non-availability of prices of a seasonal fruit or vegetable in an urban selected market for up to three consecutive quotation periods, the price relative must be computed using the average movement of available items in the same sub-group.
Carrying forward the last quoted price for seasonal items beyond one month is strictly prohibited as it dampens volatility and induces statistical bias in headline CPI inflation.`
  },
  {
    id: 'doc-iip-2025',
    title: 'Index of Industrial Production (IIP) Operational Handbook',
    category: 'Industrial Statistics',
    version: 'Base 2011-12 Revision Updates',
    publishedYear: '2025',
    summary: 'Guidelines on item basket weight allocation, factory non-response estimation, item re-basing, and compilation of Mining, Manufacturing, and Electricity sub-indices.',
    keyTopics: ['Weight Allocation Matrix', 'Production Deflators', 'Factory Unit Non-Response', 'NIC-2008 Classification'],
    excerpt: `Chapter 3: Verification of Factory Production Returns
Clause 3.8: If a selected factory unit reporting under National Industrial Classification (NIC) Code 20 (Manufacture of Chemicals) reports a monthly production drop exceeding 40% without scheduled plant maintenance, the Senior Statistical Officer is mandated to trigger a telephonic or physical spot-inspection within 4 working days before freezing the monthly index.`
  },
  {
    id: 'doc-nas-2025',
    title: 'National Accounts Statistics: Sources & Methods (SNA 2025 Roadmap)',
    category: 'Macroeconomic Aggregates',
    version: 'Official Whitepaper',
    publishedYear: '2025',
    summary: 'Methodology for Gross Domestic Product (GDP), Gross Value Added (GVA), capital formation, and integrating MCA-21 corporate filings with ASI.',
    keyTopics: ['Gross Value Added (GVA)', 'Intermediate Consumption Deflation', 'MCA-21 Corporate Database', 'FISIM Calculation'],
    excerpt: `Section 2.3: Compiling GVA for the Non-Financial Corporate Sector:
Gross Value Added at Basic Prices is calculated as: Gross Output minus Intermediate Consumption plus Net Production Taxes. In the revised roadmap aligning with SNA 2025, expenditures on Artificial Intelligence model training and proprietary software development must be capitalized as Intellectual Property Products (IPP) rather than treated as intermediate consumption.`
  }
];

export const practicalTasks: PracticalTask[] = [
  {
    id: 'task-agri-data-quality',
    title: 'Agricultural Survey Microdata Scrutiny: 6-Dimensional Anomaly Audit',
    competencyId: 'comp-data-quality',
    competencyName: 'Data Quality',
    targetLevel: 3,
    scenario: 'You are assigned as the Senior Statistical Officer (SSO) to conduct rigorous data-quality audit on a district-level Agricultural Household Survey schedule. The dataset contains missing values, duplicate records, invalid category codes, incorrect crop classifications, inconsistent date formats, and impossible numeric outlier values.',
    datasetSummary: 'Agricultural Survey sample dataset with 8 farmer records covering land holding, crop category, irrigation type, yield (quintals/acre), and input costs.',
    sampleInput: `[AGRICULTURAL CENSUS DISTRICT DATASET - SCHEDULE 3.1]
1. REC-001 (Farmer AGRI-2026-001): 2026-02-10 | Ludhiana | 4.5 acres | Wheat (PBW 550) | Foodgrains | Tube-well | Yield: 21.4 q/acre | Fertilizer: ₹6,200 [VALID]
2. REC-002 (Farmer AGRI-2026-002): 12/02/2026 | Karnal | 8.0 acres | Basmati Paddy | Foodgrains | Canal | Yield: 18.2 q/acre | Fertilizer: ₹8,400 [INCONSISTENT DATE FORMAT]
3. REC-003 (Farmer AGRI-2026-002): 2026-02-12 | Karnal | 8.0 acres | Basmati Paddy | Foodgrains | Canal | Yield: 34.8 q/acre | Fertilizer: ₹8,400 [DUPLICATE ID WITH CONFLICTING YIELD]
4. REC-004 (Farmer AGRI-2026-003): 2026-02-14 | Varanasi | 2.2 acres | Mustard | Oilseeds | Irrigation: PUMP_OLD | Yield: 6.8 q/acre | Fertilizer: ₹3,100 [INVALID CATEGORY]
5. REC-005 (Farmer AGRI-2026-004): 2026-02-15 | Ujjain | Landholding: [MISSING] | Soybean | Oilseeds | Rainfed | Yield: 8.4 q/acre | Fertilizer: ₹4,500 [MISSING VALUE]
6. REC-006 (Farmer AGRI-2026-005): 2026-02-16 | Kolhapur | 3.5 acres | Sugarcane (Co 86032) | Category: Foodgrains / Cereals | Drip | Yield: 380 q/acre | Fertilizer: ₹18,000 [INCORRECT CLASSIFICATION]
7. REC-007 (Farmer AGRI-2026-006): 2026-02-17 | Guntur | 5.0 acres | Cotton (Bt Hybrid) | Commercial / Cash Crops | Rainfed | Yield: 420.0 q/acre | Fertilizer: -₹1,500 [IMPOSSIBLE NUMERIC VALUES: Biological yield limit & negative expense]`,
    submissionPlaceholder: `Provide your comprehensive MoSPI Scrutiny Audit Memorandum:
1. Identified Data-Quality Problems:
   - Detail missing values, duplicates, invalid categories, incorrect classifications, date formats, and impossible numeric values.
2. Correctness Explanations:
   - Explain why each entry violates statistical integrity principles and distorts state/national aggregations.
3. Correction Strategies & Verification Actions:
   - Propose corrected values or field supervisor verification protocols (Form SCR-1 query).
4. Reusable Validation Rules:
   - Formulate reusable schema assertion rules (range checks, foreign key lookups, non-negative bounds).`,
    rubric: [
      'Issue identification (25 points): Detection of missing values, duplicates, invalid categories, classifications, dates, and impossible numbers',
      'Explanation of correctness (20 points): Statistical and methodological justification of errors and aggregation impact',
      'Correction strategy (20 points): Sound corrective actions via supervisor callback, field enquiry, and bounded imputation',
      'Validation rules (20 points): Explicit reusable programmatic constraints and integrity checks to prevent recurrence',
      'Completeness and clarity (15 points): Well-structured audit report complying with official MoSPI administrative standards'
    ],
    timeEstimate: '30-45 minutes'
  },
  {
    id: 'task-plfs-scrutiny',
    title: 'Practical Field Scrutiny: Detect Contradictions in PLFS Raw Microdata',
    competencyId: 'comp-1',
    competencyName: 'Household Survey Scrutiny & Field Data Validation',
    targetLevel: 2,
    scenario: 'You are reviewing a batch of 5 household survey schedules completed in North-West Delhi for PLFS Quarter 3. The raw schedule contains subtle logical contradictions between demographic status, education, and weekly activity hours.',
    datasetSummary: '5 Household records with 18 individual entries (Age, Sex, Education Level, Usual Activity Code, 7-Day Weekly Hours Worked, Daily Wage, Industry NIC Code).',
    sampleInput: `[HOUSEHOLD RECORD 102 - FSU 19042]
Person 1: Age 46, Male, Head, Activity Code 51 (Own Account Enterprise), Weekly Hours: 48, Gross Earnings: ₹18,500.
Person 2: Age 42, Female, Spouse, Activity Code 92 (Attended Domestic Duties only), Weekly Hours: 0.
Person 3: Age 16, Male, Son, Education Code: 08 (Higher Secondary Student), Activity Code 91 (Attending Educational Institution), Weekly Hours: 52, Recorded Wage: ₹4,000 (Casual Labourer in Automobile Workshop).
Person 4: Age 82, Female, Mother, Activity Code 11 (Worker in Household Enterprise - Agriculture), Weekly Hours: 35, Recorded Wage: None.

[SCRUTINY MANDATE]:
1. Identify all logical rule violations in accordance with PLFS Scrutiny Manual Chapter 4.
2. Formulate correct clarification query for Field Investigator.
3. Determine appropriate code revision or field re-visit flag.`,
    submissionPlaceholder: `Enter your detailed Scrutiny Audit Report:
1. Contradiction Analysis:
   - Identify which person entries fail MoSPI validation rules...
2. Manual Citation:
   - Reference specific sections from PLFS Manual...
3. Corrective Field Action:
   - Detail the exact query to be sent to Field Investigator...`,
    rubric: [
      'Identification of Person 3 contradiction (Code 91 attending school full time while reporting 52 full-time casual hours without subsidiary code declaration)',
      'Cross-verification of Person 4 agricultural activity in an urban frame sector without family farm landholding validation',
      'Defensible and compliant corrective action plan following MoSPI Chapter 4 protocols'
    ],
    timeEstimate: '25-35 minutes'
  },
  {
    id: 'task-cpi-imputation',
    title: 'CPI Price Imputation: Missing Quotation for Seasonal Items',
    competencyId: 'comp-4',
    competencyName: 'Consumer Price Index (CPI) Rural/Urban Price Collection',
    targetLevel: 2,
    scenario: 'During the monthly CPI price collection round in Urban Market Center Lucknow (Market Code U-09), three key vegetable quotations (Pointed Gourd / Parwal, Drumsticks, and Spinach) were unavailable due to unseasonal supply shock.',
    datasetSummary: 'Price quotations for Lucknow Center across 12 items in Sub-Group "Vegetables" for Month M-1 (Base Price ₹/kg) and current Month M available quotations.',
    sampleInput: `[LUCKNOW CENTER U-09 - VEGETABLE BASKET]
Item 1: Potato (Current: ₹28, Prev: ₹25)
Item 2: Onion (Current: ₹35, Prev: ₹30)
Item 3: Tomato (Current: ₹42, Prev: ₹35)
Item 4: Pointed Gourd (Parwal) - MISSING (Prev: ₹60)
Item 5: Drumstick - MISSING (Prev: ₹80)
Item 6: Cabbage (Current: ₹30, Prev: ₹28)
Item 7: Cauliflower (Current: ₹38, Prev: ₹34)

[TASK OBJECTIVE]:
Compute the imputed price for Item 4 & 5 following MoSPI CPI Section 5.14 Sub-Group Relative movement formula. Calculate the relative index change for the sub-group.`,
    submissionPlaceholder: `Document your step-by-step imputation calculation:
1. Sub-group Relative Price Index Calculation:
   - Available items ratio: Sum(Current available) / Sum(Previous available)...
2. Imputed Price Value:
   - Imputed Price for Pointed Gourd = ...
   - Imputed Price for Drumstick = ...
3. Audit Note:
   - Explain why carrying forward ₹60 & ₹80 violates MoSPI CPI Compilation standards...`,
    rubric: [
      'Accurate sub-group relative calculation excluding missing items from numerator and denominator',
      'Correct mathematical imputation formula application for both missing items',
      'Clear compliance explanation citing MoSPI Section 5.14 against price freeze distortions'
    ],
    timeEstimate: '20-30 minutes'
  },
  {
    id: 'task-gva-corporate',
    title: 'Corporate Balance Sheet to National Accounts GVA Estimation',
    competencyId: 'comp-10',
    competencyName: 'Gross Value Added (GVA) Compilation from MCA-21 & ASI',
    targetLevel: 3,
    scenario: 'You are assigned to convert the audited P&L statement of an Indian manufacturing enterprise (turnover ₹850 Cr) into Gross Value Added at Basic Prices under the SNA 2025 National Accounts framework.',
    datasetSummary: 'P&L excerpts: Sales Turnover, Inventory adjustments, Subsidies on production, Electricity costs, Sub-contracting expenses, Software R&D expenditures, and Depreciation.',
    sampleInput: `[ENTERPRISE FINANCIAL SUMMARY - FY 2024-25]
Gross Revenue from Operations: ₹850,000,000
Opening Stock of Finished Goods: ₹42,000,000
Closing Stock of Finished Goods: ₹58,000,000
Raw Material Consumed: ₹380,000,000
Fuel, Power & Water: ₹65,000,000
Factory Rent & Machinery Lease: ₹24,000,000
In-house AI Software Development / R&D Salaries: ₹35,000,000
Production Subsidies Received: ₹12,000,000
Taxes on Production Paid: ₹18,000,000
Consumption of Fixed Capital (Depreciation): ₹45,000,000

[INSTRUCTIONS]:
1. Derive Gross Output (GO).
2. Derive Intermediate Consumption (IC), specifically treating software development under SNA 2025 rules.
3. Compute Gross Value Added at Basic Prices (GVA_bp).
4. Compute Net Value Added (NVA).`,
    submissionPlaceholder: `Provide your National Accounts Conversion Schedule:
1. Gross Output (GO) Computation:
   - Revenue + Change in Inventories = ...
2. Intermediate Consumption (IC) Computation:
   - Classification of expenses (Highlight treatment of R&D Software as Intellectual Property Products)...
3. GVA at Basic Prices:
   - GO - IC + Net Production Taxes (Taxes - Subsidies) = ...
4. Net Value Added (NVA):
   - GVA - CFC = ...`,
    rubric: [
      'Proper capitalization of software R&D as IPP rather than expensing in intermediate consumption',
      'Accurate calculation of change in stock (+₹16,000,000)',
      'Accurate mathematical derivations of GO, IC, GVA at basic prices, and NVA'
    ],
    timeEstimate: '30-40 minutes'
  }
];

export const futureSkillsData: FutureSkill[] = [
  {
    id: 'f-1',
    skillName: 'AI/ML for Official Statistics',
    domain: 'Predictive Analytics & Automated Coding',
    relevanceScore: 98,
    horizon: '2026-2027 Immediate Priority',
    description: 'Utilizing deep learning and LLMs for automated National Classification of Occupations (NCO) and Industries (NIC) indexing, anomaly detection in MCA-21, and automated survey imputation.',
    iGOTModuleAvailable: true,
    suggestedPreparation: 'Complete iGOT Course: "AI/ML Foundations for Official Statistics" + NSSTA hands-on ML lab.'
  },
  {
    id: 'f-2',
    skillName: 'GIS and Geospatial Analytics',
    domain: 'Spatial Demography & Earth Observation',
    relevanceScore: 96,
    horizon: '2026-2028 Emerging',
    description: 'Integrating satellite remote sensing (ISRO Bhuvan/Sentinel), spatial point-pattern clustering, and GIS geo-tagging for agricultural yield nowcasting and urban sample framing.',
    iGOTModuleAvailable: true,
    suggestedPreparation: 'Enroll in NSSTA Geospatial Data Science & QGIS Statistical Mapping certification.'
  },
  {
    id: 'f-3',
    skillName: 'Cloud Data Processing',
    domain: 'Big Data Architecture & Cloud Governance',
    relevanceScore: 94,
    horizon: '2026-2028 Emerging',
    description: 'Distributed data pipelines on Government Cloud (NIC/MeitY), PySpark batch processors, and Parquet columnar storage for the multi-terabyte National Data Warehouse (NDW).',
    iGOTModuleAvailable: true,
    suggestedPreparation: 'Complete iGOT module: "Enterprise Cloud Computing for Public Sector Data Systems".'
  },
  {
    id: 'f-4',
    skillName: 'Statistical Automation',
    domain: 'Workflow Automation & Reproducible Research',
    relevanceScore: 93,
    horizon: '2027 Strategic',
    description: 'End-to-end reproducible analytical pipelines using Python, R Markdown, and automated scripting to compile monthly CPI and IIP bulletins with zero manual spreadsheet re-entry.',
    iGOTModuleAvailable: true,
    suggestedPreparation: 'Certification in "Automated Data Pipelines & Reproducible Statistical Workflows".'
  },
  {
    id: 'f-5',
    skillName: 'Advanced Data Quality',
    domain: 'Data Auditing & Zero-Trust Validation',
    relevanceScore: 95,
    horizon: '2026-2027 Immediate Priority',
    description: 'Multi-source triangulated anomaly detection, cross-survey discrepancy reconciliation, Benford\'s Law fraud checks, and zero-trust validation algorithms for administrative data.',
    iGOTModuleAvailable: true,
    suggestedPreparation: 'Complete NSSTA Advanced Statistical Data Quality Assurance & Audit Framework.'
  },
  {
    id: 'f-6',
    skillName: 'Cybersecurity',
    domain: 'Information Security & Data Protection',
    relevanceScore: 91,
    horizon: '2026-2028 Critical Compliance',
    description: 'Enforcing the Digital Personal Data Protection (DPDP) Act 2023, differential privacy noise calibration for microdata dissemination, role-based cryptography, and secure CAPI telemetry.',
    iGOTModuleAvailable: true,
    suggestedPreparation: 'Complete mandatory training: "DPDP Act 2023 Compliance & Statistical Data Privacy".'
  }
];

export const cadreRegionalData: CadreHeatmapRegion[] = [
  {
    regionName: 'Northern Zone (Delhi, UP, Haryana, Punjab, J&K)',
    zone: 'North',
    officersCount: 420,
    avgCompetencyScore: 78,
    topGapCompetency: 'CAPI Tablet Exception Handling',
    verifiedRate: 72
  },
  {
    regionName: 'Southern Zone (Tamil Nadu, Karnataka, Kerala, AP, Telangana)',
    zone: 'South',
    officersCount: 390,
    avgCompetencyScore: 84,
    topGapCompetency: 'MCA-21 Corporate GVA Reconciliation',
    verifiedRate: 81
  },
  {
    regionName: 'Western Zone (Maharashtra, Gujarat, Rajasthan, Goa)',
    zone: 'West',
    officersCount: 360,
    avgCompetencyScore: 80,
    topGapCompetency: 'IIP Factory Non-response Imputation',
    verifiedRate: 76
  },
  {
    regionName: 'Eastern Zone (West Bengal, Bihar, Odisha, Jharkhand)',
    zone: 'East',
    officersCount: 340,
    avgCompetencyScore: 73,
    topGapCompetency: 'Multistage Stratification Weight Calibration',
    verifiedRate: 64
  },
  {
    regionName: 'North-Eastern Zone (Assam, Meghalaya, Manipur, Mizoram, Tripura)',
    zone: 'North-East',
    officersCount: 180,
    avgCompetencyScore: 71,
    topGapCompetency: 'Household Survey Scrutiny & Field Data Validation',
    verifiedRate: 59
  }
];

export const coursesData: CourseItem[] = [
  {
    id: 'crs-1',
    title: 'Advanced Household Survey Scrutiny & CAPI Error Protocols',
    provider: 'iGOT Karmayogi',
    competencyTargeted: 'Household Survey Scrutiny & Field Data Validation',
    targetLevel: 2,
    durationHours: 8,
    format: 'e-Learning',
    enrollmentStatus: 'Enrolled',
    progressPercentage: 65,
    mandatoryForCadre: true,
    thumbnailBadge: 'PLFS-CAPI',
    description: 'Master the procedural scrutiny rules for PLFS schedules, handling contradictory activity statuses, and validating multiplier weights.',
    syllabusHighlights: [
      'Block 3 vs Block 5.1 Demographic & Activity Cross-Validation',
      'Treatment of Marginal vs Principal Economic Activity',
      'Outlier boundary clipping and CAPI sync error resolution'
    ],
    courseUrl: 'https://igotkarmayogi.gov.in/app/toc/do_1138842109'
  },
  {
    id: 'crs-2',
    title: 'Modern National Accounts: Corporate GVA under SNA 2025',
    provider: 'NSSTA Greater Noida',
    competencyTargeted: 'Gross Value Added (GVA) Compilation & SNA Framework',
    targetLevel: 3,
    durationHours: 24,
    format: 'Residential Workshop',
    enrollmentStatus: 'Not Started',
    progressPercentage: 0,
    mandatoryForCadre: false,
    thumbnailBadge: 'SNA-2025',
    description: 'Practical synthesis of corporate financial statements from MCA-21 into GVA components: Compensation of Employees, Operating Surplus, and CFC.',
    syllabusHighlights: [
      'Balance Sheet bridging to Output at Basic Prices',
      'Treatment of Financial Intermediation Services Indirectly Measured (FISIM)',
      'Subsidies on Production vs Subsidies on Products under GST'
    ],
    courseUrl: 'https://nssta.gov.in/training-calendar/sna2025'
  },
  {
    id: 'crs-3',
    title: 'Price Statistics Masterclass: CPI Imputation & Web Scraping',
    provider: 'iGOT Karmayogi',
    competencyTargeted: 'Consumer Price Index (CPI) Compilation & Price Scrutiny',
    targetLevel: 2,
    durationHours: 12,
    format: 'Blended',
    enrollmentStatus: 'Completed',
    progressPercentage: 100,
    mandatoryForCadre: true,
    thumbnailBadge: 'CPI-PRICE',
    description: 'Official methodology for monthly retail price scrutiny, treat seasonal missing items using subgroup relatives, and audit field price quotations.',
    syllabusHighlights: [
      'Geometric Mean of Price Relatives (Jevons Index)',
      'Imputation formulas for seasonal fruits and clothing',
      'Market quotation outlier scrutiny rules'
    ],
    courseUrl: 'https://igotkarmayogi.gov.in/app/toc/do_1139981245'
  },
  {
    id: 'crs-4',
    title: 'Survey Sampling Calibration & Variance Estimation in R',
    provider: 'NSSTA Greater Noida',
    competencyTargeted: 'Multistage Sampling Design & Frame Preparation',
    targetLevel: 3,
    durationHours: 32,
    format: 'Residential Workshop',
    enrollmentStatus: 'Not Started',
    progressPercentage: 0,
    mandatoryForCadre: false,
    thumbnailBadge: 'R-SURVEY',
    description: 'Hands-on R programming workshop applying Horvitz-Thompson estimators, jackknife replication, and calibration weighting to NSS microdata.',
    syllabusHighlights: [
      'Two-stage stratification frame preparation with UFS and Census',
      'Writing R scripts using the survey and sampling packages',
      'Handling non-response weighting adjustments'
    ],
    courseUrl: 'https://nssta.gov.in/training-calendar/survey-r'
  },
  {
    id: 'crs-5',
    title: 'Ethical Leadership & Sensitive Field Engagement in Official Statistics',
    provider: 'iGOT Karmayogi',
    competencyTargeted: 'Stakeholder Engagement & Ethical Fieldwork',
    targetLevel: 3,
    durationHours: 6,
    format: 'e-Learning',
    enrollmentStatus: 'Enrolled',
    progressPercentage: 40,
    mandatoryForCadre: true,
    thumbnailBadge: 'ETHICS',
    description: 'Building informant rapport, adhering to Collection of Statistics Act provisions, and guaranteeing respondent data confidentiality.',
    syllabusHighlights: [
      'De-escalation techniques during reluctant household visits',
      'Statutory obligations under Collection of Statistics Act 2008',
      'Preventing enumerator bias during subjective inquiries'
    ],
    courseUrl: 'https://igotkarmayogi.gov.in/app/toc/do_1120098432'
  }
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Skill Decay Warning',
    description: 'Consumer Price Index (CPI) has not been exercised for 145 days. Estimated procedural retention is down to 54%.',
    type: 'decay_warning',
    timestamp: '15 mins ago',
    read: false,
    actionUrl: '/decay-tracker'
  },
  {
    id: 'notif-2',
    title: 'Workplace Verification Badge Issued',
    description: 'Your PLFS Household Scrutiny submission was verified with 88% score. Level 2 Practitioner Badge awarded.',
    type: 'task_approved',
    timestamp: '2 hours ago',
    read: false,
    actionUrl: '/passport'
  },
  {
    id: 'notif-3',
    title: 'New Mandatory iGOT Course Added',
    description: 'Advanced Household Survey Scrutiny (CAPI 2026 Edition) assigned by Cadre Director FOD.',
    type: 'new_course',
    timestamp: '1 day ago',
    read: true,
    actionUrl: '/courses'
  }
];

export const mockAuditLogs: AuditLogItem[] = [
  {
    id: 'log-1',
    officerName: 'Shri Rajesh Meena',
    cadre: 'JSO (SSS)',
    action: 'Workplace Task Verification',
    competency: 'Household Survey Scrutiny & Field Data Validation',
    result: 'Passed (88%) - Level 2 Badge Awarded',
    timestamp: '2026-09-10 11:20 AM',
    verifier: 'AI Verification Engine + FOD Delhi Countersignature'
  },
  {
    id: 'log-2',
    officerName: 'Smt. Priya Sundaram',
    cadre: 'SSO (SSS)',
    action: 'Practical Balance Sheet Conversion',
    competency: 'Gross Value Added (GVA) Compilation',
    result: 'Passed (92%) - Level 3 Specialist Awarded',
    timestamp: '2026-09-09 04:45 PM',
    verifier: 'NSSTA Evaluation Board'
  },
  {
    id: 'log-3',
    officerName: 'Dr. Arvind Swaminathan',
    cadre: 'ISS',
    action: 'Synthetic Microdata Differential Privacy',
    competency: 'Data Governance & Confidentiality',
    result: 'Passed (97%) - Level 4 Expert Confirmed',
    timestamp: '2026-09-08 02:15 PM',
    verifier: 'National Data Warehouse Council'
  }
];

export const mockOfficers: OfficerProfile[] = initialOfficers;

export const mockQuizQuestions: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'Under PLFS Instruction Manual Schedule 10.4, if an informant reports attending educational institution but also worked for 2 hours daily in the household enterprise for pay, how is the Principal Activity Status determined?',
    options: [
      'Activity status must be coded exclusively as 91 (Attended educational institution) under major time criterion.',
      'Household enterprise work takes statutory precedence regardless of hours spent.',
      'Major time criterion applies based on normal time disposition across the 365 days preceding the date of survey.',
      'Enumerator should record both and let Regional Computer Center randomly assign.'
    ],
    correctIndex: 2,
    citation: 'PLFS Instructions Vol I, Chapter 3, Section 3.2.14 (Major Time Disposition Principle)',
    explanation: 'The principal activity status is determined based on the major time criterion: the activity on which the individual spent a relatively long time (major time criterion) during the 365 days preceding the survey.',
    bloomsLevel: 'Apply',
    confidenceScore: 0.94
  },
  {
    id: 'q-2',
    question: 'When validating CAPI tablet entries for Consumer Price Index (CPI-Rural), what is the maximum acceptable price variance between duplicate market center quotations before triggering a mandatory supervisor audit flag?',
    options: [
      '±5% relative to the preceding 3-month moving average quotation',
      '±15% relative to neighboring market quotations within the same district cluster',
      '±25% with unconditional rejection of schedule',
      'No variance threshold; supervisor audit is purely randomized'
    ],
    correctIndex: 1,
    citation: 'MoSPI CPI Manual Rev 2024, Chapter 4: Data Scrutiny Rules, Section 4.6',
    explanation: 'Price variations exceeding ±15% from adjacent market clusters require explicit written remark and automated supervisor review.',
    bloomsLevel: 'Analyze',
    confidenceScore: 0.91
  },
  {
    id: 'q-3',
    question: 'In Annual Survey of Industries (ASI) Block E, which statutory protocol governs the imputation of ex-factory output value when a registered enterprise operates on job-work contract basis?',
    options: [
      'Only the processing fee/service charges received are accounted in Gross Output.',
      'Full market value of raw material supplied by principal must be artificially imputed.',
      'The factory is excluded entirely from ASI frame.',
      'Depreciation is substituted as gross output proxy.'
    ],
    correctIndex: 0,
    citation: 'ASI Field Instructions Manual 2024-25, Block E (Output Calculation), Clause 12.3',
    explanation: 'For pure job-work operations, only service income/conversion charges earned constitute output, preventing double counting in National Accounts.',
    bloomsLevel: 'Evaluate',
    confidenceScore: 0.96
  },
  {
    id: 'q-4',
    question: 'What is the required sampling stratification rule when updating the Urban Frame Survey (UFS) blocks following Census boundary revisions?',
    options: [
      'Blocks are demarcated purely by population count without physical landmarks.',
      'Demarcate identifiable permanent boundaries with approximately 600-800 population (120-160 households).',
      'Blocks must encompass an entire municipal ward regardless of density.',
      'UFS blocks are updated only once every 25 years.'
    ],
    correctIndex: 1,
    citation: 'UFS Technical Guidelines, Field Operations Division, Section 2.1 (Block Sizing)',
    explanation: 'Standard UFS block formation mandates well-defined physical boundaries with a norm of 120-160 households to facilitate field enumeration.',
    bloomsLevel: 'Remember',
    confidenceScore: 0.98
  }
];

export const regionalCadreData: RegionalGapData[] = [
  {
    regionName: 'Northern Zone (Delhi, UP, Haryana, Punjab, J&K)',
    totalOfficers: 420,
    officersWithCriticalGaps: 118,
    averageCompetencyScore: 78,
    topGapCompetencies: ['CAPI Tablet Exception Handling', 'Household Survey Scrutiny', 'CPI Price Scrutiny']
  },
  {
    regionName: 'Southern Zone (Tamil Nadu, Karnataka, Kerala, AP, Telangana)',
    totalOfficers: 390,
    officersWithCriticalGaps: 74,
    averageCompetencyScore: 84,
    topGapCompetencies: ['MCA-21 Corporate GVA Reconciliation', 'National Accounts Sectoring']
  },
  {
    regionName: 'Western Zone (Maharashtra, Gujarat, Rajasthan, Goa)',
    totalOfficers: 360,
    officersWithCriticalGaps: 86,
    averageCompetencyScore: 80,
    topGapCompetencies: ['IIP Factory Non-response Imputation', 'ASI Balance Sheet Scrutiny']
  },
  {
    regionName: 'Eastern Zone (West Bengal, Bihar, Odisha, Jharkhand)',
    totalOfficers: 340,
    officersWithCriticalGaps: 122,
    averageCompetencyScore: 73,
    topGapCompetencies: ['Multistage Stratification Weight Calibration', 'Agricultural Crop Yield Scrutiny']
  },
  {
    regionName: 'North-Eastern Zone (Assam, Meghalaya, Manipur, Mizoram, Tripura)',
    totalOfficers: 180,
    officersWithCriticalGaps: 74,
    averageCompetencyScore: 71,
    topGapCompetencies: ['Household Survey Scrutiny & Field Data Validation', 'CAPI Offline GPS Synchronization']
  }
];

