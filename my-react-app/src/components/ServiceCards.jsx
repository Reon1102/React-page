export default function ServiceCards() {
  return (
    <div className="grid-3">
      <div className="card">
        <div className="icon circle"></div>
        <h3 className="blue">Webアプリケーション開発</h3>
        <p>モダンな技術スタックを使用した高品質なWebアプリ開発。</p>
      </div>

      <div className="card">
        <div className="icon phone"></div>
        <h3>モバイルアプリケーション開発</h3>
        <p>iOS・Android対応アプリ開発。</p>
      </div>

      <div className="card">
        <div className="icon ai"></div>
        <h3>AI開発</h3>
        <p>機械学習・AIシステム開発。</p>
      </div>
    </div>
  );
}