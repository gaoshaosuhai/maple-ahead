import { useMemo, useState } from 'react';
import { MAPLE_CLASSES, type MapleClass, type Role, type Tier, type ClassBranch } from '@/data/classes';
import {
  nodesForClass,
  FRAGMENT_COSTS,
  type HexaNode,
  type HexaSlot,
} from '@/data/hexa-skills';
import { classWeaponIconUrl } from '@/data/class-icons';
import BranchGlyph from '@/components/BranchGlyph';

const ROLE_FILTERS: (Role | 'All')[] = ['All', 'Bossing', 'Mobbing', 'Hybrid', 'Support'];
const BRANCH_ORDER: ClassBranch[] = [
  'Explorer',
  'Cygnus',
  'Hero',
  'Resistance',
  'Nova',
  'Sengoku',
  'Flora',
  'Anima',
  'Other',
];

const TIER_COLORS: Record<Tier, string> = {
  S: 'bg-[color:var(--accent-strong)] text-[color:var(--color-ink-900)]',
  A: 'bg-[color:color-mix(in_oklab,var(--accent)_45%,transparent)] text-[color:var(--color-ink-900)]',
  B: 'bg-[color:color-mix(in_oklab,var(--warn)_45%,transparent)] text-[color:var(--color-ink-900)]',
  C: 'bg-[color:color-mix(in_oklab,var(--fg-dim)_50%,transparent)] text-[color:var(--color-ink-900)]',
};

// Class branch → CSS variable for the left-edge accent stripe + branch label tint.
const BRANCH_COLOR_VAR: Record<ClassBranch, string> = {
  Explorer: 'var(--color-branch-explorer)',
  Cygnus: 'var(--color-branch-cygnus)',
  Hero: 'var(--color-branch-hero)',
  Resistance: 'var(--color-branch-resistance)',
  Nova: 'var(--color-branch-nova)',
  Sengoku: 'var(--color-branch-sengoku)',
  Flora: 'var(--color-branch-flora)',
  Anima: 'var(--color-branch-anima)',
  Other: 'var(--color-branch-other)',
};

// HEXA slot → chip class. Map flexes to one of four semantic colors so
// Origin/Mastery/Common/Ascent are visually distinct at a glance.
function slotChipClass(slot: HexaSlot): string {
  if (slot === 'Origin') return 'chip chip-origin';
  if (slot === 'Common') return 'chip chip-common';
  if (slot === 'Ascent') return 'chip chip-ascent';
  return 'chip chip-mastery';
}

const PRIORITY_LABEL: Record<1 | 2 | 3, string> = {
  1: 'Always pick',
  2: 'Situational',
  3: 'Niche',
};

function ClassCard({
  cls,
  selected,
  onSelect,
}: {
  cls: MapleClass;
  selected: boolean;
  onSelect: () => void;
}) {
  const accent = BRANCH_COLOR_VAR[cls.branch];
  const iconUrl = classWeaponIconUrl(cls.id);
  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        'w-full text-left p-3 rounded-lg border transition-colors relative',
        selected
          ? 'bg-[color:color-mix(in_oklab,var(--accent)_8%,var(--bg-card))]'
          : 'bg-[color:color-mix(in_oklab,var(--bg-card)_92%,transparent)] hover:bg-[color:var(--bg-card)]',
      ].join(' ')}
      style={{
        borderColor: selected ? 'var(--accent)' : 'var(--border)',
        borderLeft: `3px solid ${accent}`,
      }}
      aria-pressed={selected}
    >
      <div className="flex items-start gap-3">
        <div
          className="sprite shrink-0 grid place-items-center w-12 h-12 relative"
          style={{ background: `color-mix(in oklab, ${accent} 14%, var(--color-ink-700))` }}
        >
          {iconUrl ? (
            <img
              src={iconUrl}
              alt=""
              loading="lazy"
              className="w-10 h-10 object-contain"
              style={{ imageRendering: 'pixelated' }}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : null}
          <span
            className="absolute inset-0 grid place-items-center pointer-events-none"
            style={{ color: accent, opacity: iconUrl ? 0.0 : 0.85 }}
          >
            <BranchGlyph branch={cls.branch} size={22} color={accent} />
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-medium text-[color:var(--fg)] truncate">{cls.name}</span>
            <span className="flex gap-1 shrink-0">
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${TIER_COLORS[cls.bossTier]}`}
                title="Boss tier"
              >
                B {cls.bossTier}
              </span>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${TIER_COLORS[cls.mobTier]}`}
                title="Mob tier"
              >
                M {cls.mobTier}
              </span>
            </span>
          </div>
          <div className="mt-1 text-xs text-[color:var(--fg-dim)] truncate">
            {cls.role} · {cls.difficulty} · {cls.primaryStat}
          </div>
        </div>
      </div>
    </button>
  );
}

function NodeRow({ node }: { node: HexaNode }) {
  return (
    <li className="flex items-baseline gap-3 py-2 border-b border-[color:var(--border)] last:border-b-0">
      <span
        className={[
          'shrink-0 w-1.5 h-1.5 rounded-full mt-1.5',
          node.priority === 1
            ? 'bg-[color:var(--accent-strong)]'
            : node.priority === 2
              ? 'bg-[color:var(--warn)]'
              : 'bg-[color:var(--fg-dim)]',
        ].join(' ')}
      />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-medium text-[color:var(--fg)]">{node.name}</span>
          <span className={slotChipClass(node.slot)}>{node.slot}</span>
          <span className="chip chip-muted">{node.role}</span>
          <span className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)]">
            {PRIORITY_LABEL[node.priority]}
          </span>
        </div>
        <p className="text-xs text-[color:var(--fg-muted)] mt-0.5 leading-relaxed">{node.effect}</p>
        {node.fragCostMax > 0 && (
          <p className="text-[10px] text-[color:var(--fg-dim)] mt-0.5">
            Max upgrade cost:{' '}
            <strong className="text-[color:var(--fg-muted)]">
              {node.fragCostMax.toLocaleString()}
            </strong>{' '}
            Sol Erda Fragments
          </p>
        )}
      </div>
    </li>
  );
}

function HexBadge({ color = 'var(--accent)' }: { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 inline-block" aria-hidden="true">
      <path
        d="M12 2 L20 7 L20 17 L12 22 L4 17 L4 7 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HexaPlanner() {
  const [classId, setClassId] = useState<string>('adele');
  const [roleFilter, setRoleFilter] = useState<(typeof ROLE_FILTERS)[number]>('All');
  const [branchFilter, setBranchFilter] = useState<ClassBranch | 'All'>('All');
  const [includeCommon, setIncludeCommon] = useState<boolean>(true);
  const [includeAscent, setIncludeAscent] = useState<boolean>(true);
  const [slotFilter, setSlotFilter] = useState<HexaSlot | 'All'>('All');

  const visibleClasses = useMemo(() => {
    return MAPLE_CLASSES.filter((c) => {
      if (roleFilter !== 'All' && c.role !== roleFilter) return false;
      if (branchFilter !== 'All' && c.branch !== branchFilter) return false;
      return true;
    });
  }, [roleFilter, branchFilter]);

  const cls = useMemo(
    () => MAPLE_CLASSES.find((c) => c.id === classId) ?? MAPLE_CLASSES[0],
    [classId],
  );

  const nodes = useMemo(() => {
    const all = nodesForClass(cls.id, { includeCommon, includeAscent });
    if (slotFilter === 'All') return all;
    return all.filter((n) => n.slot === slotFilter);
  }, [cls, includeCommon, includeAscent, slotFilter]);

  const recommendedCost = useMemo(() => {
    return nodes.filter((n) => n.priority === 1).reduce((sum, n) => sum + n.fragCostMax, 0);
  }, [nodes]);

  const grouped = useMemo(() => {
    const groups: Record<string, MapleClass[]> = {};
    for (const c of visibleClasses) {
      (groups[c.branch] ||= []).push(c);
    }
    return groups;
  }, [visibleClasses]);

  const branchAccent = BRANCH_COLOR_VAR[cls.branch];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,360px),1fr]">
      <aside>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {ROLE_FILTERS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={[
                'px-2.5 py-1 rounded-full text-xs border transition-colors',
                roleFilter === r
                  ? 'border-[color:var(--accent)] text-[color:var(--accent)] bg-[color:color-mix(in_oklab,var(--accent)_10%,transparent)]'
                  : 'border-[color:var(--border)] text-[color:var(--fg-muted)] hover:text-[color:var(--fg)]',
              ].join(' ')}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <button
            type="button"
            onClick={() => setBranchFilter('All')}
            className={[
              'px-2 py-0.5 rounded-full text-[10px] uppercase tracking-widest border transition-colors',
              branchFilter === 'All'
                ? 'border-[color:var(--accent)] text-[color:var(--accent)]'
                : 'border-[color:var(--border)] text-[color:var(--fg-dim)]',
            ].join(' ')}
          >
            All branches
          </button>
          {BRANCH_ORDER.map((b) => {
            const active = branchFilter === b;
            const color = BRANCH_COLOR_VAR[b];
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBranchFilter(b)}
                className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-widest border transition-colors flex items-center gap-1"
                style={{
                  borderColor: active ? color : 'var(--border)',
                  color: active ? color : 'var(--fg-dim)',
                  background: active ? `color-mix(in oklab, ${color} 12%, transparent)` : 'transparent',
                }}
              >
                <BranchGlyph branch={b} size={11} color={active ? color : 'currentColor'} />
                {b}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3">
          {BRANCH_ORDER.map((b) => {
            const list = grouped[b];
            if (!list || list.length === 0) return null;
            const color = BRANCH_COLOR_VAR[b];
            return (
              <div key={b}>
                <div
                  className="text-[10px] uppercase tracking-widest mb-1.5 px-1 flex items-center gap-1.5"
                  style={{ color }}
                >
                  <BranchGlyph branch={b} size={12} color={color} />
                  {b}
                  <span className="text-[color:var(--fg-dim)] normal-case tracking-normal ml-1">
                    · {list.length}
                  </span>
                </div>
                <div className="grid gap-1.5">
                  {list.map((c) => (
                    <ClassCard
                      key={c.id}
                      cls={c}
                      selected={c.id === classId}
                      onSelect={() => setClassId(c.id)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
          {visibleClasses.length === 0 && (
            <p className="text-sm text-[color:var(--fg-muted)] italic">
              No classes match. Reset the filters.
            </p>
          )}
        </div>
      </aside>

      <section className="card p-5 md:p-7 relative overflow-hidden">
        {/* Decorative HEXA accent in the right panel — purely visual. */}
        <svg
          aria-hidden="true"
          className="absolute -top-12 -right-12 w-44 h-44 opacity-20 pointer-events-none"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 6 L92 30 L92 70 L50 94 L8 70 L8 30 Z"
            fill="none"
            stroke={branchAccent}
            strokeWidth="2"
          />
          <path
            d="M50 22 L78 38 L78 62 L50 78 L22 62 L22 38 Z"
            fill="none"
            stroke={branchAccent}
            strokeWidth="1.2"
          />
        </svg>

        <div className="flex flex-wrap items-start justify-between gap-3 relative">
          <div className="flex items-start gap-4">
            <div
              className="sprite shrink-0 grid place-items-center w-20 h-20 relative"
              style={{ background: `color-mix(in oklab, ${branchAccent} 22%, var(--color-ink-700))` }}
            >
              {classWeaponIconUrl(cls.id) ? (
                <img
                  src={classWeaponIconUrl(cls.id)!}
                  alt=""
                  loading="lazy"
                  className="w-16 h-16 object-contain"
                  style={{ imageRendering: 'pixelated' }}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
              ) : null}
              <span
                className="absolute -bottom-1 -right-1 grid place-items-center w-7 h-7 rounded-full border"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: branchAccent,
                  color: branchAccent,
                }}
              >
                <BranchGlyph branch={cls.branch} size={16} color={branchAccent} />
              </span>
            </div>
            <div>
              <div
                className="text-xs uppercase tracking-widest flex items-center gap-1.5"
                style={{ color: branchAccent }}
              >
                <HexBadge color={branchAccent} />
                {cls.branch}
              </div>
              <h2 className="font-serif text-2xl mt-1 text-[color:var(--fg)]">{cls.name}</h2>
              <p className="text-sm text-[color:var(--fg-muted)] mt-1">
                Weapon: <strong className="text-[color:var(--fg)]">{cls.weapon}</strong> · Stat:{' '}
                <strong className="text-[color:var(--fg)]">{cls.primaryStat}</strong>
              </p>
              <a
                href={`/class/${cls.id}/`}
                className="text-xs text-[color:var(--accent)] hover:text-[color:var(--accent-soft)] inline-flex items-center gap-1 mt-2"
              >
                Full {cls.name} guide →
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${TIER_COLORS[cls.bossTier]}`}>
              Boss {cls.bossTier}
            </span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${TIER_COLORS[cls.mobTier]}`}>
              Mob {cls.mobTier}
            </span>
            <span className="chip chip-muted">{cls.difficulty}</span>
            <span className="chip">{cls.role}</span>
          </div>
        </div>

        <p className="mt-4 text-[color:var(--fg-muted)] leading-relaxed">{cls.hook}</p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--accent)] mb-2">Strengths</div>
            <ul className="space-y-1.5 text-sm text-[color:var(--fg-muted)]">
              {cls.pros.map((p) => <li key={p}>· {p}</li>)}
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--warn)] mb-2">Tradeoffs</div>
            <ul className="space-y-1.5 text-sm text-[color:var(--fg-muted)]">
              {cls.cons.map((c) => <li key={c}>· {c}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-[color:var(--border)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
            <h3 className="font-serif text-xl text-[color:var(--fg)]">
              HEXA upgrade order ({nodes.length})
            </h3>
            <div className="flex flex-wrap gap-3 text-xs text-[color:var(--fg-muted)]">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeCommon}
                  onChange={(e) => setIncludeCommon(e.target.checked)}
                  className="accent-[color:var(--accent)]"
                />
                Common
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAscent}
                  onChange={(e) => setIncludeAscent(e.target.checked)}
                  className="accent-[color:var(--accent)]"
                />
                Ascent
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mb-4">
            {(['All', 'Origin', 'Mastery 1', 'Mastery 2', 'Mastery 3', 'Mastery 4', 'Common', 'Ascent'] as const).map(
              (s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlotFilter(s)}
                  className={[
                    'px-2.5 py-1 rounded-full text-xs border transition-colors',
                    slotFilter === s
                      ? 'border-[color:var(--accent)] text-[color:var(--accent)] bg-[color:color-mix(in_oklab,var(--accent)_10%,transparent)]'
                      : 'border-[color:var(--border)] text-[color:var(--fg-muted)] hover:text-[color:var(--fg)]',
                  ].join(' ')}
                >
                  {s}
                </button>
              ),
            )}
          </div>

          {nodes.length === 0 ? (
            <div className="card p-8 text-center bg-[color:var(--bg-soft)]">
              <svg viewBox="0 0 100 100" className="w-12 h-12 mx-auto opacity-40" aria-hidden="true">
                <path
                  d="M50 6 L92 30 L92 70 L50 94 L8 70 L8 30 Z"
                  fill="none"
                  stroke="var(--fg-dim)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>
              <p className="text-sm text-[color:var(--fg-muted)] italic mt-3">
                No nodes match. Reset the filters above.
              </p>
            </div>
          ) : (
            <ul className="space-y-0">
              {nodes.map((n) => (
                <NodeRow key={`${n.pool}-${n.name}`} node={n} />
              ))}
            </ul>
          )}

          <div className="mt-6 grid gap-4 md:grid-cols-[1.4fr,1fr]">
            <div className="card p-4 bg-[color:var(--bg-soft)]">
              <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">
                Recommended-pick fragment cost
              </div>
              <div className="flex items-baseline gap-2">
                <span className="stat-num text-3xl text-[color:var(--accent)]">
                  {recommendedCost.toLocaleString()}
                </span>
                <span className="text-xs text-[color:var(--fg-muted)] uppercase tracking-widest">
                  Sol Erda Fragments
                </span>
              </div>
              <p className="text-sm text-[color:var(--fg-muted)] leading-relaxed mt-2">
                Capping every "Always pick" node in scope. Plan around your weekly fragment income from
                Sacred symbol dailies and bossing.
              </p>
            </div>
            <div className="card p-4 bg-[color:var(--bg-soft)]">
              <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">
                Cost reference
              </div>
              <ul className="text-sm text-[color:var(--fg-muted)] space-y-0.5">
                <li>
                  <span className="chip chip-origin">Origin</span> {FRAGMENT_COSTS.origin.fromTo} ·{' '}
                  {FRAGMENT_COSTS.origin.cost.toLocaleString()} frags
                </li>
                <li>
                  <span className="chip chip-mastery">Mastery</span> {FRAGMENT_COSTS.mastery.fromTo} ·{' '}
                  {FRAGMENT_COSTS.mastery.cost.toLocaleString()} frags
                </li>
                <li>
                  <span className="chip chip-common">Common</span> {FRAGMENT_COSTS.common.fromTo} ·{' '}
                  {FRAGMENT_COSTS.common.cost.toLocaleString()} frags
                </li>
                <li>
                  <span className="chip chip-ascent">Ascent</span> {FRAGMENT_COSTS.ascent.fromTo} ·{' '}
                  {FRAGMENT_COSTS.ascent.cost.toLocaleString()} frags
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
