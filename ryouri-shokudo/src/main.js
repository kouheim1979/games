/* ===== はじまり ===== */
/* 画面が かくれたら ひとやすみ（がまんの 時間も 火も とまる） */
document.addEventListener('visibilitychange', () => { if (document.hidden) { halt(); sizzleOff(); document.querySelectorAll('.hold').forEach(b => b.stopHold?.()); scene?.up?.(); down = null; if (S && (S.phase === 'order' || S.phase === 'cook')) pause(); } else run(); });
addEventListener('contextmenu', e => { if (e.target === cv || e.target.closest?.('.hold')) e.preventDefault(); });
/* iPhone の ダブルタップ・ピンチで 画面が 大きくならない ように */
['gesturestart', 'gesturechange'].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false })); document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });
addEventListener('pageshow', e => { if (e.persisted) { if (!S) { load(); title(); } halt(); run(); } });
document.addEventListener('DOMContentLoaded', putLang);
load(); const wish = new URLSearchParams(location.search).get('practice'), wishR = wish && practiceOf(wish);
/* 「前の絵」を えらんでいる 人は、前の版を ひらく（記録は おなじ） */
if (HAS_CLASSIC && save.look === 'classic' && !wish) location.replace('classic.html' + location.search);
else { fit(); title(); if (wishR) beginOrders([wishR.id], wishR); }
try { if (HAS_CLASSIC && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { }); } catch { }
/* お試しページが あたらしく なって 読みなおされた とき、記録を ひきつぐ */
if (TRIAL) try { const h = window.claude?.hot; h?.snapshot?.(() => ({ save })); h?.ready?.(d => { if (d?.save && !canKeep()) { save = Object.assign(fresh(), d.save); syncCustom(); title(); } }); } catch { }
