import { memo, useCallback, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { useOptions } from '../hooks/useOptions';
import { historyStore } from '../lib/history';
import type { PanelDef } from '../panels';
import { OptionBar } from './OptionBar';
import { OptionSheet } from './OptionSheet';
import styles from './Panel.module.css';

type Props = {
  panel: PanelDef;
  index: number;
  active: boolean;
  record: (index: number, add: number, message?: string) => void;
  isCurrent: (index: number) => boolean;
  /** 設定の窓を出す場所。切り替えの矢印やタブより手前にある */
  overlay: HTMLElement | null;
  sheetOpen: boolean;
  onToggleSheet: () => void;
};

/** ボタン1種類ぶんの画面。中身は 40em 四方の舞台に置き、画面の大きさに合わせて伸び縮みする */
export const Panel = memo(function Panel({
  panel,
  index,
  active,
  record,
  isCurrent,
  overlay,
  sheetOpen,
  onToggleSheet,
}: Props) {
  const { Component } = panel;
  const [options, setOption] = useOptions(panel.id, panel.options);
  const hit = useCallback(
    (label: string, message?: string) => {
      record(index, 1, message);
      historyStore.add(panel.name, label);
    },
    [record, index, panel.name],
  );
  const say = useCallback((message: string) => record(index, 0, message), [record, index]);
  const isActive = useCallback(() => isCurrent(index), [isCurrent, index]);

  const style = {
    background: panel.background,
    '--ink': panel.ink,
    '--on-ink': panel.onInk,
  } as CSSProperties;

  return (
    <section className={styles.panel} style={style} aria-label={panel.name} inert={!active}>
      {panel.options.length > 0 && (
        <OptionBar
          defs={panel.options}
          options={options}
          onChange={setOption}
          sheetOpen={sheetOpen}
          onToggleSheet={onToggleSheet}
        />
      )}
      <div className={styles.stage}>
        <Component hint={panel.hint} options={options} hit={hit} say={say} isActive={isActive} />
      </div>
      {sheetOpen &&
        overlay &&
        createPortal(
          <OptionSheet
            title={panel.name}
            defs={panel.options}
            options={options}
            onChange={setOption}
            onClose={onToggleSheet}
          />,
          overlay,
        )}
    </section>
  );
});
