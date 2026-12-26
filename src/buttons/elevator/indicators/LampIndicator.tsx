import type { IndicatorProps } from '../skins';
import styles from './LampIndicator.module.css';

/** 階ごとの豆電球が順に灯る、古い表示器 */
export function LampIndicator({ view, floors }: IndicatorProps) {
  return (
    <output className={styles.strip} aria-live="off" aria-label={`${view.floor}階`}>
      <i data-on={view.moving === 'down' || undefined}>▼</i>
      {floors.map((floor) => (
        <b key={floor} data-on={view.floor === floor || undefined}>
          {floor}
        </b>
      ))}
      <i data-on={view.moving === 'up' || undefined}>▲</i>
    </output>
  );
}
