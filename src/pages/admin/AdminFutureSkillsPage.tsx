import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Satellite, 
  Cpu, 
  Lock, 
  TrendingUp, 
  Globe, 
  CheckCircle2, 
  ArrowRight,
  GraduationCap,
  Layers,
  Calendar
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { MetricCard } from '../../components/common/Card';
import { ProgressBar } from '../../components/common/ProgressBar';

export const AdminFutureSkillsPage: React.FC = () => {
  const navigate = useNavigate();

  const futureSkillDomains = [
    {
      id: 'geo-spatial',
      title: 'Satellite Remote Sensing & Geo-Spatial Crop Analytics',
      cluster: 'Earth Observation',
      description:
        'Fusing ISRO Bhuvan satellite imagery with NSS agricultural schedules to estimate crop yields, disaster losses, and land use without extensive manual canvas enumeration.',
      readinessScore: 32,
      targetYear: '2027',
      priority: 'Strategic Urgency',
      icon: Satellite,
      pilotPartners: ['ISRO SAC Ahmedabad', 'NSSTA Greater Noida', 'ICAR'],
    },
    {
      id: 'high-frequency',
      title: 'High-Frequency Economic Nowcasting via Big Data Streams',
      cluster: 'Big Data & Macro Analytics',
      description:
        'Synthesizing real-time transaction streams (GST e-way bills, UPI retail volume, FASTag toll passages) to provide flash GDP and industrial output estimates 45 days ahead of survey data.',
      readinessScore: 48,
      targetYear: '2026',
      priority: 'Immediate Operationalization',
      icon: TrendingUp,
      pilotPartners: ['National Accounts Division (NAD)', 'IIT Delhi', 'RBI'],
    },
    {
      id: 'privacy-preserving',
      title: 'Differential Privacy & Synthetic Microdata Anonymization',
      cluster: 'Data Governance & DPDP Act 2023',
      description:
        'Algorithmic noise injection (epsilon-differential privacy) and mathematical synthesis of household survey records to safely release open microdata while preventing deanonymization.',
      readinessScore: 24,
      targetYear: '2028',
      priority: 'Statutory Compliance',
      icon: Lock,
      pilotPartners: ['Data Privacy Authority', 'Computer Center MoSPI'],
    },
    {
      id: 'automated-scraping',
      title: 'Automated Web Scraping & Scanner Data for High-Frequency CPI',
      cluster: 'Price Statistics',
      description:
        'Web scraping e-commerce platforms and ingesting supermarket point-of-sale barcodes to compute daily, high-resolution consumer price indices without paper price schedules.',
      readinessScore: 56,
      targetYear: '2026',
      priority: 'In Active Deployment',
      icon: Cpu,
      pilotPartners: ['Price Statistics Division (PSD)', 'IIM Ahmedabad'],
    },
    {
      id: 'seea-natural-capital',
      title: 'Natural Capital Accounting & SEEA Environmental Frameworks',
      cluster: 'Environmental Statistics',
      description:
        'UN System of Environmental-Economic Accounting (SEEA) compilation: quantifying forest carbon sequestration, groundwater depletion, and soil health in National Accounts.',
      readinessScore: 39,
      targetYear: '2027',
      priority: 'Strategic Urgency',
      icon: Globe,
      pilotPartners: ['MoEFCC', 'NSSTA', 'UN Statistics Division'],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-blue-950 font-mono">
                VIKSIT BHARAT 2047
              </span>
              <span className="text-xs text-slate-300">
                MoSPI National Statistical Modernization Strategy
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight mt-1">
              Future Skills Horizon & Transition Framework
            </h1>

            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Forecasting statistical competency obsolescence and incubating next-generation capabilities (satellite analytics, differential privacy, big data nowcasting) for ISS & SSS cadres.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              onClick={() => navigate('/admin/skill-gaps')}
            >
              <span>Current Gaps</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="bg-amber-400 text-blue-950 hover:bg-amber-300"
              onClick={() => navigate('/admin/training-effectiveness')}
            >
              <span>TNA Analytics</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          label="Future Domains Incubated"
          value="5 Strategic Clusters"
          subtext="MoSPI Modernization Roadmap"
          icon={<Sparkles className="w-4 h-4 text-amber-500" />}
        />
        <MetricCard
          label="Overall Cadre Future Readiness"
          value="39.8%"
          subtext="Target: 75% by 2030"
          icon={<TrendingUp className="w-4 h-4 text-blue-900" />}
          trend={{ value: 'Early Stage Pipeline', isPositive: true }}
        />
        <MetricCard
          label="Officers in Emerging Tech Pilots"
          value="480 Personnel"
          subtext="ISS & SSS fellows at ISRO / IITs"
          icon={<GraduationCap className="w-4 h-4 text-emerald-600" />}
        />
      </div>

      {/* Future Skills Horizon Grid */}
      <div className="grid grid-cols-1 gap-6">
        {futureSkillDomains.map((domain) => {
          const Icon = domain.icon;
          return (
            <div
              key={domain.id}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4 hover:border-blue-900/60 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start space-x-3.5 max-w-3xl">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-900 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap gap-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                        {domain.cluster}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                        Target: {domain.targetYear}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500 font-mono">
                        {domain.priority}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {domain.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {domain.description}
                    </p>
                  </div>
                </div>

                {/* Readiness Gauge */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 md:w-56 shrink-0 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-semibold">Cadre Readiness:</span>
                    <span className="font-mono font-bold text-blue-900">{domain.readinessScore}%</span>
                  </div>
                  <ProgressBar
                    value={domain.readinessScore}
                    size="sm"
                  />
                  <div className="text-[10px] text-slate-400 font-mono pt-1">
                    Status: Incubating Curriculum
                  </div>
                </div>
              </div>

              {/* Pilot Partners */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center space-x-2 text-slate-600">
                  <span className="font-bold text-slate-700">Academic & Tech Partners:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {domain.pilotPartners.map((partner, pIdx) => (
                      <span
                        key={pIdx}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-800"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => navigate('/admin/competencies')}
                  className="text-xs font-bold text-blue-900 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <span>View FRAC Taxonomy</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
