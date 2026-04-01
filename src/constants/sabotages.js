export const SABS_CONFIG = [
  {
    id: "ci", name: "Break CI/CD", icon: "X", color: "#FF2D55",
    desc: "All task submissions fail. Crew must fix /devops to restore.",
    cooldown: 40, duration: 30, damage: 3,
    roomTarget: "devops",
  },
  {
    id: "env", name: "Delete .env", icon: "!", color: "#FF6B2B",
    desc: "/backend goes offline. Env vars wiped.",
    cooldown: 35, duration: 25, damage: 2,
    roomTarget: "backend",
  },
  {
    id: "loop", name: "Infinite loop", icon: "@", color: "#A78BFA",
    desc: "Hidden slowdown. Timer drains 2x faster.",
    cooldown: 50, duration: 40, damage: 1,
    roomTarget: null,
  },
  {
    id: "oom", name: "OOM Crash", icon: "M", color: "#FF6B2B",
    desc: "Crashes /frontend. Tasks in that room reset.",
    cooldown: 45, duration: 0, damage: 3,
    roomTarget: "frontend",
  },
  {
    id: "merge", name: "Force conflict", icon: "~", color: "#FF2D55",
    desc: "Corrupts /database. Two crew needed to resolve.",
    cooldown: 60, duration: 35, damage: 2,
    roomTarget: "database",
  },
  {
    id: "obfuscate", name: "Obfuscate code", icon: "?", color: "#A78BFA",
    desc: "Scrambles one task description. Costs crew time.",
    cooldown: 30, duration: 0, damage: 1,
    roomTarget: null,
  },
];
