/* ───────── 保存（claude.aiではアカウントに同期、それ以外はこの端末だけ） ───────── */
const LS={get(k,d){try{const v=localStorage.getItem('nsr.'+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('nsr.'+k,JSON.stringify(v))}catch{}}};
const COLS=['marks','recipes','shopping'],store={},dirty={},ready={},busy={};let dbx=null,cloudOff=false;
COLS.forEach(c=>{store[c]=LS.get(c,{});dirty[c]=LS.get('dirty.'+c,{})});
const keep=c=>{LS.set(c,store[c]);LS.set('dirty.'+c,dirty[c])};
function put(c,id,patch){store[c][id]={...store[c][id],...patch};dirty[c][id]={...(dirty[c][id]||{}),...patch};keep(c);flush(c,id)}
function del(c,id){delete store[c][id];dirty[c][id]=null;keep(c);flush(c,id)}
async function flush(c,id,again){
  const key=c+'/'+id;if(!dbx||cloudOff||!ready[c]||busy[key]||!(id in dirty[c]))return;busy[key]=1;const patch=dirty[c][id];let ok=false,code='';
  try{const ref=dbx.doc(key);if(patch===null)await ref.delete();else await ref.set(JSON.parse(JSON.stringify(store[c][id])));ok=true}catch(e){code=e&&e.code||'unavailable'}
  delete busy[key];
  if(ok){if(dirty[c][id]===patch){delete dirty[c][id];keep(c)}else flush(c,id);note('cloud')}
  else if(code==='unavailable'&&!again)setTimeout(()=>flush(c,id,true),1500+Math.random()*2000);
  else if(code==='invalid_argument'||code==='revoked'||code==='not_granted'){cloudOff=true;note('local')}
  else note('wait');
}
const NOTE={cloud:'お気に入り・メモ・買い物リスト・自分のレシピ・取り込んだ公式の分量は、Claudeのアカウントに保存します。ほかの端末で開いても同じ内容です。',local:'お気に入り・メモ・買い物リスト・自分のレシピ・取り込んだ公式の分量は、この端末に保存します。',wait:'保存先につながらないため、いまはこの端末に保存しています。つながり次第、アカウントにも保存します。'};
const note=k=>{$('#save-note').textContent=NOTE[k]};
async function connect(){
  let db=null;try{db=await window.claude?.use?.('db')}catch{}
  if(!db)return note('local');dbx=db;let wait=setTimeout(()=>note('wait'),10000);
  COLS.forEach(c=>db.collection(c).onSnapshot(s=>{
    if(s.metadata.fromCache)return;clearTimeout(wait);
    const next={};s.docs.forEach(d=>{const v=dirty[c][d.id];if(v===null)return;const o=d.data(),n={...o,...(v||{})};if(v&&v.count!=null&&!ready[c]&&o.count>=v.count)n.count=o.count+1;next[d.id]=n});
    for(const id in dirty[c])if(dirty[c][id]&&!next[id])next[id]=store[c][id];
    const same=JSON.stringify(next)===JSON.stringify(store[c]);store[c]=next;LS.set(c,next);
    if(!ready[c]){ready[c]=true;note('cloud');Object.keys(dirty[c]).forEach(id=>flush(c,id))}
    if(!same)refresh(c);
  },()=>{clearTimeout(wait);cloudOff=true;note('local')}));
}

