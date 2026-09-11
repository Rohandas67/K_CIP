import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Upload, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw,
  ShieldCheck,
  Quote,
  Layers,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { trainingDocuments } from '../data/mockData';
import { TrainingDocument, QuizQuestion } from '../types';
import { apiService } from '../services/api';

interface SourceGroundedQuizProps {
  initialCompetencyName?: string;
  onCompleteQuiz?: (score: number, passed: boolean) => void;
}

export const SourceGroundedQuiz: React.FC<SourceGroundedQuizProps> = ({
  initialCompetencyName,
  onCompleteQuiz,
}) => {
  const [selectedDocId, setSelectedDocId] = useState<string>(trainingDocuments[0].id);
  const [customTitle, setCustomTitle] = useState('');
  const [customExcerpt, setCustomExcerpt] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [targetLevel, setTargetLevel] = useState('Level 2: Practitioner');

  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qIndex: number]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generationSource, setGenerationSource] = useState<string>('');

  const currentDoc = trainingDocuments.find(d => d.id === selectedDocId) || trainingDocuments[0];

  const handleGenerateQuiz = async () => {
    setIsLoading(true);
    setIsSubmitted(false);
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);

    const docTitle = isCustom ? customTitle || 'Custom MoSPI Manual' : currentDoc.title;
    const docExcerpt = isCustom ? customExcerpt : currentDoc.excerpt;

    try {
      const res = await apiService.generateQuiz({
        documentTitle: docTitle,
        documentExcerpt: docExcerpt,
        competencyName: initialCompetencyName || 'Official Statistics Methodology & Scrutiny',
        targetLevel
      });
      setQuestions(res.questions);
      setGenerationSource(res.source);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectOption = (qIndex: number, optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [qIndex]: optionIndex
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correct++;
      }
    });
    return {
      correct,
      total: questions.length,
      percentage: Math.round((correct / questions.length) * 100)
    };
  };

  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
    const score = calculateScore();
    if (onCompleteQuiz) {
      onCompleteQuiz(score.percentage, score.percentage >= 70);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Source-Grounded Competency Assessment
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Generates rigorous, zero-hallucination questions derived directly from official MoSPI manuals, statistical operational circulars, and NSSTA training coursewares with verifiable citations.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Grounded Citations</span>
            </span>
          </div>
        </div>
      </div>

      {/* Quiz Configuration Panel */}
      {questions.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-6">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            1. Select MoSPI Reference Manual or Upload Source Text
          </h2>

          <div className="flex items-center space-x-3 text-xs font-semibold">
            <button
              onClick={() => setIsCustom(false)}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                !isCustom ? 'bg-blue-900 text-white border-blue-900' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Standard MoSPI Manuals Library
            </button>
            <button
              onClick={() => setIsCustom(true)}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                isCustom ? 'bg-blue-900 text-white border-blue-900' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Upload / Paste Custom Guidelines
            </button>
          </div>

          {!isCustom ? (
            <div className="grid md:grid-cols-2 gap-3">
              {trainingDocuments.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedDocId === doc.id
                      ? 'border-blue-900 bg-blue-50/50 ring-2 ring-blue-900/10'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-semibold text-blue-900 px-2 py-0.5 bg-blue-100 rounded">
                      {doc.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{doc.version}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mt-2">{doc.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{doc.summary}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {doc.keyTopics.map((topic, i) => (
                      <span key={i} className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Document Title / Circular Identifier
                </label>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="e.g., MoSPI Circular on Treatment of Non-Response in ASI 2024-25"
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Document Text / Operational Excerpt
                </label>
                <textarea
                  rows={6}
                  value={customExcerpt}
                  onChange={(e) => setCustomExcerpt(e.target.value)}
                  placeholder="Paste official text or rules here..."
                  className="w-full text-xs font-mono p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-hidden"
                />
              </div>
            </div>
          )}

          {/* Target Level */}
          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-slate-600">Target Competency Benchmark:</span>
              <select
                value={targetLevel}
                onChange={(e) => setTargetLevel(e.target.value)}
                className="text-xs font-semibold border border-slate-300 rounded-md px-2.5 py-1.5 text-slate-800"
              >
                <option>Level 1: Novice / Foundational</option>
                <option>Level 2: Practitioner</option>
                <option>Level 3: Proficient Specialist</option>
              </select>
            </div>

            <button
              id="generate-grounded-quiz-btn"
              onClick={handleGenerateQuiz}
              disabled={isLoading}
              className="px-5 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-2 shadow-sm transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Extracting & Grounding Questions...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Generate Grounded Assessment</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Active Quiz View */}
      {questions.length > 0 && (
        <div className="space-y-6">
          {/* Quiz Top Navigation Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-700">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span className="text-xs text-slate-400">|</span>
              <span className="text-xs font-medium text-blue-900 bg-blue-50 px-2 py-0.5 rounded">
                Bloom's: {questions[currentQuestionIndex].bloomsLevel}
              </span>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>{questions[currentQuestionIndex].confidenceScore}% Factual Grounding</span>
              </span>
            </div>

            <div className="flex items-center space-x-2">
              {isSubmitted ? (
                <button
                  onClick={() => {
                    setQuestions([]);
                    setIsSubmitted(false);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center space-x-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>New Quiz</span>
                </button>
              ) : (
                <div className="text-xs font-medium text-slate-500">
                  {Object.keys(selectedAnswers).length} of {questions.length} Answered
                </div>
              )}
            </div>
          </div>

          {/* Current Question Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-6">
            <div className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 leading-snug">
                {questions[currentQuestionIndex].question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {questions[currentQuestionIndex].options.map((option, optIdx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;
                const isCorrect = questions[currentQuestionIndex].correctIndex === optIdx;

                let stateClasses = 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/60';

                if (isSubmitted) {
                  if (isCorrect) {
                    stateClasses = 'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-semibold ring-1 ring-emerald-500';
                  } else if (isSelected && !isCorrect) {
                    stateClasses = 'border-rose-400 bg-rose-50/80 text-rose-950';
                  } else {
                    stateClasses = 'border-slate-200 opacity-60';
                  }
                } else if (isSelected) {
                  stateClasses = 'border-blue-900 bg-blue-50/70 text-blue-950 font-semibold ring-1 ring-blue-900';
                }

                return (
                  <div
                    key={optIdx}
                    onClick={() => handleSelectOption(currentQuestionIndex, optIdx)}
                    className={`p-4 rounded-xl border text-xs cursor-pointer transition-all flex items-start space-x-3 ${stateClasses}`}
                  >
                    <div className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                      {String.fromCharCode(65 + optIdx)}
                    </div>
                    <div className="flex-1 leading-relaxed">
                      {option}
                    </div>
                    {isSubmitted && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {isSubmitted && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Verified Citation Box (Shown on Submission or Review) */}
            {isSubmitted && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-start space-x-2">
                  <Quote className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-bold text-blue-950 uppercase tracking-wider block">
                      Verifiable MoSPI Source Citation:
                    </span>
                    <p className="text-xs text-slate-700 italic font-mono mt-1 bg-white p-2.5 rounded border border-slate-200">
                      "{questions[currentQuestionIndex].citation}"
                    </p>
                  </div>
                </div>

                <div className="pl-6 space-y-1">
                  <span className="text-[11px] font-bold text-slate-700 block">Pedagogical Explanation:</span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {questions[currentQuestionIndex].explanation}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Question Stepper */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                disabled={currentQuestionIndex === 0}
                onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg disabled:opacity-40 transition-colors"
              >
                Previous
              </button>

              <div className="flex items-center space-x-1">
                {questions.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentQuestionIndex(i)}
                    className={`w-7 h-7 rounded-md text-xs font-bold transition-all ${
                      currentQuestionIndex === i
                        ? 'bg-blue-900 text-white'
                        : isSubmitted
                        ? selectedAnswers[i] === questions[i].correctIndex
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                        : selectedAnswers[i] !== undefined
                        ? 'bg-slate-200 text-slate-800'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              {currentQuestionIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))}
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-lg transition-colors flex items-center space-x-1"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : !isSubmitted ? (
                <button
                  id="submit-quiz-answers-btn"
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg shadow-sm transition-colors flex items-center space-x-1"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit & Verify</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setQuestions([]);
                    setIsSubmitted(false);
                  }}
                  className="px-4 py-2 text-xs font-bold text-blue-900 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors"
                >
                  Close Quiz
                </button>
              )}
            </div>
          </div>

          {/* Results Summary Card when Submitted */}
          {isSubmitted && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Assessment Result</span>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Score: {calculateScore().percentage}% ({calculateScore().correct} of {calculateScore().total} Correct)
                  </h3>
                  <p className="text-xs text-slate-600">
                    {calculateScore().percentage >= 75
                      ? 'Benchmark met! Your theoretical mastery of this MoSPI manual is verified. Proceed to Workplace Task Verification to earn your practical badge.'
                      : 'Benchmark not met (75% required). Review the source citations above and retake the assessment.'}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setSelectedAnswers({});
                      setCurrentQuestionIndex(0);
                    }}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
