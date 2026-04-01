/** Global CSS injected once at app boot via a <style> tag */
export const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#050509;--s1:#0A0A12;--s2:#0F0F1C;--s3:#141428;--border:#1E1E3A;
  --red:#FF2D55;--rd:rgba(255,45,85,0.13);--rb:rgba(255,45,85,0.3);
  --grn:#00E5A0;--gd:rgba(0,229,160,0.1);--gb:rgba(0,229,160,0.3);
  --ora:#FF6B2B;--od:rgba(255,107,43,0.1);--ob:rgba(255,107,43,0.3);
  --pur:#7C3AED;--pd:rgba(124,58,237,0.12);
  --blu:#3B82F6;--bld:rgba(59,130,246,0.1);
  --warn:#F59E0B;--text:#E0DCFF;--muted:#52528A;--dim:#2A2A50;
  --mono:'JetBrains Mono',monospace;--display:'Syne',sans-serif;
}
html,body,#root{height:100%;background:var(--bg);color:var(--text);font-family:var(--mono);overflow:hidden}
@keyframes role-reveal{from{transform:scale(0.8) translateY(20px);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes pulse-room{0%,100%{box-shadow:0 0 0 0 rgba(255,45,85,0.3)}50%{box-shadow:0 0 0 5px rgba(255,45,85,0)}}
@keyframes flicker{0%,100%{opacity:1}50%{opacity:0.55}}
@keyframes toast-in{from{opacity:0;transform:translateX(-50%) translateY(-12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
@keyframes toast-out{from{opacity:1}to{opacity:0}}
`;
