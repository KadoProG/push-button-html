import styles from './AndroidPowerMenu.module.css';

type Props = {
  onPowerOff: () => void;
  onRestart: () => void;
  onCancel: () => void;
};

/** Android の電源メニュー。スライドではなく、ボタンで選ぶ */
export function AndroidPowerMenu({ onPowerOff, onRestart, onCancel }: Props) {
  return (
    <div className={styles.menu}>
      <div className={styles.card}>
        <button type="button" className={styles.item} onClick={onPowerOff}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v9M6.3 6.8a8 8 0 1 0 11.4 0" />
          </svg>
          <span>電源を切る</span>
        </button>
        <button type="button" className={styles.item} onClick={onRestart}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12a7 7 0 1 1-2.2-5.1M19 4v4h-4" />
          </svg>
          <span>再起動</span>
        </button>
      </div>
      <button type="button" className={styles.cancel} onClick={onCancel}>
        <span>キャンセル</span>
      </button>
    </div>
  );
}
