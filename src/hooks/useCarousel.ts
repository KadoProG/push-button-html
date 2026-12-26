import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * 横スクロールの切り替え。スワイプのほか、ホイール、←→キーで動く。
 * routeId は URL が指している種類で、変わるとそこへ移る。
 * 止まるたびに、表示している種類を onChange で知らせる。
 * ids と onChange は、再描画で変わらないものを渡すこと。
 */
export function useCarousel(
  ids: readonly string[],
  routeId: string,
  onChange: (id: string) => void,
) {
  const scrollerRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [settled, setSettled] = useState(0);
  /** いま表示している位置 */
  const current = useRef(0);
  /** 向かっている先。矢印を続けて押したとき、移動の途中でも次へ進めるために分けて持つ */
  const goal = useRef(0);

  const goTo = useCallback(
    (next: number, instant = false) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      goal.current = Math.max(0, Math.min(ids.length - 1, next));
      scroller.scrollTo({
        left: goal.current * scroller.clientWidth,
        behavior: instant || prefersReducedMotion() ? 'instant' : 'smooth',
      });
      if (instant) {
        current.current = goal.current;
        setIndex(goal.current);
        setSettled((n) => n + 1);
      }
    },
    [ids],
  );
  const step = useCallback((delta: number) => goTo(goal.current + delta), [goTo]);
  const isCurrent = useCallback((i: number) => current.current === i, []);

  // スクロールの位置を index に反映し、止まったら知らせる
  useEffect(() => {
    const scroller = scrollerRef.current!;
    let endTimer: number | undefined;
    const onScroll = () => {
      const i = Math.round(scroller.scrollLeft / scroller.clientWidth);
      if (i !== current.current && i >= 0 && i < ids.length) {
        current.current = i;
        setIndex(i);
      }
      clearTimeout(endTimer);
      endTimer = window.setTimeout(() => {
        goal.current = current.current;
        onChange(ids[current.current]);
        setSettled((n) => n + 1);
      }, 160);
    };
    scroller.addEventListener('scroll', onScroll);
    return () => {
      clearTimeout(endTimer);
      scroller.removeEventListener('scroll', onScroll);
    };
  }, [ids, onChange]);

  // URL が指している種類を開く。最初に開いたときと、「戻る」「進む」で変わったとき
  useLayoutEffect(() => {
    const i = ids.indexOf(routeId);
    if (i >= 0 && i !== current.current) goTo(i, true);
  }, [ids, routeId, goTo]);

  // 幅が変わっても同じ種類を表示し続ける。履歴を開いたときも幅が変わる
  useEffect(() => {
    let alive = true;
    const observer = new ResizeObserver(() => goTo(current.current, true));
    observer.observe(scrollerRef.current!);
    // 書体が読み込まれると、タブの幅が変わる
    document.fonts.ready.then(() => alive && setSettled((n) => n + 1));
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [goTo]);

  useEffect(() => {
    // 履歴の一覧をホイールで送っても切り替わらないよう、ボタンの画面の上だけで受ける
    const area = scrollerRef.current!.parentElement!;
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return;
      // 1回の操作で何度も届くので、間が空いたときだけ動かす
      const now = performance.now();
      if (now - lastWheel > 180 && Math.abs(e.deltaY) > 3) step(Math.sign(e.deltaY));
      lastWheel = now;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof HTMLInputElement) return;
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    };
    area.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      area.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [step]);

  return { scrollerRef, index, settled, goTo, step, isCurrent };
}
