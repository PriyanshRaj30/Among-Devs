/** Single stat used in the HUD (header bar) */
export function HudStat({ value, label, color, size = 16 }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: size, fontWeight: 700, lineHeight: 1, color }}>{value}</div>
      <div style={{ fontSize: 8, color: "var(--muted)", letterSpacing: "0.08em", marginTop: 1 }}>{label}</div>
    </div>
  );
}
