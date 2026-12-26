import type { SceneProps } from '../sceneries';
import { Platform } from './Platform';

const STARS = [
  [14, 22], [40, 60], [72, 18], [96, 84], [122, 36], [150, 12], [168, 70], [204, 96],
  [230, 30], [242, 120], [20, 118], [58, 140], [110, 128], [142, 150], [84, 52],
];

export function Night({ className, station }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 250 316" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="night-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#070b26" />
          <stop offset="1" stopColor="#2c3769" />
        </linearGradient>
        <radialGradient id="night-lamp">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path fill="url(#night-sky)" d="M0 0h250v240H0z" />
      <g fill="#fff">
        {STARS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={(x % 3) * 0.4 + 0.7} />
        ))}
      </g>
      {/* 三日月 */}
      <path fill="#fff3c4" d="M196 30a22 22 0 1 0 20 34 18 18 0 1 1-20-34z" />
      {/* 山並みと、ふもとの家の明かり */}
      <path fill="#0d1230" d="M-10 200 40 150l40 30 50-52 50 46 30-20 60 46z" />
      <path fill="#090c22" d="M0 196q60-16 120-4t130-6v54H0z" />
      <g fill="#ffd978">
        <path d="M30 204h3v3h-3zM52 210h3v3h-3zM96 202h3v3h-3zM118 212h3v3h-3zM176 204h3v3h-3zM206 210h3v3h-3zM150 206h2v2h-2z" />
      </g>
      <Platform station={station} floor="#4a4e5c" line="#b98f10" board="#f1ecd8" />
      {/* ホームの街灯 */}
      <path fill="#22252e" d="M196 120h4v120h-4zM180 118h22v4h-22z" />
      <circle cx="182" cy="126" r="44" fill="url(#night-lamp)" />
      <ellipse cx="182" cy="124" rx="7" ry="4" fill="#fff6d0" />
      <ellipse cx="176" cy="262" rx="62" ry="16" fill="#ffe9a8" opacity="0.14" />
    </svg>
  );
}
