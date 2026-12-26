import type { IndicatorProps } from '../skins';
import styles from './LcdIndicator.module.css';

/** 液晶の表示器。動いている間は、矢印が流れる */
export function LcdIndicator({ view }: IndicatorProps) {
  return (
    <output className={styles.screen} aria-live="off">
      <span className={styles.arrow} data-moving={view.moving ?? undefined}>
        <svg viewBox="0 0 24 30" aria-hidden="true">
          <path d="M4 13l8-8 8 8M4 25l8-8 8 8" />
        </svg>
      </span>
      <b>{view.floor}</b>
      <small>
        定員 11名
        <br />
        750kg
      </small>
    </output>
  );
}
