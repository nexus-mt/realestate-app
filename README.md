# realestate-app

Supabase 認証機能付きの不動産管理 Web アプリ（React + Vite）。

## 機能

- メールアドレス＋パスワードでの会員登録・ログイン
- ログイン後は物件一覧画面（ダミーデータ）を表示
- 未ログイン時はログイン画面へリダイレクト
- ログアウトボタン

## 技術構成

- React 18 + Vite
- react-router-dom（ルーティング）
- @supabase/supabase-js（認証）

## セットアップ

1. 依存関係をインストール

   ```bash
   npm install
   ```

2. 環境変数を設定（`.env.example` をコピーして `.env` を作成）

   ```bash
   cp .env.example .env
   ```

   `.env` に Supabase の接続情報を設定する:

   ```
   VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb-publishable-xxxxxxxx
   ```

   > `.env` は `.gitignore` で除外済み。Git にコミットしないこと。

3. 開発サーバーを起動

   ```bash
   npm run dev
   ```

## ディレクトリ構成

```
src/
  main.jsx              エントリポイント
  App.jsx               ルーティング定義
  index.css             スタイル
  supabaseClient.js     Supabase クライアント
  context/
    AuthContext.jsx     認証状態の管理
  components/
    ProtectedRoute.jsx  ログイン必須ルートの保護
  pages/
    Login.jsx           ログイン画面
    Signup.jsx          会員登録画面
    Properties.jsx      物件一覧画面
```
