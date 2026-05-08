import { useEffect, useMemo, useState } from 'react';
import {
  LIB_STAGES,
  WEEKLY_TRACE_YIELD,
  type LibStage,
} from '@/data/liberation';

const STORAGE_KEY = 'maple-liberation-v1';

interface State {
  /** Current trace-damage progress (raw number). */
  tracesNow: number;
  /** Current Black Heart count. */
  blackHearts: number;
  /** Weekly trace generation (user-editable). */
  weeklyRate: number;
}

const initial = (): State => ({
  tracesNow: 0,
  blackHearts: 0,
  weeklyRate: WEEKLY_TRACE_YIELD,
});

function load(): State {
  if (typeof window === 'undefined') return initial();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial();
    const parsed = JSON.parse(raw) as Partial<State>;
    return { ...initial(), ...parsed };
  } catch {
    return initial();
  }
}

function save(state: State) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function fmtTrace(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return `${n}`;
}

function StageRow({
  stage,
  tracesNow,
  blackHearts,
  weeklyRate,
}: {
  stage: LibStage;
  tracesNow: number;
  blackHearts: number;
  weeklyRate: number;
}) {
  const pct = Math.min(100, (tracesNow / stage.traceTotal) * 100);
  const tracesNeeded = Math.max(0, stage.traceTotal - tracesNow);
  const weeksNeeded = tracesNeeded > 0 ? Math.ceil(tracesNeeded / Math.max(1, weeklyRate)) : 0;
  const bhBlocked = blackHearts < stage.blackHeartTotal;
  const bhMissing = Math.max(0, stage.blackHeartTotal - blackHearts);
  const done = pct >= 100 && !bhBlocked;

  return (
    <article
      className={[
        'card p-5 md:p-6 border',
        done
          ? 'border-[color:var(--accent)]'
          : pct > 0
            ? 'border-[color:color-mix(in_oklab,var(--accent)_45%,var(--border))]'
            : 'border-[color:var(--border)]',
      ].join(' ')}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-1">
        <h3 className="font-serif text-xl text-[color:var(--fg)]">{stage.name}</h3>
        <span className={`chip ${done ? 'chip-amber' : pct > 0 ? 'chip-leaf' : 'chip-muted'}`}>
          {done ? 'Cleared' : pct > 0 ? `${pct.toFixed(1)}%` : 'Not started'}
        </span>
      </div>

      <div className="text-xs text-[color:var(--fg-muted)] mb-3">
        {fmtTrace(tracesNow)} / {fmtTrace(stage.traceTotal)} traces ·{' '}
        {blackHearts}/{stage.blackHeartTotal} Black Hearts
      </div>

      <div className="progress-track mb-4">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">Traces left</div>
          <div className="stat-num text-xl text-[color:var(--accent)] mt-1">{fmtTrace(tracesNeeded)}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">Weeks @ rate</div>
          <div className="stat-num text-xl text-[color:var(--accent)] mt-1">
            {done ? '—' : weeksNeeded}
          </div>
        </div>
        {bhBlocked && (
          <div>
            <div className="text-[10px] uppercase tracking-widest text-[color:var(--warn)]">
              BH gate
            </div>
            <div className="stat-num text-xl text-[color:var(--warn)] mt-1">
              {bhMissing} short
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-[color:var(--border)]">
        <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)] mb-1">Unlocks</div>
        <ul className="space-y-1 text-sm text-[color:var(--fg-muted)]">
          {stage.unlocks.map((u) => <li>· {u}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function LiberationTimeline() {
  const [state, setState] = useState<State>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(load());
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) save(state);
  }, [state, hydrated]);

  const update = <K extends keyof State>(k: K, v: State[K]) =>
    setState((p) => ({ ...p, [k]: v }));

  const totalWeeksToFinal = useMemo(() => {
    const finalStage = LIB_STAGES[LIB_STAGES.length - 1];
    const remaining = Math.max(0, finalStage.traceTotal - state.tracesNow);
    return Math.ceil(remaining / Math.max(1, state.weeklyRate));
  }, [state]);

  return (
    <div className="space-y-6">
      <section className="card p-5 md:p-6">
        <h2 className="font-serif text-xl text-[color:var(--fg)] mb-4">Your progress</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">
              Current traces
            </span>
            <input
              type="number"
              min={0}
              value={hydrated ? state.tracesNow : 0}
              onChange={(e) => update('tracesNow', Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="mt-1 w-full px-3 py-2 rounded-md bg-[color:var(--bg-soft)] border border-[color:var(--border)] text-[color:var(--fg)]"
            />
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">
              Black Hearts banked
            </span>
            <input
              type="number"
              min={0}
              value={hydrated ? state.blackHearts : 0}
              onChange={(e) => update('blackHearts', Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="mt-1 w-full px-3 py-2 rounded-md bg-[color:var(--bg-soft)] border border-[color:var(--border)] text-[color:var(--fg)]"
            />
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">
              Traces / week
            </span>
            <input
              type="number"
              min={1}
              value={hydrated ? state.weeklyRate : WEEKLY_TRACE_YIELD}
              onChange={(e) => update('weeklyRate', Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="mt-1 w-full px-3 py-2 rounded-md bg-[color:var(--bg-soft)] border border-[color:var(--border)] text-[color:var(--fg)]"
            />
          </label>
        </div>

        <div className="mt-5 pt-5 border-t border-[color:var(--border)] flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)]">Final liberation ETA</div>
            <div className="stat-num text-3xl text-[color:var(--accent)] mt-1">
              {hydrated ? `${totalWeeksToFinal} weeks` : '—'}
            </div>
          </div>
          <div className="text-xs text-[color:var(--fg-muted)] max-w-xs leading-relaxed">
            Assuming you maintain your weekly trace rate. Black Heart gates are independent — only Hard
            Lomien clears feed those.
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {LIB_STAGES.map((s) => (
          <StageRow
            key={s.id}
            stage={s}
            tracesNow={hydrated ? state.tracesNow : 0}
            blackHearts={hydrated ? state.blackHearts : 0}
            weeklyRate={state.weeklyRate}
          />
        ))}
      </div>
    </div>
  );
}
