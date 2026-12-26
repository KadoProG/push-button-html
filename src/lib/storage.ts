/** localStorage に保存するときのキーの頭。ほかのページのデータと混ざらないようにする */
const PREFIX = 'push-button:';

/** 保存した値を読む。無いときや壊れているときは fallback を返す */
export function load(key: string): unknown {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/** 値を保存する。容量切れやプライベートブラウズで失敗しても、動作は続ける */
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // 保存できなくても、画面の上では使える
  }
}

export function remove(key: string) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // 同上
  }
}

/** ほかのタブで key が書き換えられたら呼ぶ。戻り値で解除する */
export function watch(key: string, fn: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === PREFIX + key || e.key === null) fn();
  };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}
