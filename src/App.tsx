import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './App.module.css';
import { Gallery } from './components/Gallery';
import { HistorySidebar } from './components/HistorySidebar';
import { Viewer } from './components/Viewer';
import { router, useRoute } from './lib/router';
import { PANEL_IDS, PANELS } from './panels';

const SITE_NAME = '押したくなるボタン';

export type PanelRecord = { count: number; message: string };

export function App() {
  const routeId = useRoute();
  const index = routeId === null ? -1 : PANEL_IDS.indexOf(routeId);
  // 一覧に戻っても回数が消えないよう、ここで持つ
  const [records, setRecords] = useState<PanelRecord[]>(() =>
    PANELS.map((panel) => ({ count: 0, message: panel.hint })),
  );
  const [historyOpen, setHistoryOpen] = useState(false);
  const historyButtonRef = useRef<HTMLButtonElement>(null);

  /** 種類ごとの回数とひとことを更新する */
  const record = useCallback((target: number, add: number, message?: string) => {
    setRecords((prev) =>
      prev.map((r, i) =>
        i === target ? { count: r.count + add, message: message ?? r.message } : r,
      ),
    );
  }, []);

  useEffect(() => {
    // 以前の「#toilet」の形の URL は、新しい形へ移す。知らない id は一覧へ戻す
    const tidy = () => {
      const legacy = location.hash.slice(1);
      if (routeId === null && PANEL_IDS.includes(legacy)) router.navigate(legacy, { replace: true });
      else if (routeId !== null && index < 0) router.navigate(null, { replace: true });
    };
    tidy();
    window.addEventListener('hashchange', tidy);
    return () => window.removeEventListener('hashchange', tidy);
  }, [routeId, index]);

  useEffect(() => {
    document.title = index < 0 ? SITE_NAME : `${PANELS[index].name} | ${SITE_NAME}`;
  }, [index]);

  const header = {
    historyOpen,
    historyButtonRef,
    onToggleHistory: () => setHistoryOpen(!historyOpen),
  };
  const closeHistory = () => {
    setHistoryOpen(false);
    historyButtonRef.current?.focus();
  };

  return (
    <div className={styles.app}>
      {routeId !== null && index >= 0 ? (
        <Viewer routeId={routeId} records={records} record={record} header={header} />
      ) : (
        <Gallery records={records} header={header} />
      )}
      {historyOpen && <HistorySidebar onClose={closeHistory} />}
    </div>
  );
}
