import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';
import { PANELS } from '../panels';
import styles from './Tabs.module.css';

type Props = {
  index: number;
  /** スクロールが止まるたびに増える数 */
  settled: number;
  onSelect: (index: number) => void;
};

/** 選んだタブが中央に来るよう、横に送る */
function centerTab(list: HTMLElement, index: number, behavior: ScrollBehavior) {
  const tab = list.children[index] as HTMLElement;
  list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior });
}

export function Tabs({ index, settled, onSelect }: Props) {
  const listRef = useRef<HTMLElement>(null);
  const indexRef = useRef(index);

  useEffect(() => {
    indexRef.current = index;
    centerTab(listRef.current!, index, prefersReducedMotion() ? 'instant' : 'smooth');
  }, [index]);

  // 本体のスクロールと重なると途中で止まることがあるので、止まったあとに合わせ直す
  useEffect(() => {
    centerTab(listRef.current!, indexRef.current, 'instant');
  }, [settled]);

  return (
    <nav ref={listRef} className={styles.tabs} aria-label="ボタンの種類">
      {PANELS.map((panel, i) => (
        <button key={panel.id} className={styles.tab} aria-current={i === index} onClick={() => onSelect(i)}>
          {panel.name}
        </button>
      ))}
    </nav>
  );
}
