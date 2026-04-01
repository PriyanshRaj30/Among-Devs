/** Generic button with three visual variants: primary, secondary, ghost */
export function Btn({ variant = "primary", children, onClick, style }) {
  const variants = {
    primary:   { background: "var(--red)",         color: "#fff",          border: "none" },
    secondary: { background: "var(--s3)",           color: "var(--text)",   border: "1px solid var(--border)" },
    ghost:     { background: "transparent",         color: "var(--muted)",  border: "1px solid var(--dim)" },
  };

  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: "var(--mono)", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
        padding: "14px 24px", borderRadius: 8, cursor: "pointer", textTransform: "uppercase",
        transition: "all 0.15s", ...variants[variant], ...style,
      }}
    >
      {children}
    </button>
  );
}
