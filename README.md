# 押したくなるボタン

思わず押したくなるボタンを13種類集めたページ。Vite + React + TypeScript。

```sh
npm install
npm run dev      # 開発サーバー
npm run build    # 型チェックと、dist/ への出力
npm run lint
```

## 構成

```
src/
  panels.ts     ボタンの種類の一覧（名前・色・最初のひとこと）
  App.tsx       URL に合わせた画面の出し分けと、押した回数の管理
  buttons/      ボタンの種類ごとに1フォルダ
  components/   共通の部品。PressButton が、押し込めるボタンの土台
  hooks/        押す・放すの処理、横スクロールの切り替え、タイマー
  lib/          音、振動、履歴、設定の保存、URL の切り替え
original/       分割する前の、1ファイル版
```

## URL

| パス | 画面 |
| --- | --- |
| `/` | ボタンの一覧 |
| `/buttons/<id>` | そのボタン。`<id>` は `src/panels.ts` の `id` |

GitHub Pages には、どのパスでも同じページを返す設定が無い。そこで、ビルドのあと `index.html` を
`404.html` にも置き、無いパスを開いたときにも同じページが読み込まれるようにしている。

## ボタンを増やす

1. `src/buttons/<名前>/` に、`PanelProps` を受け取る部品を作る。押すところは `PressButton` を使う。
2. `src/panels.ts` の `PANELS` に1件足す。

寸法は `em` で書く。1em は舞台の 1/40 で、画面の大きさに合わせて伸び縮みする。

## タイプや設定を増やす

ボタンごとの選択肢は、`src/buttons/<名前>/options.ts` に `OptionDef` の配列で書く。
先頭の項目は画面の上にそのまま並び、2つ目からは「設定」の窓に入る。選んだ値は localStorage に残る。
部品の中では `readOptions(定義, props.options)` で読む。

## 公開

`main` に push すると、GitHub Actions が lint とビルドを行う。リポジトリが public なら、続けて GitHub Pages に公開する。

初めて公開するときは、リポジトリを public にしてから、Settings → Pages の Source を「GitHub Actions」にし、
Actions の「GitHub Pages に公開」を手動で実行する。

## アイコンとアイキャッチ

- `public/favicon.svg` がアイコンの元。`favicon-32.png` と `apple-touch-icon.png` はここから作る。
- `art/og.svg` が、SNS などに貼ったときに出る画像（`public/og.png`）の元。文字に Hiragino Sans を使うので、macOS で書き出す。
- 公開先の URL を変えたら、`index.html` の `og:url` と `og:image` も合わせる。

```bash
rsvg-convert -w 1200 -h 630 art/og.svg -o public/og.png
rsvg-convert -w 32 -h 32 public/favicon.svg -o public/favicon-32.png
sed 's/rx="14" //' public/favicon.svg | rsvg-convert -w 180 -h 180 -o public/apple-touch-icon.png /dev/stdin
```
