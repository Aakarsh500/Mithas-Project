export default function Loading() {
  return (
    <div className="fade-in">
      {/* Hero skeleton */}
      <div style={{ padding: "100px 24px 80px", textAlign: "center" }}>
        <div className="skeleton" style={{ width: 240, height: 32, margin: "0 auto 28px", borderRadius: 20 }} />
        <div className="skeleton" style={{ width: "60%", maxWidth: 500, height: 60, margin: "0 auto 20px" }} />
        <div className="skeleton" style={{ width: "40%", maxWidth: 400, height: 20, margin: "0 auto 36px" }} />
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <div className="skeleton" style={{ width: 160, height: 44, borderRadius: 12 }} />
          <div className="skeleton" style={{ width: 160, height: 44, borderRadius: 12 }} />
        </div>
      </div>

      {/* Cards skeleton */}
      <div className="container" style={{ paddingBottom: 60 }}>
        <div className="skeleton" style={{ width: 200, height: 28, marginBottom: 28 }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton" style={{ height: 140, borderRadius: 12 }} />
          ))}
        </div>
      </div>
    </div>
  );
}
