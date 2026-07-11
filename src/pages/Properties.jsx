import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// 物件一覧のダミーデータ（物件名・家賃・エリア）
const DUMMY_PROPERTIES = [
  { id: 1, name: 'グランドメゾン渋谷', rent: 180000, area: '東京都渋谷区' },
  { id: 2, name: 'サンライズ横浜タワー', rent: 135000, area: '神奈川県横浜市' },
  { id: 3, name: 'パークサイド新宿', rent: 210000, area: '東京都新宿区' },
  { id: 4, name: 'リバーサイド大阪', rent: 98000, area: '大阪府大阪市北区' },
  { id: 5, name: 'ヒルズ名古屋栄', rent: 112000, area: '愛知県名古屋市中区' },
  { id: 6, name: 'オーシャンビュー福岡', rent: 89000, area: '福岡県福岡市中央区' },
]

// 家賃を「¥180,000」の形式に整形する
const formatRent = (rent) =>
  new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(rent)

// 物件一覧画面（ログイン必須）
export default function Properties() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  // ログアウト処理
  const handleLogout = async () => {
    await signOut()
    // ログアウト後はログイン画面へ
    navigate('/login')
  }

  return (
    <div className="page">
      <header className="header">
        <h1>物件一覧</h1>
        <div className="header-right">
          {/* ログイン中のユーザーのメールアドレスを表示 */}
          <span className="user-email">{user?.email}</span>
          <button className="logout-btn" onClick={handleLogout}>
            ログアウト
          </button>
        </div>
      </header>

      {/* 物件をカード形式で表示 */}
      <div className="card-grid">
        {DUMMY_PROPERTIES.map((property) => (
          <div key={property.id} className="property-card">
            <h2 className="property-name">{property.name}</h2>
            <p className="property-rent">{formatRent(property.rent)}／月</p>
            <p className="property-area">{property.area}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
