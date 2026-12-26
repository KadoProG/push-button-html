import styles from './Lamps.module.css';

/** downlight: 天井に埋めた LED / pendant: かさの付いた吊り下げ / bulb: 裸電球 */
export type LampKind = 'downlight' | 'pendant' | 'bulb';

function Fixture({ kind }: { kind: LampKind }) {
  switch (kind) {
    case 'downlight':
      return (
        <>
          <path className={styles.beam} d="M12 10h36l22 80H-10z" />
          <ellipse cx="30" cy="9" rx="22" ry="6" fill="#c9cfd3" stroke="#8d959a" />
          <ellipse className={styles.source} cx="30" cy="10" rx="16" ry="4" />
        </>
      );
    case 'pendant':
      return (
        <>
          <path stroke="#3a3a3a" strokeWidth="1.5" d="M30 0v18" />
          <circle className={styles.halo} cx="30" cy="46" r="40" />
          <ellipse className={styles.source} cx="30" cy="42" rx="14" ry="6" />
          <path fill="#efe8d2" stroke="#9c957d" d="M18 18h24l14 22H4z" />
        </>
      );
    case 'bulb':
      return (
        <>
          <path stroke="#3a3a3a" strokeWidth="1.5" d="M30 0v26" />
          <circle className={styles.halo} cx="30" cy="48" r="40" />
          <path fill="#3a3a3a" d="M25 24h10v9H25z" />
          <path className={styles.source} d="M24 33h12q8 8 8 16a14 14 0 0 1-28 0q0-8 8-16z" />
          <path
            className={styles.filament}
            fill="none"
            strokeWidth="1.2"
            d="M26 38v8l3 5 2-4 2 4 3-5v-8"
          />
        </>
      );
  }
}

type Props = { kind: LampKind; on: readonly boolean[] };

/** スイッチの数だけ並ぶ明かり */
export function Lamps({ kind, on }: Props) {
  return (
    <div className={styles.lamps} aria-hidden="true">
      <svg width="0" height="0">
        <defs>
          <radialGradient id="lamp-halo">
            <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lamp-beam" x2="0" y2="1">
            <stop offset="0" stopColor="#fff6d0" stopOpacity="0.75" />
            <stop offset="1" stopColor="#fff6d0" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      {on.map((lit, i) => (
        <svg key={i} className={styles.lamp} viewBox="0 0 60 90" data-on={lit || undefined}>
          <Fixture kind={kind} />
        </svg>
      ))}
    </div>
  );
}
