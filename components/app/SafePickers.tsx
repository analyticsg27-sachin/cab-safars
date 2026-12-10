'use client';

import { Calendar, Clock } from 'lucide-react';

// Native <input type="date|time"> opens a system dialog that crashes some Android WebViews; selects render inline.

const selectStyle = (error?: boolean): React.CSSProperties => ({
  background: '#21262D',
  border: `1px solid ${error ? '#EF4444' : '#30363D'}`,
  color: '#F0F6FC',
  outline: 'none',
  colorScheme: 'dark',
});

function localISO(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function todayLocalISO() {
  return localISO(new Date());
}

export function DateSelect({ value, onChange, error, days = 90 }: {
  value: string; onChange: (v: string) => void; error?: boolean; days?: number;
}) {
  const start = new Date();
  const options = Array.from({ length: days }, (_, i) => {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow'
      : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    return { value: localISO(d), label };
  });
  if (value && !options.some(o => o.value === value)) options.unshift({ value, label: value });

  return (
    <div className="relative">
      <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#8B949E' }} />
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full pl-9 pr-2 py-3 rounded-xl text-sm appearance-none" style={selectStyle(error)}>
        <option value="">Select date</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];

function hourLabel(h: string) {
  const n = Number(h);
  return `${h} (${n % 12 === 0 ? 12 : n % 12} ${n < 12 ? 'AM' : 'PM'})`;
}

export function TimeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [h = '', m = ''] = value ? value.split(':') : [];
  const minutes = m && !MINUTES.includes(m) ? [m, ...MINUTES] : MINUTES;

  return (
    <div className="flex gap-1">
      <div className="relative flex-[3]">
        <Clock size={14} className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#8B949E' }} />
        <select value={h} onChange={e => onChange(e.target.value ? `${e.target.value}:${m || '00'}` : '')}
          className="w-full pl-7 pr-1 py-3 rounded-xl text-sm appearance-none" style={selectStyle()}>
          <option value="">Hour</option>
          {HOURS.map(x => <option key={x} value={x}>{hourLabel(x)}</option>)}
        </select>
      </div>
      <select value={h ? m || '00' : ''} disabled={!h} onChange={e => onChange(`${h}:${e.target.value}`)}
        className="flex-[2] px-2 py-3 rounded-xl text-sm appearance-none disabled:opacity-50" style={selectStyle()}>
        <option value="">Min</option>
        {minutes.map(x => <option key={x} value={x}>{x}</option>)}
      </select>
    </div>
  );
}
