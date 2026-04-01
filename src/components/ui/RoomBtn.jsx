/**
 * Clickable room tile on the Codebase Map.
 * Pulses red when broken (crew-only), highlights green when active.
 */
export function RoomBtn({ room, active, role, onClick }) {
  const broken = room.status === "broken";
  const isImp  = role === "imp";

  return (
    <div
      onClick={onClick}
      style={{
        background: active ? "rgba(0,229,160,0.08)" : broken ? "var(--rd)" : "var(--s2)",
        border: `1px solid ${active ? "var(--grn)" : broken ? "var(--rb)" : "var(--border)"}`,
        borderRadius: 8, padding: "10px 8px", cursor: "pointer", textAlign: "center",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
        transition: "all 0.18s",
        animation: broken && !isImp ? "pulse-room 1.5s infinite" : "none",
      }}
    >
      <div style={{ fontFamily: "var(--mono)", fontSize: 13, fontWeight: 700, color: broken ? "var(--red)" : "var(--muted)" }}>
        {room.icon}
      </div>
      <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.06em", color: broken ? "var(--red)" : "var(--text)" }}>
        {room.name}
      </div>
      <div style={{ fontSize: 8, padding: "1px 5px", borderRadius: 3, marginTop: 1, color: broken ? "var(--red)" : "var(--grn)", background: broken ? "var(--rd)" : "var(--gd)" }}>
        {broken ? "BROKEN" : "OK"}
      </div>
    </div>
  );
}
