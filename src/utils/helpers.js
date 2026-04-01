/** Randomly shifts characters to visually obfuscate code */
export function obfuscate(code) {
  return code
    .split("")
    .map(c => Math.random() < 0.3 ? String.fromCharCode(c.charCodeAt(0) + 1) : c)
    .join("");
}

/** Generates a newline-separated list of line numbers matching the given code */
export function genLineNums(code) {
  return code.split("\n").map((_, i) => i + 1).join("\n");
}

/** Formats seconds → "M:SS" */
export function fmtTime(s) {
  const m   = Math.floor(s / 60);
  const sec = String(Math.floor(s % 60)).padStart(2, "0");
  return `${m}:${sec}`;
}
