import type { ClassBranch } from '@/data/classes';

interface Props {
  branch: ClassBranch;
  size?: number;
  color?: string;
  className?: string;
}

/**
 * Inline SVG glyph per class branch — used as a guaranteed-render visual
 * identifier (no network dependency) and as a fallback when maplestory.io
 * sprite API is unavailable.
 *
 * Glyphs are abstract / symbolic — Explorer = crossed sword, Cygnus = 5-pt
 * star, Hero = heart, Resistance = cog, Nova = crown, Sengoku = cherry
 * blossom, Flora = leaf, Anima = crescent moon, Other = compass.
 */
export default function BranchGlyph({
  branch,
  size = 24,
  color = 'currentColor',
  className,
}: Props) {
  const stroke = { stroke: color, strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  const fill = { fill: color, stroke: 'none' };

  switch (branch) {
    case 'Explorer':
      // Crossed swords
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M5 5 L15 15 M15 15 L17 13 L19 17 L17 19 L13 17 L15 15" {...stroke} />
          <path d="M19 5 L9 15 M9 15 L7 13 L5 17 L7 19 L11 17 L9 15" {...stroke} />
        </svg>
      );
    case 'Cygnus':
      // 5-pointed star
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M12 3 L14.5 9.5 L21 10 L16 14.5 L17.5 21 L12 17.5 L6.5 21 L8 14.5 L3 10 L9.5 9.5 Z" {...stroke} />
        </svg>
      );
    case 'Hero':
      // Heart
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M12 20 C 7 16 4 13 4 9 C 4 6.5 6 5 8 5 C 10 5 11 6.5 12 8 C 13 6.5 14 5 16 5 C 18 5 20 6.5 20 9 C 20 13 17 16 12 20 Z" {...stroke} />
        </svg>
      );
    case 'Resistance':
      // Cog
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" {...stroke} />
          <path d="M12 3 V6 M12 18 V21 M3 12 H6 M18 12 H21 M5.6 5.6 L7.7 7.7 M16.3 16.3 L18.4 18.4 M5.6 18.4 L7.7 16.3 M16.3 7.7 L18.4 5.6" {...stroke} />
        </svg>
      );
    case 'Nova':
      // Crown
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M3 18 L3 9 L7 12 L12 5 L17 12 L21 9 L21 18 Z" {...stroke} />
          <path d="M3 18 H21" {...stroke} />
          <circle cx="12" cy="14" r="0.8" {...fill} />
        </svg>
      );
    case 'Sengoku':
      // Cherry blossom (5 petals)
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <g>
            {[0, 72, 144, 216, 288].map((angle) => (
              <ellipse
                key={angle}
                cx="12"
                cy="6"
                rx="2.5"
                ry="4"
                {...stroke}
                transform={`rotate(${angle} 12 12)`}
              />
            ))}
            <circle cx="12" cy="12" r="1.5" {...fill} />
          </g>
        </svg>
      );
    case 'Flora':
      // Leaf
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M5 19 C 5 11 11 5 19 5 C 19 13 13 19 5 19 Z" {...stroke} />
          <path d="M5 19 L13 11" {...stroke} />
        </svg>
      );
    case 'Anima':
      // Crescent moon
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M16 4 A 8 8 0 1 0 16 20 A 6 6 0 1 1 16 4 Z" {...stroke} />
        </svg>
      );
    case 'Other':
      // Compass diamond
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M12 3 L21 12 L12 21 L3 12 Z" {...stroke} />
          <circle cx="12" cy="12" r="1.5" {...fill} />
        </svg>
      );
  }
}
