export default function Loading() {
  return (
    <div className="section container fade-in">
      {}
      <div className="section-header">
        <div className="skeleton" style={{ width: 220, height: 32 }} />
      </div>

      <div className="scholarships-layout">
        {}
        <aside className="scholarships-sidebar">
          <div className="skeleton" style={{ height: 360, borderRadius: 12 }} />
        </aside>

        {}
        <main>
          <div className="skeleton" style={{ width: 180, height: 16, marginBottom: 16 }} />
          <div className="schol-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton" style={{ height: 220, borderRadius: 12 }} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
