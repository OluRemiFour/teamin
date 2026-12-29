import React from 'react';
import { X, Check, AlertCircle, Bell } from 'lucide-react';
import { Priority, TaskStatus, TodoStatus, ToastMessage } from '../types';

export const TeaminLogo: React.FC<{ className?: string; height?: number }> = ({
  className = '',
  height = 30,
}) => (
  <img
    src="/assets/teamin-logo.svg"
    alt="Teamin"
    style={{ height }}
    className={`w-auto select-none ${className}`}
  />
);

export const Avatar: React.FC<{
  initials: string;
  bg?: string;
  ink?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  imageUrl?: string | null;
  className?: string;
}> = ({ initials, bg = '#752092', ink = '#FFFFFF', size = 'md', imageUrl, className = '' }) => {
  const sizes = {
    xs: 'w-7 h-7 text-[11px]',
    sm: 'w-8 h-8 text-[11px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-11 h-11 text-sm',
    xl: 'w-16 h-16 text-xl',
  };

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={initials}
        className={`${sizes[size]} rounded-full object-cover shrink-0 ${className}`}
      />
    );
  }

  return (
    <span
      style={{ backgroundColor: bg, color: ink }}
      className={`${sizes[size]} rounded-full inline-flex items-center justify-center font-bold tracking-tight shrink-0 ${className}`}
    >
      {initials}
    </span>
  );
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'soft' | 'ghost' | 'outline';
    size?: 'sm' | 'md' | 'lg';
  }
> = ({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }) => {
  const variants = {
    primary:
      'bg-[#752092] hover:bg-[#61197a] text-white shadow-xs active:scale-[0.99]',
    soft: 'bg-[#F5E8F7] hover:bg-[#edd7f2] text-[#752092] active:scale-[0.99]',
    ghost: 'bg-transparent hover:bg-[#F5E8F7] text-[#752092]',
    outline:
      'bg-white hover:bg-[#F8F9FB] text-[#292334] border border-[#E5E1E8]',
  };
  const sizes = {
    sm: 'h-8 px-3 text-[12px] rounded-lg',
    md: 'h-10 px-4 text-[13px] rounded-lg',
    lg: 'h-11 px-5 text-[14px] rounded-[10px]',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
};

export const StatusPill: React.FC<{ status: TaskStatus | TodoStatus | 'Blocked' }> = ({
  status,
}) => {
  const map: Record<string, { bg: string; ink: string; dot: string }> = {
    Overdue: { bg: '#FBE7EA', ink: '#AB4552', dot: '#AB4552' },
    'At risk': { bg: '#FFF3D6', ink: '#996608', dot: '#C48414' },
    Blocked: { bg: '#F0DFF6', ink: '#752092', dot: '#752092' },
    Upcoming: { bg: '#F1F3F6', ink: '#4C4654', dot: '#665F70' },
    Open: { bg: '#F1F3F6', ink: '#4C4654', dot: '#996608' },
    'In progress': { bg: '#E5EEFB', ink: '#3766A5', dot: '#AB4552' },
    Completed: { bg: '#E1F5E9', ink: '#277B55', dot: '#277B55' },
  };
  const s = map[status] ?? map.Upcoming;
  return (
    <span
      style={{ backgroundColor: s.bg, color: s.ink }}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold leading-none whitespace-nowrap"
    >
      <span
        style={{ backgroundColor: s.dot }}
        className="w-1.5 h-1.5 rounded-full shrink-0"
      />
      {status}
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const map: Record<Priority, { letter: string; bg: string; ink: string }> = {
    High: { letter: 'H', bg: '#FFE8D4', ink: '#292334' },
    Medium: { letter: 'M', bg: '#FFF3D6', ink: '#292334' },
    Low: { letter: 'L', bg: '#E1F5E9', ink: '#292334' },
  };
  const p = map[priority];
  return (
    <span className="inline-flex items-center gap-2 text-[13px] text-[#292334] font-medium">
      <span
        style={{ backgroundColor: p.bg, color: p.ink }}
        className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[11px] font-bold"
      >
        {p.letter}
      </span>
      {priority}
    </span>
  );
};

export const FloatingInput: React.FC<{
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  type?: string;
  readOnly?: boolean;
  required?: boolean;
}> = ({ label, value, onChange, placeholder, type = 'text', readOnly = false, required }) => (
  <div className="teamin-field">
    <label className="teamin-field-label">{label}</label>
    <input
      type={type}
      value={value}
      readOnly={readOnly}
      required={required}
      placeholder={placeholder}
      onChange={(e) => onChange?.(e.target.value)}
      className="teamin-input"
    />
  </div>
);

export const FloatingSelect: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}> = ({ label, value, onChange, options }) => (
  <div className="teamin-field">
    <label className="teamin-field-label">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="teamin-input appearance-none bg-no-repeat bg-[right_14px_center] pr-10 cursor-pointer"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23605769' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
      }}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

export const KpiCard: React.FC<{
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  subtitle: string;
  onClick?: () => void;
}> = ({ icon, iconBg, iconColor, title, subtitle, onClick }) => (
  <div
    onClick={onClick}
    className={`teamin-card p-5 sm:p-6 transition-all duration-150 ${
      onClick ? 'cursor-pointer hover:border-[#DDD5DF] hover:shadow-sm' : ''
    }`}
  >
    <div
      style={{ backgroundColor: iconBg, color: iconColor }}
      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
    >
      {icon}
    </div>
    <h3 className="text-[16px] font-bold text-[#141B29] tracking-[-0.01em]">{title}</h3>
    <p className="text-[13px] text-[#605769] mt-1">{subtitle}</p>
  </div>
);

export const TaskIconBadge: React.FC<{ accent: 'rose' | 'blue' | 'green' | 'purple' | 'amber' }> = ({
  accent,
}) => {
  const styles = {
    rose: { bg: '#FBE7EA', color: '#AB4552' },
    blue: { bg: '#E5EEFB', color: '#3766A5' },
    green: { bg: '#E1F5E9', color: '#277B55' },
    purple: { bg: '#F5E8F7', color: '#752092' },
    amber: { bg: '#FFF3D6', color: '#996608' },
  };
  const s = styles[accent];
  return (
    <span
      style={{ backgroundColor: s.bg, color: s.color }}
      className="w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    </span>
  );
};

export const PaginationFooter: React.FC<{ label: string; total?: number }> = ({
  label,
}) => (
  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-[#EEEAF1] text-[12px] text-[#605769]">
    <span>{label}</span>
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline">Rows per page</span>
        <span className="inline-flex items-center justify-center w-12 h-8 rounded-lg border border-[#E5E1E8] bg-white text-[#292334] font-medium">
          10
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="w-7 h-7 rounded-md border border-[#EEEAF1] text-[#9A94A3] flex items-center justify-center cursor-default"
          aria-label="Previous page"
        >
          ‹
        </button>
        <button
          type="button"
          className="w-7 h-7 rounded-md bg-[#F5E8F7] text-[#752092] font-bold flex items-center justify-center cursor-default"
        >
          1
        </button>
        <button
          type="button"
          className="w-7 h-7 rounded-md border border-[#EEEAF1] text-[#9A94A3] flex items-center justify-center cursor-default"
          aria-label="Next page"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, subtitle, maxWidth = 'max-w-[540px]', children }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141B29]/35 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidth} bg-white rounded-2xl border border-[#EEEAF1] p-6 sm:p-7 teamin-modal-shadow animate-fade-in`}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="text-[22px] font-bold text-[#141B29] tracking-[-0.02em]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[13px] text-[#605769] mt-1">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-[#F5E8F7] text-[#605769] hover:text-[#752092] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const ToastStack: React.FC<{
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed top-20 right-4 sm:right-6 z-50 flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-[390px] pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto bg-white border border-[#EEEAF1] rounded-2xl px-4 py-3.5 teamin-toast-shadow flex items-center gap-3 animate-toast"
        >
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              t.tone === 'success'
                ? 'bg-[#E1F5E9] text-[#277B55]'
                : t.tone === 'warning'
                  ? 'bg-[#FFF3D6] text-[#996608]'
                  : 'bg-[#F5E8F7] text-[#752092]'
            }`}
          >
            {t.tone === 'success' ? (
              <Check className="w-4 h-4" strokeWidth={2.5} />
            ) : t.tone === 'warning' ? (
              <AlertCircle className="w-4 h-4" />
            ) : (
              <Bell className="w-4 h-4" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold text-[#141B29] leading-tight">
              {t.title}
            </p>
            <p className="text-[12px] text-[#605769] mt-0.5 truncate">
              {t.description}
            </p>
          </div>
          <div className="flex flex-col items-end gap-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              className="text-[#777280] hover:text-[#141B29] p-0.5 cursor-pointer"
              aria-label="Dismiss toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-2 text-[11px] font-semibold">
              {t.secondaryLabel && (
                <button
                  type="button"
                  onClick={() => {
                    t.onSecondary?.();
                    onDismiss(t.id);
                  }}
                  className="text-[#605769] hover:text-[#752092] cursor-pointer whitespace-nowrap"
                >
                  {t.secondaryLabel}
                </button>
              )}
              {t.actionLabel && (
                <button
                  type="button"
                  onClick={() => {
                    t.onAction?.();
                    onDismiss(t.id);
                  }}
                  className="text-[#752092] hover:underline cursor-pointer whitespace-nowrap"
                >
                  {t.actionLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
