/* Takas cloud layer: connects the app to Supabase (login, profiles, listings, photos).
   The app keeps its in-memory DB; this file loads it from Supabase at start
   and writes listing changes back after every save(). */
const SB_URL="https://ndlxockknqtxlhlrkifi.supabase.co";
const SB_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kbHhvY2trbnF0eGxobHJraWZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3ODY2MzUsImV4cCI6MjExMzM2MjYzNX0.EnC4qik9t1PYPSd6y-gi3KPollEn7cgJkeIrIbt1he8";
const SHOW_SAMPLES=false;
let sb=null,CLOUD=false,SNAP=new Map(),syncP=Promise.resolve();
try{sb=window.supabase.createClient(SB_URL,SB_KEY)}catch(e){console.error(e)}

const mapP=p=>({id:p.num,uuid:p.id,email:"",name:p.name,phone:"",hub:p.hub,bio:p.bio,edu:p.edu,studentEmail:"",
 paid:p.paid?1:0,pending:p.pending_since?+new Date(p.pending_since):0,admin:p.is_admin?1:0,banned:p.banned,trialEnds:+new Date(p.trial_ends),
 created:+new Date(p.created_at),prefs:{msg:1,deals:0}});
const mapL=(r,byU)=>{const o=byU[r.owner]||{};return{id:r.id,type:r.type,cat:r.cat,sub:r.sub,title:r.title,cond:r.cond,
 price:r.price==null?null:+r.price,cur:r.cur,per:r.per,hub:r.hub,desc:r.descr,wa:r.wa,deal:r.deal,st:r.st,
 photos:r.photos||[],status:r.status,soldAs:r.sold_as||undefined,views:r.views,bumped:+new Date(r.bumped),
 created:+new Date(r.created_at),owner:o.id,joined:o.created?mon(o.created):"2026"}};
const rowOf=l=>({type:l.type,cat:l.cat,sub:l.sub||"",title:l.title,cond:l.cond||"",price:l.price,cur:l.cur,per:l.per||"",
 hub:l.hub,descr:l.desc||"",wa:l.wa||"",deal:!!l.deal,st:!!l.st,photos:l.photos||[],status:l.status,
 sold_as:l.status==="sold"?(l.soldAs||"sold"):null,bumped:new Date(l.bumped||Date.now()).toISOString()});

let lastN=-1,SAVED=new Set();
async function loadChats(){
 const u=me();if(!CLOUD||!u)return 0;
 const a=await sb.from("conversations").select("*").order("id"),b=await sb.from("messages").select("*").order("created_at").limit(5000);
 if(a.error)throw a.error;if(b.error)throw b.error;
 const num=id=>(DB.users.find(x=>x.uuid===id)||{}).id;
 DB.convs=a.data.map(c=>{const msgs=b.data.filter(m=>m.conversation_id===c.id).map(m=>({f:num(m.sender),t:m.body,ts:+new Date(m.created_at),ra:m.read_at}));
  const seen=msgs.filter(m=>m.f===u.id||m.ra).reduce((x,m)=>Math.max(x,m.ts),0);
  return{id:c.id,lid:c.listing_id,buyer:num(c.buyer),msgs,read:{[u.id]:seen}}}).filter(c=>c.msgs.length);
 return b.data.length}
function markRead(cid){const u=me();if(CLOUD&&u)sb.from("messages").update({read_at:new Date().toISOString()}).eq("conversation_id",cid).neq("sender",u.uuid).is("read_at",null).then(()=>{})}
setInterval(async()=>{if(!CLOUD||!me()||document.hidden)return;const i=document.getElementById("mi");if(i&&i.value)return;
 try{const n=await loadChats();if(lastN>=0&&n!==lastN)render();lastN=n}catch(e){}},8000);

async function cloudBoot(){
 if(!sb){toast("Could not load the database library");return}
 try{
  const {data:{session}}=await sb.auth.getSession();
  const [a,b]=await Promise.all([sb.from("profiles").select("*").limit(1000),sb.from("listings").select("*").order("id").limit(1000)]);
  if(a.error)throw a.error;if(b.error)throw b.error;
  const byU={};DB.users=a.data.map(p=>(byU[p.id]=mapP(p)));
  DB.listings=b.data.map(r=>mapL(r,byU));
  SNAP=new Map(DB.listings.map(l=>[l.id,JSON.stringify(rowOf(l))]));
  DB.seq.listing=100;DB.session.me=null;DB.reports=[];DB.tickets=[];DB.convs=[];
  const g=DB.saved&&DB.saved.g;DB.saved={};if(g&&g.length)DB.saved.g=g;SAVED=new Set();
  const rv=await sb.from("reviews").select("*");
  const nm=id=>((a.data.find(p=>p.id===id)||{}).name||"").split(" ")[0]||"Member";
  DB.reviews=(rv.data||[]).map(r=>({id:r.id,seller:"u"+(byU[r.seller]||{}).id,by:(byU[r.reviewer]||{}).id,name:nm(r.reviewer),stars:r.stars,text:r.body,ts:+new Date(r.created_at)}));
  const cu=session&&byU[session.user.id];
  if(cu){cu.email=session.user.email;cu.phone=(session.user.user_metadata||{}).phone||"";
   if(cu.banned){await sb.auth.signOut();toast("This account is suspended")}else DB.session.me=cu.id}
  CLOUD=true;
  if(DB.session.me){
   const sv=await sb.from("saved").select("listing_id");
   DB.saved[DB.session.me]=(sv.data||[]).map(x=>x.listing_id);SAVED=new Set(DB.saved[DB.session.me]);
   lastN=await loadChats();
   if(cu.admin){
    const [em,rp,tk]=await Promise.all([sb.rpc("admin_emails"),sb.from("reports").select("*"),sb.from("tickets").select("*")]);
    (em.data||[]).forEach(r=>{const x=byU[r.id];if(x)x.email=r.email});
    DB.reports=(rp.data||[]).map(r=>({id:r.id,kind:r.listing_id?"listing":"general",target:r.listing_id?"#"+r.listing_id:"",reason:r.reason,details:r.details,ts:+new Date(r.created_at),status:r.status}));
    DB.tickets=(tk.data||[]).map(t=>({id:t.id,name:t.name,email:t.email,text:t.body,ts:+new Date(t.created_at),status:t.status}))}}
 }catch(e){console.error(e);CLOUD=false;toast("Could not reach the database. Changes will not be saved.")}
}

async function upPhotos(arr,uuid){const out=[];let i=0;
 for(const p of arr){if(!/^data:/.test(p)){out.push(p);continue}
  const blob=await (await fetch(p)).blob(),path=uuid+"/"+Date.now()+"-"+(i++)+".jpg";
  const {error}=await sb.storage.from("listing-photos").upload(path,blob,{contentType:"image/jpeg"});if(error)throw error;
  out.push(sb.storage.from("listing-photos").getPublicUrl(path).data.publicUrl)}
 return out}

async function runSync(){
 const u=me();if(!CLOUD||!u)return;
 for(const l of DB.listings.slice()){
  if(!SNAP.has(l.id)){ // new listing (or duplicate)
   if(l.owner!==u.id)continue;
   l.photos=await upPhotos(l.photos||[],u.uuid);
   const {data,error}=await sb.from("listings").insert({...rowOf(l),owner:u.uuid}).select("id").single();if(error)throw error;
   l.id=data.id;SNAP.set(l.id,JSON.stringify(rowOf(l)));
  }else{
   if((l.photos||[]).some(p=>/^data:/.test(p)))l.photos=await upPhotos(l.photos,u.uuid);
   const s=JSON.stringify(rowOf(l));
   if(s!==SNAP.get(l.id)){const {error}=await sb.from("listings").update(rowOf(l)).eq("id",l.id);if(error)throw error;SNAP.set(l.id,s)}
  }
 }
 const mine=DB.saved[u.id]||[];
 for(const id of mine)if(!SAVED.has(id)&&DB.listings.some(l=>l.id===id)){const {error}=await sb.from("saved").insert({user_id:u.uuid,listing_id:id});if(error&&error.code!=="23505")throw error;SAVED.add(id)}
 for(const id of [...SAVED])if(!mine.includes(id)){const {error}=await sb.from("saved").delete().eq("user_id",u.uuid).eq("listing_id",id);if(error)throw error;SAVED.delete(id)}
 const ids=new Set(DB.listings.map(l=>l.id));
 for(const id of [...SNAP.keys()])if(!ids.has(id)){const {error}=await sb.from("listings").delete().eq("id",id);if(error)throw error;SNAP.delete(id)}
}
function syncL(){syncP=syncP.then(runSync).catch(e=>{console.error(e);toast("Could not save to the database: "+(e.message||e))});return syncP}

if(sb)sb.auth.onAuthStateChange(ev=>{if(ev==="PASSWORD_RECOVERY")setTimeout(()=>modal(`<h3>Choose a new password</h3><div class="fm"><label>New password<input id="npw" type="password" minlength="6" autocomplete="new-password"></label><button class="cta" onclick="setNewPw()">Save password</button></div>`),600)});
async function setNewPw(){const p=document.getElementById("npw").value;if(p.length<6)return toast("Use at least 6 characters");
 const {error}=await sb.auth.updateUser({password:p});if(error)return toast(error.message);closeM();toast("Password updated");await cloudBoot();render()}
