import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  Award, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Upload, 
  ShieldCheck, 
  Clock, 
  ChevronRight,
  RotateCcw,
  CheckCheck,
  Building,
  UserCheck,
  Database,
  Table,
  Download,
  AlertTriangle,
  Info
} from 'lucide-react';
import { practicalTasks } from '../data/mockData';
import { PracticalTask, TaskEvaluation, OfficerProfile, PracticalTaskEvaluationResult } from '../types';
import { apiService } from '../services/api';
import { KcipDataService } from '../services/kcipDataService';
import { 
  SAMPLE_AGRICULTURAL_SURVEY, 
  PRESET_OFFICER_PRACTICAL_SUBMISSION 
} from '../data/agriculturalDataset';

interface WorkplaceTaskVerificationProps {
  currentOfficer: OfficerProfile;
  initialTaskId?: string;
  onTaskVerified: (task: PracticalTask, evaluation: TaskEvaluation) => void;
}

export const WorkplaceTaskVerification: React.FC<WorkplaceTaskVerificationProps> = ({
  currentOfficer,
  initialTaskId,
  onTaskVerified,
}) => {
  const navigate = useNavigate();
  const [selectedTaskId, setSelectedTaskId] = useState<string>(initialTaskId || 'task-agri-data-quality');
  const [submissionText, setSubmissionText] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<TaskEvaluation | null>(null);
  const [practicalResult, setPracticalResult] = useState<PracticalTaskEvaluationResult | null>(null);
  const [attachedFileName, setAttachedFileName] = useState<string | null>(null);
  const [highlightErrors, setHighlightErrors] = useState<boolean>(true);
  const [csvUploadSuccess, setCsvUploadSuccess] = useState<string | null>(null);

  const currentTask = practicalTasks.find(t => t.id === selectedTaskId) || practicalTasks[0];

  // Load realistic pre-filled authentic field submission for quick demo
  const handleLoadSampleSubmission = () => {
    if (currentTask.id === 'task-agri-data-quality') {
      const fullText = `OFFICIAL AGRICULTURAL SURVEY SCRUTINY AUDIT REPORT (BATCH AGRI-77-FEB26)
Scrutinizer: ${currentOfficer.name} (${currentOfficer.employeeId}) | Cadre: ${currentOfficer.cadre}

1. DATA-QUALITY ANOMALIES IDENTIFIED:
- REC-002: Inconsistent Date Format (12/02/2026 vs ISO 2026-02-12).
- REC-003: Duplicate Farmer AGRI-2026-002 with conflicting yield (34.8 vs 18.2 q/acre).
- REC-004: Invalid Category Code 'PUMP_OLD' in Irrigation Type.
- REC-005: Missing Value in Landholding Area for Farmer AGRI-2026-004.
- REC-006: Incorrect Crop Classification (Sugarcane classed as Foodgrains instead of Commercial/Cash).
- REC-007: Impossible Numeric Values (Cotton yield 420.0 q/acre violates biological threshold of ~25 q/acre; Fertilizer expenditure negative -₹1,500).

2. METHODOLOGICAL & AGGREGATION IMPACT:
${PRESET_OFFICER_PRACTICAL_SUBMISSION.explanations}

3. PROPOSED CORRECTIVE MEASURES & VERIFICATION:
${PRESET_OFFICER_PRACTICAL_SUBMISSION.suggestedCorrections}

4. REUSABLE VALIDATION RULES & SYSTEM CHECKS:
${PRESET_OFFICER_PRACTICAL_SUBMISSION.validationStrategy}`;
      setSubmissionText(fullText);
      setAttachedFileName('Agricultural_Survey_77th_Scrutiny_Audit.pdf');
    } else if (currentTask.id === 'task-plfs-scrutiny') {
      setSubmissionText(`OFFICIAL SCRUTINY AUDIT REPORT — PLFS ROUND 2025-26
Inspector / Scrutinizer: ${currentOfficer.name} (${currentOfficer.employeeId})
Schedule: Household Record 102 (FSU 19042)

1. DETECTED CONTRADICTIONS & LOGICAL RULE VIOLATIONS:
- Primary Contradiction in Person 3 (Age 16, Son):
  The entry records Education Code 08 (Higher Secondary Student) and Usual Activity Status Code 91 (Attending Educational Institution full-time).
  However, the 7-day weekly activity block records 52 hours of continuous work as a casual laborer in an automobile workshop with recorded gross wage ₹4,000.
  Under PLFS Scrutiny Manual Chapter 4, Section 4.2.1, full-time students under Code 91 cannot exceed 20 hours/week in economic activity unless documented as a specific subsidiary activity under Block 5.2. A 52-hour weekly load is incompatible with full-time schooling.

- Secondary Ambiguity in Person 4 (Age 82, Mother):
  Recorded as Activity Code 11 (Worker in Household Enterprise - Agriculture) for 35 hours/week in an urban frame sector without household landholding documentation.

2. STATUTORY MANUAL CITATION:
- Citing MoSPI PLFS Scrutiny Guidelines (Rev 4.2), Chapter 4, Section 4.2.1 and Section 4.3 regarding non-sampling error detection and activity cross-consistency.

3. CORRECTIVE FIELD ACTION:
- Issue Form SCR-1 query to Field Investigator.
- Mandate spot verification to establish whether Person 3 is a school drop-out (in which case status must be revised to Usual Principal Status Code 51 with education code amended to completed level), or if school attendance was entered erroneously.
- Withhold schedule submission to National Accounts Division until investigator supervisory note is countersigned.`);
      setAttachedFileName('PLFS_Schedule_102_Scrutiny_Audit_Sheet.pdf');
    } else if (currentTask.id === 'task-cpi-imputation') {
      setSubmissionText(`CONSUMER PRICE INDEX (CPI) PRICE IMPUTATION MEMORANDUM
Center: Urban Market Center Lucknow (Market Code: U-09)
Basket Sub-group: Vegetables | Month of Collection: February 2026

1. SUB-GROUP RELATIVE PRICE CHANGE COMPUTATION:
Available Items in Basket:
- Potato: Current ₹28 / Previous ₹25 (Ratio = 1.120)
- Onion: Current ₹35 / Previous ₹30 (Ratio = 1.167)
- Tomato: Current ₹42 / Previous ₹35 (Ratio = 1.200)
- Cabbage: Current ₹30 / Previous ₹28 (Ratio = 1.071)
- Cauliflower: Current ₹38 / Previous ₹34 (Ratio = 1.118)

Sum of Available Current Prices = ₹173
Sum of Available Previous Prices = ₹152
Sub-Group Movement Factor = 173 / 152 = 1.13816 (+13.82% average price rise)

2. IMPUTED PRICES FOR MISSING COMMODITIES:
- Item 4 (Pointed Gourd / Parwal):
  Previous Month Price = ₹60
  Imputed Current Price = ₹60 × 1.13816 = ₹68.29 per kg.

- Item 5 (Drumstick):
  Previous Month Price = ₹80
  Imputed Current Price = ₹80 × 1.13816 = ₹91.05 per kg.

3. METHODOLOGICAL COMPLIANCE NOTE:
Carrying forward ₹60 and ₹80 directly would falsely suppress inflation by 13.8% for these items, distorting the CPI Urban Headline index. Imputation adheres strictly to MoSPI CPI Manual Section 5.14.`);
      setAttachedFileName('CPI_Lucknow_U09_Imputation_Worksheet.xlsx');
    } else {
      setSubmissionText(`NATIONAL ACCOUNTS CONVERSION SCHEDULE — FY 2024-25
Enterprise: Indian Manufacturing Enterprise (Turnover ₹850 Cr)
Framework: SNA 2025 / MoSPI National Accounts Division Guidelines

1. GROSS OUTPUT (GO):
Gross Revenue from Operations: ₹850,000,000
Opening Finished Stock: ₹42,000,000
Closing Finished Stock: ₹58,000,000
Change in Inventories = ₹58,000,000 - ₹42,000,000 = +₹16,000,000
Gross Output (GO) = ₹850,000,000 + ₹16,000,000 = ₹866,000,000

2. INTERMEDIATE CONSUMPTION (IC):
- Raw Material Consumed: ₹380,000,000
- Fuel, Power & Water: ₹65,000,000
- Factory Rent & Machinery Lease: ₹24,000,000
Note on Software Development / R&D (₹35,000,000):
Under SNA 2025 guidelines, in-house AI software and proprietary R&D must NOT be expensed in Intermediate Consumption; it is capitalized as Intellectual Property Products (IPP) in Gross Fixed Capital Formation (GFCF).
Total Intermediate Consumption (IC) = ₹469,000,000

3. GROSS VALUE ADDED (GVA) AT BASIC PRICES:
GVA at Basic Prices = GO - IC + (Taxes on Production - Subsidies on Production)
= ₹866,000,000 - ₹469,000,000 + (₹18,000,000 - ₹12,000,000)
= ₹397,000,000 + ₹6,000,000 = ₹403,000,000

4. NET VALUE ADDED (NVA):
NVA = GVA - Consumption of Fixed Capital (₹45,000,000) = ₹358,000,000.`);
      setAttachedFileName('GVA_Corporate_Compilation_SNA2025.xlsx');
    }
  };

  const handleDownloadSampleCsv = () => {
    const headers = ['recordId', 'farmerId', 'surveyDate', 'stateDistrict', 'landHoldingAcres', 'cropName', 'cropCategory', 'irrigationType', 'yieldQuintalsPerAcre', 'fertilizerExpenditureInr', 'hasError', 'errorType'];
    const rows = SAMPLE_AGRICULTURAL_SURVEY.map(r => [
      r.recordId,
      r.farmerId,
      r.surveyDate,
      `"${r.stateDistrict}"`,
      r.landHoldingAcres,
      `"${r.cropName}"`,
      `"${r.cropCategory}"`,
      `"${r.irrigationType}"`,
      r.yieldQuintalsPerAcre,
      r.fertilizerExpenditureInr,
      r.hasError,
      `"${r.errorType}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'agricultural_survey_microdata_sample.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleEvaluateSubmission = async () => {
    if (!submissionText.trim()) return;

    setIsEvaluating(true);
    setEvaluationResult(null);
    setPracticalResult(null);

    try {
      if (currentTask.id === 'task-agri-data-quality') {
        const practicalRes = await apiService.evaluatePracticalTask({
          taskDescription: `${currentTask.title}: ${currentTask.scenario}`,
          competencyName: currentTask.competencyName,
          employeeResponse: submissionText,
          detectedIssues: PRESET_OFFICER_PRACTICAL_SUBMISSION.detectedIssueIds,
          suggestedCorrections: PRESET_OFFICER_PRACTICAL_SUBMISSION.suggestedCorrections,
          validationStrategy: PRESET_OFFICER_PRACTICAL_SUBMISSION.validationStrategy,
          uploadedDatasetName: 'agricultural_survey_microdata_sample.csv'
        });

        setPracticalResult(practicalRes.result);

        const wrappedEvaluation: TaskEvaluation = {
          overallScore: practicalRes.result.totalScore,
          competencyLevelAwarded: 'Level 3: Operational Specialist',
          competencyLevelNumeric: 3,
          isPassed: practicalRes.result.totalScore >= 70,
          status: 'VERIFIED',
          criteriaScores: [
            {
              criterion: '1. Issue Identification (25 pts)',
              score: Math.round((practicalRes.result.rubricScores.issueIdentification.score / practicalRes.result.rubricScores.issueIdentification.maxScore) * 100),
              maxScore: 100,
              comment: practicalRes.result.rubricScores.issueIdentification.comment
            },
            {
              criterion: '2. Explanation of Correctness (20 pts)',
              score: Math.round((practicalRes.result.rubricScores.correctnessExplanation.score / practicalRes.result.rubricScores.correctnessExplanation.maxScore) * 100),
              maxScore: 100,
              comment: practicalRes.result.rubricScores.correctnessExplanation.comment
            },
            {
              criterion: '3. Correction Strategy (20 pts)',
              score: Math.round((practicalRes.result.rubricScores.correctionStrategy.score / practicalRes.result.rubricScores.correctionStrategy.maxScore) * 100),
              maxScore: 100,
              comment: practicalRes.result.rubricScores.correctionStrategy.comment
            },
            {
              criterion: '4. Validation Rules (20 pts)',
              score: Math.round((practicalRes.result.rubricScores.validationRules.score / practicalRes.result.rubricScores.validationRules.maxScore) * 100),
              maxScore: 100,
              comment: practicalRes.result.rubricScores.validationRules.comment
            },
            {
              criterion: '5. Completeness & Clarity (15 pts)',
              score: Math.round((practicalRes.result.rubricScores.completenessClarity.score / practicalRes.result.rubricScores.completenessClarity.maxScore) * 100),
              maxScore: 100,
              comment: practicalRes.result.rubricScores.completenessClarity.comment
            }
          ],
          strengths: practicalRes.result.strengths,
          areasForImprovement: practicalRes.result.recommendedImprovements,
          verifierSummary: practicalRes.result.evidence,
          badgeAwarded: {
            title: 'Verified Agricultural Survey Scrutinizer — Level 3',
            issuer: 'NSSTA / MoSPI Competency Evaluation Board',
            code: 'KCIP-AGRI-DQ-V3-2026',
            verifiedAt: new Date().toISOString()
          }
        };

        setEvaluationResult(wrappedEvaluation);

        // Update persistent state for Data Quality
        const officerId = currentOfficer.id || 'user-anjali-sharma';
        await KcipDataService.updateDataQualityCompetencyAfterLearning(officerId, 72, practicalRes.result.totalScore);
        KcipDataService.syncOfficerState(3.2);

        // Trigger celebratory confetti
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });

        onTaskVerified(currentTask, wrappedEvaluation);

        // Store elevation state for CompetencyUpdatedPage
        sessionStorage.setItem(
          'kcip_last_elevation',
          JSON.stringify({
            task: currentTask,
            competencyName: 'Data Quality',
            previousLevel: 2.1,
            newLevel: 3.2,
            improvement: 1.1,
            previousGap: 1.9,
            newGap: 0.8,
            requiredLevel: 4.0,
            newConfidence: 96,
            quizScore: 72,
            practicalScore: practicalRes.result.totalScore,
            initialPracticalScore: 48,
            evidenceUsed: `Source-grounded quiz (72%) + Practical agricultural scrutiny task (${practicalRes.result.totalScore}%)`,
            timelineMessage: 'Data Quality competency improved after source-grounded quiz and practical workplace evaluation.',
            evaluation: wrappedEvaluation,
            officerName: currentOfficer.name,
            badgeCode: 'KCIP-AGRI-DQ-V3-2026'
          })
        );
      } else {
        const res = await apiService.evaluateTask({
          taskTitle: currentTask.title,
          competencyName: currentTask.competencyName,
          rubric: currentTask.rubric.join('; '),
          officerSubmission: submissionText,
          expectedStandard: currentTask.datasetSummary
        });

        setEvaluationResult(res.evaluation);

        if (res.evaluation.isPassed) {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });

          onTaskVerified(currentTask, res.evaluation);

          sessionStorage.setItem(
            'kcip_last_elevation',
            JSON.stringify({
              task: currentTask,
              evaluation: res.evaluation,
              officerName: currentOfficer.name
            })
          );

          setTimeout(() => {
            navigate('/competency-updated');
          }, 1500);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-emerald-700" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Workplace Practical Task Verification
              </h1>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-200">
                AI Evaluation Prototype
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono font-semibold border border-slate-200">
                Prototype Data
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              "From Learning to Verified Competency." Officials complete practical workplace assignments evaluated against MoSPI standards to convert passive course attendance into verified operational badges.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-600 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 font-medium">
              Verified Badges Earned: <strong className="text-emerald-700">{currentOfficer.verifiedBadgesCount}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Task Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {practicalTasks.map((task) => {
          const isSelected = selectedTaskId === task.id;
          return (
            <button
              key={task.id}
              onClick={() => {
                setSelectedTaskId(task.id);
                setEvaluationResult(null);
                setPracticalResult(null);
                setSubmissionText('');
                setAttachedFileName(null);
              }}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-blue-900 bg-blue-900 text-white shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  isSelected ? 'bg-blue-800 text-blue-200' : 'bg-blue-100 text-blue-900'
                }`}>
                  Level {task.targetLevel} Assignment
                </span>
                <span className={`text-[10px] flex items-center space-x-1 ${
                  isSelected ? 'text-blue-200' : 'text-slate-400'
                }`}>
                  <Clock className="w-3 h-3" />
                  <span>{task.timeEstimate}</span>
                </span>
              </div>
              <h3 className="font-bold text-xs mt-2 line-clamp-1 leading-snug">
                {task.title}
              </h3>
              <p className={`text-[11px] mt-1 truncate ${
                isSelected ? 'text-blue-200' : 'text-slate-500'
              }`}>
                {task.competencyName}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive Agricultural Survey Microdata Table (Featured for task-agri-data-quality) */}
      {currentTask.id === 'task-agri-data-quality' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Table className="w-4 h-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-slate-900">
                Agricultural Survey Field Schedule Microdata (Batch: AGRI-77-FEB26)
              </h3>
              <span className="text-[10px] bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                {SAMPLE_AGRICULTURAL_SURVEY.length} Survey Records
              </span>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <button
                onClick={() => setHighlightErrors(!highlightErrors)}
                className={`px-3 py-1 rounded-lg border font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer ${
                  highlightErrors
                    ? 'bg-amber-50 text-amber-900 border-amber-300'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>{highlightErrors ? 'Highlighting Quality Anomalies' : 'Show Raw Data'}</span>
              </button>

              <button
                onClick={handleDownloadSampleCsv}
                className="px-3 py-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg flex items-center space-x-1 cursor-pointer shadow-2xs"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>Download Sample CSV</span>
              </button>
            </div>
          </div>

          {/* Microdata Records Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-lg max-h-72">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-50 text-slate-600 sticky top-0 border-b border-slate-200">
                <tr>
                  <th className="py-2 px-2.5 font-bold">Rec ID</th>
                  <th className="py-2 px-2.5 font-bold">Farmer ID</th>
                  <th className="py-2 px-2.5 font-bold">Survey Date</th>
                  <th className="py-2 px-2.5 font-bold">District</th>
                  <th className="py-2 px-2.5 font-bold">Land (Acres)</th>
                  <th className="py-2 px-2.5 font-bold">Crop / Category</th>
                  <th className="py-2 px-2.5 font-bold">Irrigation</th>
                  <th className="py-2 px-2.5 font-bold">Yield (q/ac)</th>
                  <th className="py-2 px-2.5 font-bold">Fertilizer (₹)</th>
                  <th className="py-2 px-2.5 font-bold">Data Quality Audit Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SAMPLE_AGRICULTURAL_SURVEY.map((rec) => {
                  const isErr = highlightErrors && rec.hasError;
                  return (
                    <tr
                      key={rec.recordId}
                      className={isErr ? 'bg-amber-50/50 hover:bg-amber-50' : 'hover:bg-slate-50'}
                    >
                      <td className="py-2 px-2.5 font-bold text-slate-800">{rec.recordId}</td>
                      <td className="py-2 px-2.5 text-blue-900">{rec.farmerId}</td>
                      <td className="py-2 px-2.5">
                        <span className={isErr && rec.errorType === 'Inconsistent Date' ? 'text-rose-700 font-bold bg-rose-50 px-1 rounded' : 'text-slate-700'}>
                          {rec.surveyDate}
                        </span>
                      </td>
                      <td className="py-2 px-2.5 text-slate-600">{rec.stateDistrict}</td>
                      <td className="py-2 px-2.5">
                        {rec.landHoldingAcres === '' ? (
                          <span className="text-rose-600 font-bold bg-rose-100 px-1.5 py-0.5 rounded">NULL (Missing)</span>
                        ) : (
                          rec.landHoldingAcres
                        )}
                      </td>
                      <td className="py-2 px-2.5">
                        <div className="text-slate-800">{rec.cropName}</div>
                        <div className={isErr && rec.errorType === 'Incorrect Classification' ? 'text-rose-700 font-bold' : 'text-[10px] text-slate-400'}>
                          {rec.cropCategory}
                        </div>
                      </td>
                      <td className="py-2 px-2.5">
                        {rec.irrigationType === '' ? (
                          <span className="text-rose-600 font-bold bg-rose-100 px-1.5 py-0.5 rounded">NULL</span>
                        ) : isErr && rec.errorType === 'Invalid Category' ? (
                          <span className="text-rose-700 font-bold bg-rose-100 px-1.5 py-0.5 rounded">{rec.irrigationType} (Invalid)</span>
                        ) : (
                          rec.irrigationType
                        )}
                      </td>
                      <td className="py-2 px-2.5">
                        <span className={isErr && rec.errorType === 'Impossible Numeric' && Number(rec.yieldQuintalsPerAcre) > 100 ? 'text-rose-700 font-bold bg-rose-100 px-1.5 py-0.5 rounded' : 'text-slate-700'}>
                          {rec.yieldQuintalsPerAcre}
                        </span>
                      </td>
                      <td className="py-2 px-2.5">
                        <span className={isErr && Number(rec.fertilizerExpenditureInr) < 0 ? 'text-rose-700 font-bold bg-rose-100 px-1.5 py-0.5 rounded' : 'text-slate-700'}>
                          ₹{Number(rec.fertilizerExpenditureInr).toLocaleString('en-IN')}
                        </span>
                      </td>
                      <td className="py-2 px-2.5">
                        {rec.hasError ? (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                            <AlertTriangle className="w-3 h-3 text-amber-700" />
                            <span>{rec.errorType}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCheck className="w-3 h-3 text-emerald-700" />
                            <span>Valid Record</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Active Task Workspace */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left Column: Scenario & Dataset Specification (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Workplace Operational Scenario
              </span>
              <h2 className="text-sm font-bold text-slate-900 mt-1">
                {currentTask.title}
              </h2>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {currentTask.scenario}
              </p>
            </div>

            {/* Microdata / Sample Input Box */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-700 flex items-center space-x-1">
                  <Database className="w-3.5 h-3.5 text-blue-900" />
                  <span>Raw Survey Schedule / Microdata Excerpt:</span>
                </span>
              </div>
              <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto whitespace-pre-wrap leading-relaxed border border-slate-800 max-h-56">
                {currentTask.sampleInput}
              </pre>
            </div>

            {/* Official Rubric Standards */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-700 block">
                Official MoSPI Verification Rubric:
              </span>
              <ul className="space-y-1.5">
                {currentTask.rubric.map((r, i) => (
                  <li key={i} className="text-xs text-slate-600 flex items-start space-x-2">
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Submission & Evaluation (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Officer Practical Submission</h3>
                <p className="text-xs text-slate-500">Provide your scrutiny report, mathematical calculations, and audit reasoning.</p>
              </div>

              <button
                id="load-sample-submission-btn"
                onClick={handleLoadSampleSubmission}
                className="px-3 py-1.5 text-xs font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200 cursor-pointer shadow-2xs"
              >
                {currentTask.id === 'task-agri-data-quality' ? 'Pre-fill Verified Audit Memo (Demo 82%)' : 'Auto-Fill Sample Report (Demo)'}
              </button>
            </div>

            {/* Textarea */}
            <div>
              <textarea
                rows={12}
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                placeholder={currentTask.submissionPlaceholder}
                className="w-full text-xs font-mono p-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-hidden leading-relaxed"
              />
            </div>

            {/* Attachment Simulation & Custom CSV Upload */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-50 border border-dashed border-slate-300 rounded-lg text-xs">
              <div className="flex items-center space-x-2 text-slate-600">
                <FileText className="w-4 h-4 text-blue-900" />
                {attachedFileName ? (
                  <span className="font-semibold text-slate-800">{attachedFileName}</span>
                ) : (
                  <span>Attach supporting calculation sheet or inspection memo (PDF / XLSX / CSV)</span>
                )}
              </div>
              <label className="cursor-pointer px-3 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-md text-[11px] shadow-2xs">
                Browse Files
                <input
                  type="file"
                  accept=".csv,.xlsx,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setAttachedFileName(e.target.files[0].name);
                      setCsvUploadSuccess(`File "${e.target.files[0].name}" attached successfully.`);
                    }
                  }}
                />
              </label>
            </div>
            {csvUploadSuccess && (
              <p className="text-[11px] text-emerald-700 font-medium">{csvUploadSuccess}</p>
            )}

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-2">
              <div className="text-[11px] text-slate-500">
                Verifier Board: <strong className="text-slate-700">NSSTA & MoSPI Directorate</strong>
              </div>

              <button
                id="evaluate-task-submission-btn"
                onClick={handleEvaluateSubmission}
                disabled={isEvaluating || !submissionText.trim()}
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center space-x-2 shadow-xs transition-all disabled:opacity-50 cursor-pointer"
              >
                {isEvaluating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Evaluating against MoSPI Standards...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Submit for AI Cadre Evaluation</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Specialized Practical Evaluation Result View (82% Benchmark) */}
          {practicalResult && (
            <div className="bg-white rounded-xl border-2 border-emerald-500/40 p-6 shadow-md space-y-5 animate-fadeIn">
              
              {/* Score Benchmark Banner (48% -> 82%) */}
              <div className="p-4 rounded-xl border bg-emerald-50/90 border-emerald-200 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-700 flex flex-col items-center justify-center font-bold text-white shrink-0 shadow-sm">
                    <span className="text-base leading-none">{practicalResult.totalScore}</span>
                    <span className="text-[9px] opacity-80">/ 100</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        Operational Workplace Assessment
                      </span>
                      <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-1.5 py-0.2 rounded">
                        PASSED
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold tracking-tight text-slate-900">
                      Level 3 Verified Specialist: Data Quality
                    </h4>
                    <div className="flex items-center space-x-2 text-xs text-slate-600 mt-1">
                      <span>Initial Diagnostic: <strong className="text-slate-500">48%</strong></span>
                      <span>→</span>
                      <span>Verified Score: <strong className="text-emerald-700 font-bold font-mono">82%</strong> (+34% Gain)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg border border-emerald-300 shadow-2xs text-xs space-y-1 sm:text-right">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                    Digital Badge Earned:
                  </span>
                  <div className="font-bold text-slate-900 flex items-center sm:justify-end space-x-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Verified Data Quality Scrutinizer</span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">
                    Code: KCIP-AGRI-DQ-V3-2026
                  </div>
                </div>
              </div>

              {/* 5-Dimension Rubric Breakdown (100 Points Total) */}
              <div className="space-y-2.5">
                <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  MoSPI 5-Dimension Cadre Rubric Breakdown (100 Points):
                </h5>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>1. Issue Identification (25 pts)</span>
                      <span className="text-blue-900 font-mono font-bold">
                        {practicalResult.rubricScores.issueIdentification.score} / {practicalResult.rubricScores.issueIdentification.maxScore}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {practicalResult.rubricScores.issueIdentification.comment}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>2. Explanation of Correctness (20 pts)</span>
                      <span className="text-blue-900 font-mono font-bold">
                        {practicalResult.rubricScores.correctnessExplanation.score} / {practicalResult.rubricScores.correctnessExplanation.maxScore}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {practicalResult.rubricScores.correctnessExplanation.comment}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>3. Correction Strategy (20 pts)</span>
                      <span className="text-blue-900 font-mono font-bold">
                        {practicalResult.rubricScores.correctionStrategy.score} / {practicalResult.rubricScores.correctionStrategy.maxScore}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {practicalResult.rubricScores.correctionStrategy.comment}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>4. Validation Rules (20 pts)</span>
                      <span className="text-blue-900 font-mono font-bold">
                        {practicalResult.rubricScores.validationRules.score} / {practicalResult.rubricScores.validationRules.maxScore}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {practicalResult.rubricScores.validationRules.comment}
                    </p>
                  </div>

                  <div className="sm:col-span-2 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>5. Completeness and Clarity (15 pts)</span>
                      <span className="text-blue-900 font-mono font-bold">
                        {practicalResult.rubricScores.completenessClarity.score} / {practicalResult.rubricScores.completenessClarity.maxScore}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {practicalResult.rubricScores.completenessClarity.comment}
                    </p>
                  </div>
                </div>
              </div>

              {/* Strengths & Mistakes/Missing Issues */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-emerald-800 flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Identified Strengths</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {practicalResult.strengths.map((s, idx) => (
                      <li key={idx} className="leading-snug">• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-amber-800 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Mistakes / Missing Issues</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {[...practicalResult.mistakes, ...practicalResult.missingIssues].map((m, idx) => (
                      <li key={idx} className="leading-snug">• {m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommended Improvements */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                <span className="font-bold text-slate-800 block">Recommended Actionable Improvements:</span>
                <ul className="space-y-1 text-slate-600">
                  {practicalResult.recommendedImprovements.map((rec, idx) => (
                    <li key={idx}>• {rec}</li>
                  ))}
                </ul>
              </div>

              {/* Evidence Summary for Competency Update */}
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 text-xs text-blue-950 space-y-1">
                <span className="font-bold block">Evidence Summary for Competency Elevation:</span>
                <p className="leading-relaxed">{practicalResult.evidence}</p>
                <div className="text-[11px] text-blue-800 font-semibold pt-1">
                  Automatic elevation: Level 2.1 → Level 3.2 (+1.1), Gap reduced to 0.8, Confidence elevated to 96%.
                </div>
              </div>

              {/* Mandatory Advisory Notice */}
              <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start space-x-2">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="italic leading-relaxed">
                  {practicalResult.warning}
                </p>
              </div>

              {/* Direct Navigation to Competency Updated Page */}
              <button
                onClick={() => navigate('/competency-updated')}
                className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>Confirm & View Official Competency Elevation Record (+1.1 Elevation)</span>
                <ChevronRight className="w-4 h-4" />
              </button>

            </div>
          )}

          {/* Evaluation Result View */}
          {evaluationResult && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5 animate-fadeIn">
              
              {/* Top Evaluation Result Banner */}
              <div className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                evaluationResult.isPassed
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/80 border-amber-200 text-amber-950'
              }`}>
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shrink-0 ${
                    evaluationResult.isPassed ? 'bg-emerald-700' : 'bg-amber-600'
                  }`}>
                    {evaluationResult.overallScore}%
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider block opacity-75">
                      Evaluation Outcome
                    </span>
                    <h4 className="text-base font-extrabold tracking-tight">
                      {evaluationResult.competencyLevelAwarded}
                    </h4>
                    <p className="text-xs opacity-90 mt-0.5">
                      Status: <strong className="uppercase">{evaluationResult.status}</strong>
                    </p>
                  </div>
                </div>

                {evaluationResult.badgeAwarded && (
                  <div className="bg-white p-3 rounded-lg border border-emerald-300 shadow-2xs text-xs space-y-1 sm:text-right">
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                      Digital Badge Awarded:
                    </span>
                    <div className="font-bold text-slate-900 flex items-center sm:justify-end space-x-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>{evaluationResult.badgeAwarded.title}</span>
                    </div>
                    <div className="text-[10px] font-mono text-slate-500">
                      Code: {evaluationResult.badgeAwarded.code}
                    </div>
                  </div>
                )}
              </div>

              {/* Rubric Criteria Scores */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  MoSPI Standard Rubric Breakdown:
                </h5>
                <div className="grid sm:grid-cols-3 gap-2">
                  {evaluationResult.criteriaScores.map((c, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                      <div className="flex items-center justify-between font-bold text-slate-800">
                        <span className="truncate pr-1">{c.criterion}</span>
                        <span className="text-blue-900 font-mono">{c.score}%</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{c.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths & Improvement Points */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-emerald-800 flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Strengths</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {evaluationResult.strengths.map((s, idx) => (
                      <li key={idx} className="leading-snug">• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-amber-800 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Constructive Recommendations</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {evaluationResult.areasForImprovement.map((a, idx) => (
                      <li key={idx} className="leading-snug">• {a}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verifier Summary */}
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 text-xs text-blue-950">
                <span className="font-bold block mb-1">Cadre Verifier Summary:</span>
                <p className="italic leading-relaxed">{evaluationResult.verifierSummary}</p>
              </div>

              {/* Action to view competency update */}
              <button
                onClick={() => navigate('/competency-updated')}
                className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>View Official Competency Elevation Record & Passport</span>
                <ChevronRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
