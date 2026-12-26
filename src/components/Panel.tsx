import { memo, useCallback } from 'react';
import { historyStore } from '../lib/history';
import type { PanelDef } from '../panels';
import styles from './Panel.module.css';

type Props = {
  panel: PanelDef;
  index: number;
  active: boolean;
  record: (index: number, add: number, message?: string) => void;
  isCurrent: (index: number) => boolean;
};

/** ボタン1種類ぶんの画面。中身は 40em 四方の舞台に置き、画面の大きさに合わせて伸び縮みする */
export const Panel = memo(function Panel({ panel, index, active, record, isCurrent }: Props) {
  const { Component } = panel;
  const hit = useCallback(
    (label: string, message?: string) => {
      record(index, 1, message);
      historyStore.add(panel.name, label);
    },
    [record, index, panel.name],
  );
  const say = useCallback((message: string) => record(index, 0, message), [record, index]);
  const isActive = useCallback(() => isCurrent(index), [isCurrent, index]);

  return (
    <section
      className={styles.panel}
      style={{ background: panel.background }}
      aria-label={panel.name}
      inert={!active}
    >
      <div className={styles.stage}>
        <Component hint={panel.hint} hit={hit} say={say} isActive={isActive} />
      </div>
    </section>
  );
});
