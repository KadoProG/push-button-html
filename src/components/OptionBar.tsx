import type { OptionDef, Options } from '../lib/options';
import styles from './OptionBar.module.css';

type Props = {
  defs: readonly OptionDef[];
  options: Options;
  onChange: (id: string, choice: string) => void;
  sheetOpen: boolean;
  onToggleSheet: () => void;
};

/** 画面の上に出す選択肢。先頭の項目をそのまま並べ、ほかにも項目があれば「設定」から開く */
export function OptionBar({ defs, options, onChange, sheetOpen, onToggleSheet }: Props) {
  const [main] = defs;
  return (
    <div className={styles.bar}>
      <div className={styles.chips} role="group" aria-label={main.label}>
        {main.choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            className={styles.chip}
            aria-pressed={options[main.id] === choice.id}
            onClick={() => onChange(main.id, choice.id)}
          >
            {choice.swatch && <i className={styles.swatch} style={{ background: choice.swatch }} />}
            {choice.label}
          </button>
        ))}
      </div>
      {defs.length > 1 && (
        <button
          type="button"
          className={`${styles.chip} ${styles.more}`}
          aria-expanded={sheetOpen}
          onClick={onToggleSheet}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h9M19 7h1M4 17h1M11 17h9" />
            <circle cx="16" cy="7" r="2.5" />
            <circle cx="8" cy="17" r="2.5" />
          </svg>
          設定
        </button>
      )}
    </div>
  );
}
