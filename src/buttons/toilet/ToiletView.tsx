import type { Spray } from './controls';
import styles from './ToiletView.module.css';

type Props = {
  flushing: boolean;
  spray: Spray | null;
  className?: string;
};

/** 斜め上から見た便器。流すと水が渦を巻いて引き、洗浄中はノズルから水が出る */
export function ToiletView({ flushing, spray, className }: Props) {
  return (
    <svg
      className={`${styles.view} ${className ?? ''}`}
      viewBox="0 0 200 124"
      data-flushing={flushing || undefined}
      data-spray={spray ?? undefined}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="toilet-bowl" cx="0.5" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#f4f7f8" />
          <stop offset="1" stopColor="#c5d0d6" />
        </radialGradient>
        <linearGradient id="toilet-china" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#dfe6ea" />
        </linearGradient>
      </defs>
      <ellipse cx="104" cy="82" rx="68" ry="38" fill="#000" opacity="0.18" />
      {/* タンクとふた */}
      <rect x="52" y="2" width="96" height="30" rx="8" fill="url(#toilet-china)" stroke="#b9c4ca" />
      <rect x="60" y="24" width="80" height="12" rx="5" fill="#eef2f4" stroke="#b9c4ca" />
      {/* 便器と便座 */}
      <ellipse cx="100" cy="74" rx="62" ry="45" fill="url(#toilet-china)" stroke="#b9c4ca" />
      <ellipse cx="100" cy="74" rx="54" ry="38" fill="#f1f4f6" stroke="#cdd6db" />
      <ellipse cx="100" cy="76" rx="42" ry="28" fill="url(#toilet-bowl)" stroke="#b9c4ca" />
      {/* たまっている水と、流すときの渦 */}
      <g className={styles.water}>
        <ellipse cx="100" cy="82" rx="26" ry="15" fill="#7cc8e8" />
        <ellipse cx="94" cy="78" rx="12" ry="5" fill="#fff" opacity="0.35" />
      </g>
      <g className={styles.swirl} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
        <path d="M100 68a14 14 0 0 1 14 14" />
        <path d="M100 96a14 14 0 0 1-14-14" />
        <path d="M112 74a22 12 0 0 1-4 18" opacity="0.6" />
      </g>
      {/* 洗浄のノズルと水 */}
      <g className={styles.nozzle}>
        <rect x="96" y="46" width="8" height="12" rx="2" fill="#aeb9c0" />
        <path
          className={styles.jet}
          d="M100 58v20M100 58l-5 19M100 58l5 19"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="3 4"
        />
      </g>
    </svg>
  );
}
