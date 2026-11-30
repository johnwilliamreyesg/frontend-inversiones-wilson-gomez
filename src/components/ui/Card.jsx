import { useId, useState } from 'react';
import { Link } from 'react-router';
import { ChevronDown, ChevronRight } from 'lucide-react';

/**
 * White panel with an optional title and actions. `collapsible` turns the
 * title into an accordion toggle (open by default, or `defaultOpen={false}`).
 */
export function Card({ title, actions, children, className = '', padded = true, collapsible = false, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();
  const expanded = !collapsible || open;
  return (
    <section className={`rounded-xl bg-white shadow-sm ring-1 ring-slate-200 ${className}`}>
      {(title || actions) && (
        <header className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 ${expanded ? 'border-b border-slate-100' : ''}`}>
          {title && collapsible ? (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={bodyId}
              className="-mx-1 flex flex-1 items-center gap-2 rounded-lg px-1 text-left font-semibold text-slate-900 hover:text-brand-700"
            >
              {title}
              <ChevronDown className={`ml-auto size-5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          ) : (
            title && <h2 className="font-semibold text-slate-900">{title}</h2>
          )}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </header>
      )}
      {expanded && (
        <div id={bodyId} className={padded ? 'p-4' : ''}>
          {children}
        </div>
      )}
    </section>
  );
}

/** Label/value pairs ("Cédula: 123"). Falsy items are skipped. `columns={1}` for narrow places such as a side column. */
export function DescriptionList({ items, columns = 2, className = '' }) {
  return (
    <dl className={`grid grid-cols-1 gap-x-6 gap-y-3 ${columns === 2 ? 'sm:grid-cols-2' : ''} ${className}`}>
      {items.filter(Boolean).map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
          <dd className="mt-0.5 break-words text-slate-900">{value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  );
}

const STAT_TONES = { default: 'text-slate-900', success: 'text-emerald-700', danger: 'text-red-700', brand: 'text-brand-700' };

/** A figure with its label. With `to`, the whole card is a link to the list behind the figure. */
export function StatCard({ label, value, hint, tone = 'default', className = '', to }) {
  const body = (
    <>
      <p className="flex items-start justify-between gap-2 text-sm text-slate-500">
        {label}
        {to && <ChevronRight className="size-4 shrink-0 text-slate-400 group-hover:text-brand-700" aria-hidden="true" />}
      </p>
      <p className={`tabular mt-1 text-xl font-bold sm:text-2xl ${STAT_TONES[tone]}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </>
  );
  const base = `rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${className}`;
  if (!to) return <div className={base}>{body}</div>;
  return (
    <Link
      to={to}
      className={`group block transition hover:shadow-md hover:ring-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:bg-slate-50 ${base}`}
    >
      {body}
    </Link>
  );
}
