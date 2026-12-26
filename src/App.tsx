import { useCallback, useRef, useState, type CSSProperties } from 'react';
import styles from './App.module.css';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { HistorySidebar } from './components/HistorySidebar';
import { Panel } from './components/Panel';
import { useCarousel } from './hooks/useCarousel';
import { PANELS } from './panels';

const PANEL_IDS = PANELS.map((panel) => panel.id);

export function App() {
  const { scrollerRef, index, settled, goTo, step, isCurrent } = useCarousel(PANEL_IDS);
  const [records, setRecords] = useState(() =>
    PANELS.map((panel) => ({ count: 0, message: panel.hint })),
  );
  const [historyOpen, setHistoryOpen] = useState(false);
  const [overlay, setOverlay] = useState<HTMLElement | null>(null);

  // 設定の窓は、別の種類へ移ったら閉じる
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetIndex, setSheetIndex] = useState(index);
  if (sheetIndex !== index) {
    setSheetIndex(index);
    setSheetOpen(false);
  }
  const toggleSheet = useCallback(() => setSheetOpen((open) => !open), []);
  const historyButtonRef = useRef<HTMLButtonElement>(null);

  /** 種類ごとの回数とひとことを更新する */
  const record = useCallback((target: number, add: number, message?: string) => {
    setRecords((prev) =>
      prev.map((r, i) =>
        i === target ? { count: r.count + add, message: message ?? r.message } : r,
      ),
    );
  }, []);

  const closeHistory = () => {
    setHistoryOpen(false);
    historyButtonRef.current?.focus();
  };

  const colors = { '--ink': PANELS[index].ink, '--on-ink': PANELS[index].onInk } as CSSProperties;

  return (
    <div className={styles.app}>
      <div className={styles.main} style={colors} data-sheet={sheetOpen || undefined}>
        <main ref={scrollerRef} className={styles.scroller} tabIndex={-1}>
          {PANELS.map((panel, i) => (
            <Panel
              key={panel.id}
              panel={panel}
              index={i}
              active={i === index}
              record={record}
              isCurrent={isCurrent}
              overlay={overlay}
              sheetOpen={i === index && sheetOpen}
              onToggleSheet={toggleSheet}
            />
          ))}
        </main>
        <Header
          historyOpen={historyOpen}
          historyButtonRef={historyButtonRef}
          onToggleHistory={() => setHistoryOpen(!historyOpen)}
        />
        <Controls
          index={index}
          settled={settled}
          count={records[index].count}
          message={records[index].message}
          onStep={step}
          onSelect={goTo}
        />
        <div ref={setOverlay} />
      </div>
      {historyOpen && <HistorySidebar onClose={closeHistory} />}
    </div>
  );
}
