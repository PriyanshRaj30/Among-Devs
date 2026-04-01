/** Sidebar panel wrapper with consistent background / border / padding */
export function SidePanel({ children, style }) {
  return (
    <div style={{
      background: "var(--s1)", border: "1px solid var(--border)",
      borderRadius: 10, padding: 10, flexShrink: 0, ...style,
    }}>
      {children}
    </div>
  );
}
