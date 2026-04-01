import { Btn }         from "../components/atoms/index.js";
import { ScanlineGrid } from "../components/ui/index.js";

/** Landing / role-selection screen */
export function TitleScreen({ onChoose }) {
  return (
    <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <ScanlineGrid />

      <div style={{ fontFamily: "var(--display)", fontSize: "clamp(36px,7vw,72px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1, marginBottom: 8, textAlign: "center" }}>
        AMONG<span style={{ color: "var(--red)" }}>.</span>DEVS
      </div>
      <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginBottom: 48 }}>
        fix the code · catch the bug · ship or die
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 280 }}>
        <Btn variant="primary"   onClick={() => onChoose("crew")}>Play as Crewmate (Dev)</Btn>
        <Btn variant="secondary" onClick={() => onChoose("imp")}>Play as Impostor (Bug)</Btn>
        <Btn variant="ghost" style={{ fontSize: 10, padding: "10px 0" }}>Solo demo · 1 player</Btn>
      </div>

      <div style={{ position: "absolute", bottom: 20, fontSize: 9, color: "var(--dim)", letterSpacing: "0.12em" }}>
        v0.1.0-alpha · AMONG.DEVS ENGINE
      </div>
    </div>
  );
}
