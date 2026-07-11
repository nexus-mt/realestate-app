import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

// 認証状態をアプリ全体で共有するためのコンテキスト
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // ログイン中のセッション情報
  const [session, setSession] = useState(null)
  // 初回のセッション取得が完了したかどうか（ちらつき防止用）
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 起動時に現在のセッションを取得する
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    // ログイン・ログアウトなどの認証状態の変化を監視する
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })

    // クリーンアップ時に監視を解除する
    return () => subscription.unsubscribe()
  }, [])

  // 会員登録（メールアドレス＋パスワード）
  const signUp = (email, password) =>
    supabase.auth.signUp({ email, password })

  // ログイン（メールアドレス＋パスワード）
  const signIn = (email, password) =>
    supabase.auth.signInWithPassword({ email, password })

  // ログアウト
  const signOut = () => supabase.auth.signOut()

  const value = {
    session,
    user: session?.user ?? null,
    loading,
    signUp,
    signIn,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// 認証情報を取得するためのカスタムフック
export function useAuth() {
  return useContext(AuthContext)
}
