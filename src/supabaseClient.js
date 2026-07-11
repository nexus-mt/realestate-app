import { createClient } from '@supabase/supabase-js'

// .env から Supabase の接続情報を読み込む（VITE_ プレフィックス必須）
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 設定漏れを早期に検知するための警告
if (!supabaseUrl || !supabaseKey) {
  console.warn(
    'Supabase の接続情報が設定されていません。.env の VITE_SUPABASE_URL と VITE_SUPABASE_PUBLISHABLE_KEY を確認してください。'
  )
}

// アプリ全体で共有する Supabase クライアント
export const supabase = createClient(supabaseUrl, supabaseKey)
