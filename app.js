"use strict";
/* Show startup errors on the page instead of leaving it blank. */
window.addEventListener("error",e=>{const b=document.createElement("pre");b.style.cssText="white-space:pre-wrap;margin:16px;padding:16px;border-radius:12px;background:#ffe9b8;color:#4a3300;font:14px/1.4 monospace";b.textContent="Takas hit an error: "+e.message+(e.filename?"\n"+e.filename.split("/").pop()+":"+e.lineno:"");document.body.prepend(b)});
const IMG={
 "fashion": "img/fashion.webp",
 "furniture": "img/furniture.webp",
 "laptops": "img/laptops.webp",
 "phones": "img/smartphones.webp",
 "books": "img/textbooks.webp",
 "transfer": "img/airport-transfer.webp",
 "tutoring": "img/tutoring.webp",
 "beauty": "img/hair-and-beauty.webp",
 "repair": "img/tech-repair.webp",
 "freelance": "img/freelance.webp",
 "accessories": "img/accessories.webp"
};
const $=s=>document.querySelector(s),DAY=864e5,HR=36e5;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const BANK={bank:"Your bank name",iban:"TR00 0000 0000 0000 0000 0000 00",price:"£5 / month"};
const SYM={TRY:"₺",GBP:"£",EUR:"€",USD:"$"},CN={new:"Brand new",second_hand:"Second-hand"};
const RATE={GBP:1,EUR:.86,USD:.75,TRY:.018}; /* approximate, used for sorting and price filters only */
const BG=["#d6ecfa","#ffd9c9","#e5d5fb","#cfeee0","#fdeccd"];
const HUBS=["Lefke / Gemikonağı","Nicosia (Lefkoşa)","Kyrenia (Girne)","Famagusta (Mağusa)"],[LH,NI,KY,FA]=HUBS;
const CATS={item:["Electronics","Furniture","Textbooks","Fashion","Other"],service:["Tutoring","Beauty & Hair","Transport","Tech repair","Freelance","Home help"]};
const SUBS={Electronics:["Smartphones","Laptops","Accessories"]};
const EMO={Electronics:"📱",Furniture:"🛋️",Textbooks:"📚",Fashion:"👟",Other:"📦",Tutoring:"🎓","Beauty & Hair":"✂️",Transport:"🚐","Tech repair":"🔧",Freelance:"🎨","Home help":"🧽"};
const KEY={Smartphones:"phones",Laptops:"laptops",Accessories:"accessories",Furniture:"furniture",Textbooks:"books",Fashion:"fashion",Transport:"transfer",Tutoring:"tutoring","Beauty & Hair":"beauty","Tech repair":"repair",Freelance:"freelance"};
const MUL={fashion:"m1",books:"m1",transfer:"m1",tutoring:"m1",beauty:"m1",repair:"m1",accessories:"m1",furniture:"m2",freelance:"m2"};
const PERS=["","/ hr","/ day","/ trip","/ job"];
const ANN=["Chat is free for everyone. Try Pro free for 30 days.","New in Lefke: student desks, books and laptops.","Meet in public places and check items before you pay."];
const SUPPORT="support@takas.example";

/* ---------- seed listings (demo sellers) ---------- */
const SEED=[
[1,"item","Electronics","Smartphones","iPhone 13, 128 GB, battery 91%","second_hand",340,"GBP",LH,1,"Deniz K.","Mar 2025","Original box and charger included. Tiny scratch on the frame, screen is perfect.","d"],
[2,"item","Furniture","","Wooden sideboard with two drawers","second_hand",12500,"TRY",KY,0,"Ayşe T.","Nov 2026","Solid wood on tapered legs. Moving out, must go this week.",""],
[3,"item","Textbooks","","Engineering textbooks bundle, 4 books","second_hand",18,"EUR",LH,0,"Mert A.","Oct 2026","Clean pages, a few highlights in the first chapters.","s"],
[4,"item","Electronics","Laptops","Laptop, 16 GB RAM, sealed box","new",520,"USD",NI,1,"Compu Lefkoşa","Jan 2026","Brand new in the sealed box with a 1-year shop warranty.","ds"],
[5,"item","Fashion","","White and blue sneakers, size 42","second_hand",70,"GBP",KY,1,"Sneaker Girne","Feb 2026","Worn twice. Comes with the original box.","d"],
[7,"item","Electronics","Smartphones","Samsung Galaxy S22, 128 GB","second_hand",14500,"TRY",NI,0,"Cem Y.","Dec 2026","Excellent condition with a case and screen protector.","d"],
[8,"item","Textbooks","","Calculus and statistics bundle","second_hand",15,"EUR",NI,0,"Ece K.","Sep 2026","Three books, great for first-year students.","s"],
[9,"item","Electronics","Laptops","Used study laptop, 8 GB RAM","second_hand",14000,"TRY",FA,0,"Hakan S.","Nov 2026","Battery lasts about 4 hours. Windows reinstalled.","ds"],
[10,"item","Fashion","","Running shoes, size 44","new",55,"EUR",LH,0,"Bora T.","Oct 2026","Bought the wrong size. Never worn, tags on.",""],
[11,"service","Tutoring","","Calculus and physics tutoring, 1:1","",12,"GBP",LH,1,"Burak Y.","Oct 2025","Engineering student with 3 years of tutoring. In person in Lefke or online.","s","/ hr"],
[12,"service","Transport","","Airport transfer to Ercan, up to 8 seats","",35,"EUR",NI,1,"Cyp Transfer","Apr 2025","Fixed price, flight tracking, child seat on request.","d"],
[13,"service","Tech repair","","Phone screen and battery repair","",25,"USD",FA,1,"FixIt Mağusa","May 2025","Most repairs are done the same day.","d"],
[14,"service","Beauty & Hair","","Hair styling at your place","",900,"TRY",KY,0,"Nur S.","Nov 2026","Cuts, colour and styling. Bring your own towels.",""],
[15,"service","Tutoring","","English and Turkish lessons","",10,"EUR",NI,0,"Selin D.","Aug 2026","Friendly lessons for all levels, evenings and weekends.","s","/ hr"],
[16,"service","Transport","","Student moves, van with driver","",50,"GBP",LH,0,"Okan M.","Sep 2026","Help with loading. Price per trip inside Lefke.","","/ trip"],
[18,"item","Electronics","Accessories","Fast charger with USB-C cable, 65 W","new",18,"EUR",NI,1,"Compu Lefkoşa","Jan 2026","Charges laptops and phones. One-year shop warranty.","d"],
[19,"item","Electronics","Accessories","Wireless earbuds with charging case","second_hand",25,"GBP",LH,0,"Zeynep A.","Nov 2026","Bought in the summer, battery still lasts all day. Two spare ear tips included.","ds"],
[20,"item","Electronics","Accessories","Laptop sleeve 15 inch and wireless mouse","new",450,"TRY",KY,0,"Kerem B.","Dec 2026","Padded sleeve and a quiet wireless mouse, still sealed.","s"],
[21,"item","Electronics","Accessories","Phone case and screen protector set","new",8,"EUR",LH,0,"Zeynep A.","Nov 2026","Fits iPhone 13. Three screen protectors and one clear case.",""],
[17,"service","Freelance","","Logo and social media design","",120,"EUR",NI,1,"Pixel Lefkoşa","Mar 2026","Logo, menu and Instagram templates. Two rounds of changes included.","","/ job"]
].map(a=>({id:a[0],type:a[1],cat:a[2],sub:a[3],title:a[4],cond:a[5],price:a[6],cur:a[7],hub:a[8],pro:a[9],seller:a[10],joined:a[11],desc:a[12],deal:/d/.test(a[13]),st:/s/.test(a[13]),per:a[14]||"",wa:"",status:"active",bumped:1000-a[0],owner:null}));
const SELLERS=[...new Set(SEED.map(s=>s.seller))];

/* ---------- data layer ----------
   Everything the app reads or writes goes through DB (plain collections with numeric ids)
   and Store (load/save). To move to a real database later, replace Store and keep the collections:
   users, listings, convs (with msgs), saved, searches, reviews, reports, tickets, subs. */
const fresh=()=>({v:2,seq:{user:1,listing:100,conv:1,review:1,report:1,ticket:1},users:[],listings:[],views:{},hidden:[],convs:[],saved:{},searches:{},reviews:[],reports:[],tickets:[],subs:[],session:{me:null,next:null},draft:null});
const Store={
 mem:{},
 load(k,f){try{const r=JSON.parse(localStorage.getItem(k));if(r&&r.v===f().v)return r}catch(e){}return f()},
 save(k,o){try{localStorage.setItem(k,JSON.stringify(o));return true}catch(e){return e&&e.name==="QuotaExceededError"?false:true}}
};
let DB=Store.load("takas2",fresh),UI=Store.load("takas2-ui",()=>({v:1,hub:"",recent:[],viewed:[]}));
const save=()=>{if(!Store.save("takas2",DB))toast("Storage is full. Remove some photos.");syncL()},saveUI=()=>Store.save("takas2-ui",UI);

const S={tab:"all",cat:"",sub:"",cond:"",hub:UI.hub||"",q:"",deal:0,st:0,pro:0,min:"",max:"",sort:"new",lim:12,acct:"signup",gi:0,dt:"listings",at:"reports",cmp:"Electronics/Smartphones"},ph=[],seen=new Set();
const me=()=>DB.users.find(u=>u.id===DB.session.me)||null,uid=id=>DB.users.find(u=>u.id===id)||null;
const pro=u=>!!u&&(u.paid||u.trialEnds>Date.now());
const all=()=>(SHOW_SAMPLES?SEED:[]).map(s=>({...s,views:DB.views[s.id]||0,status:DB.hidden.includes(s.id)?"removed":"active"})).concat(DB.listings);
const byId=id=>all().find(l=>l.id===id);
const isP=l=>l.owner?pro(uid(l.owner)):l.pro;
const who=l=>l.owner?(uid(l.owner)?uid(l.owner).name:"Former member"):l.seller;
const sk=l=>l.owner?"u"+l.owner:"s"+SELLERS.indexOf(l.seller);
function seller(k){if(k[0]==="u"){const u=uid(+k.slice(1));return u&&{key:k,name:u.name,joined:mon(u.created),pro:pro(u),edu:u.edu,bio:u.bio,hub:u.hub}}const n=SELLERS[+k.slice(1)],s=SEED.find(x=>x.seller===n);return n&&{key:k,name:n,joined:s.joined,pro:!!s.pro,edu:false,bio:"",hub:s.hub}}
const mon=t=>new Date(t).toLocaleDateString("en-GB",{month:"short",year:"numeric"});
const fmt=l=>l.price==null?"Contact for price":SYM[l.cur]+Number(l.price).toLocaleString("en-GB")+(l.per?" "+l.per:"");
const gbp=l=>l.price==null?null:l.price*RATE[l.cur];
const g0=n=>"£"+Math.round(n).toLocaleString("en-GB");
const mySaved=()=>DB.saved[DB.session.me||"g"]||[],saved=id=>mySaved().includes(id);
const days=u=>Math.max(0,Math.ceil((u.trialEnds-Date.now())/DAY));
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?"now":m<60?m+" min":m<1440?Math.round(m/60)+" h":new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})};
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display="none",2600);return false}
function modal(h){$("#mc").innerHTML=`<button class="mx" data-act="close" aria-label="Close">✕</button>`+h;$("#mo").classList.add("on");const f=$("#mc input,#mc textarea,#mc select");if(f&&innerWidth>760)f.focus()}
const closeM=()=>$("#mo").classList.remove("on");
async function copy(t,msg){try{await navigator.clipboard.writeText(t);toast(msg||"Copied")}catch(e){modal(`<h3>Copy this</h3><input id="cp" readonly value="${esc(t)}" style="width:100%;border:1.5px solid var(--line);border-radius:12px;padding:12px;background:var(--bg)">`);const i=$("#cp");if(i){i.focus();i.select()}}}
async function hp(p,salt){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+":"+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return"plain:"+p}}
const gate=h=>{if(me())return 0;DB.session.next=h;save();setTimeout(()=>{location.hash="account"},0);toast("Log in or sign up to continue");return 1};

function pic(l,i=0){const p=l.photos&&l.photos[i];if(p)return`<img src="${p}" alt="">`;const k=KEY[l.sub]||KEY[l.cat];return k&&IMG[k]?`<img class="${MUL[k]||""}" src="${IMG[k]}" alt="">`:`<span class="em">${EMO[l.cat]||"📦"}</span>`}
const stl=l=>l.status==="sold"?(l.soldAs==="oos"?"Out of stock":"Sold"):l.status;
const card=l=>`<a class="pc${l.status==="sold"?" sd":""}" href="#item-${l.id}"><div class="im" style="background:${BG[l.id%5]}">${pic(l)}${l.status==="sold"?`<span class="sdo">${stl(l)}</span>`:""}${l.cond?`<span class="t">${CN[l.cond]}</span>`:""}<button class="hv ${saved(l.id)?"on":""}" data-save="${l.id}" aria-label="${saved(l.id)?"Remove from saved":"Save"}">♥</button></div><h3>${esc(l.title)}</h3><div class="pr">${esc(fmt(l))}</div><div class="m">${esc(l.hub.split(" ")[0])}</div>${isP(l)?'<span class="vp">Verified Pro</span>':""}</a>`;

function enforce(){const u=me();if(!u||pro(u))return;let ch=0;["item","service"].forEach(t=>DB.listings.filter(l=>l.owner===u.id&&l.type===t&&l.status==="active").sort((a,b)=>b.created-a.created).slice(t==="item"?2:1).forEach(l=>{l.status="paused";ch=1}));if(ch)save()}
const room=(t,ex)=>{const u=me();return pro(u)||DB.listings.filter(l=>l.owner===u.id&&l.type===t&&l.status==="active"&&l.id!==ex).length<(t==="item"?2:1)};
const limitM=()=>modal(`<h3>Basic plan limit</h3><p>Basic allows 2 active items and 1 active service. Upgrade to Pro for unlimited listings, or pause another listing first.</p><div class="rowb"><a class="cta" href="#pro" data-act="close">See Pro</a><button class="cta o" data-act="close">Not now</button></div>`);

function find(){const w=S.q.split(/\s+/).filter(Boolean),mn=S.min===""?null:+S.min,mx=S.max===""?null:+S.max;
 const r=all().filter(l=>{if(l.status!=="active"&&l.status!=="sold")return false;if(S.tab!=="all"&&l.type!==S.tab)return false;if(S.cat&&l.cat!==S.cat)return false;if(S.sub&&l.sub!==S.sub)return false;if(S.cond&&l.cond!==S.cond)return false;if(S.hub&&l.hub!==S.hub)return false;if(S.deal&&!l.deal)return false;if(S.st&&!l.st)return false;if(S.pro&&!isP(l))return false;
  if(w.length){const h=(l.title+" "+l.cat+" "+l.sub+" "+l.desc+" "+l.hub).toLowerCase();if(!w.every(x=>h.includes(x)))return false}
  const p=gbp(l);if(mn!==null&&(p==null||p<mn))return false;if(mx!==null&&(p==null||p>mx))return false;return true});
 const pv=l=>{const p=gbp(l);return p==null?1e12:p};
 return r.sort((a,b)=>((a.status==="sold")-(b.status==="sold"))||(S.sort==="pro"?(isP(b)-isP(a))||b.bumped-a.bumped:S.sort==="plow"?pv(a)-pv(b):S.sort==="phigh"?(b.price==null?-1:gbp(b))-(a.price==null?-1:gbp(a)):b.bumped-a.bumped))}
const resetF=()=>Object.assign(S,{cat:"",sub:"",cond:"",q:"",deal:0,st:0,pro:0,min:"",max:"",lim:12,sort:"new"});

/* ---------- pages ---------- */
function home(){
 const T=[["Smartphones","item","Electronics","Smartphones"],["Laptops","item","Electronics","Laptops"],["Accessories","item","Electronics","Accessories"],["Furniture","item","Furniture",""],["Textbooks","item","Textbooks",""],["Fashion","item","Fashion",""],["Tutoring","service","Tutoring",""],["Transfers","service","Transport",""],["Hair & beauty","service","Beauty & Hair",""],["Tech repair","service","Tech repair",""],["Freelance","service","Freelance",""]];
 const act=all().filter(l=>l.status==="active"&&(!S.hub||l.hub===S.hub)).sort((a,b)=>b.bumped-a.bumped);
 const it=act.filter(l=>l.type==="item").slice(0,10),sv=act.filter(l=>l.type==="service").slice(0,8);
 const ac=act.filter(l=>l.sub==="Accessories").slice(0,10),rv=UI.viewed.map(byId).filter(l=>l&&l.status==="active").slice(0,10);
 const ar=r=>`<div class="ar"><button data-rail="${r}" data-d="-1" aria-label="Scroll left"><svg><use href="#i-l"/></svg></button><button data-rail="${r}" data-d="1" aria-label="Scroll right"><svg><use href="#i-r"/></svg></button></div>`;
 return `<section class="hero"><div class="w">
 <div><span class="tg">New in Lefke</span><h1>Good stuff, close to home.</h1><p>Second-hand and brand new from sellers in Lefke, Nicosia, Kyrenia and Famagusta. Chat is always free.</p><a class="cta" data-go="results" data-deal="1">Browse good deals</a></div>
 <div class="art" aria-hidden="true"><img class="a" src="${IMG.phones}" alt=""><img class="b" src="${IMG.laptops}" alt=""><img class="c" src="${IMG.fashion}" alt=""></div></div></section>
 <div class="w"><section class="sec"><div class="hr"><h2>Shop our most wanted</h2>${ar("r0")}</div>
 <div class="rail" id="r0">${T.map((t,i)=>`<a class="tile" data-go="results" data-tab="${t[1]}" data-cat="${t[2]}" data-sub="${t[3]}"><div class="im" style="background:${BG[i%5]}">${pic({cat:t[2],sub:t[3]})}</div>${t[0]}</a>`).join("")}</div></section>
 <div class="duo"><div class="bn" style="background:var(--sky);color:#0e0e0e"><h3>Sell what you don’t need.</h3><a class="cta" href="#sell">Start selling</a></div><div class="bn" style="background:#ffd9c9;color:#0e0e0e"><h3>Need a hand? Hire a local.</h3><a class="cta" data-go="results" data-tab="service" data-cat="">Browse services</a></div></div>
 <section class="sec"><div class="hr"><h2>Recommended for you${S.hub?" in "+esc(S.hub.split(" ")[0]):""}</h2>${ar("r1")}</div>
 <div class="rail" id="r1">${it.length?it.map(card).join(""):'<p class="empty">Nothing in this hub yet.</p>'}</div></section>
 ${rv.length?`<section class="sec"><div class="hr"><h2>Recently viewed</h2>${ar("r4")}</div><div class="rail" id="r4">${rv.map(card).join("")}</div></section>`:""}
 <section class="sec"><div class="hr"><h2>The Takas promise: buying local without the risk</h2></div><div class="pm"><a href="#page-promise"><i>✓</i>Verified Pro sellers<span>Look for the blue badge</span></a><a href="#page-promise"><i>💬</i>Free in-app chat<span>Talk before you meet</span></a><a href="#page-safety"><i>🤝</i>Safe meet-ups<span>Public places, daytime</span></a><a href="#page-students"><i>🎓</i>Student friendly<span>Made for campus life</span></a></div></section>
 ${ac.length?`<section class="sec"><div class="hr"><h2>Phone and laptop accessories</h2><div style="display:flex;gap:16px;align-items:center"><a class="lnk" data-go="results" data-tab="item" data-cat="Electronics" data-sub="Accessories">See all</a>${ar("r3")}</div></div><div class="rail" id="r3">${ac.map(card).join("")}</div></section>`:""}
 <section class="sec"><div class="hr"><h2>Local services</h2>${ar("r2")}</div>
 <div class="rail" id="r2">${sv.length?sv.map(card).join(""):'<p class="empty">No services in this hub yet.</p>'}</div></section>
 <section class="sec"><div class="hr"><h2>See what locals say</h2><a class="lnk" href="#page-reviews">All reviews</a></div><div class="rail"><div class="rv"><em>5/5</em><b>Defne M.</b>Sold my desk in a day. The buyer came all the way from Girne.</div><div class="rv"><em>5/5</em><b>Kaan R.</b>Phone was exactly as described. We met at the Lefke market.</div><div class="rv"><em>5/5</em><b>Sarah L.</b>Found a maths tutor for my daughter in a few minutes.</div><div class="rv"><em>5/5</em><b>Tolga E.</b>The Pro badge made me trust the shop straight away.</div></div></section>
 <section class="sec"><div class="hr"><h2>Browse by hub</h2></div><div class="hubs">${HUBS.map((h,i)=>`<a data-go="results" data-tab="all" data-hub="${h}" style="background:${["var(--sky)","#ffd9c9","var(--lav)","#cfeee0"][i]};color:#0e0e0e">${h}</a>`).join("")}</div></section>
 <div class="news"><h3>Stay in the loop with hot drops</h3><span>New arrivals and good deals in your hub.</span><form id="newsf"><input type="email" name="e" required placeholder="Email" aria-label="Email"><button class="cta">Sign up</button></form></div></div>`}

function filterUI(){
 const chip=(l,k,v)=>`<button class="ch" data-set="${k}" data-v="${esc(v)}" aria-pressed="${String(S[k])===String(v)}">${esc(l)}</button>`,tg=(l,k)=>`<button class="ch" data-tog="${k}" aria-pressed="${!!S[k]}">${l}</button>`;
 const cats=S.tab==="all"?[...CATS.item,...CATS.service]:CATS[S.tab];
 const open=S.fopen==null?matchMedia("(min-width:1000px)").matches:S.fopen;
 return `<details class="fdet" ${open?"open":""}><summary class="cta o sm">Filters</summary>
 <div class="fg"><b>Type</b><div class="chs">${chip("All","tab","all")}${chip("Items","tab","item")}${chip("Services","tab","service")}</div></div>
 <div class="fg"><b>Category</b><div class="chs">${chip("All","cat","")}${cats.map(c=>chip(c,"cat",c)).join("")}</div></div>
 ${SUBS[S.cat]?`<div class="fg"><b>Type of ${esc(S.cat.toLowerCase())}</b><div class="chs">${chip("All","sub","")}${SUBS[S.cat].map(c=>chip(c,"sub",c)).join("")}</div></div>`:""}
 ${S.tab!=="service"?`<div class="fg"><b>Condition</b><div class="chs">${chip("Any","cond","")}${chip("Brand new","cond","new")}${chip("Second-hand","cond","second_hand")}</div></div>`:""}
 <div class="fg"><b>Location</b><div class="chs">${chip("All hubs","hub","")}${HUBS.map(h=>chip(h.split(" ")[0],"hub",h)).join("")}</div></div>
 <div class="fg"><b>Price (approx. £)</b><div class="pr2"><input id="pmin" inputmode="decimal" placeholder="Min" value="${esc(S.min)}" aria-label="Minimum price in pounds"><span>to</span><input id="pmax" inputmode="decimal" placeholder="Max" value="${esc(S.max)}" aria-label="Maximum price in pounds"></div></div>
 <div class="fg"><b>More</b><div class="chs">${tg("Good deals","deal")}${tg("Student deals","st")}${tg("Verified Pro only","pro")}</div></div></details>`}

function results(){const r=find(),shown=r.slice(0,S.lim);
 const ttl=S.deal?"Good deals":S.st?"Student deals":S.q?`Results for “${S.q}”`:S.sub||S.cat||(S.tab==="item"?"All items":S.tab==="service"?"All services":"Everything");
 const tags=[];const t=(l,k)=>tags.push(`<button class="ch" data-set="${k}" data-v="${k==="deal"||k==="st"||k==="pro"?0:""}">${esc(l)} ✕</button>`);
 if(S.q)t("Search: "+S.q,"q");if(S.cat)t(S.cat,"cat");if(S.sub)t(S.sub,"sub");if(S.cond)t(CN[S.cond],"cond");if(S.hub)t(S.hub.split(" ")[0],"hub");if(S.min!==""||S.max!=="")tags.push(`<button class="ch" data-act="noprice">£${esc(S.min||"0")}–${esc(S.max||"∞")} ✕</button>`);if(S.deal)t("Good deals","deal");if(S.st)t("Student deals","st");if(S.pro)t("Verified Pro","pro");
 return `<div class="pg"><p class="crumb"><a href="#home">Home</a> / ${esc(ttl)}</p><div class="top"><h1>${esc(ttl)}${S.hub?" in "+esc(S.hub.split(" ")[0]):""}</h1><select class="sel" id="so" aria-label="Sort"><option value="new">Newest</option><option value="plow"${S.sort==="plow"?" selected":""}>Price: low to high</option><option value="phigh"${S.sort==="phigh"?" selected":""}>Price: high to low</option><option value="pro"${S.sort==="pro"?" selected":""}>Verified Pro first</option></select></div>
 <div class="rs"><aside>${filterUI()}</aside>
 <section><div class="rtop"><span class="m" style="color:var(--mute)">${r.length} listing${r.length==1?"":"s"}</span><span class="act" style="margin:0">${tags.length?`<button class="cta o sm" data-act="clear">Clear all</button>`:""}<button class="cta o sm" data-act="savesearch">♡ Save this search</button></span></div>${tags.length?`<div class="chs" style="margin-bottom:14px">${tags.join("")}</div>`:""}
 ${r.length?`<div class="g">${shown.map(card).join("")}</div>${r.length>shown.length?`<div class="more"><button class="cta o" data-act="more">Show ${Math.min(12,r.length-shown.length)} more</button></div>`:""}`:`<div class="empty"><p>Nothing matches. Try removing a filter.</p>${tags.length?`<button class="cta o sm" data-act="clear">Clear all filters</button>`:""}</div>`}</section></div></div>`}

function imgs(l){return l.photos&&l.photos.length?l.photos:[null]}
function detail(id){const l=byId(id);if(!l||l.status==="removed")return'<p class="empty">This listing is no longer available. <a class="lnk" href="#home">Go home</a></p>';
 const own=l.owner&&l.owner===DB.session.me;
 if(!own&&!seen.has(id)){seen.add(id);if(l.owner){l.views=(l.views||0)+1;if(sb)sb.rpc("bump_views",{lid:l.id})}else DB.views[id]=(DB.views[id]||0)+1;UI.viewed=[id,...UI.viewed.filter(x=>x!==id)].slice(0,12);saveUI();save()}
 const n=imgs(l).length,gi=Math.min(S.gi,n-1),more=all().filter(x=>x.status==="active"&&sk(x)===sk(l)&&x.id!==l.id),sim=all().filter(x=>x.status==="active"&&x.id!==l.id&&x.cat===l.cat&&sk(x)!==sk(l)).slice(0,4),sel=seller(sk(l));
 const live=l.status==="active",avg=revAvg(sk(l));
 const wa=isP(l)&&l.wa?`<a class="cta wa" target="_blank" rel="noopener" href="https://wa.me/${esc(l.wa.replace(/\D/g,""))}?text=${encodeURIComponent("Hi, I’m interested in: "+l.title)}">Chat on WhatsApp</a>`:`<button class="cta o" disabled>WhatsApp not available</button><span class="m" style="color:var(--mute)">${isP(l)?"This seller hasn’t added a WhatsApp number. ":"This seller uses in-app chat only. "}Chat is free and always on.</span>`;
 const alt=l.price!=null&&l.cur!=="GBP"?`<div class="m" style="color:var(--mute);margin-top:-8px">≈ ${g0(gbp(l))} (approximate)</div>`:"";
 return `<div class="pg"><p class="crumb"><a href="#home">Home</a> / <a data-go="results" data-tab="${l.type}" data-cat="${esc(l.cat)}">${esc(l.cat)}</a></p><div class="dt"><div><div class="gal"><div class="im big" style="background:${BG[l.id%5]}">${pic(l,gi)}${l.cond?`<span class="t" style="position:absolute;left:12px;top:12px;background:var(--bg);color:var(--ink);font-size:13px;font-weight:600;border-radius:999px;padding:4px 12px">${CN[l.cond]}</span>`:""}</div>${n>1?`<button class="gn l" data-gnav="-1" aria-label="Previous photo"><svg><use href="#i-l"/></svg></button><button class="gn r" data-gnav="1" aria-label="Next photo"><svg><use href="#i-r"/></svg></button>`:""}</div>${n>1?`<div class="th">${imgs(l).map((p,i)=>`<button class="${i===gi?"on":""}" data-gi="${i}" aria-label="Photo ${i+1}"><img src="${p}" alt=""></button>`).join("")}</div>`:""}</div>
 <div>${!live?`<div class="sold-b">${l.status==="sold"?(l.soldAs==="oos"?"This item is out of stock.":"This item has been sold."):"This listing is paused by the seller."}</div>`:""}<h1>${esc(l.title)}</h1><div class="m" style="color:var(--mute)">📍 ${esc(l.hub)} · ${l.views||0} views</div><div class="price">${esc(fmt(l))}</div>${alt}
 ${own?`<div class="note">This is your listing.</div><div class="act"><a class="cta sm" href="#edit-${l.id}">Edit</a><a class="cta o sm" href="#dashboard">Manage</a>${l.status==="sold"?`<button class="cta o sm" data-act="toggle" data-id="${l.id}">Relist</button>`:`<button class="cta o sm" data-act="sold" data-id="${l.id}">Mark as sold</button><button class="cta o sm" data-act="oos" data-id="${l.id}">Out of stock</button>`}<button class="cta o sm" data-act="share">Share</button></div>`:`<div class="acts"><button class="cta" data-act="chat" data-id="${l.id}" ${live?"":"disabled"}>Chat with seller</button>${l.price!=null?`<button class="cta o" data-act="offer" data-id="${l.id}" ${live?"":"disabled"}>Make an offer</button>`:""}${wa}<button class="cta o" data-save="${l.id}">${saved(l.id)?"♥ Saved":"♡ Save"}</button></div><div class="act" style="margin-top:0"><button class="cta o sm" data-act="share">Share</button><button class="cta o sm" data-act="report" data-id="${l.id}">Report listing</button></div>`}
 <a class="sl" href="#seller-${sk(l)}"><div class="av">${esc(who(l)[0])}</div><div><b>${esc(who(l))}</b> ${isP(l)?'<span class="vp">Verified Pro</span>':""}${sel&&sel.edu?' <span class="bd">Student</span>':""}<div class="m" style="color:var(--mute)">Joined ${esc(l.joined||"2026")}${avg?` · <span class="stars">★</span> ${avg.toFixed(1)}`:""}${more.length?` · ${more.length} other listing${more.length>1?"s":""}`:""}</div></div></a>
 <p>${esc(l.desc||"No description.").replace(/\n/g,"<br>")}</p><div class="box"><b>Meet safely</b><ul><li>Meet in a public place during the day.</li><li>Check the item before you pay.</li><li>Keep chatting in the app until you’re sure.</li></ul><a class="lnk" href="#page-safety">More safety tips</a></div></div></div>
 ${more.length?`<section class="sec"><div class="hr"><h2>More from ${esc(who(l))}</h2></div><div class="g">${more.map(card).join("")}</div></section>`:""}
 ${sim.length?`<section class="sec"><div class="hr"><h2>Similar listings</h2></div><div class="g">${sim.map(card).join("")}</div></section>`:""}</div>`}

const revsOf=k=>DB.reviews.filter(r=>r.seller===k);
const revAvg=k=>{const r=revsOf(k);return r.length?r.reduce((a,x)=>a+x.stars,0)/r.length:0};
const hasChatted=k=>!!DB.session.me&&DB.convs.some(c=>{const l=byId(c.lid);return l&&sk(l)===k&&(c.buyer===DB.session.me)});
function sellerPg(k){const s=seller(k);if(!s)return'<p class="empty">This seller was not found. <a class="lnk" href="#home">Go home</a></p>';
 const ls=all().filter(l=>l.status==="active"&&sk(l)===k),rs=revsOf(k).sort((a,b)=>b.ts-a.ts),avg=revAvg(k),own=k==="u"+DB.session.me;
 return `<div class="pg"><p class="crumb"><a href="#home">Home</a> / Seller</p><div class="sp-h"><div class="av">${esc(s.name[0])}</div><div><h1 style="font:700 32px var(--fd);margin:0">${esc(s.name)}</h1>${s.pro?'<span class="vp">Verified Pro</span> ':""}${s.edu?'<span class="bd">Student</span> ':""}<div class="m" style="color:var(--mute)">Joined ${esc(s.joined)}${s.hub?" · "+esc(s.hub):""}${rs.length?` · <span class="stars">${stars(avg)}</span> ${avg.toFixed(1)} (${rs.length})`:""}</div></div></div>
 ${s.bio?`<p>${esc(s.bio)}</p>`:""}
 <h2>Listings (${ls.length})</h2>${ls.length?`<div class="g" style="margin-top:14px">${ls.map(card).join("")}</div>`:'<p class="empty">No active listings.</p>'}
 <section class="sec"><div class="top"><h2>Reviews (${rs.length})</h2>${own?"":`<button class="cta o sm" data-act="review" data-k="${k}">Write a review</button>`}</div>${rs.length?rs.map(r=>`<div class="rvl"><span class="stars">${stars(r.stars)}</span> <b>${esc(r.name)}</b> <span class="m" style="color:var(--mute)">${ago(r.ts)}</span><p>${esc(r.text)}</p></div>`).join(""):'<p class="empty">No reviews yet.</p>'}</section></div>`}

function account(){const su=S.acct==="signup",pw=`<label>Password<span class="pwr"><input id="pw" name="p" type="password" required minlength="6" autocomplete="${su?"new":"current"}-password"><button type="button" class="cta o sm" data-act="showpw" style="height:auto">Show</button></span></label>`;
 return `<div class="pg"><h1 class="top" style="font:700 36px var(--fd)">${su?"Create your account":"Welcome back"}</h1><div class="tabs"><button data-act="tab" data-v="signup" aria-pressed="${su}">Sign up</button><button data-act="tab" data-v="login" aria-pressed="${!su}">Log in</button></div>
 <form class="fm" id="af">${su?`<div class="note">Every new account gets 30 days of Pro free: unlimited listings, WhatsApp button, bump to top and view counts.</div><label>Name<input name="n" required minlength="2" autocomplete="name"></label>`:""}<label>Email<input name="e" type="email" required autocomplete="email"></label>${pw}${su?`<label class="chk"><input type="checkbox" name="t" required> <span>I agree to the <a class="lnk" href="#page-terms">Terms</a> and <a class="lnk" href="#page-privacy">Privacy</a> notice.</span></label>`:`<button type="button" class="lnk" style="justify-self:start" data-act="forgot">Forgot your password?</button>`}<button class="cta">${su?"Start free trial":"Log in"}</button><p class="m" style="color:var(--mute)"></p></form></div>`}

function dashboard(){if(gate("dashboard"))return"";const u=me(),mine=DB.listings.filter(l=>l.owner===u.id),P=pro(u),d=days(u),f=S.lf||"all";
 const bn=!u.paid&&P&&d<=7?`<div class="warn"><span><b>Your Pro trial ends in ${d} day${d==1?"":"s"}.</b> Keep unlimited listings, WhatsApp and bump to top.</span><a class="cta sm" href="#pro">Upgrade to Pro</a></div>`:!P?`<div class="warn"><span><b>Your trial has ended.</b> You’re on Basic: 2 items, 1 service, no WhatsApp button. Chat stays free.</span><a class="cta sm" href="#pro">Upgrade to Pro</a></div>`:"";
 const tabs=[["listings","Listings"],["saved","Saved"],["searches","Searches"],["reviews","Reviews"]];
 let body="";
 if(S.dt==="listings"){const ls=mine.filter(l=>f==="all"||l.status===f).sort((a,b)=>b.created-a.created);
  body=`<div class="top"><div class="chs">${["all","active","paused","sold"].map(x=>`<button class="ch" data-set="lf" data-v="${x}" aria-pressed="${f===x}">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div><a class="cta sm" href="#sell">+ New listing</a></div>`+
  (ls.length?ls.map(l=>{const nb=l.lastBump&&l.lastBump>Date.now()-48*HR?Math.ceil((l.lastBump+48*HR-Date.now())/HR):0;return `<div class="lr"><div class="im" style="background:${BG[l.id%5]}">${pic(l)}</div><div class="in"><a href="#item-${l.id}">${esc(l.title)}</a><div class="m" style="color:var(--mute)">${esc(fmt(l))} · ${esc(l.hub.split(" ")[0])} · ${P?(l.views||0)+" views":"views: Pro"}</div><span class="bd ${l.status==="active"?"":l.status==="sold"?"sold":"x"}">${stl(l)}</span></div><div class="ac"><a class="cta o sm" href="#edit-${l.id}">Edit</a><button class="cta o sm" data-act="bump" data-id="${l.id}" ${!P||l.status!=="active"||nb?"disabled":""}>${!P?"Bump (Pro)":nb?"Bump in "+nb+"h":"Bump to top"}</button><button class="cta o sm" data-act="toggle" data-id="${l.id}">${l.status==="active"?"Pause":l.status==="sold"?"Relist":"Activate"}</button>${l.status!=="sold"?`<button class="cta o sm" data-act="sold" data-id="${l.id}">Sold</button><button class="cta o sm" data-act="oos" data-id="${l.id}">Out of stock</button>`:""}<button class="cta o sm" data-act="dup" data-id="${l.id}">Duplicate</button><button class="cta o sm" data-act="del" data-id="${l.id}">Delete</button></div></div>`}).join(""):`<p class="empty">${mine.length?"No listings with this status.":"No listings yet. Post your first one in two minutes."}</p>`)}
 else if(S.dt==="saved"){const r=all().filter(l=>saved(l.id)&&l.status!=="removed");body=r.length?`<div class="g">${r.map(card).join("")}</div>`:'<p class="empty">Tap the heart on a listing to save it here.</p>'}
 else if(S.dt==="searches"){const r=DB.searches[u.id]||[];body=r.length?r.map(s=>`<div class="lr"><div class="in"><b>${esc(s.name)}</b><div class="m" style="color:var(--mute)">${esc(s.sub||"")}</div></div><div class="ac"><button class="cta sm" data-act="runsearch" data-id="${s.id}">Run</button><button class="cta o sm" data-act="delsearch" data-id="${s.id}">Remove</button></div></div>`).join(""):'<p class="empty">No saved searches. Use “Save this search” on the results page.</p>'}
 else{const rs=DB.reviews.filter(r=>r.seller==="u"+u.id);body=rs.length?rs.map(r=>`<div class="rvl"><span class="stars">${stars(r.stars)}</span> <b>${esc(r.name)}</b><p>${esc(r.text)}</p></div>`).join(""):'<p class="empty">No reviews of you yet. Buyers can review you from your seller page.</p>'}
 const uc=unread();
 return `<div class="pg"><div class="top"><h1>Hi, ${esc(u.name.split(" ")[0])}</h1><div class="act" style="margin:0"><span class="bd">${u.paid?"Pro":P?"Pro trial · "+d+" days left":"Basic"}</span><a class="cta o sm" href="#seller-u${u.id}">My public page</a><a class="cta o sm" href="#prefs">Account</a>${u.admin?'<a class="cta o sm" href="#admin">Admin</a>':""}<button class="cta o sm" data-act="logout">Log out</button></div></div>${bn}${u.pending&&!u.paid?'<div class="note" style="margin-bottom:16px">Payment noted. We’ll activate Pro within 24 hours of receiving your transfer.</div>':""}
 <div class="st"><div><b>${mine.filter(l=>l.status==="active").length}</b>Active</div><div><b>${P?mine.reduce((a,l)=>a+(l.views||0),0):"🔒"}</b>Views${P?"":" (Pro)"}</div><div><a href="#messages"><b>${uc}</b>Unread</a></div></div>
 <div class="tabs w4">${tabs.map(t=>`<button data-act="dtab" data-v="${t[0]}" aria-pressed="${S.dt===t[0]}">${t[1]}</button>`).join("")}</div>${body}
 <details class="dev"><summary>Test the plans (prototype only)</summary><div class="ac"><button class="cta o sm" data-act="sim" data-v="5">Trial ends in 5 days</button><button class="cta o sm" data-act="sim" data-v="x">Trial expired</button><button class="cta o sm" data-act="sim" data-v="p">Activate Pro (admin)</button><button class="cta o sm" data-act="admin">Open admin panel</button></div></details></div>`}

const catOpts=(t,v)=>CATS[t].map(c=>`<option${c===v?" selected":""}>${esc(c)}</option>`).join("");
function sell(eid){if(gate(eid?"edit-"+eid:"sell"))return"";const u=me(),e=eid?DB.listings.find(l=>l.id===eid&&l.owner===u.id):null;
 if(eid&&!e)return'<p class="empty">Listing not found. <a class="lnk" href="#dashboard">Back to dashboard</a></p>';
 const d=e||DB.draft||{},t=e?e.type:d.type||"item",o=(v,x)=>v===x?" selected":"";
 return `<div class="pg"><p class="crumb"><a href="#home">Home</a> / ${e?"Edit listing":"Sell"}</p><h1 class="top" style="font:700 36px var(--fd)">${e?"Edit listing":"Create a listing"}</h1><form class="fm" id="sellf" ${e?`data-edit="${e.id}"`:""}>
 ${pro(u)?`<div class="note">${u.paid?"Pro":"Pro trial"}: unlimited listings and a WhatsApp button on your listings.</div>`:'<div class="warn">Basic plan: up to 2 items and 1 service, no WhatsApp button.</div>'}
 <label>I’m offering<select id="ty" name="ty" ${e?"disabled":""}><option value="item">An item</option><option value="service"${o(t,"service")}>A service</option></select></label>
 <label>Title<input id="ti" name="t" required minlength="3" maxlength="120" placeholder="e.g. iPhone 13, 128 GB" value="${esc(d.title)}"></label>
 <div class="two"><label>Category<select id="ct" name="c">${catOpts(t,d.cat)}</select></label><label id="cdl" style="display:${t==="item"?"grid":"none"}">Condition<select name="cd"><option value="new"${o(d.cond,"new")}>Brand new</option><option value="second_hand"${d.cond==="new"?"":" selected"}>Second-hand</option></select></label></div>
 <label id="sbl" style="display:${SUBS[d.cat||CATS[t][0]]?"grid":"none"}">Type<select id="sb" name="sc"></select></label>
 <div class="two"><label>Price<input name="pr" inputmode="decimal" placeholder="Leave empty to ask" value="${d.price==null?"":esc(d.price)}"></label><label>Currency<select name="cu">${Object.keys(SYM).map(c=>`<option value="${c}"${o(d.cur,c)}>${SYM[c]} ${c}</option>`).join("")}</select></label></div>
 <label id="prl" style="display:${t==="service"?"grid":"none"}">Price is<select name="per">${PERS.map(p=>`<option value="${p}"${o(d.per||"",p)}>${p?"per "+p.slice(2):"fixed price"}</option>`).join("")}</select></label>
 <label>Location hub<select name="h">${HUBS.map(h=>`<option${h===(d.hub||u.hub)?" selected":""}>${h}</option>`).join("")}</select></label>
 <label>Description <span class="cnt" id="dc">0 / 2000</span><textarea id="dsc" name="d" rows="5" maxlength="2000" placeholder="Condition, what’s included, when you can meet">${esc(d.desc)}</textarea></label>
 ${e?`<label>Availability<select name="av"><option value="active"${o(e.status,"active")}>Available</option><option value="paused"${o(e.status,"paused")}>Paused</option><option value="sold"${e.status==="sold"&&e.soldAs!=="oos"?" selected":""}>Sold</option><option value="oos"${e.status==="sold"&&e.soldAs==="oos"?" selected":""}>Out of stock</option></select></label>`:""}
 <label>WhatsApp number${pro(u)?"":" (Pro)"}<input name="w" inputmode="tel" placeholder="+90 5xx xxx xx xx" value="${esc(d.wa||u.phone)}"></label>
 <label class="chk"><input type="checkbox" name="deal" ${d.deal?"checked":""}> <span>Mark as a good deal (priced to sell)</span></label>
 <label>Photos (up to 5, first one is the cover)<input type="file" id="pf" accept="image/*" multiple></label><div class="phs" id="phs"></div>
 <div class="act"><button class="cta">${e?"Save changes":"Publish listing"}</button>${e?`<a class="cta o" href="#dashboard">Cancel</a>`:""}</div></form></div>`}
function fillCat(init){const t=$("#ty");if(!t)return;const ct=$("#ct"),f=$("#sellf"),e=f&&f.dataset.edit?DB.listings.find(l=>l.id===+f.dataset.edit):null,d=e||DB.draft||{};
 if(!init)ct.innerHTML=catOpts(t.value,"");const c=ct.value;$("#cdl").style.display=t.value==="item"?"grid":"none";$("#prl").style.display=t.value==="service"?"grid":"none";
 const sc=SUBS[c];$("#sbl").style.display=sc?"grid":"none";$("#sb").innerHTML=sc?`<option value="">Other</option>`+sc.map(x=>`<option${x===(d.sub)?" selected":""}>${x}</option>`).join(""):"";drawPh();dcount()}
const dcount=()=>{const a=$("#dsc");if(a)$("#dc").textContent=a.value.length+" / 2000"};
function drawPh(){const e=$("#phs");if(!e)return;e.innerHTML=[0,1,2,3,4].map(i=>ph[i]?`<div><img src="${ph[i]}" alt="">${i===0?'<span class="ph-c">Cover</span>':`<button type="button" class="cv2" data-cover="${i}" aria-label="Make cover">★</button>`}<button type="button" data-rm="${i}" aria-label="Remove photo">×</button></div>`:"<div>＋</div>").join("")}
const shrink=f=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,640/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);r(c.toDataURL("image/jpeg",.72))};i.onerror=()=>r(null);i.src=fr.result};fr.onerror=()=>r(null);fr.readAsDataURL(f)});

/* ---------- messages ---------- */
const conv=()=>DB.convs.filter(c=>{const l=byId(c.lid);return l&&(c.buyer===DB.session.me||l.owner===DB.session.me)});
const isUn=c=>{const m=c.msgs[c.msgs.length-1];return m&&m.f!==DB.session.me&&m.ts>((c.read||{})[DB.session.me]||0)};
const unread=()=>DB.session.me?conv().filter(isUn).length:0;
const peer=(c,l)=>c.buyer===DB.session.me?who(l):(uid(c.buyer)?uid(c.buyer).name:"Former member");
function messages(){if(gate("messages"))return"";const c=conv().sort((a,b)=>b.msgs[b.msgs.length-1].ts-a.msgs[a.msgs.length-1].ts);
 return `<div class="pg"><h1 class="top" style="font:700 36px var(--fd)">Messages</h1>${c.length?c.map(x=>{const l=byId(x.lid),m=x.msgs[x.msgs.length-1];return `<div class="cv ${isUn(x)?"un":""}" data-go="chat-${x.id}" role="link" tabindex="0"><div class="im" style="background:${BG[x.lid%5]}">${pic(l)}</div><div style="flex:1;min-width:0"><b>${esc(peer(x,l))} · ${esc(l.title)}</b><p>${m.f===DB.session.me?"You: ":""}${esc(m.t.slice(0,60))}</p></div><span class="ts">${ago(m.ts)}</span></div>`}).join(""):'<p class="empty">No messages yet. Open a listing and tap “Chat with seller”.</p>'}</div>`}
function chat(id){if(gate("chat-"+id))return"";const c=DB.convs.find(x=>x.id===id),l=c&&byId(c.lid);if(!l||(c.buyer!==DB.session.me&&l.owner!==DB.session.me))return'<p class="empty">Conversation not found. <a class="lnk" href="#messages">Back to messages</a></p>';
 c.read=c.read||{};c.read[DB.session.me]=Date.now();markRead(c.id);const buyer=c.buyer===DB.session.me,qr=buyer?["Is it still available?","Is the price negotiable?","Where can we meet?","Can we meet tomorrow?"]:["Yes, it’s still available.","When would you like to meet?","Sorry, it’s sold."];
 return `<div class="pg"><p class="crumb"><a href="#messages">Messages</a> / ${esc(peer(c,l))}</p><a class="cv" href="#item-${l.id}"><div class="im" style="background:${BG[l.id%5]}">${pic(l)}</div><div><b>${esc(l.title)}</b><p>${esc(fmt(l))} · ${esc(peer(c,l))}</p></div></a><div class="act" style="margin:8px 0 0"><button class="cta o sm" data-act="reportuser" data-id="${id}">Report</button><button class="cta o sm" data-act="delconv" data-id="${id}">Delete chat</button></div><div class="msgs" id="msgs">${c.msgs.map(m=>`<div class="bub ${m.f===DB.session.me?"me":""}">${esc(m.t)}<span class="tm">${new Date(m.ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span></div>`).join("")}</div><div class="qr">${qr.map(q=>`<button class="ch" data-qr="${esc(q)}">${esc(q)}</button>`).join("")}</div><form class="sendf" id="msgf" data-id="${id}"><input name="m" id="mi" required autocomplete="off" maxlength="1000" placeholder="Write a message" aria-label="Message"><button class="cta sm" style="height:48px">Send</button></form></div>`}
async function startChat(id,first){if(gate("item-"+id))return;const l=byId(id);if(l.owner===DB.session.me)return toast("This is your own listing");if(l.status!=="active")return toast("This listing isn’t active");
 const u=me(),t=first||`Hi, is “${l.title}” still available?`;
 try{await loadChats();let c=DB.convs.find(x=>x.lid===id&&x.buyer===u.id),send=!!first;
  if(!c){const r=await sb.from("conversations").insert({listing_id:id,buyer:u.uuid,seller:uid(l.owner).uuid}).select("id").single();if(r.error)throw r.error;c={id:r.data.id,lid:id,buyer:u.id,msgs:[],read:{[u.id]:Date.now()}};DB.convs.push(c);send=true}
  if(send){const r2=await sb.from("messages").insert({conversation_id:c.id,sender:u.uuid,body:t});if(r2.error)throw r2.error;c.msgs.push({f:u.id,t,ts:Date.now()})}
  save();go("chat-"+c.id)}catch(e){toast("Could not send: "+(e.message||e))}}
function reply(c){const l=byId(c.lid);if(!l||l.owner)return;const last=c.msgs[c.msgs.length-1].t;
 const t=/offer|price|£|€|\$|₺|negot|lower|accept/i.test(last)?"Thanks for the offer. I can go a little lower if you can pick it up today.":/meet|where|when|tomorrow|today|time/i.test(last)?`I’m free after 5 pm. We can meet in a public place in ${l.hub.split(" ")[0]}.`:/available|still/i.test(last)?"Yes, it’s still available. When would you like to meet?":"Thanks for your message! I’ll get back to you shortly.";
 setTimeout(()=>{const x=DB.convs.find(k=>k.id===c.id);if(!x)return;x.msgs.push({f:0,t,ts:Date.now()});save();if(location.hash==="#chat-"+c.id)render();else{upBadge();if(me())toast("New message from "+l.seller)}},1400)}

function savedPg(){const r=all().filter(l=>saved(l.id)&&l.status!=="removed");return `<div class="pg"><h1 class="top" style="font:700 36px var(--fd)">Saved</h1>${r.length?`<div class="g">${r.map(card).join("")}</div>`:'<p class="empty">Tap the heart on a listing to save it here.</p>'}</div>`}

function proPg(){const u=me(),P=pro(u);
 const cell=(a,b)=>`<tr><th scope="row">${a}</th>${b.map(x=>`<td>${x}</td>`).join("")}</tr>`;
 const cta=!u?`<a class="cta" href="#account" data-act="gopro">Sign up for 30 days free</a>`:u.paid?`<span class="bd">You’re on Pro</span>`:`<button class="cta" data-act="upgrade">${u.pending?"Payment sent, view details":"Upgrade to Pro"}</button>`;
 return `<div class="pg prose"><p class="crumb"><a href="#home">Home</a> / Pro plan</p><h1>Takas Pro</h1><p>Basic is free forever. Pro is ${BANK.price} and every new account gets 30 days free.</p>${u?`<p><b>Your plan:</b> ${u.paid?"Pro":P?"Pro trial, "+days(u)+" days left":"Basic"}</p>`:""}
 <div class="tw"><table class="tbl"><thead><tr><th></th><th>Basic</th><th>Pro</th></tr></thead><tbody>${cell("Active items",["2","Unlimited"])}${cell("Active services",["1","Unlimited"])}${cell("In-app chat",["Free","Free"])}${cell("WhatsApp button",["No","Yes"])}${cell("Verified Pro badge",["No","Yes"])}${cell("Bump to top",["No","Every 48 hours"])}${cell("View counts",["No","Yes"])}</tbody></table></div><div class="act">${cta}</div></div>`}

function prefs(){if(gate("prefs"))return"";const u=me();
 return `<div class="pg"><p class="crumb"><a href="#dashboard">Dashboard</a> / Account</p><h1 class="top" style="font:700 36px var(--fd)">Account</h1>
 <form class="fm" id="pf1"><h2 style="margin:0">Profile</h2><label>Name<input name="n" required minlength="2" value="${esc(u.name)}"></label><label>Email<input value="${esc(u.email)}" disabled></label><label>Phone or WhatsApp<input name="ph" inputmode="tel" value="${esc(u.phone)}" placeholder="+90 5xx xxx xx xx"></label><label>Home hub<select name="h"><option value="">Not set</option>${HUBS.map(h=>`<option${h===u.hub?" selected":""}>${h}</option>`).join("")}</select></label><label>About you<textarea name="b" rows="3" maxlength="300">${esc(u.bio)}</textarea></label><label>Student email (.edu.tr)<input name="se" type="email" value="${esc(u.studentEmail||"")}" placeholder="name@university.edu.tr"></label>${u.edu?'<div class="note">Student badge is active on your profile.</div>':""}<button class="cta">Save profile</button></form>
 <form class="fm" id="pf2" style="margin-top:36px"><h2 style="margin:0">Change password</h2><label>Current password<input name="o" type="password" required autocomplete="current-password"></label><label>New password<input name="p" type="password" required minlength="6" autocomplete="new-password"></label><button class="cta o">Update password</button></form>
 <div class="fm" style="margin-top:36px"><h2 style="margin:0">Notifications</h2><label class="chk"><input type="checkbox" data-pref="msg" ${u.prefs.msg?"checked":""}> <span>Tell me about new messages</span></label><label class="chk"><input type="checkbox" data-pref="deals" ${u.prefs.deals?"checked":""}> <span>Send hot drops for my hub</span></label></div>
 <div class="fm" style="margin-top:36px"><h2 style="margin:0">Your data</h2><div class="act"><button class="cta o sm" data-act="backup">Backup and restore</button><button class="cta o sm" data-act="delacc">Delete account</button></div></div></div>`}

function adminPg(){const u=me();if(gate("admin"))return"";if(!u.admin)return'<p class="empty">Admin only. Open it from the “Test the plans” panel on your dashboard.</p>';
 const T=[["reports","Reports"],["pay","Payments"],["tickets","Support"],["users","Users"],["subs","Newsletter"]],t=S.at;let b="";
 if(t==="reports")b=DB.reports.length?DB.reports.slice().reverse().map(r=>{const l=r.kind==="listing"?byId(r.target):null;return `<div class="lr"><div class="in"><b>${esc(r.kind)} · ${esc(r.reason)}</b><div class="m" style="color:var(--mute)">${l?esc(l.title)+" · ":""}${esc(r.details||"")} · ${ago(r.ts)}</div><span class="pill ${r.status==="open"?"":"ok"}">${r.status}</span></div><div class="ac">${l?`<a class="cta o sm" href="#item-${l.id}">View</a><button class="cta o sm" data-act="rrem" data-id="${r.id}">Remove listing</button>`:""}${r.status==="open"?`<button class="cta o sm" data-act="rres" data-id="${r.id}">Resolve</button>`:""}</div></div>`}).join(""):'<p class="empty">No reports.</p>';
 if(t==="pay"){const p=DB.users.filter(x=>x.pending&&!x.paid);b=p.length?p.map(x=>`<div class="lr"><div class="in"><b>${esc(x.name)}</b><div class="m" style="color:var(--mute)">${esc(x.email)} · reference TAKAS-${x.id}</div></div><div class="ac"><button class="cta sm" data-act="payok" data-id="${x.id}">Activate Pro</button><button class="cta o sm" data-act="paybad" data-id="${x.id}">Reject</button></div></div>`).join(""):'<p class="empty">No transfers waiting.</p>'}
 if(t==="tickets")b=DB.tickets.length?DB.tickets.slice().reverse().map(x=>`<div class="lr"><div class="in"><b>${esc(x.name)} · ${esc(x.email)}</b><div class="m" style="color:var(--mute)">${esc(x.text)}</div><span class="pill ${x.status==="open"?"":"ok"}">${x.status}</span></div><div class="ac">${x.status==="open"?`<button class="cta o sm" data-act="tres" data-id="${x.id}">Mark done</button>`:""}</div></div>`).join(""):'<p class="empty">No support messages.</p>';
 if(t==="users")b=DB.users.map(x=>`<div class="lr"><div class="in"><b>${esc(x.name)}</b><div class="m" style="color:var(--mute)">${esc(x.email)} · joined ${mon(x.created)} · ${x.paid?"Pro":pro(x)?"Trial":"Basic"}${x.banned?" · banned":""}</div></div><div class="ac">${x.id!==u.id?`<button class="cta o sm" data-act="ban" data-id="${x.id}">${x.banned?"Unban":"Ban"}</button>`:""}</div></div>`).join("");
 if(t==="subs")b=DB.subs.length?`<p>${DB.subs.length} subscriber${DB.subs.length>1?"s":""}</p>`+DB.subs.map(s=>`<div class="lr"><div class="in">${esc(s.email)} <span class="m" style="color:var(--mute)">${ago(s.ts)}</span></div></div>`).join(""):'<p class="empty">No subscribers yet.</p>';
 return `<div class="pg adm"><p class="crumb"><a href="#dashboard">Dashboard</a> / Admin</p><h1 class="top" style="font:700 36px var(--fd)">Admin</h1><div class="tabs w4">${T.map(x=>`<button data-act="atab" data-v="${x[0]}" aria-pressed="${t===x[0]}">${x[1]}</button>`).join("")}</div>${b}</div>`}

function compare(){const opts=[];[...CATS.item,...CATS.service].forEach(c=>{opts.push([c,c]);(SUBS[c]||[]).forEach(s=>opts.push([c+"/"+s,"— "+s]))});
 const [c,s]=S.cmp.split("/"),r=all().filter(l=>l.status==="active"&&l.price!=null&&l.cat===c&&(!s||l.sub===s)&&(!S.hub||l.hub===S.hub)).sort((a,b)=>gbp(a)-gbp(b)),p=r.map(gbp);
 const med=p.length?(p.length%2?p[(p.length-1)/2]:(p[p.length/2-1]+p[p.length/2])/2):0,lo=p[0]||0,hi=p[p.length-1]||0,pos=v=>hi===lo?50:((v-lo)/(hi-lo))*100;
 return `<div class="pg prose"><p class="crumb"><a href="#home">Home</a> / Compare prices</p><h1>Compare prices</h1><p>See what similar listings cost right now${S.hub?" in "+esc(S.hub.split(" ")[0]):" across North Cyprus"}. Prices in other currencies are converted at approximate rates.</p>
 <label style="display:grid;gap:6px;font-weight:600;max-width:320px">Category<select class="sel" id="cmpc">${opts.map(o=>`<option value="${esc(o[0])}"${o[0]===S.cmp?" selected":""}>${esc(o[1])}</option>`).join("")}</select></label>
 ${r.length?`<div class="kpi"><div><b>${r.length}</b>listings</div><div><b>${g0(lo)}</b>lowest</div><div><b>${g0(med)}</b>median</div><div><b>${g0(hi)}</b>highest</div></div>${r.length>1?`<div class="rng" aria-hidden="true"><i style="left:0"></i><em style="left:0">${g0(lo)}</em><i class="md" style="left:${pos(med)}%"></i><em style="left:${Math.min(88,Math.max(12,pos(med)))}%">median ${g0(med)}</em><i style="left:100%"></i><em style="left:100%">${g0(hi)}</em></div>`:""}
 ${r.map(l=>`<a class="lr" href="#item-${l.id}"><div class="im" style="background:${BG[l.id%5]}">${pic(l)}</div><div class="in"><b>${esc(l.title)}</b><div class="m" style="color:var(--mute)">${esc(l.hub.split(" ")[0])}</div></div><div><b>${esc(fmt(l))}</b>${l.cur!=="GBP"?`<div class="m" style="color:var(--mute)">≈ ${g0(gbp(l))}</div>`:""}</div></a>`).join("")}`:'<p class="empty">No priced listings in this category yet.</p>'}</div>`}

const FAQ=[["Is it free to use Takas?","Browsing, chat and basic listings are free. Pro adds unlimited listings, WhatsApp, a Verified Pro badge, bumps and view counts."],["How do payments work?","Payments happen between buyer and seller, in person. Takas never holds your money. Check the item before you pay and never send money in advance."],["How do I become a Verified Pro seller?","Start a free 30-day trial when you sign up, then upgrade by bank transfer from the Pro page."],["How do I get the Student badge?","Add a .edu.tr email in your account page."],["A listing looks suspicious. What now?","Open it and tap Report listing. We review reports every day."],["Why can’t I see more of my listings?","On Basic you can keep 2 items and 1 service active. Pause one or upgrade to Pro."]];
const PG={
 compare:["Compare prices",null],about:["About Takas",`<p>Takas is a marketplace for second-hand and new items and local services in North Cyprus. It starts in Lefke and grows to Nicosia, Kyrenia and Famagusta.</p><p>We built it for students, families and small shops who want to buy and sell close to home, talk before they meet, and know who they are dealing with.</p>`],
 promise:["The Takas promise",`<p>Every listing shows who is selling. Verified Pro sellers carry a blue badge, chat is always free, and we share safe meet-up tips on every listing.</p><ul><li>Free in-app chat before you meet</li><li>Reports reviewed daily</li><li>No fees on what you sell</li></ul>`],
 safety:["Safety tips",`<ul><li>Meet in a busy public place in daylight.</li><li>Check the item before you pay.</li><li>Never send money in advance, and never share bank or card codes.</li><li>Keep chatting in the app until you are sure.</li><li>Bring a friend for large items.</li><li>Report anything that feels wrong with the Report button.</li></ul>`],
 students:["Student sellers",`<p>Add your .edu.tr email in your <a class="lnk" href="#prefs">account page</a> to get the Student badge. Student listings appear under <a class="lnk" data-go="results" data-st="1">Student deals</a>.</p>`],
 press:["Press",`<p>Press and partnership enquiries: ${SUPPORT}.</p><p>Takas is a small local project. Logos and screenshots are available on request.</p>`],
 terms:["Terms of use",`<p><em>Draft for the prototype. Have a lawyer review this before launch.</em></p><h2>Using Takas</h2><p>You must be 18 or older, or have a parent’s permission. Post only things you own and may sell. Don’t post anything illegal, unsafe or misleading.</p><h2>Deals</h2><p>Takas connects buyers and sellers. Payments and handovers are between you and the other person. Takas is not a party to the sale.</p><h2>Accounts</h2><p>We may remove listings or accounts that break these rules.</p>`],
 privacy:["Privacy",`<p><em>Draft for the prototype. Have a lawyer review this before launch.</em></p><p>We keep your name, email, listings and messages so the service works. Your account, listings and messages are stored in our database (Supabase). Your phone number is visible only to you. Delete your account any time from the account page and your listings and chats are removed.</p>`],
 journal:["Journal",null],reviews:["All reviews",null],help:["Help centre",null],report:["Report a listing",null]
};
const JOURNAL=[["How to meet safely when you sell","Pick a public place with other people around, such as a café or a market. Tell a friend where you are going. Take cash only after the buyer has checked the item."],["Pricing second-hand items","Search for the same item on Takas, compare condition and age, and price a little above what you will accept. Use the Compare prices tool to see the local range."],["Moving out of a student flat","List furniture a week before you leave, group books into bundles and offer pick-up in the evening."],["Photos that sell","Use daylight, wipe the item, show every side and any damage. Up to five photos fit on a listing."]];
function pageInfo(n){const p=PG[n];if(!p)return'<p class="empty">Page not found. <a class="lnk" href="#home">Go home</a></p>';
 if(n==="compare")return compare();
 let b=p[1];
 if(n==="journal")b=JOURNAL.map(a=>`<details class="faq"><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join("")&&`<div class="faq">${JOURNAL.map(a=>`<details><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join("")}</div>`;
 if(n==="reviews"){const r=DB.reviews.slice().sort((a,b)=>b.ts-a.ts);b=(r.length?r.map(x=>{const s=seller(x.seller);return `<div class="rvl"><span class="stars">${stars(x.stars)}</span> <b>${esc(x.name)}</b> on <a class="lnk" href="#seller-${x.seller}">${esc(s?s.name:"a seller")}</a><p>${esc(x.text)}</p></div>`}).join(""):'<p>No reviews written yet. Chat with a seller, then review them from their page.</p>')+`<h2>From the community</h2><div class="rvl"><b>Defne M.</b><p>Sold my desk in a day. The buyer came all the way from Girne.</p></div><div class="rvl"><b>Kaan R.</b><p>Phone was exactly as described. We met at the Lefke market.</p></div><div class="rvl"><b>Sarah L.</b><p>Found a maths tutor for my daughter in a few minutes.</p></div>`}
 if(n==="help")b=`<div class="faq">${FAQ.map(a=>`<details><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join("")}</div><h2>Still stuck?</h2><p>Write to us here or email ${SUPPORT}. We reply within a day.</p><form class="fm" id="cf"><label>Name<input name="n" required value="${esc(me()?me().name:"")}"></label><label>Email<input name="e" type="email" required value="${esc(me()?me().email:"")}"></label><label>Message<textarea name="m" rows="4" required maxlength="1500"></textarea></label><button class="cta">Send message</button></form>`;
 if(n==="report")b=`<p>Tell us what is wrong with a listing or a seller. We review every report.</p>${repForm("")}`;
 return `<div class="pg prose"><p class="crumb"><a href="#home">Home</a> / ${esc(p[0])}</p><h1>${esc(p[0])}</h1>${b}</div>`}
const repForm=t=>`<form class="fm" id="rpf"><input type="hidden" name="k" value="${t?"listing":"general"}"><label>${t?"Listing":"Listing number or link"}<input name="t" required value="${esc(t)}" placeholder="e.g. #12 or the listing link"></label><label>Reason<select name="r"><option>Scam or fake</option><option>Prohibited item</option><option>Wrong category</option><option>Offensive</option><option>Other</option></select></label><label>Details<textarea name="d" rows="3" maxlength="800"></textarea></label><button class="cta">Send report</button></form>`;

/* ---------- router ---------- */
function upBadge(){const n=unread();document.querySelectorAll(".bg").forEach(b=>{b.textContent=n;b.hidden=!n})}
let lastH="";
function render(){enforce();const h=location.hash.slice(1)||"home",g=/^(item|chat|edit|seller|page)-([A-Za-z0-9]+)$/.exec(h);let v;
 if(h==="sell"&&lastH!=="sell")ph.length=0;
 if(g&&g[1]==="edit"&&lastH!==h){const l=DB.listings.find(x=>x.id===+g[2]);ph.length=0;if(l)ph.push(...(l.photos||[]))}
 if(g){const x=g[2];v=g[1]==="item"?detail(+x):g[1]==="chat"?chat(+x):g[1]==="edit"?sell(+x):g[1]==="seller"?sellerPg(x):pageInfo(x)}
 else v=({results,sell,account,dashboard,messages,saved:savedPg,pro:proPg,prefs,admin:adminPg}[h]||home)();
 lastH=h;$("#app").innerHTML=h==="home"||!v?v:`<div class="w">${v}</div>`;$("#hub").value=S.hub;$("#uacc").href=me()?"#dashboard":"#account";if(h==="results")$("#q").value=S.q;
 const nav=g?(g[1]==="chat"?"messages":g[1]==="edit"?"sell":g[1]==="item"?"results":"home"):h==="prefs"||h==="admin"?"dashboard":h;
 document.querySelectorAll(".bt a").forEach(a=>a.classList.toggle("on",a.dataset.n===nav));
 if(h==="sell"||(g&&g[1]==="edit"))fillCat(true);const so=$("#so");if(so)so.onchange=e=>{S.sort=e.target.value;render()};
 if(g&&g[1]==="chat"){const m=$("#msgs");if(m)m.scrollIntoView({block:"end"})}upBadge()}
function go(h){location.hash===("#"+h)?render():location.hash=h}
const unq=()=>{DB.session.next=null};

/* ---------- search box ---------- */
function suggest(){const q=$("#q").value.trim().toLowerCase(),box=$("#sug");let h="";
 if(!q){h=UI.recent.length?`<b>Recent searches</b>`+UI.recent.slice(0,5).map(r=>`<button type="button" data-q="${esc(r)}">🕘 ${esc(r)}</button>`).join(""):""}
 else{const t=all().filter(l=>l.status==="active"&&(l.title+" "+l.cat+" "+l.sub).toLowerCase().includes(q)).slice(0,5),c=[...CATS.item,...CATS.service].filter(x=>x.toLowerCase().includes(q)).slice(0,2);
  h=(c.length?`<b>Categories</b>`+c.map(x=>`<button type="button" data-qc="${esc(x)}">${EMO[x]||""} ${esc(x)}</button>`).join(""):"")+(t.length?`<b>Listings</b>`+t.map(l=>`<button type="button" data-qi="${l.id}">${esc(l.title)}<span class="m" style="margin-left:auto;color:var(--mute)">${esc(fmt(l))}</span></button>`).join(""):"")+`<button type="button" data-q="${esc(q)}">Search for “${esc(q)}”</button>`}
 box.innerHTML=h;box.hidden=!h}
function runSearch(q){q=q.trim().toLowerCase();Object.assign(S,{q,cat:"",sub:"",cond:"",deal:0,st:0,pro:0,min:"",max:"",tab:"all",lim:12,sort:"new"});if(q){UI.recent=[q,...UI.recent.filter(x=>x!==q)].slice(0,8);saveUI()}$("#sug").hidden=true;go("results")}

/* ---------- actions ---------- */
const mineL=id=>DB.listings.find(x=>x.id===id&&x.owner===DB.session.me);
const A={
 close:closeM,
 ann:d=>{S.a=((S.a||0)+ +d.d+ANN.length)%ANN.length;$("#ann").textContent=ANN[S.a]},
 more:()=>{S.lim+=12;render()},
 clear:()=>{resetF();S.tab="all";render()},
 noprice:()=>{S.min=S.max="";render()},
 savesearch:()=>{if(gate("results"))return;const n=[S.q&&"“"+S.q+"”",S.cat,S.sub,S.hub&&S.hub.split(" ")[0],S.deal&&"Good deals",S.st&&"Student deals"].filter(Boolean).join(" · ")||"Everything",u=me();(DB.searches[u.id]=DB.searches[u.id]||[]).push({id:Date.now(),name:n,sub:"Saved "+new Date().toLocaleDateString("en-GB"),f:{q:S.q,tab:S.tab,cat:S.cat,sub:S.sub,cond:S.cond,hub:S.hub,min:S.min,max:S.max,deal:S.deal,st:S.st,pro:S.pro,sort:S.sort}});save();toast("Search saved to your dashboard")},
 runsearch:d=>{const s=(DB.searches[DB.session.me]||[]).find(x=>x.id===+d.id);if(s){Object.assign(S,s.f,{lim:12});UI.hub=S.hub;saveUI();go("results")}},
 delsearch:d=>{DB.searches[DB.session.me]=(DB.searches[DB.session.me]||[]).filter(x=>x.id!==+d.id);save();render()},
 chat:d=>startChat(+d.id),
 tab:d=>{S.acct=d.v;render()},dtab:d=>{S.dt=d.v;render()},atab:d=>{S.at=d.v;render()},
 showpw:()=>{const i=$("#pw");i.type=i.type==="password"?"text":"password"},
 forgot:()=>modal(`<h3>Reset your password</h3><form class="fm" id="fpf"><label>Email<input name="e" type="email" required></label><p class="m" style="color:var(--mute)">We will email you a link to choose a new password.</p><button class="cta">Send reset link</button></form>`),
 logout:async()=>{await syncL();await sb.auth.signOut();DB.session.me=null;save();toast("Logged out");go("home")},
 share:()=>copy(location.href,"Link copied"),
 offer:d=>{const l=byId(+d.id);if(gate("item-"+l.id))return;modal(`<h3>Make an offer</h3><p>Asking price: ${esc(fmt(l))}. Your offer goes to the seller as a chat message.</p><form class="fm" id="ofr" data-id="${l.id}"><label>Your offer (${SYM[l.cur]})<input name="a" inputmode="decimal" required placeholder="${l.price}"></label><button class="cta">Send offer</button></form>`)},
 report:d=>modal(`<h3>Report this listing</h3>${repForm("#"+d.id)}`),
 reportuser:d=>{const c=DB.convs.find(x=>x.id===+d.id);modal(`<h3>Report this chat</h3>${repForm("chat #"+c.id)}`)},
 delconv:d=>modal(`<h3>Delete this chat?</h3><p>The conversation will be removed for you and the other person.</p><div class="rowb"><button class="cta" data-act="delconvy" data-id="${d.id}">Delete chat</button><button class="cta o" data-act="close">Keep</button></div>`),
 delconvy:d=>{sb.from("conversations").delete().eq("id",+d.id).then(()=>{});DB.convs=DB.convs.filter(c=>c.id!==+d.id);save();closeM();toast("Chat deleted");go("messages")},
 review:d=>{if(gate("seller-"+d.k))return;if(!hasChatted(d.k))return modal(`<h3>Chat first</h3><p>You can review a seller after you have messaged them about a listing.</p><div class="rowb"><button class="cta" data-act="close">OK</button></div>`);const old=DB.reviews.find(r=>r.seller===d.k&&r.by===DB.session.me);modal(`<h3>Review ${esc(seller(d.k).name)}</h3><form class="fm" id="rvf" data-k="${d.k}"><label>Rating<select name="s">${[5,4,3,2,1].map(n=>`<option value="${n}"${old&&old.stars===n?" selected":""}>${stars(n)} (${n})</option>`).join("")}</select></label><label>Your review<textarea name="t" required maxlength="500" rows="4">${esc(old?old.text:"")}</textarea></label><button class="cta">${old?"Update review":"Post review"}</button></form>`)},
 upgrade:()=>{if(gate("pro"))return;const u=me();modal(`<h3>Upgrade to Pro</h3><p>Unlimited listings, WhatsApp button, Verified Pro badge, bump to top every 48 hours and view counts.</p><div class="bank"><b>${BANK.price}</b><br>Bank: ${BANK.bank}<br>IBAN: ${BANK.iban}<br>Reference: TAKAS-${u.id}</div><p class="m" style="color:var(--mute)">Send the transfer with this reference, then tell us. We activate Pro within 24 hours.</p><div class="rowb"><button class="cta" data-act="paid">I’ve sent the transfer</button><button class="cta o" data-act="copyib">Copy IBAN</button><button class="cta o" data-act="close">Later</button></div>`)},
 copyib:()=>copy(BANK.iban,"IBAN copied"),
 paid:()=>{const u=me();u.pending=Date.now();sb.from("profiles").update({pending_since:new Date().toISOString()}).eq("id",u.uuid).then(()=>{});save();closeM();toast("Thanks! We’ll activate Pro soon.");render()},
 gopro:()=>{S.acct="signup"},
 bump:d=>{const l=mineL(+d.id);if(!pro(me()))return A.upgrade();l.bumped=Date.now();l.lastBump=Date.now();save();toast("Bumped to the top");render()},
 toggle:d=>{const l=mineL(+d.id);if(l.status==="active")l.status="paused";else if(room(l.type,l.id))l.status="active";else return limitM();save();toast(l.status==="active"?"Listing is live":"Listing paused");render()},
 sold:d=>{const l=mineL(+d.id);l.status="sold";l.soldAs="sold";save();toast("Marked as sold");render()},
 oos:d=>{const l=mineL(+d.id);l.status="sold";l.soldAs="oos";save();toast("Marked as out of stock");render()},
 dup:d=>{const l=mineL(+d.id),c={...l,photos:(l.photos||[]).slice(),id:DB.seq.listing++,title:l.title+" (copy)",status:"paused",created:Date.now(),bumped:Date.now(),views:0,lastBump:0};DB.listings.push(c);save();toast("Copy created as paused");go("edit-"+c.id)},
 del:d=>modal(`<h3>Delete this listing?</h3><p>This can’t be undone. Use “Sold” or “Pause” if you may want it back.</p><div class="rowb"><button class="cta" data-act="delyes" data-id="${d.id}">Delete listing</button><button class="cta o" data-act="close">Keep</button></div>`),
 delyes:d=>{DB.listings=DB.listings.filter(x=>!(x.id===+d.id&&x.owner===DB.session.me));DB.convs=DB.convs.filter(c=>c.lid!==+d.id);save();closeM();toast("Listing deleted");render()},
 sim:d=>{const u=me();if(d.v==="5"){u.paid=0;u.trialEnds=Date.now()+5*DAY}else if(d.v==="x"){u.paid=0;u.trialEnds=Date.now()-1}else u.paid=1;save();render()},
 admin:()=>{me().admin=1;save();go("admin")},
 rres:d=>{DB.reports.find(r=>r.id===+d.id).status="resolved";sb.from("reports").update({status:"resolved"}).eq("id",+d.id).then(()=>{});save();render()},
 rrem:d=>{const r=DB.reports.find(x=>x.id===+d.id),l=byId(+String(r.target).replace(/\D/g,""));if(l){if(l.owner)l.status="removed";else DB.hidden.push(l.id)}r.status="resolved";save();toast("Listing removed");render()},
 payok:d=>{const u=uid(+d.id);u.paid=1;u.pending=0;sb.from("profiles").update({paid:true,pending_since:null}).eq("id",u.uuid).then(()=>{});save();toast("Pro activated");render()},paybad:d=>{const u=uid(+d.id);u.pending=0;sb.from("profiles").update({pending_since:null}).eq("id",u.uuid).then(()=>{});save();render()},
 tres:d=>{DB.tickets.find(t=>t.id===+d.id).status="done";sb.from("tickets").update({status:"done"}).eq("id",+d.id).then(()=>{});save();render()},
 ban:d=>{const u=uid(+d.id);u.banned=!u.banned;sb.from("profiles").update({banned:u.banned}).eq("id",u.uuid).then(()=>{});if(u.banned)DB.listings.filter(l=>l.owner===u.id).forEach(l=>l.status="paused");save();render()},
 backup:()=>modal(`<h3>Backup and restore</h3><p>Copy this text to keep a backup. To restore, paste a backup and tap Restore. Restoring replaces everything in this browser.</p><textarea id="bk" spellcheck="false">${esc(JSON.stringify(DB))}</textarea><div class="rowb"><button class="cta" data-act="bkcopy">Copy backup</button><button class="cta o" data-act="bkrestore">Restore from text</button></div>`),
 bkcopy:()=>copy($("#bk").value,"Backup copied"),
 bkrestore:()=>{try{const o=JSON.parse($("#bk").value);if(!o||o.v!==2||!Array.isArray(o.users))throw 0;DB=o;save();closeM();toast("Backup restored");go("home")}catch(e){toast("That isn’t a valid Takas backup")}},
 delacc:()=>modal(`<h3>Delete your account?</h3><p>Your listings, chats and reviews are removed. This can’t be undone.</p><form class="fm" id="delf"><label>Confirm with your password<input name="p" type="password" required autocomplete="current-password"></label><button class="cta">Delete my account</button></form>`),
 lang:()=>{localStorage.setItem("takasLang",window.LANG==="tr"?"en":"tr");location.reload()}
};
document.addEventListener("click",e=>{const t=e.target.closest("[data-save],[data-go],[data-set],[data-tog],[data-act],[data-rail],[data-gi],[data-gnav],[data-rm],[data-cover],[data-qr],[data-q],[data-qc],[data-qi],[data-info],.cv[data-go],.mo");if(!t)return;const d=t.dataset;
 if(t.id==="mo"){if(e.target===t)closeM();return}
 if(d.q!==undefined){runSearch(d.q);return}
 if(d.qc){Object.assign(S,{q:"",cat:d.qc,sub:"",cond:"",deal:0,st:0,pro:0,min:"",max:"",tab:CATS.item.includes(d.qc)?"item":"service",lim:12});$("#sug").hidden=true;go("results");return}
 if(d.qi){$("#sug").hidden=true;go("item-"+d.qi);return}
 if(d.save){e.preventDefault();const id=+d.save,k=DB.session.me||"g",s=DB.saved[k]||[];DB.saved[k]=s.includes(id)?s.filter(x=>x!==id):[...s,id];save();toast(saved(id)?"Saved":"Removed from saved");render();return}
 if(d.info){e.preventDefault();A.lang();return}
 if(d.rail){const r=document.getElementById(d.rail);r.scrollBy({left:d.d*r.clientWidth*.8});return}
 if(d.gnav){const n=imgs(byId(+location.hash.slice(6))).length;S.gi=(S.gi+ +d.gnav+n)%n;render();return}
 if(d.gi!==undefined){S.gi=+d.gi;render();return}
 if(d.rm!==undefined){ph.splice(+d.rm,1);drawPh();return}
 if(d.cover!==undefined){const i=+d.cover;ph.unshift(ph.splice(i,1)[0]);drawPh();return}
 if(d.qr){const i=$("#mi");i.value=d.qr;$("#msgf").requestSubmit();return}
 if(d.tog){S[d.tog]=S[d.tog]?0:1;S.lim=12;render();return}
 if(d.set){const v=d.set==="deal"||d.set==="st"||d.set==="pro"?+d.v:d.v;S[d.set]=v;S.lim=12;if(d.set==="tab"){S.cat=S.sub="";if(v==="service")S.cond=""}if(d.set==="cat")S.sub="";if(d.set==="hub"){UI.hub=v;saveUI()}render();return}
 if(d.go){closeM();if("tab"in d||"cat"in d||"deal"in d||"st"in d||"hub"in d){resetF();S.tab="all";if(d.tab)S.tab=d.tab;if(d.cat)S.cat=d.cat;if(d.sub)S.sub=d.sub;if(d.deal)S.deal=1;if(d.st)S.st=1;if(d.hub){S.hub=d.hub;UI.hub=d.hub;saveUI()}}go(d.go);return}
 if(d.act){const f=A[d.act];if(f)f(d)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeM();$("#sug").hidden=true}
 if(e.target.matches&&e.target.matches(".cv[data-go]")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.target.click()}
 if(/^#item-/.test(location.hash)&&!e.target.matches("input,textarea,select")&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){const b=document.querySelector(`.gn.${e.key==="ArrowLeft"?"l":"r"}`);if(b)b.click()}});
document.addEventListener("toggle",e=>{if(e.target.matches&&e.target.matches(".fdet"))S.fopen=e.target.open},true);
document.addEventListener("input",e=>{const t=e.target;if(t.id==="q")suggest();if(t.id==="dsc")dcount();
 const f=t.form;if(f&&f.id==="sellf"&&!f.dataset.edit){const v=Object.fromEntries(new FormData(f));DB.draft={type:v.ty,title:v.t,cat:v.c,sub:v.sc,cond:v.cd,price:v.pr===""?null:v.pr,cur:v.cu,per:v.per,hub:v.h,desc:v.d,wa:v.w,deal:!!v.deal};save()}});
document.addEventListener("focusin",e=>{if(e.target.id==="q")suggest()});
document.addEventListener("mousedown",e=>{if(!e.target.closest(".sb"))$("#sug").hidden=true;else if(e.target.closest("#sug"))e.preventDefault()});
document.addEventListener("change",async e=>{const t=e.target;if(t.id==="ty"||t.id==="ct")fillCat(t.id==="ct");
 if(t.id==="pf"){for(const f of[...t.files].slice(0,5-ph.length)){const s=await shrink(f);if(s)ph.push(s)}t.value="";drawPh()}
 if(t.id==="hub"){S.hub=t.value;UI.hub=S.hub;saveUI();render()}
 if(t.id==="pmin"||t.id==="pmax"){S[t.id==="pmin"?"min":"max"]=t.value.trim().replace(",",".");if(S[t.id==="pmin"?"min":"max"]!==""&&isNaN(+S[t.id==="pmin"?"min":"max"])){S[t.id==="pmin"?"min":"max"]="";toast("Enter a number")}S.lim=12;render()}
 if(t.id==="cmpc"){S.cmp=t.value;render()}
 if(t.dataset.pref){const u=me();u.prefs[t.dataset.pref]=t.checked?1:0;save();toast("Saved")}});
window.addEventListener("hashchange",()=>{S.gi=0;render();scrollTo(0,0)});

/* ---------- forms ---------- */
document.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),u=me();
 if(f.id==="sf")runSearch($("#q").value);
 else if(f.id==="newsf"){const em=v.e.trim().toLowerCase();if(DB.subs.some(s=>s.email===em))toast("You’re already on the list");else{DB.subs.push({email:em,ts:Date.now()});save();toast("You’re on the list")}f.reset()}
 else if(f.id==="af"){const em=(v.e||"").trim().toLowerCase();
  if(S.acct==="signup"){if(!v.t)return toast("Please accept the terms");const r=await sb.auth.signUp({email:em,password:v.p,options:{data:{name:v.n.trim()}}});if(r.error)return toast(r.error.message);if(!r.data.session)return toast("Check your email and click the confirmation link, then log in");await cloudBoot();toast("Welcome! Your 30-day Pro trial has started")}
  else{const r=await sb.auth.signInWithPassword({email:em,password:v.p});if(r.error){const m=r.error.message||"";return toast(/confirm/i.test(m)?"Please confirm your email first: check your inbox (and spam) for the link":/invalid login/i.test(m)?"Wrong email or password, or this account does not exist yet":m)}await cloudBoot();if(!DB.session.me)return;toast("Welcome back")}
  const k=DB.saved.g||[];if(k.length){const m=DB.saved[DB.session.me]||[];DB.saved[DB.session.me]=[...new Set([...m,...k])];delete DB.saved.g}
  const n=DB.session.next||"dashboard";DB.session.next=null;save();go(n)}
 else if(f.id==="fpf"){const r=await sb.auth.resetPasswordForEmail(v.e.trim(),{redirectTo:location.origin+location.pathname});if(r.error)return toast(r.error.message);closeM();toast("If that email has an account, a reset link is on its way")}
 else if(f.id==="sellf"){const edit=f.dataset.edit?mineL(+f.dataset.edit):null,t=edit?edit.type:v.ty;
  if(!edit&&!room(t,0))return limitM();
  const pr=v.pr.trim()===""?null:+v.pr.trim().replace(",",".");if(pr!==null&&(isNaN(pr)||pr<0))return toast("Enter a valid price");
  const w=v.w.trim();if(w&&w.replace(/\D/g,"").length<8)return toast("Enter a full WhatsApp number with country code");
  const sub=t==="item"?v.sc||(v.c==="Electronics"?(/charger|cable|case|earbud|headphone|airpod|mouse|keyboard|power ?bank|adapter|sleeve|protector|speaker/i.test(v.t)?"Accessories":/laptop|macbook|notebook/i.test(v.t)?"Laptops":/phone|galaxy|pixel|xiaomi/i.test(v.t)?"Smartphones":""):""):"";
  const base={cat:v.c,sub,title:v.t.trim(),cond:t==="item"?v.cd:"",price:pr,cur:v.cu,per:t==="service"?v.per:"",hub:v.h,desc:v.d.trim(),wa:w,deal:!!v.deal,st:!!u.edu,photos:ph.slice()};
  if(edit){toast("Saving…");const av=v.av||edit.status;if(av==="active"&&edit.status!=="active"&&!room(edit.type,edit.id))return limitM();Object.assign(edit,base);if(av==="sold"||av==="oos"){edit.status="sold";edit.soldAs=av}else{edit.status=av;delete edit.soldAs}save();await syncL();toast("Changes saved");go("item-"+edit.id)}
  else{const l={id:DB.seq.listing++,type:t,...base,status:"active",bumped:Date.now(),created:Date.now(),views:0,owner:u.id,joined:mon(u.created)};DB.listings.push(l);ph.length=0;DB.draft=null;save();toast("Publishing…");await syncL();toast("Your listing is live");go("item-"+l.id)}}
 else if(f.id==="msgf"){const c=DB.convs.find(x=>x.id===+f.dataset.id),t=v.m.trim();if(!t)return;const r=await sb.from("messages").insert({conversation_id:c.id,sender:u.uuid,body:t});if(r.error)return toast("Could not send: "+r.error.message);c.msgs.push({f:DB.session.me,t,ts:Date.now()});c.read[DB.session.me]=Date.now();render();const i=$("#mi");if(i)i.focus()}
 else if(f.id==="ofr"){const a=+String(v.a).replace(",",".");if(isNaN(a)||a<=0)return toast("Enter a valid offer");const l=byId(+f.dataset.id);closeM();startChat(l.id,`Hi, would you accept ${SYM[l.cur]}${a.toLocaleString("en-GB")} for “${l.title}”?`)}
 else if(f.id==="rpf"){DB.reports.push({id:DB.seq.report++,kind:v.k==="listing"||/^#\d+$/.test(v.t)?"listing":"general",target:v.t,reason:v.r,details:v.d,by:DB.session.me,ts:Date.now(),status:"open"});sb.from("reports").insert({reporter:u?u.uuid:null,listing_id:/^#?\d+$/.test(v.t||"")?+v.t.replace(/\D/g,""):null,reason:v.r,details:(v.t?"["+v.t+"] ":"")+(v.d||"")}).then(()=>{});save();closeM();toast("Thanks. We’ll review your report.");if(location.hash==="#page-report")f.reset()}
 else if(f.id==="cf"){DB.tickets.push({id:DB.seq.ticket++,name:v.n,email:v.e,text:v.m,ts:Date.now(),status:"open"});sb.from("tickets").insert({name:v.n,email:v.e,body:v.m}).then(()=>{});save();f.reset();toast("Message sent. We reply within a day.")}
 else if(f.id==="rvf"){const k=f.dataset.k;{const su=uid(+k.slice(1));if(!su)return toast("This seller was not found.");const rr=await sb.from("reviews").upsert({seller:su.uuid,reviewer:u.uuid,stars:+v.s,body:v.t.trim()},{onConflict:"seller,reviewer"});if(rr.error)return toast("Could not post: "+rr.error.message)}const old=DB.reviews.find(r=>r.seller===k&&r.by===u.id);if(old){old.stars=+v.s;old.text=v.t.trim();old.ts=Date.now()}else DB.reviews.push({id:DB.seq.review++,seller:k,by:u.id,name:u.name.split(" ")[0],stars:+v.s,text:v.t.trim(),ts:Date.now()});save();closeM();toast("Review posted");render()}
 else if(f.id==="pf1"){const se=v.se.trim().toLowerCase();if(se&&!/\.edu\.tr$/.test(se))return toast("Student email must end in .edu.tr");Object.assign(u,{name:v.n.trim(),phone:v.ph.trim(),hub:v.h,bio:v.b.trim(),studentEmail:se,edu:!!se});await sb.from("profiles").update({name:u.name,hub:u.hub,bio:u.bio,edu:u.edu}).eq("id",u.uuid);await sb.auth.updateUser({data:{phone:u.phone,name:u.name}});save();toast("Profile saved");render()}
 else if(f.id==="pf2"){const r0=await sb.auth.signInWithPassword({email:u.email,password:v.o});if(r0.error)return toast("Current password is wrong");const r=await sb.auth.updateUser({password:v.p});if(r.error)return toast(r.error.message);f.reset();toast("Password updated")}
 else if(f.id==="delf"){const r0=await sb.auth.signInWithPassword({email:u.email,password:v.p});if(r0.error)return toast("Password is wrong");const id=u.id,ids=DB.listings.filter(l=>l.owner===id).map(l=>l.id);DB.listings=DB.listings.filter(l=>l.owner!==id);DB.convs=DB.convs.filter(c=>c.buyer!==id&&!ids.includes(c.lid));DB.reviews=DB.reviews.filter(r=>r.by!==id&&r.seller!=="u"+id);delete DB.saved[id];delete DB.searches[id];await sb.from("profiles").update({name:"",bio:""}).eq("id",u.uuid);DB.users=DB.users.filter(x=>x.id!==id);save();await syncL();await sb.auth.signOut();DB.session.me=null;closeM();toast("Account deleted");go("home")}});

/* ---------- boot ---------- */
$("#ann").textContent=ANN[0];setInterval(()=>{if(!document.hidden)A.ann({d:1})},7000);cloudBoot().finally(render);

A.allcats=()=>modal(`<h3>All categories</h3><p><b>Items</b></p><div class="rowb">${CATS.item.map(c=>`<button class="ch" data-go="results" data-tab="item" data-cat="${c}">${c}</button>`).join("")}</div><p style="margin-top:18px"><b>Services</b></p><div class="rowb">${CATS.service.map(c=>`<button class="ch" data-go="results" data-tab="service" data-cat="${c}">${c}</button>`).join("")}</div>`);
