import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// ログイン必須のページを保護するコンポーネント
// 未ログインの場合はログイン画面へリダイレクトする
export default function ProtectedRoute({ children }) {
  const { session, loading } = useAuth()

  // セッション取得中は何も表示しない（ちらつき防止）
  if (loading) {
    return <div className="centered">読み込み中...</div>
  }

  // 未ログインならログイン画面へ
  if (!session) {
    return <Navigate to="/login" replace />
  }

  // ログイン済みなら子要素を表示
  return children
}
