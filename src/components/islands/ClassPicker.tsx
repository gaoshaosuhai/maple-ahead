import { useMemo, useState } from 'react';
import {
  MAPLE_CLASSES,
  type Role,
  type Tier,
  type ClassBranch,
  type MapleClass,
} from '@/data/classes';
import { classWeaponIconUrl, branchColor } from '@/data/class-icons';
import BranchGlyph from '@/components/BranchGlyph';

type Goal = 'any' | 'main' | 'mule' | 'both';
type Difficulty = 'any' | 'Easy' | 'Medium' | 'Hard';
type StatPick = 'any' | 'STR' | 'DEX' | 'INT' | 'LUK' | 'HP';
type TierMin = 'any' | 'S' | 'A' | 'B';
type RoleFilter = 'any' | Role;

const TIER_RANK: Record<Tier, number> = { S: 4, A: 3, B: 2, C: 1 };

const TIER_COLORS: Record<Tier, string> = {
  S: 'bg-[color:var(--accent-strong)] text-[color:var(--color-ink-900)]',
  A: 'bg-[color:color-mix(in_oklab,var(--accent)_45%,transparent)] text-[color:var(--color-ink-900)]',
  B: 'bg-[color:color-mix(in_oklab,var(--warn)_45%,transparent)] text-[color:var(--color-ink-900)]',
  C: 'bg-[color:color-mix(in_oklab,var(--fg-dim)_50%,transparent)] text-[color:var(--color-ink-900)]',
};

interface ChipBtnProps<T extends string> {
  value: T;
  active: T;
  onClick: (v: T) => void;
  label: string;
}
function ChipBtn<T extends string>({ value, active, onClick, label }: ChipBtnProps<T>) {
  return (
    <button
      type="button"
      onClick={() => onClick(value)}
      className={[
        'px-2.5 py-1 rounded-full text-xs border transition-colors',
        active === value
          ? 'border-[color:var(--accent)] text-[color:var(--accent)] bg-[color:color-mix(in_oklab,var(--accent)_10%,transparent)]'
          : 'border-[color:var(--border)] text-[color:var(--fg-muted)] hover:text-[color:var(--fg)]',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

function reasoning(cls: MapleClass, goal: Goal): string {
  const isMobBest = cls.mobTier === 'S' && cls.bossTier !== 'S';
  const isBossBest = cls.bossTier === 'S' && cls.mobTier !== 'S';
  const isAllRound = cls.bossTier === 'S' && cls.mobTier === 'S';

  if (goal === 'mule') {
    if (isMobBest) return `${cls.name} mules well — top mobbing for symbol farming, light fragment investment to peak.`;
    if (cls.role === 'Bossing' && cls.bossTier === 'S')
      return `${cls.name} on a mule does ridiculous boss damage; small fragment investment, big payoff.`;
    return `${cls.name} works as a mule with sensible Hexa investment; simple rotation keeps weekly bossing fast.`;
  }
  if (goal === 'main') {
    if (isAllRound) return `${cls.name} is a top all-round main — best-in-tier for both bossing and mobbing in v247.`;
    if (isBossBest) return `${cls.name} is one of the strongest bossing mains in v247; expect endgame damage on full Hexa.`;
    if (isMobBest) return `${cls.name} is the mobbing king of v247; pair with a bossing mule and you have a complete account.`;
    return `${cls.name} is a solid main pick — balanced tier, smooth Hexa progression.`;
  }
  if (goal === 'both') {
    if (isAllRound) return `${cls.name} double-dips: tops both bossing and mobbing tiers — main + mule rolled into one.`;
    if (cls.role === 'Hybrid') return `${cls.name} flexes between bossing and mobbing — solid all-round pick.`;
    return `${cls.name} works for either role — your funding decides which lane to lean into.`;
  }
  return cls.hook;
}

export default function ClassPicker() {
  const [goal, setGoal] = useState<Goal>('any');
  const [difficulty, setDifficulty] = useState<Difficulty>('any');
  const [stat, setStat] = useState<StatPick>('any');
  const [role, setRole] = useState<RoleFilter>('any');
  const [tierMin, setTierMin] = useState<TierMin>('any');
  const [branch, setBranch] = useState<ClassBranch | 'any'>('any');

  const tierFloor = tierMin === 'any' ? 0 : TIER_RANK[tierMin as Tier];

  const matches = useMemo(() => {
    const filtered = MAPLE_CLASSES.filter((c) => {
      if (difficulty !== 'any' && c.difficulty !== difficulty) return false;
      if (stat !== 'any' && c.primaryStat !== stat) return false;
      if (role !== 'any' && c.role !== role) return false;
      if (branch !== 'any' && c.branch !== branch) return false;

      if (goal === 'main' || goal === 'both') {
        if (TIER_RANK[c.bossTier] < tierFloor && TIER_RANK[c.mobTier] < tierFloor) return false;
      } else if (goal === 'mule') {
        // Mule preference: tier on EITHER bossing or mobbing matters; we slightly
        // boost mobbing-S classes since they pull more weight on weekly farms.
        if (TIER_RANK[c.bossTier] < tierFloor && TIER_RANK[c.mobTier] < tierFloor) return false;
      }
      return true;
    });

    // Score each match — higher is better. Scoring respects the goal:
    //  • main: average of boss + mob tier weighted to boss
    //  • mule: average weighted slightly to mob
    //  • both: pure average
    return filtered
      .map((c) => {
        const boss = TIER_RANK[c.bossTier];
        const mob = TIER_RANK[c.mobTier];
        let score = 0;
        if (goal === 'main') score = boss * 0.65 + mob * 0.35;
        else if (goal === 'mule') score = boss * 0.45 + mob * 0.55;
        else score = (boss + mob) / 2;
        // Difficulty tiebreaker — easier rises slightly when the goal is unspecified.
        if (goal === 'any') {
          if (c.difficulty === 'Easy') score += 0.1;
          if (c.difficulty === 'Hard') score -= 0.05;
        }
        return { cls: c, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [goal, difficulty, stat, role, branch, tierFloor]);

  const reset = () => {
    setGoal('any');
    setDifficulty('any');
    setStat('any');
    setRole('any');
    setTierMin('any');
    setBranch('any');
  };

  return (
    <div className="space-y-6">
      <section className="card p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">
              Goal
            </div>
            <div className="flex flex-wrap gap-2">
              <ChipBtn value="any" active={goal} onClick={setGoal} label="Any" />
              <ChipBtn value="main" active={goal} onClick={setGoal} label="Bossing main" />
              <ChipBtn value="mule" active={goal} onClick={setGoal} label="Mule" />
              <ChipBtn value="both" active={goal} onClick={setGoal} label="All-rounder" />
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">
              Difficulty
            </div>
            <div className="flex flex-wrap gap-2">
              <ChipBtn value="any" active={difficulty} onClick={setDifficulty} label="Any" />
              <ChipBtn value="Easy" active={difficulty} onClick={setDifficulty} label="Easy" />
              <ChipBtn value="Medium" active={difficulty} onClick={setDifficulty} label="Medium" />
              <ChipBtn value="Hard" active={difficulty} onClick={setDifficulty} label="Hard" />
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">
              Primary stat
            </div>
            <div className="flex flex-wrap gap-2">
              <ChipBtn value="any" active={stat} onClick={setStat} label="Any" />
              <ChipBtn value="STR" active={stat} onClick={setStat} label="STR" />
              <ChipBtn value="DEX" active={stat} onClick={setStat} label="DEX" />
              <ChipBtn value="INT" active={stat} onClick={setStat} label="INT" />
              <ChipBtn value="LUK" active={stat} onClick={setStat} label="LUK" />
              <ChipBtn value="HP" active={stat} onClick={setStat} label="HP" />
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">Role</div>
            <div className="flex flex-wrap gap-2">
              <ChipBtn value="any" active={role} onClick={setRole} label="Any" />
              <ChipBtn value="Bossing" active={role} onClick={setRole} label="Bossing" />
              <ChipBtn value="Mobbing" active={role} onClick={setRole} label="Mobbing" />
              <ChipBtn value="Hybrid" active={role} onClick={setRole} label="Hybrid" />
              <ChipBtn value="Support" active={role} onClick={setRole} label="Support" />
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">
              Minimum tier
            </div>
            <div className="flex flex-wrap gap-2">
              <ChipBtn value="any" active={tierMin} onClick={setTierMin} label="Any" />
              <ChipBtn value="B" active={tierMin} onClick={setTierMin} label="B+" />
              <ChipBtn value="A" active={tierMin} onClick={setTierMin} label="A+" />
              <ChipBtn value="S" active={tierMin} onClick={setTierMin} label="S only" />
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--fg-dim)] mb-2">Branch</div>
            <div className="flex flex-wrap gap-2">
              <ChipBtn value="any" active={branch} onClick={setBranch} label="Any" />
              {(
                ['Explorer', 'Cygnus', 'Hero', 'Resistance', 'Nova', 'Sengoku', 'Flora', 'Anima', 'Other'] as const
              ).map((b) => (
                <ChipBtn key={b} value={b} active={branch} onClick={setBranch} label={b} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="text-sm text-[color:var(--fg-muted)]">
            {matches.length} {matches.length === 1 ? 'class' : 'classes'} match
          </div>
          <button
            type="button"
            onClick={reset}
            className="text-xs text-[color:var(--accent)] hover:text-[color:var(--accent-soft)]"
          >
            Reset filters
          </button>
        </div>
      </section>

      {matches.length === 0 ? (
        <div className="card p-8 text-center">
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
            No classes match these filters. Loosen one to see results.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {matches.slice(0, 12).map(({ cls }) => {
            const accent = branchColor(cls.branch);
            const icon = classWeaponIconUrl(cls.id);
            return (
              <a
                key={cls.id}
                href={`/class/${cls.id}/`}
                className="card p-4 hover:border-[color:var(--accent)] transition-colors flex items-start gap-4"
              >
                <div
                  className="sprite shrink-0 grid place-items-center w-14 h-14 relative"
                  style={{ background: `color-mix(in oklab, ${accent} 22%, var(--color-ink-700))` }}
                >
                  {icon && (
                    <img
                      src={icon}
                      alt=""
                      loading="lazy"
                      className="w-12 h-12 object-contain"
                      style={{ imageRendering: 'pixelated' }}
                    />
                  )}
                  <span
                    className="absolute -bottom-1 -right-1 grid place-items-center w-6 h-6 rounded-full border"
                    style={{
                      background: 'var(--bg-card)',
                      borderColor: accent,
                      color: accent,
                    }}
                  >
                    <BranchGlyph branch={cls.branch} size={14} color={accent} />
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-medium text-[color:var(--fg)] truncate">{cls.name}</span>
                    <span className="flex gap-1 shrink-0">
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${TIER_COLORS[cls.bossTier]}`}
                      >
                        Boss {cls.bossTier}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${TIER_COLORS[cls.mobTier]}`}
                      >
                        Mob {cls.mobTier}
                      </span>
                    </span>
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-[color:var(--fg-dim)] mt-0.5">
                    {cls.branch} · {cls.role} · {cls.difficulty}
                  </div>
                  <p className="text-xs text-[color:var(--fg-muted)] mt-1.5 leading-relaxed">
                    {reasoning(cls, goal)}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      )}

      {matches.length > 12 && (
        <p className="text-center text-xs text-[color:var(--fg-dim)]">
          Showing top 12 — narrow the filters to see fewer / better-fit picks.
        </p>
      )}
    </div>
  );
}
