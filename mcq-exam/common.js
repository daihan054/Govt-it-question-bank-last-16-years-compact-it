// Shared helpers for exam.html and index.html
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
function fmt(text) {              // question text: ``` fences, `inline`, newlines
  const out = []; let code = null;
  for (const line of String(text).split('\n')) {
    if (line.trim().startsWith('```')) {
      if (code === null) code = []; else { out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); code = null; }
    } else if (code !== null) code.push(line);
    else out.push('<div>' + (inline(line) || '&nbsp;') + '</div>');
  }
  if (code !== null) out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>');
  return out.join('');
}
const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60;
  return (h ? h + ':' + String(m).padStart(2,'0') : m) + ':' + String(x).padStart(2,'0'); };
const r2 = x => Math.round(x * 100) / 100;
async function getJSON(url) { const r = await fetch(url, {cache:'no-store'}); if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); }
const BASE_CSS = `
:root{--bg:#f6f7f9;--card:#fff;--fg:#1b1f24;--mut:#667085;--line:#e3e6ea;--pri:#2563eb;--ok:#15803d;--okbg:#dcfce7;--bad:#b91c1c;--badbg:#fee2e2;--warn:#b45309;--warnbg:#fef3c7}
@media(prefers-color-scheme:dark){:root{--bg:#0f1216;--card:#181c22;--fg:#e8eaed;--mut:#98a2b3;--line:#2a2f37;--pri:#6ea0ff;--ok:#4ade80;--okbg:#10331f;--bad:#f87171;--badbg:#3a1616;--warn:#fbbf24;--warnbg:#3a2c10}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,"Noto Sans Bengali","Noto Sans",sans-serif}
button{font:inherit;cursor:pointer}a{color:var(--pri)}code{background:var(--line);padding:1px 5px;border-radius:4px;font-family:ui-monospace,Consolas,monospace;font-size:.92em}
pre{background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 12px;overflow:auto;margin:8px 0}pre code{background:none;padding:0}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px}
.btn{border:1px solid var(--line);background:var(--card);color:var(--fg);padding:8px 14px;border-radius:8px}
.btn.pri{background:var(--pri);border-color:var(--pri);color:#fff}.btn:disabled{opacity:.45;cursor:default}
.muted{color:var(--mut)}.pill{display:inline-block;padding:1px 9px;border-radius:99px;font-size:.8rem;background:var(--line);color:var(--mut)}
`;
