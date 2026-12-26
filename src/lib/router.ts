import { useSyncExternalStore } from 'react';

/** ページの置かれている場所。開発中は "/"、GitHub Pages では "/push-button-html/" */
const BASE = import.meta.env.BASE_URL;

/** id のボタンの URL。null なら一覧 */
export const pathFor = (id: string | null) => (id ? `${BASE}buttons/${id}` : BASE);

/** いまの URL が指しているボタンの id。一覧なら null */
function read(): string | null {
  const { pathname } = location;
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : '';
  const match = /^buttons\/([^/]+)\/?$/.exec(rest);
  return match ? decodeURIComponent(match[1]) : null;
}

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());
// ブラウザの「戻る」「進む」
window.addEventListener('popstate', notify);

/** URL のパスで画面を切り替える、小さなルーター */
export const router = {
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  getSnapshot: read,
  /** replace を付けると、履歴を増やさずに書き換える */
  navigate(id: string | null, { replace = false } = {}) {
    const path = pathFor(id);
    if (path === location.pathname) return;
    if (replace) history.replaceState(null, '', path);
    else history.pushState(null, '', path);
    notify();
  },
};

export const useRoute = () => useSyncExternalStore(router.subscribe, router.getSnapshot);
