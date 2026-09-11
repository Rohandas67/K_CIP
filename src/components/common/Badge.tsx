import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { CompetencyLevel } from '../../types';

interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'blue' | 'emerald' | 'amber' | 'rose' | 'slate' | 'indigo';
  size?: 'sm' | 'md';
  icon?: 'check' | 'shield' | 'alert' | 'clock';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  size = 'md',
  icon,
  className = '',
}) => {
  const variantStyles = {
    blue: 'bg-blue-50 text-blue-900 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    amber: 'bg-amber-50 text-amber-900 border-amber-200',
    rose: 'bg-rose-50 text-rose-900 border-rose-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
    indigo: 'bg-indigo-50 text-indigo-900 border-indigo-200',
  };

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 font-bold',
    md: 'text-xs px-2.5 py-0.5 font-semibold',
  };

  const renderIcon = () => {
    switch (icon) {
      case 'check':
        return <CheckCircle2 className="w-3 h-3 text-emerald-600" />;
      case 'shield':
        return <ShieldCheck className="w-3 h-3 text-blue-900" />;
      case 'alert':
        return <AlertTriangle className="w-3 h-3 text-rose-600" />;
      case 'clock':
        return <Clock className="w-3 h-3 text-amber-600" />;
      default:
        return null;
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {renderIcon()}
      <span>{children}</span>
    </span>
  );
};

export const LevelBadge: React.FC<{ level: CompetencyLevel }> = ({ level }) => {
  const levelData: Record<CompetencyLevel, { label: string; variant: 'slate' | 'blue' | 'indigo' | 'emerald' }> = {
    1: { label: 'Level 1: Novice', variant: 'slate' },
    2: { label: 'Level 2: Practitioner', variant: 'blue' },
    3: { label: 'Level 3: Specialist', variant: 'indigo' },
    4: { label: 'Level 4: Master Expert', variant: 'emerald' },
  };

  const { label, variant } = levelData[level] || levelData[1];
  return (
    <Badge variant={variant} size="sm">
      {label}
    </Badge>
  );
};
