export type Choice = {
  id: string;
  label: string;
  /** 色を選ぶ項目で、見本として出す色 */
  swatch?: string;
};

/** ボタンごとに選べる項目。choices の先頭が初期値 */
export type OptionDef = {
  id: string;
  label: string;
  choices: readonly Choice[];
};

/** 項目の id から、選んだ choice の id を引く表 */
export type Options = Readonly<Record<string, string>>;

/** 定義から、値の型を作る。{ type: 'standard' | 'retro' } のようになる */
export type OptionValues<T extends readonly OptionDef[]> = {
  [D in T[number] as D['id']]: D['choices'][number]['id'];
};

/** 部品の中で、自分の定義に合わせた型で読む */
export const readOptions = <T extends readonly OptionDef[]>(_defs: T, options: Options) =>
  options as OptionValues<T>;

/** 保存してあった値を定義と突き合わせる。無い項目や、今は無い選択肢は初期値に戻す */
export function resolveOptions(defs: readonly OptionDef[], stored: unknown): Options {
  const saved = (typeof stored === 'object' && stored !== null ? stored : {}) as Record<
    string,
    unknown
  >;
  return Object.fromEntries(
    defs.map((def) => {
      const valid = def.choices.some((choice) => choice.id === saved[def.id]);
      return [def.id, valid ? (saved[def.id] as string) : def.choices[0].id];
    }),
  );
}
