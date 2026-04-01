/** Small monospace section heading (e.g. "// event log") */
export function SectionLabel({ children, style }) {
  return (
    <div style={{
      fontSize: 8, color: "var(--muted)", letterSpacing: "0.12em",
      textTransform: "uppercase", marginBottom: 7, ...style,
    }}>
      {children}
    </div>
  );
}
