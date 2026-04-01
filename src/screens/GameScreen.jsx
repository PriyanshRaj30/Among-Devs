import { useState, useEffect, useRef, useCallback } from "react";

import { INITIAL_ROOMS, TASKS, SABS_CONFIG, BOT_MSGS } from "../constants/index.js";
import { fmtTime }                                        from "../utils/helpers.js";
import { useToast }                                       from "../hooks/useToast.js";

import { HudStat, SidePanel, SectionLabel }  from "../components/atoms/index.js";
import { Toast, RoomBtn }                    from "../components/ui/index.js";
import { CrewTaskArea, ImpPanel }            from "../components/game/index.js";
import { EndScreen }                         from "./EndScreen.jsx";

// ─── constants ────────────────────────────────────────────────────────────────

const CREW_LIST = [
  { name: "git_witch", color: "#00D4AA", loc: "frontend" },
  { name: "sudo_sam",  color: "#FFB347", loc: "backend"  },
  { name: "bugSlayer", color: "#FF4D6D", loc: "database" },
];

// ─── component ────────────────────────────────────────────────────────────────

/**
 * Main gameplay screen.
 * Owns all game state: timer, health, sabotages, tasks, chat.
 */
export function GameScreen({ role, onExit }) {
  // ── state ──
  const [rooms,          setRooms]          = useState(() => INITIAL_ROOMS.map(r => ({ ...r })));
  const [currentRoom,    setCurrentRoom]    = useState("frontend");
  const [completedTasks, setCompletedTasks] = useState(new Set());
  const [currentTaskId,  setCurrentTaskId]  = useState("t1");
  const [codeMap,        setCodeMap]        = useState(() => Object.fromEntries(TASKS.map(t => [t.id, t.startCode])));
  const [health,         setHealth]         = useState(100);
  const [score,          setScore]          = useState(0);
  const [timeLeft,       setTimeLeft]       = useState(300);
  const [output,         setOutput]         = useState({ kind: "idle", msg: "Waiting for your fix..." });
  const [chatMsgs,       setChatMsgs]       = useState([{ who: "git_witch", color: "#00D4AA", txt: "hey team, let's ship this" }]);
  const [chatInput,      setChatInput]      = useState("");
  const [events,         setEvents]         = useState([{ time: "5:00", msg: "Game started — system online", cls: "grn" }]);
  const [sabCooldowns,   setSabCooldowns]   = useState({});
  const [activeSabs,     setActiveSabs]     = useState({});
  const [loopActive,     setLoopActive]     = useState(false);
  const [obfuscated,     setObfuscated]     = useState(false);
  const [gameOver,       setGameOver]       = useState(null); // null | { win: bool }

  const { toast, showToast } = useToast();
  const botMsgIdx = useRef(0);

  // ── derived ──
  const isCrew         = role === "crew";
  const tasksCompleted = completedTasks.size;
  const totalTasks     = TASKS.length;
  const currentTask    = TASKS.find(t => t.id === currentTaskId);

  // ── helpers ──
  const pushLog = useCallback((msg, cls = "muted") => {
    setEvents(prev => {
      const t = fmtTime(timeLeft);
      return [{ time: t, msg, cls }, ...prev].slice(0, 12);
    });
  }, [timeLeft]);

  const updateRoomStatus = useCallback((roomId, status) => {
    setRooms(prev => prev.map(r => r.id === roomId ? { ...r, status } : r));
  }, []);

  // ── timer tick ──
  useEffect(() => {
    if (gameOver) return;
    const id = setInterval(() => {
      setTimeLeft(prev => {
        const delta = loopActive ? 2 : 1;
        const next  = Math.max(0, prev - delta);
        if (next <= 0) setGameOver({ win: isCrew ? tasksCompleted >= totalTasks : true });
        return next;
      });

      if (!isCrew) {
        setHealth(h => {
          const next = Math.max(0, h - 0.05);
          if (next <= 0) setGameOver({ win: true });
          return next;
        });
      }

      // tick active sabotage durations
      setActiveSabs(prev => {
        const next    = { ...prev };
        let changed   = false;
        for (const id of Object.keys(next)) {
          next[id]--;
          if (next[id] <= 0) {
            delete next[id];
            changed = true;
            if (id !== "loop") setRooms(rs => rs.map(r => r.status === "broken" ? { ...r, status: "ok" } : r));
            if (id === "loop") setLoopActive(false);
          }
        }
        return changed ? next : prev;
      });

      // tick sabotage cooldowns
      setSabCooldowns(prev => {
        const next  = { ...prev };
        let changed = false;
        for (const id of Object.keys(next)) {
          next[id]--;
          if (next[id] <= 0) { delete next[id]; changed = true; }
        }
        return changed ? next : prev;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [gameOver, loopActive, isCrew, tasksCompleted, totalTasks]);

  // health → game-over
  useEffect(() => {
    if (health <= 0 && !gameOver) setGameOver({ win: !isCrew });
  }, [health, gameOver, isCrew]);

  // all tasks done → crew wins
  useEffect(() => {
    if (isCrew && tasksCompleted >= totalTasks && !gameOver) setGameOver({ win: true });
  }, [tasksCompleted, totalTasks, isCrew, gameOver]);

  // bot chat drip
  useEffect(() => {
    if (gameOver) return;
    const id = setInterval(() => {
      if (botMsgIdx.current >= BOT_MSGS.length) return;
      const m = BOT_MSGS[botMsgIdx.current++];
      setChatMsgs(prev => [...prev, m]);
    }, 8000);
    return () => clearInterval(id);
  }, [gameOver]);

  // ── room navigation ──
  function goToRoom(id) {
    setCurrentRoom(id);
    if (isCrew) {
      const task = TASKS.find(t => t.room === id && !completedTasks.has(t.id));
      if (task) setCurrentTaskId(task.id);
    }
    pushLog(`Moved to ${id}`, "muted");
  }

  // ── task logic ──
  function runTask() {
    if (!currentTask) return;
    const code = codeMap[currentTask.id];
    const room = rooms.find(r => r.id === currentTask.room);
    setOutput({ kind: "running", msg: "Running tests..." });

    setTimeout(() => {
      if (room?.status === "broken") {
        setOutput({ kind: "fail", msg: "✗ FAIL — room is sabotaged. Repair it first." });
        return;
      }
      if (currentTask.check(code)) {
        setOutput({ kind: "pass", msg: "✓ All tests passed! Bug fixed." });
        const next = new Set(completedTasks);
        next.add(currentTask.id);
        setCompletedTasks(next);
        setScore(s  => s + currentTask.xp);
        setHealth(h => Math.min(100, h + 10));
        setObfuscated(false);
        pushLog(`Task fixed: ${currentTask.name}`, "grn");
        showToast(`+${currentTask.xp} XP — BUG FIXED`, "grn");

        setTimeout(() => {
          const rem    = TASKS.filter(t => !next.has(t.id));
          if (rem.length === 0) return;
          const inRoom = rem.find(t => t.room === currentRoom);
          const nextT  = inRoom || rem[0];
          if (nextT.room !== currentRoom) setCurrentRoom(nextT.room);
          setCurrentTaskId(nextT.id);
          setOutput({ kind: "idle", msg: "Waiting for your fix..." });
        }, 1200);
      } else {
        setOutput({ kind: "fail", msg: "✗ Tests failed. Check your logic." });
        setHealth(h => Math.max(0, h - 5));
        pushLog(`Failed attempt: ${currentTask.name}`, "red");
        showToast("TESTS FAILED -5 health", "red");
      }
    }, 800);
  }

  function useHint() {
    if (!currentTask) return;
    showToast(`HINT: ${currentTask.hint}`, "ora");
    setScore(s => Math.max(0, s - 20));
  }

  function repairRoom(roomId) {
    updateRoomStatus(roomId, "ok");
    setHealth(h => Math.min(100, h + 15));
    pushLog(`Room repaired: ${roomId}`, "grn");
    showToast("ROOM REPAIRED +15 health", "grn");
  }

  // ── sabotage ──
  function deploySab(sab) {
    if (sabCooldowns[sab.id] > 0 || activeSabs[sab.id]) return;
    if (sab.roomTarget) updateRoomStatus(sab.roomTarget, "broken");
    if (sab.id === "loop")      setLoopActive(true);
    if (sab.id === "obfuscate") setObfuscated(true);
    if (sab.duration > 0) setActiveSabs(prev => ({ ...prev, [sab.id]: sab.duration }));
    setSabCooldowns(prev => ({ ...prev, [sab.id]: sab.cooldown }));
    setScore(s  => s + 100);
    setHealth(h => Math.max(0, h - sab.damage * 5));
    pushLog(`Sabotage: ${sab.name}`, "red");
    showToast(`${sab.name.toUpperCase()} DEPLOYED`, "red");
  }

  // ── chat ──
  function sendChat() {
    if (!chatInput.trim()) return;
    setChatMsgs(prev => [...prev, { who: "@you", color: isCrew ? "#6C63FF" : "#FF2D55", txt: chatInput.trim() }]);
    setChatInput("");
  }

  if (gameOver) {
    return (
      <EndScreen
        role={role} win={gameOver.win}
        score={score} tasksCompleted={tasksCompleted}
        health={health} onRestart={onExit}
      />
    );
  }

  // ── derived styles ──
  const timerColor  = timeLeft < 60  ? "var(--red)"  : timeLeft < 120 ? "var(--warn)" : "var(--text)";
  const healthColor = health  > 60   ? "var(--grn)"  : health  > 30   ? "var(--warn)" : "var(--red)";

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: 10, gap: 8, overflow: "hidden" }}>
      {toast && <Toast msg={toast.msg} kind={toast.kind} />}

      {/* ── HUD ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: "var(--s1)", border: "1px solid var(--border)", borderRadius: 10, flexShrink: 0 }}>
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", padding: "3px 10px", borderRadius: 5,
          background: isCrew ? "var(--gd)" : "var(--rd)", color: isCrew ? "var(--grn)" : "var(--red)",
          border: `1px solid ${isCrew ? "var(--gb)" : "var(--rb)"}`,
        }}>
          {isCrew ? "CREWMATE" : "IMPOSTOR"}
        </div>

        <div style={{ flex: 1, display: "flex", gap: 16, justifyContent: "center", alignItems: "center" }}>
          <HudStat value={`${tasksCompleted}/${totalTasks}`} label="tasks"     color="var(--grn)"   />
          <HudStat value={score}                             label="score"     color="var(--warn)"  />
          {/* health bar */}
          <div style={{ flex: 1, maxWidth: 200 }}>
            <div style={{ fontSize: 8, color: "var(--muted)", letterSpacing: "0.08em", marginBottom: 3, display: "flex", justifyContent: "space-between" }}>
              <span>system health</span><span>{Math.round(health)}%</span>
            </div>
            <div style={{ height: 6, background: "var(--dim)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${health}%`, background: healthColor, borderRadius: 3, transition: "width 0.5s, background 0.5s" }} />
            </div>
          </div>
          <HudStat value={fmtTime(timeLeft)} label="remaining" color={timerColor} size={20} />
        </div>

        <button onClick={onExit} style={{ fontFamily: "var(--mono)", fontSize: 9, background: "transparent", color: "var(--dim)", border: "1px solid var(--dim)", borderRadius: 5, padding: "4px 8px", cursor: "pointer" }}>EXIT</button>
      </div>

      {/* ── BODY ── */}
      <div style={{ display: "flex", gap: 8, flex: 1, overflow: "hidden", minHeight: 0 }}>

        {/* MAP */}
        <div style={{ width: 240, flexShrink: 0, background: "var(--s1)", border: "1px solid var(--border)", borderRadius: 10, padding: 10, display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
          <SectionLabel>// codebase map</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, flex: 1 }}>
            {rooms.map(r => (
              <RoomBtn key={r.id} room={r} active={currentRoom === r.id} role={role} onClick={() => goToRoom(r.id)} />
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 8 }}>
            <SectionLabel style={{ marginBottom: 6 }}>// crew (4)</SectionLabel>
            {[{ name: "@you", color: isCrew ? "#6C63FF" : "#FF2D55", loc: currentRoom }, ...CREW_LIST].map(p => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 6, padding: "3px 0" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, flexShrink: 0 }} />
                <div style={{ fontSize: 9, flex: 1 }}>{p.name}</div>
                <div style={{ fontSize: 8, color: "var(--muted)" }}>{p.loc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN AREA */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, overflow: "hidden", minWidth: 0 }}>
          {isCrew
            ? <CrewTaskArea
                task={currentTask}
                code={codeMap[currentTask?.id] || ""}
                obfuscated={obfuscated}
                output={output}
                rooms={rooms}
                completedTasks={completedTasks}
                currentRoom={currentRoom}
                onCodeChange={val => setCodeMap(prev => ({ ...prev, [currentTask.id]: val }))}
                onRun={runTask}
                onHint={useHint}
                onRepair={repairRoom}
              />
            : <ImpPanel
                sabs={SABS_CONFIG}
                sabCooldowns={sabCooldowns}
                activeSabs={activeSabs}
                health={health}
                onDeploy={deploySab}
              />
          }
        </div>

        {/* SIDEBAR */}
        <div style={{ width: 190, flexShrink: 0, display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
          {/* Task list */}
          <SidePanel>
            <SectionLabel>// your tasks</SectionLabel>
            {TASKS.map(t => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 9, padding: "3px 0" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", flexShrink: 0, background: completedTasks.has(t.id) ? "var(--grn)" : currentTaskId === t.id ? "var(--warn)" : "var(--dim)" }} />
                <span style={{ flex: 1, color: completedTasks.has(t.id) ? "var(--grn)" : currentTaskId === t.id ? "var(--text)" : "var(--muted)", textDecoration: completedTasks.has(t.id) ? "line-through" : "none" }}>
                  {t.name}
                </span>
              </div>
            ))}
          </SidePanel>

          {/* System status */}
          <SidePanel>
            <SectionLabel>// system status</SectionLabel>
            {[
              { n: "API server",  roomId: "backend"  },
              { n: "Build runner",roomId: "devops"   },
              { n: "DB conn",     roomId: "database" },
              { n: "Frontend",    roomId: "frontend" },
            ].map(s => {
              const ok = rooms.find(r => r.id === s.roomId)?.status === "ok";
              return (
                <div key={s.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 9, color: "var(--muted)" }}>{s.n}</span>
                  <span style={{ fontSize: 9, fontWeight: 700, color: ok ? "var(--grn)" : "var(--red)" }}>{ok ? "UP" : "DOWN"}</span>
                </div>
              );
            })}
          </SidePanel>

          {/* Event log */}
          <SidePanel style={{ flex: 1, overflow: "hidden" }}>
            <SectionLabel>// event log</SectionLabel>
            <div style={{ overflow: "hidden", display: "flex", flexDirection: "column", gap: 3 }}>
              {events.slice(0, 8).map((e, i) => (
                <div key={i} style={{ fontSize: 9, lineHeight: 1.5 }}>
                  <span style={{ color: "var(--dim)" }}>{e.time} </span>
                  <span style={{ color: e.cls === "grn" ? "var(--grn)" : e.cls === "red" ? "var(--red)" : e.cls === "ora" ? "var(--ora)" : "var(--muted)" }}>
                    {e.msg}
                  </span>
                </div>
              ))}
            </div>
          </SidePanel>

          {/* Chat */}
          <div style={{ background: "var(--s1)", border: "1px solid var(--border)", borderRadius: 10, padding: 10, display: "flex", flexDirection: "column", gap: 6, flex: 1, overflow: "hidden", minHeight: 0 }}>
            <SectionLabel>// #dev-channel</SectionLabel>
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 3 }}>
              {chatMsgs.map((m, i) => (
                <div key={i} style={{ fontSize: 9, lineHeight: 1.6 }}>
                  <span style={{ fontWeight: 700, color: m.color }}>{m.who}: </span>
                  <span style={{ color: "var(--muted)" }}>{m.txt}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 5 }}>
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendChat()}
                placeholder="$ message..."
                style={{ flex: 1, background: "var(--s2)", border: "1px solid var(--border)", borderRadius: 5, padding: "5px 8px", fontFamily: "var(--mono)", fontSize: 9, color: "var(--text)", outline: "none" }}
              />
              <button onClick={sendChat} style={{ fontFamily: "var(--mono)", fontSize: 9, background: "var(--s3)", color: "var(--muted)", border: "1px solid var(--border)", borderRadius: 5, padding: "5px 8px", cursor: "pointer" }}>→</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
