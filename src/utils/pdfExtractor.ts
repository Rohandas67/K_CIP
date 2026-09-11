import * as pdfjsLib from 'pdfjs-dist';
import { RAGChunk } from '../types';

// Configure pdfjs worker with fallback handling
try {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version || '4.10.38'}/pdf.worker.min.mjs`;
} catch (e) {
  console.warn('PDF.js worker initialization note:', e);
}

export interface ExtractedPage {
  pageNumber: number;
  text: string;
}

export interface ExtractedDocument {
  title: string;
  totalPages: number;
  pages: ExtractedPage[];
  chunks: RAGChunk[];
  rawText: string;
  wordCount: number;
}

/**
 * Universal extractor supporting PDF, TXT, Markdown, CSV, and JSON files
 */
export async function extractTextFromFile(file: File): Promise<ExtractedDocument> {
  const fileName = file.name || 'Uploaded Document';
  const ext = fileName.split('.').pop()?.toLowerCase() || '';

  if (ext === 'pdf') {
    return extractTextFromPdf(file);
  }

  // Plain text, Markdown, CSV, or JSON
  const rawText = await file.text();
  const docTitle = fileName.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
  return processRawTextToDocument(rawText, docTitle, fileName);
}

/**
 * Process raw string input (pasted text or direct manual entry) into chunks
 */
export function processRawTextToDocument(rawText: string, docTitle: string, sourceName?: string): ExtractedDocument {
  const cleanText = rawText.trim();
  const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;
  
  if (!cleanText) {
    return {
      title: docTitle,
      totalPages: 1,
      pages: [{ pageNumber: 1, text: '' }],
      chunks: [],
      rawText: '',
      wordCount: 0
    };
  }

  // Break text into logical pages/sections (~300 words per pseudo-page)
  const paragraphs = cleanText.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  const pages: ExtractedPage[] = [];
  let currentPageText = '';
  let pageNum = 1;

  for (const para of paragraphs) {
    if ((currentPageText + '\n\n' + para).split(/\s+/).length > 350) {
      if (currentPageText.trim()) {
        pages.push({ pageNumber: pageNum++, text: currentPageText.trim() });
      }
      currentPageText = para;
    } else {
      currentPageText = currentPageText ? `${currentPageText}\n\n${para}` : para;
    }
  }
  if (currentPageText.trim()) {
    pages.push({ pageNumber: pageNum, text: currentPageText.trim() });
  }

  // Generate semantic chunks from paragraphs
  const chunks: RAGChunk[] = [];
  let chunkIdx = 1;

  for (const page of pages) {
    const pageChunks = splitIntoChunks(page.text, docTitle, page.pageNumber, sourceName);
    chunks.push(...pageChunks);
  }

  return {
    title: docTitle,
    totalPages: Math.max(1, pages.length),
    pages,
    chunks: chunks.length > 0 ? chunks : [
      {
        id: `chunk-raw-1`,
        docId: docTitle,
        sourceDocument: sourceName || docTitle,
        sourcePage: 1,
        text: cleanText.substring(0, 800),
        keywords: extractKeywords(cleanText)
      }
    ],
    rawText: cleanText,
    wordCount
  };
}

/**
 * Extracts text page by page from an uploaded PDF File with binary stream fallback
 */
export async function extractTextFromPdf(file: File): Promise<ExtractedDocument> {
  const docTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
  const arrayBuffer = await file.arrayBuffer();

  try {
    const loadingTask = pdfjsLib.getDocument({ 
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false
    });
    const pdf = await loadingTask.promise;
    const numPages = pdf.numPages;

    const pages: ExtractedPage[] = [];
    const chunks: RAGChunk[] = [];
    let fullTextAccumulator = '';

    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      try {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => (item.str ? item.str : ''))
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();

        if (pageText) {
          pages.push({
            pageNumber: pageNum,
            text: pageText
          });
          fullTextAccumulator += `\n${pageText}`;

          const pageChunks = splitIntoChunks(pageText, docTitle, pageNum, file.name);
          chunks.push(...pageChunks);
        }
      } catch (pageErr) {
        console.warn(`Error extracting text on page ${pageNum}:`, pageErr);
      }
    }

    // If PDF.js extracted text successfully
    if (fullTextAccumulator.trim().length > 40 && chunks.length > 0) {
      return {
        title: docTitle,
        totalPages: numPages,
        pages: pages.length > 0 ? pages : [{ pageNumber: 1, text: fullTextAccumulator }],
        chunks,
        rawText: fullTextAccumulator.trim(),
        wordCount: fullTextAccumulator.trim().split(/\s+/).length
      };
    }
  } catch (pdfErr) {
    console.warn('Standard PDF.js extraction encountered notice, trying binary stream reader:', pdfErr);
  }

  // Fallback: Binary Text Stream Extractor for PDFs without worker
  const streamText = extractTextFromPdfBuffer(arrayBuffer);
  if (streamText.trim().length > 50) {
    return processRawTextToDocument(streamText, docTitle, file.name);
  }

  // If the PDF is a scanned image with no readable text, alert with descriptive title
  const noticeText = `Document: ${docTitle}. This uploaded PDF appears to be a scanned image or protected file without an accessible embedded text layer. Please copy/paste the document text directly into the "Direct Text / Paste Material" tab for 100% accurate RAG assessment generation.`;
  
  return {
    title: docTitle,
    totalPages: 1,
    pages: [{ pageNumber: 1, text: noticeText }],
    chunks: [
      {
        id: `chunk-scan-1`,
        docId: docTitle,
        sourceDocument: file.name,
        sourcePage: 1,
        text: noticeText,
        keywords: ['scanned', 'manual', 'paste', 'text']
      }
    ],
    rawText: noticeText,
    wordCount: noticeText.split(/\s+/).length
  };
}

/**
 * Fast client-side binary stream text recovery for PDFs
 */
function extractTextFromPdfBuffer(buffer: ArrayBuffer): string {
  try {
    const bytes = new Uint8Array(buffer);
    let str = '';
    // Sample first 1MB if huge
    const limit = Math.min(bytes.length, 1024 * 1024);
    for (let i = 0; i < limit; i++) {
      str += String.fromCharCode(bytes[i]);
    }

    // Extract text in parentheses (text) Tj or TJ
    const extractedLines: string[] = [];
    const textMatches = str.match(/\(([^()]{3,200})\)\s*T[jJ]/g);
    if (textMatches) {
      for (const m of textMatches) {
        const cleaned = m.replace(/^[(\s]+/, '').replace(/[)\s*T[jJ]]+$/, '').trim();
        if (cleaned.length > 3 && /[a-zA-Z]/.test(cleaned)) {
          extractedLines.push(cleaned);
        }
      }
    }

    // If matches found
    if (extractedLines.length > 5) {
      return extractedLines.join(' ');
    }

    // General printable ASCII blocks
    const asciiWords = str.match(/[A-Za-z0-9,.:;'"\-\s]{4,}/g) || [];
    const plausibleWords = asciiWords
      .filter((w) => w.length > 15 && /[a-zA-Z]{3,}/.test(w))
      .slice(0, 80);
    return plausibleWords.join(' ');
  } catch {
    return '';
  }
}

/**
 * Splits text into overlapping paragraph/sentence chunks
 */
function splitIntoChunks(
  text: string, 
  docTitle: string, 
  pageNumber: number, 
  sourceDocument?: string
): RAGChunk[] {
  if (!text || text.trim().length === 0) return [];

  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const chunks: RAGChunk[] = [];
  let currentText = '';
  let chunkIdx = 1;

  for (const sentence of sentences) {
    if ((currentText + ' ' + sentence).length > 500) {
      if (currentText.trim().length > 30) {
        chunks.push({
          id: `chunk-${pageNumber}-${chunkIdx++}`,
          docId: docTitle,
          sourceDocument: sourceDocument || docTitle,
          sourcePage: pageNumber,
          text: currentText.trim(),
          keywords: extractKeywords(currentText)
        });
      }
      currentText = sentence;
    } else {
      currentText += ' ' + sentence;
    }
  }

  if (currentText.trim().length > 30) {
    chunks.push({
      id: `chunk-${pageNumber}-${chunkIdx++}`,
      docId: docTitle,
      sourceDocument: sourceDocument || docTitle,
      sourcePage: pageNumber,
      text: currentText.trim(),
      keywords: extractKeywords(currentText)
    });
  }

  return chunks;
}

/**
 * Keyword extraction for vector / keyword retrieval
 */
export function extractKeywords(text: string): string[] {
  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'that', 'this', 'from', 'which', 'are', 'were', 
    'have', 'been', 'will', 'shall', 'each', 'such', 'their', 'there', 'must', 
    'under', 'more', 'about', 'into', 'than', 'them', 'these', 'those'
  ]);
  const words = text.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
  const freq: Record<string, number> = {};
  for (const w of words) {
    if (!stopWords.has(w)) {
      freq[w] = (freq[w] || 0) + 1;
    }
  }
  return Object.keys(freq).sort((a, b) => freq[b] - freq[a]).slice(0, 8);
}

/**
 * Smart Semantic Chunk Retrieval
 * Ensures high fidelity coverage of the user's uploaded material
 */
export function retrieveRelevantChunks(
  chunks: RAGChunk[],
  competency: string,
  bloomsLevel: string,
  maxChunks: number = 6
): RAGChunk[] {
  if (!chunks || chunks.length === 0) return [];

  // If there are few chunks, return all of them so Gemini has full context of the material!
  if (chunks.length <= maxChunks) {
    return chunks;
  }

  const queryTerms = `${competency} ${bloomsLevel}`.toLowerCase().split(/\s+/).filter((t) => t.length > 2);

  // Score chunks by relevance and content density
  const scored = chunks.map((chunk, index) => {
    const chunkText = chunk.text.toLowerCase();
    let matchScore = 0;

    // Score on competency query terms
    for (const term of queryTerms) {
      if (chunkText.includes(term)) {
        matchScore += 15;
      }
    }

    // Score on chunk's own keyword richness
    if (chunk.keywords && chunk.keywords.length > 0) {
      matchScore += chunk.keywords.length * 2;
    }

    // Give bonus to longer substantive chunks
    if (chunk.text.length > 150) {
      matchScore += 10;
    }

    // Stratified index spread to guarantee coverage across beginning, middle, and end
    const spreadBonus = Math.sin((index / chunks.length) * Math.PI) * 5;

    return { 
      chunk, 
      score: matchScore + spreadBonus,
      index 
    };
  });

  // Sort by score
  scored.sort((a, b) => b.score - a.score);

  // Take the top chunks and re-order them chronologically by page and sequence
  const topChunks = scored.slice(0, maxChunks).map((s) => s.chunk);
  topChunks.sort((a, b) => (a.sourcePage || 1) - (b.sourcePage || 1));

  return topChunks;
}

