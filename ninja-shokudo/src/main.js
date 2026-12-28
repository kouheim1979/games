/* ===== はじまり ===== */
document.addEventListener('visibilitychange', () => { if (document.hidden) { halt(); hush(); document.querySelectorAll('.hold').forEach(b => b.stopHold?.()); scene?.up?.(); down = null; Snd.sleep(true); Cloud.flush(); } else { Snd.sleep(false); run(); } });
addEventListener('contextmenu', e => { if (e.target === cv || e.target.closest?.('.hold')) e.preventDefault(); });
try { speechSynthesis.addEventListener('voiceschanged', () => { const r = $('#deck .sayrow'); if (r && !$('.read', r)) { const b = readBtn(() => $('#say').textContent); b && r.append(b); } }); voice(); } catch { }
addEventListener('pageshow', e => { if (e.persisted) { halt(); run(); } });
load(); fit(); title(); Cloud.start();
/* ページが あたらしく なって 読みなおされた とき、きろくを ひきつぐ */
try { const h = window.claude?.hot; h?.snapshot?.(() => ({ s: S })); h?.ready?.(d => { if (d?.s) { const n = clean(d.s); if (n.rev > S.rev) { S = n; keepLocal(); title(); } } }); } catch { }
