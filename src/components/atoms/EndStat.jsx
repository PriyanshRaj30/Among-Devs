/** Single stat used on the End Screen (score / tasks / health) */
export function EndStat({ value, label, color }) {
  return (
    <div style={{ background: "var(--s2)", borderRadius: 8, padding: 12 }}>
      <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1, color }}>{value}</div>
      <div style={{ fontSize: 8, color: "var(--muted)", letterSpacing: "0.08em", marginTop: 3 }}>{label}</div>
    </div>
  );
}
