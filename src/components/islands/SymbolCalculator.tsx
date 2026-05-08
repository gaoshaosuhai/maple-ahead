import { useEffect, useMemo, useState } from 'react';
import {
  ARCANE_REGIONS,
  SACRED_REGIONS,
  ARCANE_CAP,
  SACRED_CAP,
  DAILY_RATE,
  symbolsToCap,
  statAtLevel,
  type SymbolRegion,
  type SymbolKind,
} from '@/data/symbols';

const STORAGE_KEY = 'maple-symbol-calc-v1';

interface State {
  arcane: Record<string, number>;
  sacred: Record<string, number>;
  arcaneRate: number;
  sacredRate: number;
}

const initial = (): State => ({
  arcane: ARCANE_REGIONS.reduce<Record<string, number>>((a, r) => ({ ...a, [r.id]: 0 }), {}),
  sacred: SACRED_REGIONS.reduce<Record<string, number>>((a, r) => ({ ...a, [r.id]: 0 }), {}),
  arcaneRate: DAILY_RATE.arcane,
  sacredRate: DAILY_RATE.sacred,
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

function NumberRow({
  region,
  value,
  cap,
  onChange,
}: {
  region: SymbolRegion;
  value: number;
  cap: number;
  onChange: (next: number) => void;
}) {
  const remaining = symbolsToCap(region.kind, value);
  const stat = statAtLevel(region.kind, value);
  const statAtCap = statAtLevel(region.kind, cap);
  return (
    <div className="grid grid-cols-[1fr,90px,90px] sm:grid-cols-[1.4fr,80px,90px,1fr] gap-3 items-center py-2.5 border-b border-[color:var(--border)] last:border-b-0">
      <div className="min-w-0">
        <div className="font-medium text-[color:var(--fg)]">{region.name}</div>
        <div className="text-xs text-[color:var(--fg-dim)]">Unlock Lv {region.unlockLevel}</div>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          max={cap}
          value={value}
          onChange={(e) => {
            const raw = parseInt(e.target.value, 10);
            const clamped = isNaN(raw) ? 0 : Math.max(0, Math.min(raw, cap));
            onChange(clamped);
          }}
          className="w-14 px-2 py-1 rounded-md bg-[color:var(--bg-soft)] border border-[color:var(--border)] text-[color:var(--fg)] text-center"
        />
        <span className="text-xs text-[color:var(--fg-dim)]">/ {cap}</span>
      </div>
      <div className="text-right">
        <div className="text-sm text-[color:var(--fg)]">
          <span className="stat-num">{remaining.toLocaleString()}</span>
        </div>
        <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">to cap</div>
      </div>
      <div className="hidden sm:block">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(value / cap) * 100}%` }} />
        </div>
        <div className="text-[10px] text-[color:var(--fg-dim)] mt-1">
          +{stat} / +{statAtCap} stat
        </div>
      </div>
    </div>
  );
}

export default function SymbolCalculator() {
  const [state, setState] = useState<State>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(load());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) save(state);
  }, [state, hydrated]);

  const update = (kind: SymbolKind, id: string, value: number) => {
    setState((prev) => ({
      ...prev,
      [kind]: { ...prev[kind], [id]: value },
    }));
  };

  const setRate = (kind: SymbolKind, value: number) => {
    setState((prev) => ({
      ...prev,
      ...(kind === 'arcane' ? { arcaneRate: Math.max(1, value) } : { sacredRate: Math.max(1, value) }),
    }));
  };

  const reset = () => setState(initial());

  const summary = useMemo(() => {
    const arcaneRemaining = ARCANE_REGIONS.reduce(
      (s, r) => s + symbolsToCap('arcane', state.arcane[r.id] ?? 0),
      0,
    );
    const sacredRemaining = SACRED_REGIONS.reduce(
      (s, r) => s + symbolsToCap('sacred', state.sacred[r.id] ?? 0),
      0,
    );
    const arcaneDays = Math.ceil(arcaneRemaining / Math.max(1, state.arcaneRate));
    const sacredDays = Math.ceil(sacredRemaining / Math.max(1, state.sacredRate));

    const arcaneStatNow = ARCANE_REGIONS.reduce(
      (s, r) => s + statAtLevel('arcane', state.arcane[r.id] ?? 0),
      0,
    );
    const arcaneStatCap = ARCANE_REGIONS.length * ARCANE_CAP * 10;

    const sacredStatNow = SACRED_REGIONS.reduce(
      (s, r) => s + statAtLevel('sacred', state.sacred[r.id] ?? 0),
      0,
    );
    const sacredStatCap = SACRED_REGIONS.length * SACRED_CAP * 100;

    return {
      arcaneRemaining,
      sacredRemaining,
      arcaneDays,
      sacredDays,
      arcaneStatNow,
      arcaneStatCap,
      sacredStatNow,
      sacredStatCap,
    };
  }, [state]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)]">Arcane Symbols</div>
              <div className="font-serif text-xl text-[color:var(--fg)]">Lv 200–260 progression</div>
            </div>
            <span className="chip chip-amber">Lv 1–{ARCANE_CAP} per region</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center mb-2">
            <div>
              <div className="stat-num text-2xl text-[color:var(--accent)]">
                {hydrated ? summary.arcaneRemaining.toLocaleString() : '—'}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">to cap</div>
            </div>
            <div>
              <div className="stat-num text-2xl text-[color:var(--accent)]">
                {hydrated ? `${summary.arcaneDays}` : '—'}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">days</div>
            </div>
            <div>
              <div className="stat-num text-2xl text-[color:var(--accent)]">
                +{hydrated ? summary.arcaneStatNow.toLocaleString() : '—'}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">
                / +{summary.arcaneStatCap.toLocaleString()} stat
              </div>
            </div>
          </div>
          <div className="progress-track mb-3">
            <div
              className="progress-fill"
              style={{ width: `${(summary.arcaneStatNow / summary.arcaneStatCap) * 100}%` }}
            />
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)]">Sacred Symbols</div>
              <div className="font-serif text-xl text-[color:var(--fg)]">Lv 260+ progression</div>
            </div>
            <span className="chip chip-cherry">Lv 1–{SACRED_CAP} per region</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center mb-2">
            <div>
              <div className="stat-num text-2xl text-[color:var(--accent)]">
                {hydrated ? summary.sacredRemaining.toLocaleString() : '—'}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">to cap</div>
            </div>
            <div>
              <div className="stat-num text-2xl text-[color:var(--accent)]">
                {hydrated ? `${summary.sacredDays}` : '—'}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">days</div>
            </div>
            <div>
              <div className="stat-num text-2xl text-[color:var(--accent)]">
                +{hydrated ? summary.sacredStatNow.toLocaleString() : '—'}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">
                / +{summary.sacredStatCap.toLocaleString()} stat
              </div>
            </div>
          </div>
          <div className="progress-track mb-3">
            <div
              className="progress-fill"
              style={{ width: `${(summary.sacredStatNow / summary.sacredStatCap) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <section className="card p-5 md:p-6">
        <div className="flex items-baseline justify-between gap-3 mb-4">
          <h2 className="font-serif text-xl text-[color:var(--fg)]">Arcane Symbols — by region</h2>
          <label className="text-xs text-[color:var(--fg-muted)] flex items-center gap-2">
            Daily rate
            <input
              type="number"
              min={1}
              value={state.arcaneRate}
              onChange={(e) => setRate('arcane', parseInt(e.target.value, 10) || 1)}
              className="w-14 px-2 py-1 rounded-md bg-[color:var(--bg-soft)] border border-[color:var(--border)] text-[color:var(--fg)] text-center"
            />
            <span className="text-[color:var(--fg-dim)]">/ day</span>
          </label>
        </div>
        <div>
          {ARCANE_REGIONS.map((r) => (
            <NumberRow
              key={r.id}
              region={r}
              value={hydrated ? state.arcane[r.id] ?? 0 : 0}
              cap={ARCANE_CAP}
              onChange={(v) => update('arcane', r.id, v)}
            />
          ))}
        </div>
      </section>

      <section className="card p-5 md:p-6">
        <div className="flex items-baseline justify-between gap-3 mb-4">
          <h2 className="font-serif text-xl text-[color:var(--fg)]">Sacred Symbols — by region</h2>
          <label className="text-xs text-[color:var(--fg-muted)] flex items-center gap-2">
            Daily rate
            <input
              type="number"
              min={1}
              value={state.sacredRate}
              onChange={(e) => setRate('sacred', parseInt(e.target.value, 10) || 1)}
              className="w-14 px-2 py-1 rounded-md bg-[color:var(--bg-soft)] border border-[color:var(--border)] text-[color:var(--fg)] text-center"
            />
            <span className="text-[color:var(--fg-dim)]">/ day</span>
          </label>
        </div>
        <div>
          {SACRED_REGIONS.map((r) => (
            <NumberRow
              key={r.id}
              region={r}
              value={hydrated ? state.sacred[r.id] ?? 0 : 0}
              cap={SACRED_CAP}
              onChange={(v) => update('sacred', r.id, v)}
            />
          ))}
        </div>
      </section>

      <div className="text-right">
        <button
          type="button"
          onClick={reset}
          className="text-xs text-[color:var(--accent)] hover:text-[color:var(--accent-soft)]"
        >
          Reset all
        </button>
      </div>
    </div>
  );
}
