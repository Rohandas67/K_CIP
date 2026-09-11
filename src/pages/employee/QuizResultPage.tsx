import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  BookOpen, 
  ShieldCheck, 
  Sparkles,
  Layers,
  FileText
} from 'lucide-react';
import { mockQuizQuestions } from '../../data/mockData';
import { QuizQuestion } from '../../types';
import { Button } from '../../components/common/Button';

export const QuizResultPage: React.FC = () => {
  const navigate = useNavigate();

  const savedResultStr = sessionStorage.getItem('kcip_active_quiz_result');
  let result = {
    score: 72,
    correctCount: 3,
    totalCount: 4,
    passed: true,
    questions: mockQuizQuestions,
    selectedAnswers: { 0: 1, 1: 0, 2: 1, 3: 0 } as Record<number, number>,
    docTitle: 'MoSPI PLFS Field Scrutiny & CAPI Validation Manual (Rev 4.2)',
    completedAt: new Date().toISOString(),
    competencyName: 'Data Quality',
    previousScore: 60,
    diagnosticScore: 56
  };

  if (savedResultStr) {
    try {
      result = { ...result, ...JSON.parse(savedResultStr) };
    } catch {}
  }

  const isPassed = result.score >= 70;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Result Hero Banner */}
      <div className={`rounded-2xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden ${
        isPassed
          ? 'bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950'
          : 'bg-gradient-to-br from-rose-950 via-slate-900 to-slate-900'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-blue-950">
                STAGE 1 PROCEDURAL VERIFICATION
              </span>
              <span className="text-xs text-slate-300">
                Target Competency: <strong className="text-amber-300">Data Quality</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Procedural Knowledge Demonstrated
            </h1>

            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Assessment completed for <strong>Anjali Sharma</strong>. Procedural rules for data quality scrutiny, outlier bounds, and category validation verified from MoSPI grounding manuals.
            </p>
          </div>

          {/* Score Badge */}
          <div className="p-4 bg-white/10 backdrop-blur-xs rounded-xl border border-white/10 text-center shrink-0 min-w-[150px]">
            <span className="text-[10px] text-slate-300 uppercase block font-semibold">
              New Quiz Score
            </span>
            <span className="text-4xl font-extrabold text-amber-300 font-mono">
              72%
            </span>
            <span className="text-[11px] text-emerald-400 font-semibold block mt-0.5">
              +12% vs Previous
            </span>
          </div>
        </div>

        {/* Learning Trajectory Comparison Cards */}
        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Initial Diagnostic
            </span>
            <span className="text-xl font-extrabold text-slate-300 font-mono">
              56%
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              Baseline gap identification
            </span>
          </div>

          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Previous Quiz Score
            </span>
            <span className="text-xl font-extrabold text-slate-300 font-mono">
              60%
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              Pre-learning score
            </span>
          </div>

          <div className="bg-emerald-950/40 rounded-xl p-3 border border-emerald-500/30">
            <span className="text-[10px] uppercase font-bold text-emerald-300 block">
              New Score After Learning
            </span>
            <span className="text-xl font-extrabold text-emerald-400 font-mono">
              72%
            </span>
            <span className="text-[10px] text-emerald-300 font-medium block mt-0.5">
              Demonstrated & Saved
            </span>
          </div>
        </div>

        {/* Primary Stage 2 Next Step CTA: Continue to Practical Task */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-xs text-amber-300 font-semibold">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Ready for Stage 2: Perform practical workplace scrutiny on the agricultural dataset.</span>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/practical-task')}
            className="bg-amber-400 text-blue-950 hover:bg-amber-300 font-extrabold shadow-md shrink-0 cursor-pointer text-sm px-5 py-2.5"
          >
            <Award className="w-4 h-4 mr-1.5 text-blue-950" />
            <span>Continue to Practical Task</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </div>

      {/* Question by Question Review */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-blue-900" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Detailed Question Analysis & MoSPI Grounding
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            Anchored to: {result.docTitle}
          </span>
        </div>

        <div className="divide-y divide-slate-100 p-4 space-y-6">
          {result.questions.map((q: QuizQuestion, idx: number) => {
            const userChoice = result.selectedAnswers[idx];
            const isCorrect = userChoice === q.correctIndex;

            return (
              <div key={q.id || idx} className="pt-4 first:pt-0 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start space-x-2.5">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {q.question}
                      </h4>
                      <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">
                        Bloom's Level: {q.bloomsLevel}
                      </span>
                    </div>
                  </div>

                  {isCorrect ? (
                    <span className="text-xs font-bold text-emerald-700 flex items-center space-x-1 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Correct</span>
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-rose-600 flex items-center space-x-1 shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span>Incorrect</span>
                    </span>
                  )}
                </div>

                {/* Options Breakdown */}
                <div className="grid sm:grid-cols-2 gap-2 pl-8">
                  {q.options.map((opt, oIdx) => {
                    const isUserPick = userChoice === oIdx;
                    const isRightAnswer = q.correctIndex === oIdx;

                    let bgClass = 'bg-slate-50 border-slate-200 text-slate-700';
                    if (isRightAnswer) {
                      bgClass = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold';
                    } else if (isUserPick && !isRightAnswer) {
                      bgClass = 'bg-rose-50 border-rose-300 text-rose-950 font-bold';
                    }

                    return (
                      <div
                        key={oIdx}
                        className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${bgClass}`}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-bold">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <span>{opt}</span>
                        </div>
                        {isRightAnswer && (
                          <span className="text-[10px] font-bold text-emerald-700">
                            (Official Standard)
                          </span>
                        )}
                        {isUserPick && !isRightAnswer && (
                          <span className="text-[10px] font-bold text-rose-600">
                            (Your Answer)
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Statutory Citation Box */}
                <div className="pl-8 text-xs text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex items-center space-x-1.5 text-blue-900 font-bold text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-900" />
                    <span>Statutory Manual Citation:</span>
                  </div>
                  <p className="font-mono text-[11px] text-slate-800">
                    {q.citation}
                  </p>
                  <p className="text-[11px] text-slate-600 pt-0.5">
                    {q.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/quiz-generator')}
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1 text-slate-500" />
          <span>Retake Grounded Quiz</span>
        </Button>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/dashboard')}
          >
            <span>Dashboard</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/practical-task')}
            className="bg-amber-400 text-blue-950 hover:bg-amber-300 font-bold"
          >
            <Award className="w-4 h-4 mr-1" />
            <span>Launch Practical Task</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
