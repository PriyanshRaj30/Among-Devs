import { SectionLabel } from "../atoms/index.js";

/**
 * Sabotage console shown to the Impostor player.
 * Displays a grid of deployable sabotages with cooldown & active timers.
 */
export function ImpPanel({ sabs, sabCooldowns, activeSabs, health, onDeploy }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, overflow: "hidden", minWidth: 0 }}>
      <div style={{ fontFamily: "var(--display)", fontSize: 13, fontWeight: 800, color: "var(--red)", letterSpacing: "0.08em", padding: "4px 0" }}>
        // SABOTAGE CONSOLE
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, flex: 1 }}>
        {sabs.map(s => {
          const onCD     = (sabCooldowns[s.id] || 0) > 0;
          const isActive = !!activeSabs[s.id];
          return (
            <div
              key={s.id}
              onClick={() => !onCD && onDeploy(s)}
              style={{
                background: isActive ? "var(--rd)" : "var(--s2)",
                border: `1px solid ${isActive || onCD ? (isActive ? "var(--rb)" : "var(--border)") : "var(--border)"}`,
                borderRadius: 8, padding: 10, cursor: onCD ? "not-allowed" : "pointer",
                transition: "all 0.18s", display: "flex", flexDirection: "column", gap: 5,
                opacity: onCD ? 0.4 : 1,
                animation: isActive ? "pulse-room 1.5s infinite" : "none",
              }}
            >
              <div style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 700, color: s.color }}>{s.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: s.color }}>{s.name}</div>
              <div style={{ fontSize: 9, color: "var(--muted)", lineHeight: 1.5 }}>{s.desc}</div>
              <div style={{
                fontSize: 8, padding: "2px 6px", borderRadius: 3, alignSelf: "flex-start",
                background: onCD ? "var(--s3)" : "var(--rd)",
                color: onCD ? "var(--muted)" : "var(--red)",
                border: `1px solid ${onCD ? "transparent" : "var(--rb)"}`,
              }}>
                {onCD ? `cd ${sabCooldowns[s.id]}s` : isActive ? `ACTIVE ${activeSabs[s.id]}s` : "READY"}
              </div>
            </div>
          );
        })}
      </div>

      {/* Impostor terminal */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--border)", borderRadius: 10, padding: 12, display: "flex", flexDirection: "column", gap: 6 }}>
        <SectionLabel>// impostor terminal</SectionLabel>
        <div style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8 }}>
          <span style={{ color: "var(--red)" }}>bug@prod:~$</span>{" "}
          <span style={{ color: "var(--text)" }}>status --verbose</span><br />
          <span style={{ color: "var(--grn)" }}>process alive · undetected</span><br />
          <span>health: {Math.round(health)}% · active sabs: {Object.keys(activeSabs).length}</span><br />
          <span style={{ color: "var(--red)" }}>bug@prod:~$</span>{" "}
          <span style={{ display: "inline-block", width: 6, height: 11, background: "var(--red)", verticalAlign: "middle", animation: "flicker 1s infinite" }} />
        </div>
      </div>
    </div>
  );
}
