# CLAUDE.md

このファイルは Claude Code がこのリポジトリで作業する際のガイドラインです。

## プロジェクト概要

不動産アプリ（realestate-app）。物件情報の掲載・検索・問い合わせなどを想定した Web アプリケーション。

## GitHubリポジトリ

https://github.com/nexus-mt/realestate-app

## 技術スタック

- **フレームワーク**: Next.js（App Router 想定）
- **言語**: TypeScript
- **UI**: React
- **パッケージマネージャ**: npm（`package-lock.json` を正とする。yarn/pnpm と混在させない）

> まだ実装は空の段階。上記スタックで初期化していく。

## セットアップ / よく使うコマンド

```bash
npm install          # 依存関係のインストール
npm run dev          # 開発サーバー起動（http://localhost:3000）
npm run build        # 本番ビルド
npm run start        # 本番サーバー起動
npm run lint         # ESLint
npx tsc --noEmit     # 型チェック
```

## コーディング規約

- TypeScript は `strict` モードを前提とし、`any` は極力使わない。
- コンポーネントは関数コンポーネント + フックで統一。
- ディレクトリ構成（目安）:
  - `app/` — ルーティング / ページ
  - `components/` — 再利用可能な UI コンポーネント
  - `lib/` — ユーティリティ・API クライアント・DB アクセス
  - `types/` — 共有の型定義
- 秘密情報（API キー・DB 接続文字列など）はコードに直書きせず `.env.local` で管理し、`.gitignore` に含める。

## Git 運用ルール ⭐ 重要

**コードを変更するたびに、必ず GitHub にプッシュすること。**

作業の基本フローは以下の通り:

1. コードを変更したら、こまめにコミットする（1 つの論理的な変更 = 1 コミット）。
2. **コミット後は必ず `git push` で GitHub に反映する。** 変更をローカルに溜め込まない。
3. コミットメッセージは変更内容が分かる簡潔な日本語または英語で書く。

```bash
git add -A
git commit -m "変更内容の要約"
git push
```

### 補足ルール

- `main`（またはデフォルト）ブランチへ直接プッシュしてよい（個人開発想定）。チーム運用に移行する場合はブランチ + PR 運用へ切り替える。
- プッシュ前に最低限、ビルド／型チェックが通ることを確認する（`npm run build` もしくは `npx tsc --noEmit`）。
- コミット・プッシュは Claude 側で勝手に行わず、変更内容をユーザーに提示したうえで実行する（ユーザーが「都度プッシュ」を明示的に許可している場合はこの限りではない）。
- 大きな作業の前後で `git status` / `git log --oneline -5` を確認し、意図しない差分が混ざっていないかチェックする。

## その他

- 破壊的な操作（`git reset --hard`、`git push --force`、ファイル一括削除など）は実行前に必ず確認する。
- `node_modules/`、`.next/`、`.env*.local` は `.gitignore` で除外する。
