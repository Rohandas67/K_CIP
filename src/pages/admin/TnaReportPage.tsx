import React, { useState } from 'react';
import { FileText, Download, Printer, CheckCircle2, Building, Award } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';

export const TnaReportPage: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExported(true);
      setTimeout(() => setExported(false), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                MoSPI Annual Training Needs Analysis (TNA) Report 2026-27
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Synthesized by K-CIP Competency Intelligence from 1,690 officer matrices, field scrutiny error logs, and practical workplace task verifications.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
            >
              <Printer className="w-3.5 h-3.5 mr-1" />
              <span>Print Report</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              isLoading={isExporting}
              onClick={handleExport}
            >
              <Download className="w-3.5 h-3.5 mr-1 text-amber-300" />
              <span>Export Formal TNA PDF</span>
            </Button>
          </div>
        </div>

        {exported && (
          <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              MoSPI Annual TNA Report generated successfully and dispatched to NSSTA Academic Committee.
            </span>
          </div>
        )}
      </div>

      {/* Formal Document Container */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6 max-w-4xl mx-auto">
        {/* Document Header */}
        <div className="text-center pb-6 border-b border-slate-200 space-y-1">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Government of India • Ministry of Statistics and Programme Implementation
          </div>
          <h2 className="text-lg font-extrabold text-blue-950">
            National Statistical Systems Training Academy (NSSTA)
          </h2>
          <p className="text-xs text-slate-600 font-medium">
            Comprehensive Training Needs Analysis (TNA) & Cadre Capacity Building Roadmap (2026-2028)
          </p>
          <div className="text-[10px] text-slate-400 font-mono pt-1">
            Document Reference: MoSPI/NSSTA/TNA-2026/SIH26101-KCIP
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900">
            1. Executive Summary & Diagnostic Findings
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed text-justify">
            An algorithmic audit of 1,690 personnel across the Subordinate Statistical Service (SSS) and Indian Statistical Service (ISS) reveals an aggregate national competency readiness index of <strong>77.2%</strong>. While foundational survey enumeration is robust (92% proficiency), significant procedural decay and technical capability bottlenecks exist in automated CAPI data validation, high-frequency nowcasting, and corporate balance sheet compilation under the emerging SNA 2025 revamping.
          </p>
        </div>

        {/* Priority Interventions Grid */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900">
            2. Priority Cadre Interventions (Urgency Matrix)
          </h3>
          <div className="grid md:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
              <span className="text-[10px] font-bold text-rose-700 uppercase">Tier 1: Immediate Fieldwork</span>
              <h4 className="font-bold text-slate-900">CAPI Error Protocols</h4>
              <p className="text-[11px] text-slate-600">
                Mandate 8-hour iGOT e-learning module on tablet sync exception handling before upcoming PLFS quarterly rounds.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
              <span className="text-[10px] font-bold text-amber-700 uppercase">Tier 2: National Accounts</span>
              <h4 className="font-bold text-slate-900">Corporate GVA Synthesis</h4>
              <p className="text-[11px] text-slate-600">
                Residential workshop at NSSTA Greater Noida for 80 SSO officers bridging MCA-21 accounts to basic prices.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
              <span className="text-[10px] font-bold text-blue-700 uppercase">Tier 3: Future Modernization</span>
              <h4 className="font-bold text-slate-900">Remote Sensing & Privacy</h4>
              <p className="text-[11px] text-slate-600">
                Introduce ISRO satellite imagery calibration and differential privacy modules into the probationer ISS syllabus.
              </p>
            </div>
          </div>
        </div>

        {/* Target Allocation Table */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900">
            3. Training Capacity Allotment by Cadre
          </h3>
          <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-2.5">Cadre Stream</th>
                <th className="p-2.5">Target Strength</th>
                <th className="p-2.5">Core Mandatory Course</th>
                <th className="p-2.5">Delivery Channel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-2.5 font-bold">Junior Statistical Officers (JSO)</td>
                <td className="p-2.5 font-mono">820 Officials</td>
                <td className="p-2.5">PLFS & CAPI Microdata Scrutiny</td>
                <td className="p-2.5">iGOT Karmayogi</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">Senior Statistical Officers (SSO)</td>
                <td className="p-2.5 font-mono">540 Officials</td>
                <td className="p-2.5">SNA 2025 & CPI Imputation Rules</td>
                <td className="p-2.5">Blended / NSSTA</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">Indian Statistical Service (ISS)</td>
                <td className="p-2.5 font-mono">330 Officers</td>
                <td className="p-2.5">Big Data Nowcasting & Differential Privacy</td>
                <td className="p-2.5">NSSTA Residential</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Signatures */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div>
            <div className="font-bold text-slate-900">Director General (Training)</div>
            <div className="text-[11px]">National Statistical Systems Training Academy</div>
          </div>
          <div className="text-right">
            <div className="font-bold text-slate-900">K-CIP Analytics Engine</div>
            <div className="text-[11px] font-mono">Smart India Hackathon SIH26101</div>
          </div>
        </div>

      </div>
    </div>
  );
};
