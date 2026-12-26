import { useId } from 'react';

export type DoorLook = {
  /** 扉の面の色。左・中・右の順 */
  colors: readonly [string, string, string];
  /** 窓の下に入る帯 */
  band: { y: number; height: number; color: string } | null;
  /** 窓の位置と大きさ。扉1枚を 125×316 として測る */
  window: { x: number; y: number; width: number; height: number; radius: number };
};

type Props = { look: DoorLook; className?: string };

/** 扉1枚。戸先（もう1枚と合わさる側）を右にして描く。右の扉は、CSS で左右を返して使う */
export function DoorLeaf({ look, className }: Props) {
  const id = useId();
  const { x, y, width, height, radius: r } = look.window;
  const w = width - r * 2;
  const h = height - r * 2;
  const windowPath = `M${x + r} ${y}h${w}a${r} ${r} 0 0 1 ${r} ${r}v${h}a${r} ${r} 0 0 1 ${-r} ${r}h${-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${-h}a${r} ${r} 0 0 1 ${r} ${-r}z`;

  return (
    <svg className={className} viewBox="0 0 125 316" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x2="1">
          <stop offset="0" stopColor={look.colors[0]} />
          <stop offset="0.45" stopColor={look.colors[1]} />
          <stop offset="1" stopColor={look.colors[2]} />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.28" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="0.58" stopColor="#fff" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {/* 窓のところをくり抜いた面 */}
      <path fillRule="evenodd" fill={`url(#${id}-face)`} d={`M0 0h125v316H0z${windowPath}`} />
      {look.band && (
        <path fill={look.band.color} d={`M0 ${look.band.y}h119v${look.band.height}H0z`} />
      )}
      {/* 下のほうの汚れと、足元の板 */}
      <path fill="#000" opacity="0.1" d="M0 284h119v32H0z" />
      <path stroke="#000" strokeOpacity="0.25" d="M0 284h119" />
      {/* ガラスと、黒いゴムの枠 */}
      <path d={windowPath} fill={`url(#${id}-glass)`} stroke="#15171a" strokeWidth="5" />
      {/* 「ドアにご注意」のシール */}
      <circle cx={x + width / 2} cy={y + height - 16} r="7" fill="#ffd400" stroke="#d3261c" strokeWidth="2" />
      <path stroke="#d3261c" strokeWidth="2" strokeLinecap="round" d={`M${x + width / 2} ${y + height - 20}v5`} />
      <circle cx={x + width / 2} cy={y + height - 12} r="1.2" fill="#d3261c" />
      {/* 戸先のゴム */}
      <path fill="#121212" d="M119 0h6v316h-6z" />
      <path stroke="#fff" strokeOpacity="0.35" d="M0.5 0v316" />
    </svg>
  );
}
