# 押したくなるボタン

思わず押したくなるボタンを7種類集めたページ。Vite + React + TypeScript。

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
  App.tsx       全体の組み立てと、押した回数の管理
  buttons/      ボタンの種類ごとに1フォルダ
  components/   共通の部品。PressButton が、押し込めるボタンの土台
  hooks/        押す・放すの処理、横スクロールの切り替え、タイマー
  lib/          音、振動、動きを減らす設定
original/       分割する前の、1ファイル版
```

## ボタンを増やす

1. `src/buttons/<名前>/` に、`PanelProps` を受け取る部品を作る。押すところは `PressButton` を使う。
2. `src/panels.ts` の `PANELS` に1件足す。

寸法は `em` で書く。1em は舞台の 1/40 で、画面の大きさに合わせて伸び縮みする。

## 公開

`main` に push すると、GitHub Actions が lint とビルドを行う。リポジトリが public なら、続けて GitHub Pages に公開する。

初めて公開するときは、リポジトリを public にしてから、Settings → Pages の Source を「GitHub Actions」にし、
Actions の「GitHub Pages に公開」を手動で実行する。
