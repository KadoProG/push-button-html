import styles from './TrafficLight.module.css';

export type Light = 'stop' | 'go' | 'blink';

/** 歩行者用の信号機。上が止まれ、下が進め */
export function TrafficLight({ light }: { light: Light }) {
  return (
    <div className={styles.signal} data-light={light} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <g className={styles.red}>
          <circle cx="50" cy="17" r="10" />
          <path d="M36 30h28q5 0 5 5v27h-8V42h-2v48H52V64h-4v26H41V42h-2v20h-8V35q0-5 5-5z" />
        </g>
      </svg>
      <svg viewBox="0 0 100 100">
        <g className={styles.green}>
          <circle cx="54" cy="16" r="10" />
          <path d="M44 29h16l8 16 12 7-4 7-15-8-3-6-2 15 13 14 5 18h-10l-5-14-13-13-7 27H28l10-34 1-14-6 6-4 13-8-3 6-17z" />
        </g>
      </svg>
    </div>
  );
}
