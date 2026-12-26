import styles from './TrafficLight.module.css';

export type Light = 'stop' | 'go' | 'blink';
/** led: いまの LED 式 / bulb: 電球式 / count: 残り時間の目盛りつき */
export type SignalKind = 'led' | 'bulb' | 'count';

/** 残り時間の目盛りの数 */
export const BAR_COUNT = 8;

type Props = {
  light: Light;
  kind: SignalKind;
  /** 残っている目盛りの数。灯っている側に出す */
  bars: number;
};

function Bars({ remaining }: { remaining: number }) {
  return (
    <span className={styles.bars}>
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <i key={i} data-on={BAR_COUNT - i <= remaining || undefined} />
      ))}
    </span>
  );
}

/** 歩行者用の信号機。上が止まれ、下が進め */
export function TrafficLight({ light, kind, bars }: Props) {
  const count = kind === 'count';
  return (
    <div className={styles.signal} data-light={light} data-kind={kind} aria-hidden="true">
      <div className={`${styles.lamp} ${styles.red}`}>
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="17" r="10" />
          <path d="M36 30h28q5 0 5 5v27h-8V42h-2v48H52V64h-4v26H41V42h-2v20h-8V35q0-5 5-5z" />
        </svg>
        {count && <Bars remaining={light === 'stop' ? bars : 0} />}
      </div>
      <div className={`${styles.lamp} ${styles.green}`}>
        <svg viewBox="0 0 100 100">
          <circle cx="54" cy="16" r="10" />
          <path d="M44 29h16l8 16 12 7-4 7-15-8-3-6-2 15 13 14 5 18h-10l-5-14-13-13-7 27H28l10-34 1-14-6 6-4 13-8-3 6-17z" />
        </svg>
        {count && <Bars remaining={light === 'stop' ? 0 : bars} />}
      </div>
    </div>
  );
}
