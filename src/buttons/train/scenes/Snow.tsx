import type { SceneProps } from '../sceneries';
import { Platform } from './Platform';

const FLAKES = [
  [18, 20], [60, 44], [104, 16], [150, 58], [206, 28], [232, 76], [36, 96], [84, 122],
  [128, 100], [178, 134], [222, 162], [12, 168], [66, 190], [142, 176], [196, 214], [108, 232],
  [30, 250], [170, 258], [236, 244], [90, 290],
];

export function Snow({ className, station }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 250 316" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="snow-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#9fb1c2" />
          <stop offset="1" stopColor="#e9eff3" />
        </linearGradient>
      </defs>
      <path fill="url(#snow-sky)" d="M0 0h250v240H0z" />
      {/* 雪山 */}
      <path fill="#8ea3b7" d="M-10 190 60 76l44 60 40-74 116 128z" />
      <path fill="#fff" d="M60 76 38 112l14-6 10 12 12-14 8 4zM144 62l-24 44 16-8 10 14 14-18 14 10z" />
      <path fill="#b7c6d3" d="M-10 200 40 140l50 56 60-70 110 74z" />
      {/* 針葉樹 */}
      <g fill="#2f5d4a">
        <path d="M24 214l14-40 14 40zM20 196l18-44 18 44zM150 214l12-34 12 34zM146 198l16-38 16 38zM200 214l16-46 16 46zM196 194l20-50 20 50z" />
      </g>
      <path
        fill="#fff"
        d="M38 152l-9 22 9-5 9 5zM162 160l-8 19 8-4 8 4zM216 144l-10 25 10-6 10 6z"
      />
      <path fill="#f4f8fb" d="M0 206q60-12 120-2t130-4v40H0z" />
      <Platform station={station} floor="#dfe5ea" board="#fff" />
      {/* ホームに積もった雪 */}
      <path fill="#fff" d="M0 238h250v5q-60 6-125 0T0 243z" />
      <g fill="#fff">
        {FLAKES.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={(x % 3) * 0.5 + 1.5} />
        ))}
      </g>
    </svg>
  );
}
