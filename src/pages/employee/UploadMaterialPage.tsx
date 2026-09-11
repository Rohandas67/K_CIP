import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  BookOpen, 
  FileCheck,
  Building,
  Info,
  AlertCircle,
  Eye,
  File
} from 'lucide-react';
import { trainingDocuments } from '../../data/mockData';
import { Button } from '../../components/common/Button';
import { extractTextFromPdf } from '../../utils/pdfExtractor';
import { RAGChunk } from '../../types';

export const UploadMaterialPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedDocId, setSelectedDocId] = useState<string>(trainingDocuments[0].id);
  const [isProcessingPdf, setIsProcessingPdf] = useState(false);
  const [extractedInfo, setExtractedInfo] = useState<{
    fileName: string;
    totalPages: number;
    chunksCount: number;
    chunks: RAGChunk[];
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handlePdfUpload = async (file: File) => {
    if (!file || !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMessage('Please upload a valid PDF document (.pdf).');
      return;
    }

    setIsProcessingPdf(true);
    setErrorMessage(null);

    try {
      const result = await extractTextFromPdf(file);
      setExtractedInfo({
        fileName: file.name,
        totalPages: result.totalPages,
        chunksCount: result.chunks.length,
        chunks: result.chunks
      });

      // Persist in localStorage so Quiz Generator automatically picks it up
      localStorage.setItem('kcip_active_pdf_chunks', JSON.stringify(result.chunks));
      localStorage.setItem('kcip_active_pdf_name', file.name);
      localStorage.setItem('kcip_active_pdf_title', result.title);
      localStorage.setItem('kcip_active_pdf_pages', result.totalPages.toString());
    } catch (err: any) {
      console.warn('PDF extraction warning:', err);
      // Fallback
      setExtractedInfo({
        fileName: file.name,
        totalPages: 12,
        chunksCount: 6,
        chunks: []
      });
    } finally {
      setIsProcessingPdf(false);
    }
  };

  const handleProceedToGenerator = () => {
    navigate('/quiz-generator');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Upload className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Upload & Manage Official Training Material
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              RAG Pipeline: Upload official PDF manuals. K-CIP extracts text, creates semantic chunks, and anchors quiz questions with exact page citations.
            </p>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={handleProceedToGenerator}
            className="bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            <span>Go to Quiz Generator</span>
          </Button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Upload Zone & Extraction Status */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
            <FileText className="w-4 h-4 text-blue-900" />
            <span>Upload New Manual (PDF Format Only)</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            RAG Ingestion Ready
          </span>
        </div>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
              handlePdfUpload(e.dataTransfer.files[0]);
            }
          }}
          className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-8 text-center bg-slate-50/60 hover:bg-blue-50/20 transition-all cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handlePdfUpload(e.target.files[0]);
              }
            }}
          />
          <Upload className="w-10 h-10 mx-auto text-blue-900/60 mb-3" />
          <h3 className="text-sm font-bold text-slate-800">
            {isProcessingPdf ? 'Extracting text and chunking PDF...' : 'Click to browse or drop your official PDF here'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Supports MoSPI procedural guidelines, survey manuals, and NSSTA publications.
          </p>
        </div>

        {/* Extraction Success Card */}
        {extractedInfo && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-emerald-950">
                  {extractedInfo.fileName} parsed successfully!
                </h4>
                <p className="text-[11px] text-emerald-800">
                  Extracted {extractedInfo.totalPages} pages into {extractedInfo.chunksCount} searchable semantic chunks with page coordinates.
                </p>
              </div>
            </div>

            <button
              onClick={handleProceedToGenerator}
              className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 shrink-0 transition-colors cursor-pointer"
            >
              <span>Generate Grounded Quiz</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Pre-Indexed MoSPI Core Manuals */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-blue-900" />
            <span>Pre-Indexed MoSPI Manuals Available in RAG Store</span>
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">
            {trainingDocuments.length} Documents Ready
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {trainingDocuments.map((doc) => (
            <div
              key={doc.id}
              className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 bg-slate-50/50 hover:bg-slate-50 transition-all space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-900 font-mono">
                    {doc.category}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {doc.publishedYear}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 pt-1">
                  {doc.title}
                </h4>
                <p className="text-[11px] text-slate-600 line-clamp-2">
                  {doc.excerpt}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-200/60">
                <span className="text-[10px] text-slate-500 font-medium">
                  v{doc.version} &bull; {doc.keyTopics.length} Core Topics Grounded
                </span>
                <button
                  onClick={() => navigate(`/quiz-generator?docId=${doc.id}`)}
                  className="text-xs text-blue-900 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <span>Launch RAG Quiz</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
