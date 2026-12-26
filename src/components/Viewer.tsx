import { useCallback, useState, type CSSProperties } from 'react';
import type { PanelRecord } from '../App';
import app from '../App.module.css';
import { useCarousel } from '../hooks/useCarousel';
import { router } from '../lib/router';
import { PANEL_IDS, PANELS } from '../panels';
import { Controls } from './Controls';
import { Header, type HeaderProps } from './Header';
import { Panel } from './Panel';
import styles from './Viewer.module.css';

type Props = {
  /** URL が指している種類 */
  routeId: string;
  records: readonly PanelRecord[];
  record: (index: number, add: number, message?: string) => void;
  header: HeaderProps;
};

/** ボタンを1種類ずつ見る画面。横に送ると、URL も付いてくる */
export function Viewer({ routeId, records, record, header }: Props) {
  // 送るたびに履歴が増えないよう、URL は書き換えるだけにする
  const syncUrl = useCallback((id: string) => router.navigate(id, { replace: true }), []);
  const { scrollerRef, index, settled, goTo, step, isCurrent } = useCarousel(
    PANEL_IDS,
    routeId,
    syncUrl,
  );
  const [overlay, setOverlay] = useState<HTMLElement | null>(null);

  // 設定の窓は、別の種類へ移ったら閉じる
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetIndex, setSheetIndex] = useState(index);
  if (sheetIndex !== index) {
    setSheetIndex(index);
    setSheetOpen(false);
  }
  const toggleSheet = useCallback(() => setSheetOpen((open) => !open), []);

  const colors = { '--ink': PANELS[index].ink, '--on-ink': PANELS[index].onInk } as CSSProperties;

  return (
    <div className={app.main} style={colors} data-sheet={sheetOpen || undefined}>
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
      <Header {...header} linkToList />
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
  );
}
