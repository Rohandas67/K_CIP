import React from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  action,
  icon,
  children,
  className = '',
  headerClassName = '',
  bodyClassName = '',
}) => {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden ${className}`}>
      {(title || action || icon) && (
        <div className={`p-4 border-b border-slate-100 flex items-center justify-between gap-3 ${headerClassName}`}>
          <div className="flex items-center space-x-2.5">
            {icon && <div className="text-blue-900">{icon}</div>}
            <div>
              {title && <h3 className="text-sm font-bold text-slate-900">{title}</h3>}
              {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
            </div>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={`p-5 ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
};

interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  subtext,
  icon,
  trend,
  className = '',
}) => {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        {icon && <div className="p-2 rounded-lg bg-slate-50 text-blue-900 border border-slate-100">{icon}</div>}
      </div>
      <div className="mt-3">
        <span className="text-2xl font-extrabold text-slate-900 tracking-tight block">
          {value}
        </span>
        <div className="flex items-center justify-between text-[11px] mt-1">
          {subtext && <span className="text-slate-500">{subtext}</span>}
          {trend && (
            <span className={`font-semibold ${trend.isPositive ? 'text-emerald-700' : 'text-rose-600'}`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
