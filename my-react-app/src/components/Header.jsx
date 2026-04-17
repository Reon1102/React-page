export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <div className="logo-icon"></div>
          <div>
            <div className="logo-main">OyaTSU</div>
            <div className="logo-sub">合同会社</div>
          </div>
        </div>

        <nav className="nav">
          <a className="active">制作実績</a>
          <a>会社情報</a>
          <a>代表メッセージ</a>
          <a>最新情報</a>
          <a>採用情報</a>
          <a>会社文化</a>
          <a>お問い合わせ</a>
        </nav>

        <div className="lang">JP JA ▾</div>
      </div>
    </header>
  );
}