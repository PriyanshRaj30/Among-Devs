import { Btn } from "../components/atoms/index.js";

/** Role reveal card shown after choosing Crewmate or Impostor */
export function RoleScreen({ role, onStart }) {
  const isCrew = role === "crew";

  const abilities = isCrew
    ? ["Solve coding tasks to earn XP", "Repair sabotaged rooms", "Report suspicious activity", "Keep system health above 0%"]
    : ["Deploy sabotages from the console", "Drain system health to 0%", "Fake task completions as cover", "Don't get voted out"];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 24 }}>
      <div style={{
        width: 360, padding: 32, borderRadius: 16, textAlign: "center",
        border: `2px solid ${isCrew ? "var(--grn)" : "var(--red)"}`,
        background: isCrew ? "rgba(0,229,160,0.06)" : "rgba(255,45,85,0.06)",
        boxShadow: isCrew ? "0 0 40px rgba(0,229,160,0.08)" : "0 0 40px rgba(255,45,85,0.1)",
        animation: "role-reveal 0.6s ease-out",
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>{isCrew ? "💻" : "🐛"}</div>
        <div style={{ fontFamily: "var(--display)", fontSize: 28, fontWeight: 800, color: isCrew ? "var(--grn)" : "var(--red)", marginBottom: 8 }}>
          {isCrew ? "CREWMATE" : "IMPOSTOR"}
        </div>
        <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.7, marginBottom: 24 }}>
          {isCrew
            ? "You're a dev on the team. Fix bugs, patch vulnerabilities, and keep the system alive before the impostor tears it all down."
            : "You're the bug. Pretend to work while breaking everything. Crash pipelines, wipe configs, and inject chaos until the system collapses."}
        </div>
        <div style={{ textAlign: "left", marginBottom: 24 }}>
          {abilities.map((a, i) => (
            <div key={i} style={{ fontSize: 10, color: "var(--muted)", padding: "5px 0", borderBottom: "1px solid var(--dim)", display: "flex", gap: 8 }}>
              <span style={{ color: isCrew ? "var(--grn)" : "var(--red)", minWidth: 12 }}>→</span>
              <span>{a}</span>
            </div>
          ))}
        </div>
      </div>
      <Btn variant="primary" style={{ width: 240 }} onClick={onStart}>Enter the Codebase</Btn>
    </div>
  );
}
