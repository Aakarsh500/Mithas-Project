export default function Loading() {
  return (
    <div className="section container fade-in">
      {}
      <div className="skeleton" style={{ height: 200, borderRadius: 12, marginBottom: 24 }} />

      {}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton" style={{ height: 80, borderRadius: 12 }} />
        ))}
      </div>

      {}
      <div className="community-grid">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton" style={{ height: 260, borderRadius: 12 }} />
        ))}
      </div>
    </div>
  );
}
