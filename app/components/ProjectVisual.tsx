export default function ProjectVisual({ variant }: { variant: string }) {
  return (
    <div className={`project-visual ${variant}`} aria-hidden="true">
      {variant === "spend" && (
        <div className="mock-window">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="spend-layout">
            <div className="mock-sidebar" />
            <div className="spend-main">
              <b>₹24,680</b>
              <div className="chart-bars"><i /><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>
      )}
      {variant === "task" && (
        <div className="mock-window">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="task-layout">
            <div className="task-check"><b>✓</b><span><i /><i /></span></div>
            <div className="task-check"><b>✓</b><span><i /><i /></span></div>
            <div className="task-check"><b>○</b><span><i /><i /></span></div>
          </div>
        </div>
      )}
      {variant === "notes" && (
        <div className="notes-stack">
          <div className="note-card"><span>PDF</span><b>Data Structures</b><i /></div>
          <div className="note-card"><span>PPT</span><b>DBMS</b><i /></div>
          <div className="note-card"><span>PDF</span><b>OS Notes</b><i /></div>
        </div>
      )}
      {variant === "hack" && (
        <div className="hack-mark">
          <span>DP WORLD</span>
          <b>BITS</b>
          <small>HYDERABAD · 2026</small>
        </div>
      )}
      {variant === "hunter" && (
        <div className="hunter-board">
          <div className="hunter-search">
            <span>INTERNSHIP MATCH</span>
            <b>Internship opportunity</b>
            <i>Profile match</i>
          </div>
          <div className="hunter-result">
            <strong>AI</strong>
            <div><b>Profile fit</b><i /></div>
          </div>
        </div>
      )}
    </div>
  );
}
