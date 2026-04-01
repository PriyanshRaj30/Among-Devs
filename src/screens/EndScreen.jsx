import { Btn }     from "../components/atoms/index.js";
import { EndStat } from "../components/atoms/index.js";

/** Victory / defeat screen shown when the game ends */
export function EndScreen({ role, win, score, tasksCompleted, health, onRestart }) {
  const isCrew = role === "crew";
  let title, sub;

  if (isCrew) {
    title = win ? "BUILD SHIPPED ✓"  : "SYSTEM DOWN ✗";
    sub   = win
      ? "All bugs fixed. The system is stable. You are a real one."
      : "The impostor won. Health hit zero before you could finish.";
  } else {
    title = win ? "CODEBASE DESTROYED ✓" : "BUG CAUGHT ✗";
    sub   = win
      ? "Mission complete. The system is rubble. Perfect sabotage."
      : "The crew fixed everything in time. You were exposed.";
  }

  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
      <div style={{
        width: 400, padding: 40, borderRadius: 16, textAlign: "center",
        border: `2px solid ${win ? "var(--grn)" : "var(--red)"}`,
        background: win ? "rgba(0,229,160,0.05)" : "rgba(255,45,85,0.06)",
      }}>
        <div style={{ fontFamily: "var(--display)", fontSize: 36, fontWeight: 800, color: win ? "var(--grn)" : "var(--red)", marginBottom: 8 }}>
          {title}
        </div>
        <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.7, marginBottom: 24 }}>{sub}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
          <EndStat value={tasksCompleted}             label="TASKS DONE" color="var(--grn)" />
          <EndStat value={score}                      label="SCORE"      color="var(--warn)" />
          <EndStat value={`${Math.round(health)}%`}  label="HEALTH"     color={health > 50 ? "var(--grn)" : "var(--red)"} />
        </div>
        <Btn variant="primary" style={{ width: "100%" }} onClick={onRestart}>Play Again</Btn>
      </div>
    </div>
  );
}
