import { useEffect, useRef } from 'react';
import type { OptionDef, Options } from '../lib/options';
import styles from './OptionSheet.module.css';

type Props = {
  title: string;
  defs: readonly OptionDef[];
  options: Options;
  onChange: (id: string, choice: string) => void;
  onClose: () => void;
};

/** すべての項目を並べた設定の窓。開いたままボタンを押して、違いを試せる */
export function OptionSheet({ title, defs, options, onChange, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);

  return (
    <div
      className={styles.sheet}
      role="dialog"
      aria-label={`${title}の設定`}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <header className={styles.header}>
        <h2 className={`display ${styles.title}`}>{title}の設定</h2>
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="設定を閉じる"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>
      <div className={styles.groups}>
        {defs.map((def) => (
          <fieldset key={def.id} className={styles.group}>
            <legend className={styles.legend}>{def.label}</legend>
            {def.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                className={styles.choice}
                aria-pressed={options[def.id] === choice.id}
                onClick={() => onChange(def.id, choice.id)}
              >
                {choice.swatch && (
                  <i className={styles.swatch} style={{ background: choice.swatch }} />
                )}
                {choice.label}
              </button>
            ))}
          </fieldset>
        ))}
      </div>
    </div>
  );
}
