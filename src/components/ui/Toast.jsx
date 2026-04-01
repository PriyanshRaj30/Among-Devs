/** Animated toast notification that auto-dismisses */
export function Toast({ msg, kind }) {
  if (!msg) return null;

  const colors = {
    grn: { bg: "var(--gd)", color: "var(--grn)", border: "var(--gb)" },
    red: { bg: "var(--rd)", color: "var(--red)", border: "var(--rb)" },
    ora: { bg: "var(--od)", color: "var(--ora)", border: "var(--ob)" },
    pur: { bg: "rgba(124,58,237,0.15)", color: "#A78BFA", border: "rgba(124,58,237,0.4)" },
  };
  const c = colors[kind] || colors.grn;

  return (
    <div style={{
      position: "absolute", top: 72, left: "50%", zIndex: 200,
      transform: "translateX(-50%)", whiteSpace: "nowrap",
      fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700,
      padding: "10px 20px", borderRadius: 8,
      background: c.bg, color: c.color, border: `1px solid ${c.border}`,
      animation: "toast-in 0.25s ease-out",
      pointerEvents: "none",
    }}>
      {msg}
    </div>
  );
}
