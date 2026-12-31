# Code Start ランディングページ

架空のプログラミングスクール「Code Start」のランディングページです。仕様は `docs/requirements.md` を参照してください。

## 必要なもの

- Node.js 22 以上
- npm

## ローカルでの起動

```sh
npm install
npm run dev
```

開発サーバーは `base` 設定のため、次の URL で開きます。

```text
http://localhost:4321/code-start-lp/
```

## ビルド

```sh
npm run build
```

生成物は `dist/` に出力されます。

ビルド結果をローカルで確認する場合:

```sh
npm run preview
```

プレビューも `http://localhost:4321/code-start-lp/` で開きます。

## 型チェック

```sh
npm run check
```

## 公開について

このリポジトリには、GitHub Pages へデプロイするワークフローはまだ含めていません。公開は別作業で行います。
