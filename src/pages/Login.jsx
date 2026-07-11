import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// ログイン画面
export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()

  // フォームの入力値
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // エラーメッセージと送信中フラグ
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // ログイン処理
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = await signIn(email, password)

    setLoading(false)
    if (error) {
      // ログイン失敗時はエラーメッセージを表示
      setError('ログインに失敗しました：' + error.message)
      return
    }
    // 成功したら物件一覧へ遷移
    navigate('/')
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>ログイン</h1>

        {error && <p className="error">{error}</p>}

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
            placeholder="パスワード"
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'ログイン中...' : 'ログイン'}
        </button>

        <p className="switch">
          アカウントをお持ちでない方は <Link to="/signup">会員登録</Link>
        </p>
      </form>
    </div>
  )
}
