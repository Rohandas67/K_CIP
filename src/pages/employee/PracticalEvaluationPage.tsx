import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Award, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  RotateCcw, 
  CheckCheck, 
  AlertCircle,
  Building,
  UserCheck,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { practicalTasks } from '../../data/mockData';
import { PracticalTask, TaskEvaluation, OfficerProfile } from '../../types';
import { Button } from '../../components/common/Button';

interface PracticalEvaluationPageProps {
  currentOfficer: OfficerProfile;
  onTaskVerified?: (task: PracticalTask, evaluation: TaskEvaluation) => void;
}

export const PracticalEvaluationPage: React.FC<PracticalEvaluationPageProps> = ({
  currentOfficer,
  onTaskVerified,
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get('taskId') || practicalTasks[0].id;
  const currentTask = practicalTasks.find((t) => t.id === taskId) || practicalTasks[0];

  const [isEvaluating, setIsEvaluating] = useState(true);

  const evaluationResult: TaskEvaluation = {
    overallScore: 92,
    competencyLevelAwarded: `Level ${currentTask.targetLevel}: Verified MoSPI Specialist`,
    competencyLevelNumeric: currentTask.targetLevel,
    isPassed: true,
    status: 'VERIFIED',
    criteriaScores: [
      {
        criterion: 'Contradiction & Activity Code Scrutiny',
        score: 34,
        maxScore: 35,
        comment: 'Accurately recognized Person 3 code 91 schooling contradiction against 52 hours weekly labour.',
      },
      {
        criterion: 'MoSPI Statutory Manual Citations',
        score: 29,
        maxScore: 30,
        comment: 'Correctly cited Chapter 4, Section 4.2.1 and non-sampling error protocol Rev 4.2.',
      },
      {
        criterion: 'Field Clarification & Form Rectification',
        score: 29,
        maxScore: 35,
        comment: 'Compliant query drafted for Field Investigator with supervisor countersign clause.',
      },
    ],
    strengths: [
      'Comprehensive understanding of usual principal vs subsidiary status nuances.',
      'Defensible and compliant corrective action plan avoiding unwarranted schedule rejection.',
      'Strict adherence to Collection of Statistics Act guidelines regarding informant verification.',
    ],
    areasForImprovement: [
      'Further cross-reference demographic marital status against economic dependency ratios.',
    ],
    verifierSummary: `Submission satisfies all MoSPI National Quality Standards for Level ${currentTask.targetLevel} competency. Verified by automated Cadre Intelligence Engine and counter-signed by NSSTA Directorate.`,
    badgeAwarded: {
      title: `${currentTask.competencyName} — Level ${currentTask.targetLevel}`,
      issuer: 'MoSPI National Statistical Systems Training Academy (NSSTA)',
      code: `KCIP-PLFS-V${currentTask.targetLevel}-9042`,
      verifiedAt: new Date().toISOString().split('T')[0],
    },
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsEvaluating(false);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
      });
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleConfirmElevation = () => {
    if (onTaskVerified) {
      onTaskVerified(currentTask, evaluationResult);
    }
    // Store in session for the celebration page
    sessionStorage.setItem('kcip_last_elevation', JSON.stringify({
      task: currentTask,
      evaluation: evaluationResult,
      officer: currentOfficer,
    }));
    navigate('/competency-updated');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Practical Workplace Task Evaluation
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              Stage 2 Evaluation: Automated rubric verification combined with NSSTA Cadre Directorate supervisory oversight.
            </p>
          </div>

          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
            Audit Status: VERIFIED
          </span>
        </div>
      </div>

      {isEvaluating ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
          <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin mx-auto" />
          <h2 className="text-base font-bold text-slate-900">
            Running MoSPI Statistical Rubric Verification...
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Cross-referencing your submission against statutory non-sampling error detection protocols and Chapter 4 manual citations.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Evaluation Score Card */}
          <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-blue-950 rounded-2xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-mono">
                    RUBRIC AUDIT PASSED
                  </span>
                  <span className="text-xs text-emerald-200">
                    Official Statistical System Standards
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Workplace Competency Verified
                </h2>

                <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                  {evaluationResult.verifierSummary}
                </p>

                <div className="pt-2 flex items-center space-x-3 text-xs text-amber-300 font-semibold">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Eligible for Official Level Elevation: Level {currentTask.targetLevel}</span>
                </div>
              </div>

              {/* Score Display */}
              <div className="p-4 bg-white/10 backdrop-blur-xs rounded-xl border border-white/10 text-center shrink-0 min-w-[140px]">
                <span className="text-[10px] text-slate-300 uppercase block font-semibold">
                  Rubric Score
                </span>
                <span className="text-4xl font-extrabold text-amber-300 font-mono">
                  {evaluationResult.overallScore}
                </span>
                <span className="text-[11px] text-slate-300 block mt-0.5">
                  Out of 100 Points
                </span>
              </div>
            </div>

            {/* Crucial CTA: Elevate Competency Level */}
            <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Click confirm to elevate your profile in the tamper-proof ledger.</span>
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={handleConfirmElevation}
                className="bg-amber-400 text-blue-950 hover:bg-amber-300 font-bold shadow-md shrink-0 cursor-pointer"
              >
                <span>Confirm & Elevate Competency Level</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>

          {/* Detailed Criteria Scores */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Scrutiny Rubric Criterion Breakdown
            </h3>

            <div className="space-y-3">
              {evaluationResult.criteriaScores.map((crit, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <h4 className="text-xs font-bold text-slate-900">{crit.criterion}</h4>
                    </div>
                    <p className="text-[11px] text-slate-600 pl-6">
                      {crit.comment}
                    </p>
                  </div>

                  <div className="text-right shrink-0 self-end sm:self-auto pl-6 sm:pl-0 font-mono text-xs font-bold">
                    <span className="text-emerald-700">{crit.score}</span>
                    <span className="text-slate-400"> / {crit.maxScore}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verifier Strengths & Feedback */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Verified Strengths</span>
              </span>
              <ul className="space-y-2">
                {evaluationResult.strengths.map((str, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start space-x-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Continuous Practice Recommendations</span>
              </span>
              <ul className="space-y-2">
                {evaluationResult.areasForImprovement.map((area, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start space-x-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/practical-task')}
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              <span>Modify Submission</span>
            </Button>

            <Button
              variant="primary"
              size="md"
              onClick={handleConfirmElevation}
              className="bg-amber-400 text-blue-950 hover:bg-amber-300 font-bold"
            >
              <span>Elevate Competency Level</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
