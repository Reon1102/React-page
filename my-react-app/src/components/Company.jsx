export default function Company() {
  const rows = [
    ["会社名", "OyaTSU合同会社"],
    ["事業内容", "IT業務（Web・モバイル・AI）"],
    ["所在地", "大阪府"],
    ["設立", "2023年"]
  ];

  return (
    <div className="card">
      {rows.map(([label, value]) => (
        <div className="row" key={label}>
          <div className="label">{label}</div>
          <div className="value">{value}</div>
        </div>
      ))}
    </div>
  );
}