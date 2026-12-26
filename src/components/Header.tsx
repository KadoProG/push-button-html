import { useState, type MouseEvent, type Ref } from 'react';
import { pathFor, router } from '../lib/router';
import { isSoundEnabled, setSoundEnabled } from '../lib/sound';
import styles from './Header.module.css';

export type HeaderProps = {
  historyOpen: boolean;
  historyButtonRef: Ref<HTMLButtonElement>;
  onToggleHistory: () => void;
};

type Props = HeaderProps & {
  /** 見出しを、一覧へ戻るリンクにするか */
  linkToList?: boolean;
};

/** ふつうのクリックはページを読み込み直さずに戻り、新しいタブで開く操作はブラウザに任せる */
function backToList(e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  router.navigate(null);
}

export function Header({ historyOpen, historyButtonRef, onToggleHistory, linkToList }: Props) {
  // 一覧とボタンの画面で見出しを作り直しても、音の設定は引き継ぐ
  const [sound, setSound] = useState(isSoundEnabled);
  const toggleSound = () => {
    setSoundEnabled(!sound);
    setSound(!sound);
  };

  return (
    <header className={styles.header}>
      <h1 className={`display ${styles.title}`}>
        {linkToList ? (
          <a className={styles.back} href={pathFor(null)} onClick={backToList} aria-label="ボタンの一覧へ戻る">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 4 7 12l8 8" />
            </svg>
            押したくなるボタン
          </a>
        ) : (
          '押したくなるボタン'
        )}
      </h1>
      <div className={styles.actions}>
        <button className={styles.pill} aria-pressed={sound} onClick={toggleSound}>
          {sound ? '音 オン' : '音 オフ'}
        </button>
        <button
          ref={historyButtonRef}
          className={styles.icon}
          aria-label="押した履歴"
          aria-expanded={historyOpen}
          onClick={onToggleHistory}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h10" />
          </svg>
        </button>
      </div>
    </header>
  );
}
