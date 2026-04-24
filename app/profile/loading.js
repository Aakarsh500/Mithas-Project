export default function Loading() {
  return (
    <div className="section container fade-in">
      {/* Profile header skeleton */}
      <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 24 }}>
        <div className="skeleton" style={{ width: 72, height: 72, borderRadius: "50%", flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div className="skeleton" style={{ width: 180, height: 24, marginBottom: 8 }} />
          <div className="skeleton" style={{ width: 260, height: 16, marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8 }}>
            <div className="skeleton" style={{ width: 60, height: 22, borderRadius: 20 }} />
            <div className="skeleton" style={{ width: 80, height: 22, borderRadius: 20 }} />
            <div className="skeleton" style={{ width: 70, height: 22, borderRadius: 20 }} />
          </div>
        </div>
      </div>

      {/* Tabs skeleton */}
      <div className="skeleton" style={{ height: 42, borderRadius: 10, marginBottom: 24 }} />

      {/* Content skeleton */}
      <div className="skeleton" style={{ height: 300, borderRadius: 12 }} />
    </div>
  );
}
