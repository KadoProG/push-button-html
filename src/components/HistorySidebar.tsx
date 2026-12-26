import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { HISTORY_LIMIT, historyStore, type HistoryEntry } from '../lib/history';
import styles from './HistorySidebar.module.css';

type Props = { onClose: () => void };

const timeFormat = new Intl.DateTimeFormat('ja-JP', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
const dateFormat = new Intl.DateTimeFormat('ja-JP', {
  month: 'long',
  day: 'numeric',
  weekday: 'short',
});

type Day = { date: string; entries: HistoryEntry[] };

/** 新しい順に並べ、日付ごとにまとめる */
function groupByDay(entries: readonly HistoryEntry[]): Day[] {
  const days: Day[] = [];
  for (let i = entries.length - 1; i >= 0; i--) {
    const date = dateFormat.format(entries[i].at);
    if (days.at(-1)?.date !== date) days.push({ date, entries: [] });
    days.at(-1)!.entries.push(entries[i]);
  }
  return days;
}

/** 押し間違いで消えないよう、2回押して初めて消す */
function ClearButton({ disabled }: { disabled: boolean }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const id = setTimeout(() => setArmed(false), 3000);
    return () => clearTimeout(id);
  }, [armed]);

  const handleClick = () => {
    if (armed) historyStore.clear();
    setArmed(!armed);
  };

  return (
    <button
      type="button"
      className={styles.clear}
      data-armed={armed || undefined}
      disabled={disabled}
      onClick={handleClick}
    >
      {armed ? 'もう一度押すと、すべて消えます' : 'すべて削除'}
    </button>
  );
}

/** 押した履歴の一覧。開いたままボタンを押すと、上に足されていく */
export function HistorySidebar({ onClose }: Props) {
  const entries = useSyncExternalStore(historyStore.subscribe, historyStore.getSnapshot);
  const days = useMemo(() => groupByDay(entries), [entries]);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => closeRef.current?.focus(), []);

  return (
    <>
      <div className={styles.scrim} onClick={onClose} />
      <aside
        className={styles.sidebar}
        aria-label="押した履歴"
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      >
        <header className={styles.header}>
          <h2 className={`display ${styles.title}`}>押した履歴</h2>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            aria-label="履歴を閉じる"
            onClick={onClose}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div className={styles.list}>
          {days.length === 0 && <p className={styles.empty}>まだ何も押していません</p>}
          {days.map((day) => (
            <section key={day.date}>
              <h3 className={styles.date}>{day.date}</h3>
              <ol className={styles.entries}>
                {day.entries.map((entry) => (
                  <li key={entry.id} className={styles.entry}>
                    <time dateTime={new Date(entry.at).toISOString()}>
                      {timeFormat.format(entry.at)}
                    </time>
                    <span className={styles.panel}>{entry.panel}</span>
                    <b className={styles.label}>{entry.label}</b>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <footer className={styles.footer}>
          <p className={styles.note}>
            {entries.length.toLocaleString('ja-JP')}件。この端末のブラウザに、新しいものから
            {HISTORY_LIMIT}件まで保存します。
          </p>
          <ClearButton disabled={entries.length === 0} />
        </footer>
      </aside>
    </>
  );
}
