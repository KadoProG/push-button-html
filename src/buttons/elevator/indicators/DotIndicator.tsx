import type { IndicatorProps } from '../skins';
import styles from './DotIndicator.module.css';

const ARROWS = { up: '▲', down: '▼' };

/** オレンジ色の LED で階数を出す、よくある表示器 */
export function DotIndicator({ view }: IndicatorProps) {
  return (
    <output className={styles.window} aria-live="off">
      <i>{view.moving && ARROWS[view.moving]}</i>
      <b>{view.floor}</b>
    </output>
  );
}
