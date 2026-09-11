import React from 'react';

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'blue' | 'emerald' | 'amber' | 'rose' | 'auto';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showValue = true,
  size = 'md',
  variant = 'auto',
  className = '',
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const sizeStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  const getVariantColor = () => {
    if (variant === 'auto') {
      if (percentage >= 80) return 'bg-emerald-600';
      if (percentage >= 60) return 'bg-blue-600';
      if (percentage >= 40) return 'bg-amber-500';
      return 'bg-rose-500';
    }
    const colors = {
      blue: 'bg-blue-900',
      emerald: 'bg-emerald-600',
      amber: 'bg-amber-500',
      rose: 'bg-rose-600',
    };
    return colors[variant];
  };

  return (
    <div className={`w-full space-y-1 ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-medium text-slate-700">
          {label && <span>{label}</span>}
          {showValue && <span className="font-mono font-bold">{percentage}%</span>}
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${sizeStyles[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${getVariantColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
