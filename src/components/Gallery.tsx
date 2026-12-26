import type { CSSProperties, MouseEvent } from 'react';
import type { PanelRecord } from '../App';
import app from '../App.module.css';
import { pathFor, router } from '../lib/router';
import { PANELS } from '../panels';
import styles from './Gallery.module.css';
import { Header, type HeaderProps } from './Header';

type Props = {
  records: readonly PanelRecord[];
  header: HeaderProps;
};

/** ふつうのクリックはページを読み込み直さずに移り、新しいタブで開く操作はブラウザに任せる */
function open(e: MouseEvent, id: string) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  router.navigate(id);
}

/** ボタンの一覧。タイル自体も、押し込めるボタンになっている */
export function Gallery({ records, header }: Props) {
  return (
    <div className={`${app.main} ${styles.page}`}>
      <Header {...header} />
      <main className={styles.gallery}>
        <p className={styles.lead}>押したいボタンを選んでください。全{PANELS.length}種類。</p>
        <ul className={styles.grid}>
          {PANELS.map((panel, i) => {
            const types = panel.options[0]?.choices.length ?? 0;
            const style = {
              '--tile': panel.background,
              '--tile-ink': panel.ink,
            } as CSSProperties;
            return (
              <li key={panel.id}>
                <a
                  className={styles.tile}
                  style={style}
                  href={pathFor(panel.id)}
                  onClick={(e) => open(e, panel.id)}
                >
                  <b className={`display ${styles.name}`}>{panel.name}</b>
                  <span className={styles.meta}>
                    {types}タイプ
                    {records[i].count > 0 && `・${records[i].count.toLocaleString('ja-JP')}回押した`}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
