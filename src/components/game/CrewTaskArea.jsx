import { useState, useRef } from "react";
import { obfuscate, genLineNums } from "../../utils/helpers.js";

const OUTPUT_COLORS = {
  idle:    { bg: "var(--s2)",               color: "var(--muted)", border: "var(--border)" },
  running: { bg: "rgba(59,130,246,0.1)",    color: "var(--blu)",   border: "rgba(59,130,246,0.3)" },
  pass:    { bg: "var(--gd)",               color: "var(--grn)",   border: "var(--gb)" },
  fail:    { bg: "var(--rd)",               color: "var(--red)",   border: "var(--rb)" },
};

/**
 * Main coding workspace shown to Crewmate players.
 * Handles the "room sabotaged" state, code editor, and test output.
 */
export function CrewTaskArea({
  task, code, obfuscated, output,
  rooms, completedTasks, currentRoom,
  onCodeChange, onRun, onHint, onRepair,
}) {
  const [repairing, setRepairing] = useState(false);
  const [repairT,   setRepairT]   = useState(10);
  const repairRef = useRef(null);

  const room           = rooms.find(r => r.id === task?.room);
  const roomBroken     = room?.status === "broken";
  const currentRoomObj = rooms.find(r => r.id === currentRoom);
  const inBrokenRoom   = currentRoomObj?.status === "broken";
  const roomClear      = !task;

  function startRepair() {
    setRepairing(true);
    setRepairT(10);
    let t = 10;
    repairRef.current = setInterval(() => {
      t--;
      setRepairT(t);
      if (t <= 0) {
        clearInterval(repairRef.current);
        setRepairing(false);
        onRepair(currentRoom);
      }
    }, 1000);
  }

  const desc        = obfuscated ? "[OBFUSCATED — impostor scrambled this task]" : task?.desc;
  const displayCode = obfuscated ? obfuscate(code) : code;
  const oc          = OUTPUT_COLORS[output.kind] || OUTPUT_COLORS.idle;

  // ── sabotaged / room-clear placeholder ──
  if (inBrokenRoom || roomClear) {
    return (
      <div style={{ background: "var(--s1)", border: "1px solid var(--border)", borderRadius: 10, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
        {inBrokenRoom ? (
          <>
            <div style={{ fontSize: 32 }}>⚠</div>
            <div style={{ fontFamily: "var(--display)", fontSize: 20, fontWeight: 800, color: "var(--red)" }}>SYSTEM SABOTAGED</div>
            <div style={{ fontSize: 11, color: "var(--muted)", textAlign: "center", maxWidth: 320, lineHeight: 1.7 }}>
              The impostor has broken this room. Repair it to restore task submissions.
            </div>
            <button
              disabled={repairing}
              onClick={startRepair}
              style={{ fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700, padding: "9px 20px", background: "var(--red)", color: "#fff", border: "none", borderRadius: 7, cursor: repairing ? "not-allowed" : "pointer", opacity: repairing ? 0.7 : 1 }}
            >
              {repairing ? `Repairing... ${repairT}s` : "⚙ Attempt Repair (10s)"}
            </button>
          </>
        ) : (
          <>
            <div style={{ fontSize: 32 }}>✓</div>
            <div style={{ fontFamily: "var(--display)", fontSize: 20, fontWeight: 800, color: "var(--grn)" }}>ROOM CLEAR</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>All tasks here are complete. Move to another room.</div>
          </>
        )}
      </div>
    );
  }

  // ── code editor ──
  return (
    <div style={{ background: "var(--s1)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, flex: 1, display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
      {/* Task header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: "var(--display)", fontSize: 16, fontWeight: 700 }}>{task.name}</div>
          <div style={{ fontSize: 9, color: "var(--muted)", letterSpacing: "0.08em" }}>{task.file} · {task.room}</div>
        </div>
        <div style={{ fontSize: 10, color: "var(--warn)", padding: "2px 8px", background: "rgba(245,158,11,0.1)", borderRadius: 4 }}>
          +{task.xp} XP
        </div>
      </div>

      {/* Description */}
      <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.6, padding: "8px 12px", background: "var(--s2)", borderRadius: 6, borderLeft: "3px solid var(--border)" }}>
        {desc}
      </div>

      {/* Editor */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "var(--s2)", borderBottom: "1px solid var(--border)" }}>
          <span style={{ fontSize: 10, color: "var(--muted)" }}>{task.file}</span>
          <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 3, background: "var(--bld)", color: "var(--blu)" }}>{task.lang}</span>
        </div>
        <div style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}>
          <div style={{ padding: "12px 8px", fontSize: 12, lineHeight: 1.8, color: "var(--dim)", textAlign: "right", background: "var(--s2)", borderRight: "1px solid var(--border)", minWidth: 36, userSelect: "none", whiteSpace: "pre" }}>
            {genLineNums(code)}
          </div>
          <div style={{ flex: 1, padding: 12, overflow: "auto" }}>
            <textarea
              value={code}
              onChange={e => onCodeChange(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              style={{ width: "100%", height: "100%", background: "transparent", border: "none", outline: "none", color: "var(--text)", fontFamily: "var(--mono)", fontSize: 12, lineHeight: 1.8, resize: "none", caretColor: "var(--grn)" }}
            />
          </div>
        </div>
      </div>

      {/* Actions + output */}
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
        <button onClick={onRun}  style={{ fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700, padding: "9px 20px", background: "var(--grn)", color: "#000", border: "none", borderRadius: 7, cursor: "pointer", letterSpacing: "0.05em" }}>▶ Run Tests</button>
        <button onClick={onHint} style={{ fontFamily: "var(--mono)", fontSize: 10, background: "transparent", color: "var(--muted)", border: "1px solid var(--dim)", borderRadius: 6, padding: "8px 12px", cursor: "pointer" }}>? Hint</button>
        <div style={{ fontSize: 10, padding: "6px 10px", borderRadius: 6, flex: 1, display: "flex", alignItems: "center", gap: 6, minHeight: 32, background: oc.bg, color: oc.color, border: `1px solid ${oc.border}` }}>
          {output.msg}
        </div>
      </div>
    </div>
  );
}
