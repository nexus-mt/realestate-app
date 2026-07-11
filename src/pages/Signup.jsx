import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// 会員登録画面
export default function Signup() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  // フォームの入力値
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // メッセージ表示用
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // 会員登録処理
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    const { data, error } = await signUp(email, password)

    setLoading(false)
    if (error) {
      // 登録失敗時はエラーメッセージを表示
      setError('会員登録に失敗しました：' + error.message)
      return
    }

    // メール確認が有効な場合はセッションが発行されない
    if (data.session) {
      // 即ログイン状態になったら物件一覧へ
      navigate('/')
    } else {
      // 確認メールが送られたケース
      setMessage('確認メールを送信しました。メール内のリンクから登録を完了してください。')
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>会員登録</h1>

        {error && <p className="error">{error}</p>}
        {message && <p className="message">{message}</p>}

        <label>
          メールアドレス
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
          />
        </label>

        <label>
          パスワード
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            placeholder="6文字以上のパスワード"
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? '登録中...' : '会員登録'}
        </button>

        <p className="switch">
          すでにアカウントをお持ちの方は <Link to="/login">ログイン</Link>
        </p>
      </form>
    </div>
  )
}
