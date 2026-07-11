# CLAUDE.md

このファイルは Claude Code がこのリポジトリで作業する際のガイドラインです。

## プロジェクト概要

不動産アプリ（realestate-app）。物件情報の掲載・検索・問い合わせなどを想定した Web アプリケーション。

## GitHubリポジトリ

https://github.com/nexus-mt/realestate-app

## 技術スタック

- **ビルドツール**: Vite 5
- **UI**: React 18
- **ルーティング**: react-router-dom 6
- **認証 / バックエンド**: Supabase（`@supabase/supabase-js`）
- **言語**: JavaScript（JSX）
- **パッケージマネージャ**: npm（`package-lock.json` を正とする。yarn/pnpm と混在させない）

## セットアップ / よく使うコマンド

```bash
npm install          # 依存関係のインストール
npm run dev          # 開発サーバー起動（http://localhost:5173）
npm run build        # 本番ビルド（vite build）
npm run preview      # 本番ビルドのプレビュー
```

環境変数は `.env` で管理する（Vite では `VITE_` プレフィックス必須）:

```
VITE_SUPABASE_URL=...            # Supabase の Project URL
VITE_SUPABASE_PUBLISHABLE_KEY=...# Supabase の Publishable key
```

## コーディング規約

- コンポーネントは関数コンポーネント + フックで統一。
- コメントは日本語で記載する。
- ディレクトリ構成:
  - `src/pages/` — 画面（Login / Signup / Properties）
  - `src/components/` — 再利用可能な UI コンポーネント（例: ProtectedRoute）
  - `src/context/` — アプリ全体で共有する状態（例: AuthContext）
  - `src/supabaseClient.js` — Supabase クライアント
- 秘密情報（API キー・DB 接続文字列など）はコードに直書きせず `.env` で管理し、`.gitignore` に含める。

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
- プッシュ前に最低限、ビルドが通ることを確認する（`npm run build`）。
- コミット・プッシュは Claude 側で勝手に行わず、変更内容をユーザーに提示したうえで実行する（ユーザーが「都度プッシュ」を明示的に許可している場合はこの限りではない）。
- 大きな作業の前後で `git status` / `git log --oneline -5` を確認し、意図しない差分が混ざっていないかチェックする。

## ⚠️ 開発環境に関する重要な注意（Documents フォルダの書き込み保護）

このプロジェクトは `C:\Users\nexus\Documents\` 配下にあり、Windows Defender の
**「制御されたフォルダー アクセス（ランサムウェア保護）」** によって保護されている。
そのため **`node.exe` / `npm` などが `node_modules` を書き込めず、`npm install` が
失敗またはハングする**（このフォルダでの実測で確認済み）。

対処のいずれかが必要:

1. **プロジェクトを保護対象外へ移動する（推奨）**。例: `C:\dev\realestate-app`。
   （同マシンの `C:\dev\` 配下の別プロジェクトは正常に動作している）
2. または、Windows セキュリティ →「ウイルスと脅威の防止」→「ランサムウェア防止」→
   「制御されたフォルダー アクセスによるアプリの許可」で `node.exe` を許可する。

> Git 操作自体はこのフォルダでも動作するため、リポジトリはここに置いたままでもよいが、
> 依存インストール・ビルド・開発サーバー起動には上記対処が前提となる。

## その他

- 破壊的な操作（`git reset --hard`、`git push --force`、ファイル一括削除など）は実行前に必ず確認する。
- `node_modules/`、`dist/`、`.env`、`.env*.local` は `.gitignore` で除外する。
