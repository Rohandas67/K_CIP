import React, { useState } from 'react';
import { CheckSquare, CheckCircle2, Clock, XCircle, ShieldCheck, Award } from 'lucide-react';
import { mockAuditLogs } from '../../data/mockData';
import { AuditLogItem } from '../../types';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Table } from '../../components/common/Table';

interface PendingSubmission {
  id: string;
  officerName: string;
  employeeId: string;
  cadre: string;
  division: string;
  taskTitle: string;
  submittedAt: string;
  aiScore: number;
  levelTargeted: string;
  status: 'PENDING' | 'COUNTERSIGNED' | 'REVISION_REQUESTED';
}

export const ApprovalsQueuePage: React.FC = () => {
  const [pendingSubmissions, setPendingSubmissions] = useState<PendingSubmission[]>([
    {
      id: 'sub-1',
      officerName: 'Shri Rajesh Meena',
      employeeId: 'SSS-2022-8419',
      cadre: 'JSO (SSS)',
      division: 'FOD Delhi',
      taskTitle: 'PLFS Household Scrutiny: Detect Contradictions & CAPI Sync Errors',
      submittedAt: '2 hours ago',
      aiScore: 88,
      levelTargeted: 'Level 2: Verified Practitioner',
      status: 'PENDING',
    },
    {
      id: 'sub-2',
      officerName: 'Smt. Priya Sundaram',
      employeeId: 'SSS-2018-4122',
      cadre: 'SSO (SSS)',
      division: 'NAD MoSPI',
      taskTitle: 'Corporate Balance Sheet to GVA (SNA 2025) Synthesis',
      submittedAt: '5 hours ago',
      aiScore: 92,
      levelTargeted: 'Level 3: Proficient Specialist',
      status: 'PENDING',
    },
  ]);

  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(mockAuditLogs);

  const handleApprove = (id: string) => {
    setPendingSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'COUNTERSIGNED' } : s))
    );
  };

  const handleReject = (id: string) => {
    setPendingSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'REVISION_REQUESTED' } : s))
    );
  };

  const auditColumns = [
    {
      header: 'Officer & Cadre',
      accessor: 'officerName' as keyof AuditLogItem,
      render: (log: AuditLogItem) => (
        <div>
          <div className="font-bold text-slate-900">{log.officerName}</div>
          <div className="text-[10px] text-slate-500 font-mono">{log.cadre}</div>
        </div>
      ),
    },
    {
      header: 'Competency Verified',
      accessor: 'competency' as keyof AuditLogItem,
    },
    {
      header: 'Evaluation Result',
      accessor: 'result' as keyof AuditLogItem,
      render: (log: AuditLogItem) => (
        <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          {log.result}
        </span>
      ),
    },
    {
      header: 'Timestamp',
      accessor: 'timestamp' as keyof AuditLogItem,
      render: (log: AuditLogItem) => (
        <span className="font-mono text-slate-500">{log.timestamp}</span>
      ),
    },
    {
      header: 'Verifier',
      accessor: 'verifier' as keyof AuditLogItem,
      render: (log: AuditLogItem) => (
        <span className="text-[11px] text-slate-600">{log.verifier}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex items-center space-x-2">
          <CheckSquare className="w-5 h-5 text-blue-900" />
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Supervisor Verification Queue & Countersignature
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1 max-w-3xl">
          Review workplace tasks evaluated by K-CIP AI engine. Cadre supervisors countersign verified practical submissions to mint official level badges on the ledger.
        </p>
      </div>

      {/* Pending Items */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
          <span>Pending Supervisory Countersignatures</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
            {pendingSubmissions.filter((s) => s.status === 'PENDING').length} Pending
          </span>
        </h2>

        <div className="grid gap-4">
          {pendingSubmissions.map((sub) => (
            <div
              key={sub.id}
              className={`bg-white rounded-xl border p-5 shadow-2xs transition-all ${
                sub.status === 'COUNTERSIGNED'
                  ? 'border-emerald-300 bg-emerald-50/20'
                  : sub.status === 'REVISION_REQUESTED'
                  ? 'border-rose-300 bg-rose-50/20'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-sm">{sub.officerName}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                      {sub.cadre}
                    </span>
                    <span className="text-[11px] text-slate-500">{sub.division}</span>
                    <span className="text-[10px] text-slate-400 font-mono">• {sub.submittedAt}</span>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-800">
                      Task: {sub.taskTitle}
                    </h3>
                    <div className="text-xs text-slate-600 mt-1 flex items-center space-x-3">
                      <span>Target: <strong className="text-slate-800">{sub.levelTargeted}</strong></span>
                      <span>•</span>
                      <span>
                        AI Evaluation Score:{' '}
                        <strong className="text-emerald-700 font-mono">{sub.aiScore}% (PASSED)</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 shrink-0">
                  {sub.status === 'PENDING' ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReject(sub.id)}
                      >
                        <XCircle className="w-3.5 h-3.5 mr-1 text-rose-600" />
                        <span>Request Revision</span>
                      </Button>
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleApprove(sub.id)}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                        <span>Countersign & Issue Badge</span>
                      </Button>
                    </>
                  ) : sub.status === 'COUNTERSIGNED' ? (
                    <span className="text-xs font-bold text-emerald-800 flex items-center space-x-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Countersigned & Credential Minted</span>
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-rose-800 flex items-center space-x-1">
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>Revision Requested to Officer</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-900">
          Official Cadre Verification Ledger & Audit Log
        </h2>
        <Table<AuditLogItem>
          data={auditLogs}
          columns={auditColumns}
          keyExtractor={(l) => l.id}
          pageSize={5}
        />
      </div>
    </div>
  );
};
