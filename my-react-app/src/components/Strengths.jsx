export default function Strengths() {
  return (
    <div className="card large">
      <p className="center">
        要件定義・設計・デザイン・開発・チェック・申請まで一貫対応
      </p>

      <div className="pill-grid">
        {["要件定義", "設計", "デザイン", "プログラミング", "チェック", "申請手続き"].map(
          (item) => (
            <div className="pill" key={item}>{item}</div>
          )
        )}
      </div>

      <ul className="bullets">
        <li>高品質・低価格</li>
        <li>情報漏洩リスク低減</li>
        <li>迅速対応</li>
      </ul>
    </div>
  );
}