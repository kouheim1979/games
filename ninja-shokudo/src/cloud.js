/* ===== もうひとつの きろくの おきば =====
   claude.ai の アーティファクトとして ひらいた ときだけ はたらき、その人 専用の 保存場所にも きろくを のこす。
   ほかの ばしょ（ふつうの ウェブページ）では なにも しない。S.rev は ほぞんした かいすうで、おおきい ほうを あたらしいと みなす */
const Cloud = (() => {
  let ref = null, seen = false, busy = false, dead = false, timer = 0, rev = 0, wait = null, fails = 0;
  const DEAD = ['invalid_argument', 'revoked', 'not_granted', 'capability_disabled', 'capability_removed', 'quota_exceeded', 'transform_error'];
  async function start() {
    try {
      if (!window.claude?.use) return; const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]), id = db && user && await user.id(); if (!id) return;
      ref = db.doc(`data/users/${id}/shokudo`); ref.onSnapshot(s => {
        if (s.metadata.fromCache || s.metadata.hasPendingWrites) return; const first = !seen, o = s.exists ? s.data() : {}; seen = true; rev = num(o.rev, 0, 1e9);
        if (rev > S.rev && typeof o.s === 'string') { try { wait = clean(JSON.parse(o.s)); wait.rev = rev; } catch { wait = null; } take(); } else if (first && S.rev > rev) push();
      }, () => { dead = true; });
    } catch { dead = true; }
  }
  /* よそで すすめた きろくが あれば いれかえる。だいめいに いるときか、まだ ほとんど あそんで いないとき だけ */
  function take(force) { if (!wait || wait.rev <= S.rev) { wait = null; return false; } if (modal || wiping || (app.dataset.view !== 'title' && !(force && S.served < 4 && wait.served > S.served))) return false; S = wait; wait = null; keepLocal(); noBacks(); title(); toast('まえの つづきを ひらいたよ'); return true; }
  function push() { if (!ref || !seen || dead || wait) return; clearTimeout(timer); timer = setTimeout(send, 900); }
  async function send() {
    if (busy || dead || S.rev <= rev) return; busy = true; const r = S.rev; let code = ''; try { await ref.set({ rev: r, s: JSON.stringify(S) }); rev = Math.max(rev, r); fails = 0; } catch (e) { code = e?.code || 'unavailable'; } busy = false;
    if (DEAD.includes(code)) dead = true; else if (code) { if (fails++ < 6) timer = setTimeout(send, 1500 * fails + Math.random() * 1500); } else if (S.rev > r) push();
  }
  return { start, take, push, state: () => !ref || dead ? 'off' : seen ? 'on' : 'wait', next: () => Math.max(S.rev, rev, wait?.rev || 0) + 1, drop() { wait = null; }, flush() { if (timer && ref && seen && !wait) { clearTimeout(timer); send(); } } };
})();
