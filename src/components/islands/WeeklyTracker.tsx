import { useEffect, useMemo, useState } from 'react';
import { WEEKLY_TASKS, ROI_ORDER, type RoiTier, type WeeklyTask } from '@/data/weekly-tasks';

const STORAGE_KEY = 'maple-weekly-v1';

interface Stored {
  weekKey: string;
  done: Record<string, true>;
}

// MapleStory weekly boss reset: Wednesday 00:00 UTC (Thursday 09:00 KST).
// Daily tasks reset 00:00 UTC. We use the Wed 00:00 UTC boundary as the cycle
// key — when it crosses, all weekly checks wipe. Daily checks also wipe each
// day, but we keep them on the same key for simplicity (most users review at
// once weekly).
function currentWeekKey(now = new Date()): string {
  const d = new Date(now);
  const dayUtc = d.getUTCDay(); // 0 Sun .. 3 Wed
  // Step back to most recent Wednesday 00:00 UTC.
  const stepBack = (dayUtc - 3 + 7) % 7;
  const beforeReset = stepBack === 0 && d.getUTCHours() < 0; // never true; just keep semantics consistent
  void beforeReset;
  d.setUTCDate(d.getUTCDate() - stepBack);
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 16);
}

function loadState(weekKey: string): Stored {
  if (typeof window === 'undefined') return { weekKey, done: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { weekKey, done: {} };
    const parsed = JSON.parse(raw) as Stored;
    if (parsed.weekKey !== weekKey) return { weekKey, done: {} };
    return parsed;
  } catch {
    return { weekKey, done: {} };
  }
}

function saveState(state: Stored) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage might be disabled — silently degrade.
  }
}

const ROI_LABELS: Record<RoiTier, { label: string; sub: string; ring: string }> = {
  Hero: {
    label: 'Hero — do these first',
    sub: 'Highest long-term power per minute. Skipping these is unrecoverable.',
    ring: 'border-[color:var(--accent)]',
  },
  Strong: {
    label: 'Strong — try to hit',
    sub: 'Solid weekly value. Skip occasionally if pressed for time.',
    ring: 'border-[color:color-mix(in_oklab,var(--accent)_45%,var(--border))]',
  },
  Filler: {
    label: 'Filler — only if you have time',
    sub: 'Counts toward dailies but not power-defining.',
    ring: 'border-[color:var(--border)]',
  },
  Optional: {
    label: 'Optional — event or playstyle gated',
    sub: 'Only when the active event is worth your time, or you have surplus mesos.',
    ring: 'border-dashed border-[color:var(--border)]',
  },
};

function groupByRoi(tasks: WeeklyTask[]): Record<RoiTier, WeeklyTask[]> {
  return tasks.reduce(
    (acc, t) => {
      acc[t.roi].push(t);
      return acc;
    },
    { Hero: [], Strong: [], Filler: [], Optional: [] } as Record<RoiTier, WeeklyTask[]>,
  );
}

function nextResetISO(now = new Date()): string {
  const d = new Date(now);
  const dayUtc = d.getUTCDay();
  const stepForward = (3 - dayUtc + 7) % 7 || 7;
  d.setUTCDate(d.getUTCDate() + stepForward);
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString();
}

function formatRelative(targetIso: string): string {
  const target = new Date(targetIso).getTime();
  const ms = target - Date.now();
  if (ms <= 0) return 'reset now';
  const hours = Math.floor(ms / 3_600_000);
  const days = Math.floor(hours / 24);
  if (days >= 2) return `in ${days} days`;
  const remH = hours % 24;
  if (days === 1) return `in 1 day · ${remH}h`;
  if (hours >= 2) return `in ${hours} hours`;
  const minutes = Math.floor(ms / 60_000);
  return `in ${minutes} min`;
}

export default function WeeklyTracker() {
  const [weekKey, setWeekKey] = useState<string>(currentWeekKey());
  const [state, setState] = useState<Stored>({ weekKey, done: {} });
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const wk = currentWeekKey();
    setWeekKey(wk);
    setState(loadState(wk));
    setHydrated(true);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      const wk = currentWeekKey();
      setNow(new Date());
      if (wk !== weekKey) {
        setWeekKey(wk);
        setState({ weekKey: wk, done: {} });
        saveState({ weekKey: wk, done: {} });
      }
    }, 60_000);
    return () => window.clearInterval(id);
  }, [weekKey]);

  const grouped = useMemo(() => groupByRoi(WEEKLY_TASKS), []);

  const toggle = (id: string) => {
    setState((prev) => {
      const next = { ...prev, done: { ...prev.done } };
      if (next.done[id]) delete next.done[id];
      else next.done[id] = true;
      saveState(next);
      return next;
    });
  };

  const reset = () => {
    const next = { weekKey, done: {} };
    setState(next);
    saveState(next);
  };

  const stats = useMemo(() => {
    const totalCount = WEEKLY_TASKS.length;
    const doneCount = WEEKLY_TASKS.filter((t) => state.done[t.id]).length;
    const totalMinutes = WEEKLY_TASKS.reduce((s, t) => s + t.estMinutes, 0);
    const remainMinutes = WEEKLY_TASKS.filter((t) => !state.done[t.id]).reduce(
      (s, t) => s + t.estMinutes,
      0,
    );
    const heroDone = WEEKLY_TASKS.filter((t) => t.roi === 'Hero' && state.done[t.id]).length;
    const heroTotal = WEEKLY_TASKS.filter((t) => t.roi === 'Hero').length;
    return { totalCount, doneCount, totalMinutes, remainMinutes, heroDone, heroTotal };
  }, [state]);

  const resetIso = nextResetISO(now);
  const resetIn = formatRelative(resetIso);

  const overallPct = stats.totalCount === 0 ? 0 : Math.round((stats.doneCount / stats.totalCount) * 100);
  const heroPct = stats.heroTotal === 0 ? 0 : Math.round((stats.heroDone / stats.heroTotal) * 100);
  const ringCircumference = 2 * Math.PI * 26;
  const ringDash = (heroPct / 100) * ringCircumference;

  return (
    <div className="space-y-6">
      <div className="card p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-center gap-5 min-w-0 flex-1">
          {/* Hero-completion ring — visual anchor for the cycle. */}
          <svg
            viewBox="0 0 64 64"
            className="w-16 h-16 shrink-0"
            aria-label={`${heroPct}% of hero tasks complete`}
          >
            <circle cx="32" cy="32" r="26" fill="none" stroke="color-mix(in oklab, var(--fg-dim) 18%, transparent)" strokeWidth="5" />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${ringDash} ${ringCircumference}`}
              transform="rotate(-90 32 32)"
              style={{ transition: 'stroke-dasharray 200ms ease-out' }}
            />
            <text
              x="32"
              y="36"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="700"
              fontSize="16"
              fill="var(--fg)"
            >
              {hydrated ? heroPct : 0}%
            </text>
          </svg>

          <div className="min-w-0 flex-1">
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)]">Cycle progress</div>
            <div className="mt-1 text-2xl font-serif">
              {stats.doneCount}/{stats.totalCount}{' '}
              <span className="text-base text-[color:var(--fg-muted)]">tasks</span>
            </div>
            <div className="text-sm text-[color:var(--fg-muted)] mt-1">
              Hero {stats.heroDone}/{stats.heroTotal} · ~{stats.remainMinutes} min remaining
            </div>
            <div className="progress-track mt-2.5">
              <div className="progress-fill" style={{ width: `${overallPct}%` }} />
            </div>
          </div>
        </div>
        <div className="text-right text-sm shrink-0">
          <div className="text-[color:var(--fg-dim)] uppercase tracking-widest text-xs">Next weekly reset</div>
          <div className="text-[color:var(--fg)] font-medium">Wednesday 00:00 UTC</div>
          <div className="text-[color:var(--fg-muted)]">{resetIn}</div>
          <button
            type="button"
            onClick={reset}
            className="mt-2 text-xs text-[color:var(--accent)] hover:text-[color:var(--accent-strong)]"
          >
            Clear my checks
          </button>
        </div>
      </div>

      {ROI_ORDER.map((tier) => {
        const tasks = grouped[tier];
        if (tasks.length === 0) return null;
        const meta = ROI_LABELS[tier];
        const tierDone = tasks.filter((t) => state.done[t.id]).length;
        const tierPct = Math.round((tierDone / tasks.length) * 100);
        return (
          <section key={tier} className={`card p-5 md:p-6 border ${meta.ring}`}>
            <div className="flex items-baseline justify-between gap-3 mb-1">
              <h3 className="font-serif text-xl text-[color:var(--fg)]">{meta.label}</h3>
              <span className="text-xs text-[color:var(--fg-dim)]">
                {tierDone}/{tasks.length}
              </span>
            </div>
            <p className="text-xs text-[color:var(--fg-muted)] mb-3">{meta.sub}</p>
            <div className="progress-track mb-4">
              <div className="progress-fill" style={{ width: `${tierPct}%` }} />
            </div>

            <ul className="space-y-2.5">
              {tasks.map((t) => {
                const checked = !!state.done[t.id];
                return (
                  <li
                    key={t.id}
                    className={[
                      'flex items-start gap-3 p-3 rounded-md border transition-colors cursor-pointer',
                      checked
                        ? 'border-[color:var(--accent)] bg-[color:color-mix(in_oklab,var(--accent)_8%,transparent)]'
                        : 'border-[color:var(--border)] hover:border-[color:var(--accent)]',
                    ].join(' ')}
                    onClick={() => toggle(t.id)}
                  >
                    <input
                      type="checkbox"
                      checked={hydrated ? checked : false}
                      onChange={() => toggle(t.id)}
                      className="mt-1 accent-[color:var(--accent)]"
                      onClick={(e) => e.stopPropagation()}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={[
                            'font-medium',
                            checked ? 'line-through text-[color:var(--fg-muted)]' : 'text-[color:var(--fg)]',
                          ].join(' ')}
                        >
                          {t.name}
                        </span>
                        <span className="chip">{t.cadence}</span>
                        <span className="text-xs text-[color:var(--fg-dim)]">~{t.estMinutes} min</span>
                      </div>
                      <p className="text-xs text-[color:var(--fg-muted)] mt-1 leading-relaxed">{t.why}</p>
                      {t.skipIf && (
                        <p className="text-xs italic text-[color:var(--fg-dim)] mt-0.5">
                          Skip if: {t.skipIf}
                        </p>
                      )}
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {t.rewards.map((r) => (
                          <span key={r} className="chip chip-muted">{r}</span>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
