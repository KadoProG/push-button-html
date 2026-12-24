const query = window.matchMedia('(prefers-reduced-motion: reduce)');

/** 端末の設定で「動きを減らす」が選ばれているか */
export const prefersReducedMotion = () => query.matches;
