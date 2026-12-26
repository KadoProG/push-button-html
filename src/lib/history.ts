import { load, remove, save, watch } from './storage';

export type HistoryEntry = {
  id: number;
  /** 押した時刻（ミリ秒） */
  at: number;
  /** ボタンの種類の名前 */
  panel: string;
  /** 押したもの */
  label: string;
};

const KEY = 'history';
/** これより古いものは捨てる */
export const HISTORY_LIMIT = 500;

const isEntry = (v: unknown): v is HistoryEntry => {
  if (typeof v !== 'object' || v === null) return false;
  const e = v as Record<string, unknown>;
  return (
    typeof e.id === 'number' &&
    typeof e.at === 'number' &&
    typeof e.panel === 'string' &&
    typeof e.label === 'string'
  );
};

function read(): readonly HistoryEntry[] {
  const stored = load(KEY);
  return Array.isArray(stored) ? stored.filter(isEntry).slice(-HISTORY_LIMIT) : [];
}

/** 古い順に並ぶ。中身を書き換えず、変えるたびに新しい配列にする */
let entries = read();
const listeners = new Set<() => void>();

function set(next: readonly HistoryEntry[]) {
  entries = next;
  listeners.forEach((fn) => fn());
}

// ほかのタブで押したぶんも取り込む
watch(KEY, () => set(read()));

/** 押した履歴。localStorage に保存し、次に開いたときも残る */
export const historyStore = {
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  getSnapshot: () => entries,
  add(panel: string, label: string) {
    const id = (entries.at(-1)?.id ?? 0) + 1;
    set([...entries, { id, at: Date.now(), panel, label }].slice(-HISTORY_LIMIT));
    save(KEY, entries);
  },
  clear() {
    set([]);
    remove(KEY);
  },
};
