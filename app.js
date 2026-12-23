const P=[
{n:"Okawari Tee",t:"tee",p:27,c:["#ffffff","#1f4d36","#d9b44a"]},
{n:"Yofukashi Hoodie",t:"hoodie",p:67,c:["#8fa68b","#ece6d8","#2b2b2b"]},
{n:"Sanpo Pants",t:"pants",p:57,c:["#4d5b3c","#c8b594","#2b2b2b"]},
{n:"Night Bus Tee + CD",t:"tee",f:"nightbus",p:47,c:["#2b2b2b","#ffffff"],cd:{title:"Night Bus",name:"Ukiyo-e Alley",track:"audio/ukiyo_e_alley"}},
{n:"Loud Lunch Tee + CD",t:"tee",f:"overdrive",p:47,c:["#c6f432","#ffffff"],cd:{title:"Loud Lunch",name:"Grape Tea Camera",track:"audio/grape_tea_camera"}}];
P.push(
{n:"Shuden Tee",t:"tee",p:37,c:["#111111","#ffffff"],k:"終電"},
{n:"Static Tee",t:"tee",p:37,c:["#ffffff","#1f4d36"],k:"雑音"},
{n:"Yakin Tee",t:"tee",p:37,c:["#1f4d36","#111111"],k:"夜勤"},
{n:"Side B Tee",t:"tee",p:37,c:["#c6f432","#ffffff"],k:"裏面"},
{n:"Signal Tee",t:"tee",p:37,c:["#d8432f","#111111"],k:"信号"},
{n:"Okujo Hoodie",t:"hoodie",p:67,c:["#111111","#1f4d36"],k:"屋上"},
{n:"Feedback Hoodie",t:"hoodie",p:77,c:["#c6f432","#8a8f8a"],k:"残響"},
{n:"Crosswalk Pants",t:"pants",p:57,c:["#111111","#8a8f8a"],k:""},
{n:"Platform Cargo",t:"pants",p:67,c:["#4d5b3c","#c8b594"],k:""});
P.push(
{n:"Last Train Long Sleeve",t:"long",p:47,c:["#111111","#ece6d8"],k:"終点"},
{n:"Neon Sign Long Sleeve",t:"long",p:47,c:["#1f4d36","#c6f432"],k:"看板"},
{n:"Konbini Crew",t:"crew",p:57,c:["#ece6d8","#1f4d36"],k:"深夜"},
{n:"Rain Delay Crew",t:"crew",p:57,c:["#8a8f8a","#111111"],k:"雨天"},
{n:"Melon Soda Tee",t:"tee",p:37,c:["#9fd8a4","#ffffff"],k:"炭酸"},
{n:"Vending Tee",t:"tee",p:37,c:["#d8432f","#ece6d8"],k:"自販"},
{n:"Karaoke Hoodie",t:"hoodie",p:67,c:["#d9b44a","#111111"],k:"熱唱"},
{n:"Matsuri Shorts",t:"shorts",p:37,c:["#1f4d36","#d8432f"],k:""},
{n:"Rooftop Shorts",t:"shorts",p:37,c:["#c8b594","#2b2b2b"],k:""},
{n:"Night Shift Pants",t:"pants",p:57,c:["#2b2b2b","#4d5b3c"],k:""});
P.push(
{n:"Finesse Tee + CD",t:"tee",p:47,c:["#ece6d8","#111111"],k:"",d:["#e4572e","#3a120a"],cd:{title:"Finesse",name:"Finesse",track:"audio/finesse"}},
{n:"Golden Hoodie + CD",t:"hoodie",p:77,c:["#d9b44a","#111111"],k:"",d:["#ffd23f","#5a3d00"],cd:{title:"Golden",name:"Silence is Golden",track:"audio/silence_is_golden"}},
{n:"Decide Long Sleeve + CD",t:"long",p:57,c:["#111111","#ffffff"],k:"",d:["#ff4fa3","#2a0a3a"],cd:{title:"Time to Decide",name:"Time to Decide",track:"audio/time_to_decide"}},
{n:"Lunar Water Pants + CD",t:"pants",p:67,c:["#8a8f8a","#111111"],k:"",d:["#7fe0e8","#06303a"],cd:{title:"Lunar Water",name:"Ordinary Benefits",track:"audio/lunar_water"}},
{n:"Abyss Crew + CD",t:"crew",p:67,c:["#1f4d36","#111111"],k:"",d:["#c6f432","#0d2418"],cd:{title:"Radiant Abyss",name:"Rain of Conflict",track:"audio/radiant_abyss"}});
// staff edits from the database (loaded by /api/catalog before this file)
P.forEach(p=>p.key=p.n);
for(const r of window.CATALOG||[]){const p=P[r.id]||(P[r.id]={n:"Item",key:"",t:"tee",p:0,c:["#8a8f8a"]});Object.assign(p,r.data,{gone:r.removed,img:r.photo?`/api/catalog?img=${r.id}&v=${r.photo}`:""})}
const LIVE=()=>P.map((p,i)=>i).filter(i=>!P[i].gone);
const item=i=>P[i]||{n:"Item",key:"",t:"tee",p:0,c:["#8a8f8a"]};
const T=(s,y,z=22,x=100,sp=0)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Dela Gothic One,sans-serif" font-size="${z}" letter-spacing="${sp}" stroke="none">${s}</text>`;
const ring=(r,w=2,y=105)=>`<circle cx="100" cy="${y}" r="${r}" fill="none" stroke-width="${w}"/>`;
const sh=d=>`<path d="${d}" fill="#000" opacity=".16" stroke="none"/>`, ln=d=>`<path d="${d}" fill="none" opacity=".55" stroke-width="1.2"/>`;
// back prints: X is the accent colour
const BACK={
"Okawari Tee":X=>`<path d="M68 100h64q-4 34-32 34t-32-34z" fill="${X}" stroke="none"/>`+ln("M82 92q-8-10 0-18M100 92q-8-10 0-18M118 92q-8-10 0-18")+T("おかわり",152,13),
"Night Bus Tee + CD":X=>`<rect x="72" y="72" width="56" height="62" rx="12" fill="${X}" stroke="none"/><path d="M80 82h40v22H80z"/><circle cx="84" cy="120" r="4"/><circle cx="116" cy="120" r="4"/>`+T("NIGHT BUS",150,12),
"Loud Lunch Tee + CD":X=>ring(36,9).replace("fill",`stroke="${X}" fill`)+T("LOUD",102,19)+T("LUNCH",122,19),
"Shuden Tee":X=>T("終",100,40)+T("電",142,40)+`<path d="M66 70v80M134 70v80" stroke="${X}" stroke-width="5"/>`,
"Static Tee":X=>Array.from({length:11},(_,i)=>`<path d="M${70+i*7%13} ${74+i*7}h${56-i*5%23}" stroke-width="4" ${i%4?"":`stroke="${X}"`}/>`).join(""),
"Yakin Tee":X=>`<path d="M72 76h56v42H72z" fill="none" stroke="${X}" stroke-width="3"/><path d="M100 76v42M72 97h56" stroke="${X}"/>`+T("夜勤",136,18)+T("10PM TO 6AM",146,10),
"Side B Tee":X=>ring(34)+ring(27,1)+ring(20,1)+`<circle cx="100" cy="105" r="6" fill="none"/>`+T("SIDE B",157,13,100,3),
"Signal Tee":X=>[76,105,134].map((y,i)=>`<circle cx="100" cy="${y}" r="12" fill="${i==1?X:"none"}"/>`).join(""),
"Yofukashi Hoodie":X=>`<path d="M108 80a28 28 0 1 0 22 44a32 32 0 0 1-22-44z" fill="${X}" stroke="none"/>`+T("よふかし",156,13),
"Okujo Hoodie":X=>`<path d="M66 140v-30h14V90h16v24h10V76h18v38h10v-14h10v40z" fill="${X}" stroke="none"/>`+T("OKUJO",156,15,100,3),
"Feedback Hoodie":X=>[8,18,34,52,24,44,14,30,10].map((h,i)=>`<path d="M${68+i*8} ${112-h/2}v${h}" stroke-width="4" ${i%3?"":`stroke="${X}"`}/>`).join("")+T("残響",160,14)};
const BODY={
tee:'M72 34L34 52 18 92l26 10 12-22-2 92q46 8 92 0l-2-92 12 22 26-10-16-40-38-18q-28 14-56 0z',
hoodie:'M74 42L44 56 26 100 16 164l24 6 18-62-2 66q44 7 88 0l-2-66 18 62 24-6-10-64-18-44-30-14q-26 10-52 0z',
pants:'M62 24h76l6 30 14 122-40 4-18-100-18 100-40-4 14-122z',
long:'M72 34L46 46 32 90 18 162l23 5 19-64v71q40 8 80 0v-71l19 64 23-5-14-72-14-44-26-12q-28 14-56 0z',
crew:'M72 34L44 48 28 92 18 156l25 6 17-58v68q40 7 80 0v-68l17 58 25-6-10-64-16-44-26-14q-28 14-56 0z',
shorts:'M60 46h80l6 24 12 76-48 6-10-58-10 58-48-6 12-76z'};
let uid=0;
const stitch=d=>`<path d="${d}" fill="none" opacity=".45" stroke-width=".9" stroke-dasharray="2.5 2.5"/>`;
const MARK=(n,y,X)=>({"Okawari Tee":`<path d="M115 ${70+y}h18q-1 9-9 9t-9-9z" fill="${X}"/>`,"Night Bus Tee + CD":`<rect x="115" y="${66+y}" width="18" height="11" rx="3" fill="none"/>`,"Loud Lunch Tee + CD":`<path d="M115 ${76+y}l5-10 4 7 4-9 5 12" fill="none" stroke="${X}" stroke-width="2"/>`,"Shuden Tee":`<path d="M114 ${74+y}h20" stroke="${X}" stroke-width="3"/>`,"Side B Tee":T("B",78+y,13,124)}[n]||"");
const art=(p,c=p.c[0],back=false)=>{
 if(p.img)return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.n}"><image href="${p.img}" width="200" height="200" preserveAspectRatio="xMidYMid slice"/></svg>`;
 const n=parseInt(c.slice(1),16),light=(n>>16)*.3+(n>>8&255)*.6+(n&255)*.1>140,ink=light?"#14241b":"#f4f1e8",X=c=="#d8432f"?"#f0c94a":"#e4572e",t=p.t;
 const g="g"+ ++uid,bottom=t=="pants"||t=="shorts";
 let d=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".16"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient></defs><path d="${BODY[t]}" fill="${c}" stroke="#0e2015" stroke-width="2"/><path d="${BODY[t]}" fill="url(#${g})" stroke="none"/>`;
 if(t=="long"||t=="crew")d+=sh("M60 100q8 36 0 70l12 3q6-38-12-73zM140 100q-8 36 0 70l-12 3q-6-38 12-73z")+ln("M60 104l4-50M140 104l-4-50M22 148l23 6M178 148l-23 6M61 163q39 7 78 0")+stitch("M61 169q39 7 78 0")+`<path d="M72 34q28 ${back?14:32} 56 0" fill="none" stroke="#000" opacity=".3" stroke-width="6"/>`;
 if(t=="shorts")d+=sh("M60 62l-8 76 14 2 10-74zM140 62l8 76-14 2-10-74z")+ln("M59 58h82M100 58v34M68 58q0 20-18 24M132 58q0 20 18 24")+stitch("M45 139l45 6M155 139l-45 6")+`<path d="M95 52q-3 14-7 22M105 52q3 14 7 22" fill="none" stroke="${ink}" stroke-width="2"/>`;
 if(p.key=="Matsuri Shorts"||p.key=="Night Shift Pants")d+=`<path d="${t=="shorts"?"M63 62L52 140M137 62l11 78":"M63 46L52 172M137 46l11 126"}" fill="none" stroke="${ink}" stroke-width="4"/>`;
 if(t=="tee")d+=stitch("M55 171q45 8 90 0M22 83l26 11M178 83l-26 11")+sh("M54 80q12 40 0 92l14 3q8-50-14-95zM146 80q-10 30 4 92l-16 3q-12-55 12-95z")+ln("M56 80L60 52M144 80l-4-28M23 87l25 10M177 87l-25 10M55 166q45 8 90 0")+`<path d="M72 34q28 ${back?14:34} 56 0" fill="none" stroke="#000" opacity=".3" stroke-width="6"/>`;
 if(t=="hoodie")d+=sh("M58 108l4 66 14 2q-6-40-18-68zM142 108l-4 66-18 2q6-45 22-68z")+ln("M58 108l4-44M142 108l-4-44M17 155l25 7M183 155l-25 7M56 163q44 7 88 0")+(back?`<path d="M74 42q-4 46 26 52q30-6 26-52q-26 10-52 0z" fill="${c}" stroke="#0e2015" stroke-width="2"/>`+sh("M100 52v42q-30-6-26-52z"):`<path d="M74 42q2-30 26-30t26 30q-10 30-26 34q-16-4-26-34z" fill="${c}" stroke="#0e2015" stroke-width="2"/>`+sh("M82 40q4-18 18-18t18 18q-8 20-18 24q-10-4-18-24z")+`<path d="M70 130h60l12 32H58z" fill="#000" fill-opacity=".08" stroke="#0e2015"/><path d="M90 72v34M110 72v34" stroke="${ink}" stroke-width="2.5"/>`);
 if(t=="pants")d+=sh("M62 54l-8 110 16 2 14-110zM138 54l8 110-16 2-14-110z")+ln("M60 36h80M100 36v44M66 36q0 24-20 28M134 36q0 24 20 28M45 166l39 4M155 166l-39 4")+(p.key=="Platform Cargo"?`<path d="M50 96h26l-4 34H46zM150 96h-26l4 34h26z" fill="${c}" stroke="#0e2015"/>`+ln("M49 105h26M151 105h-26"):p.key=="Crosswalk Pants"?[96,110,124,138].map(y=>`<path d="M${62-(y-96)/9} ${y}h18" stroke="${ink}" stroke-width="6"/>`).join(""):"");
 if(!bottom){const y=t=="hoodie"?12:0;
  if(back){const f=BACK[p.key]||p.k&&(X=>`<rect x="70" y="72" width="60" height="70" rx="${p.key.length%2?30:4}" fill="none" stroke="${X}" stroke-width="4"/>`+T(p.k[0],104,28)+T(p.k[1]||"",134,28));if(f)d+=`<g fill="${ink}" stroke="${ink}" transform="translate(${t=="hoodie"?"15 30) scale(.85":"0 0"})">${f(X)}</g>`}
  else d+=`<g fill="${ink}">${p.key=="Static Tee"||p.key=="Signal Tee"?"":MARK(p.key,y,X)+T(p.n.split(" ")[0].toUpperCase(),86+y,7,124)}</g>`}
 d=`<ellipse cx="100" cy="${t=="shorts"?158:186}" rx="${bottom?54:62}" ry="6" fill="#0e2015" opacity=".12" stroke="none"/>`+d;
 return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.n}, ${back?"back":"front"}" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`};
const disc=p=>`<span class="disc" style="--a:${p.d?p.d[0]:p.f=="nightbus"?"#5b6cff":"#ff5a36"};--b:${p.d?p.d[1]:p.f=="nightbus"?"#101338":"#ffd23f"}"></span>`;
// Photo in images/ (tee.jpg, hoodie.jpg, pants.jpg) replaces the drawing
const pic=p=>`<div class="pic">${art(p)}<img src="images/${(p.key||p.n).toLowerCase().replace(/[^a-z0-9]+/g,"-")}.jpg" alt="${p.n}" hidden onload="this.hidden=false;this.previousElementSibling.remove()">${p.cd?disc(p):""}</div>`;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const SIZES=["S","M","L","XL"],STATUS=["Received","Packed","Shipped","Delivered"];
let stock=[],lowMap={},gen=0;
const out=(i,s)=>!!item(i).gone||stock.includes(i+s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let cart=[];try{cart=JSON.parse(localStorage.getItem("manpuku2"))||[]}catch(e){}
cart=cart.filter(x=>P[x.i]);
let cap={},placedView=false,luckyOpen=false,luckyRefresh=null;
const capOf=(i,s)=>item(i).gone?0:Math.min(10,cap[i+s]??10);
const held=(i,s)=>cart.filter(x=>x.i==i&&x.size==s).reduce((a,x)=>a+(x.qty||1),0);
const toastEl=document.createElement("p");toastEl.className="toast";toastEl.setAttribute("role","status");
let toastT;const toast=(m,act)=>{toastEl.textContent=m;if(act){const b=document.createElement("button");b.textContent=act.label;b.onclick=()=>{toastEl.classList.remove("show");act.fn()};toastEl.append(b)}toastEl.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove("show"),act?7000:3400)};
const limitMsg=(i,s)=>{const c=capOf(i,s),h=held(i,s);return c<10?(c?`Only ${c} left in size ${s}${h?`, and ${h==1?"1 is":h+" are"} already in your cart`:""}.`:`Size ${s} just sold out.`):"You can order up to 10 of one size at a time."};
function add(i,color,size){
 if(held(i,size)>=capOf(i,size)){toast(limitMsg(i,size));return false}
 const x=cart.find(x=>x.i==i&&x.color==color&&x.size==size);x?x.qty=(x.qty||1)+1:cart.push({i,color,size,qty:1});save();return true}
function save(){try{localStorage.setItem("manpuku2",JSON.stringify(cart))}catch(e){}$("#count").textContent=cart.reduce((s,x)=>s+(x.qty||1),0)}
// after fresh stock numbers arrive: trim anything the shelf can't cover
function fitCart(){const seen={};let changed=false;
 cart=cart.filter(x=>{const k=x.i+x.size,c=capOf(x.i,x.size);if(!c)return true;const q=x.qty||1,take=Math.min(q,c-(seen[k]||0));if(take<q)changed=true;if(take<=0)return false;x.qty=take;seen[k]=(seen[k]||0)+take;return true});
 if(changed){save();toast("We adjusted your cart to what’s in stock.")}}
function setSize(n,s){const x=cart[n];if(!x)return;const old=x.size;x.size=s;const room=capOf(x.i,s)-(held(x.i,s)-(x.qty||1));
 if(room<=0){x.size=old;toast(limitMsg(x.i,s))}else if(room<(x.qty||1)){x.qty=room;toast(`Only ${room} left in size ${s}.`)}save();draw()}
function stepQty(n,d){const x=cart[n];if(d>0&&held(x.i,x.size)>=capOf(x.i,x.size)){toast(limitMsg(x.i,x.size));return}x.qty=Math.max(1,(x.qty||1)+d);save();draw()}
const row=(p)=>`<div class="row"><span>${p.n}</span><span>$${p.p}</span></div>`;
const card=(p,i)=>p.gone?"":`<a href="/product?id=${i}">${pic(p)}${row(p)}</a>`;
const cdVars=p=>`--a:${p.d?p.d[0]:p.f=="nightbus"?"#5b6cff":"#ff5a36"};--b:${p.d?p.d[1]:p.f=="nightbus"?"#101338":"#ffd23f"}`;

/* ---------- a proper confirm box (used instead of the browser's confirm()) ---------- */
const dlg=document.createElement("dialog");dlg.className="confirm";dlg.setAttribute("aria-labelledby","dlgt");
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close("no")});
function ask({title,text,yes="Confirm",check}){return new Promise(res=>{
 dlg.innerHTML=`<form method="dialog"><h2 id="dlgt">${title}</h2><p>${text}</p>${check?`<label class="chk"><input type="checkbox" id="dlgchk" checked><span>${check}</span></label>`:""}<div class="dlgact"><button value="no" class="ghostbtn">Cancel</button><button value="yes" class="danger">${yes}</button></div></form>`;
 dlg.returnValue="";dlg.onclose=()=>res({ok:dlg.returnValue==="yes",check:!!(dlg.querySelector("#dlgchk")||{}).checked});
 dlg.showModal();dlg.querySelector(".ghostbtn").focus()})}

/* ---------- music: one player that outlives page changes ---------- */
const AU=new Audio();AU.preload="none";
const CDS=LIVE().filter(i=>P[i].cd);
let cur=null,vols={},pos={},durs={},seek=0;
try{vols=JSON.parse(localStorage.getItem("volumes"))||{}}catch(e){}
const lvl=i=>vols[i]??40;
// squared so the low end of the slider has room
const applyVol=()=>{AU.volume=(lvl(cur===null?CDS[0]:cur)/100)**2};
const setVol=(i,v)=>{vols[i]=v;try{localStorage.setItem("volumes",JSON.stringify(vols))}catch(e){}if(i===cur)applyVol();$$(".vol").forEach(b=>{if(+b.dataset.for===i)b.querySelector("input").value=v})};
applyVol();
// iOS ignores volume set from a page, so no slider there
const canVolume=(()=>{const a=new Audio();a.volume=.5;return a.volume===.5})()&&!/iP(hone|ad|od)/.test(navigator.userAgent);
const volHTML=i=>canVolume?`<div class="vol" data-for="${i}"><button type="button" class="volbtn" aria-label="Volume" aria-expanded="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9q2 3 0 6M19 6q4 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><span class="volpop"><input type="range" min="0" max="100" value="${lvl(i)}" aria-label="Volume level"></span></div>`:"";
// hover or keyboard focus opens the volume on a computer; a tap toggles it on touch screens
document.addEventListener("click",e=>{const v=e.target.closest(".vol"),hit=e.target.closest(".volbtn");$$(".vol").forEach(x=>{const open=x===v&&(hit?!x.classList.contains("open"):true);x.classList.toggle("open",open);x.firstChild.setAttribute("aria-expanded",open)})});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const v=document.activeElement.closest(".vol");$$(".vol.open").forEach(x=>x.classList.remove("open"));if(v)document.activeElement.blur()}});
const fmt=s=>isFinite(s)?Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"0:00";
const ICON={prev:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor"/></svg>',next:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor"/></svg>'};
const skipBtns=(i)=>[`<button class="skipbtn" data-skip="-1"${i===undefined?"":` data-from="${i}"`} aria-label="Previous track">${ICON.prev}</button>`,`<button class="skipbtn" data-skip="1"${i===undefined?"":` data-from="${i}"`} aria-label="Next track">${ICON.next}</button>`];
function play(i,keep){
 if(cur===i){if(keep)AU.play().catch(()=>{});else AU.paused?AU.play():AU.pause();return}
 if(cur!==null){pos[cur]=AU.currentTime;durs[cur]=AU.duration||durs[cur]}
 cur=i;seek=pos[i]||0;AU.src=P[i].cd.track+".mp3";applyVol();AU.play().catch(()=>{});sync()}
function stepTrack(from,dir){
 if(dir<0&&from===cur&&AU.currentTime>3){AU.currentTime=0;return}
 const k=CDS.indexOf(from);if(k<0)return;play(CDS[(k+dir+CDS.length)%CDS.length],true)}
const bar=document.createElement("aside");bar.className="player-bar";bar.hidden=true;bar.setAttribute("aria-label","Music player");
bar.innerHTML=`<span class="cdbig"></span><div class="now"><b></b><small></small></div><div class="ctl">${skipBtns()[0]}<button class="pp" data-label="Play">Play</button>${skipBtns()[1]}</div>${volHTML(CDS[0])}<button class="stop" aria-label="Stop and close player">✕</button>`;
let turning=false;
function turnDiscs(){
 if(turning)return;turning=true;let last=performance.now();
 const step=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;let moving=false;
  $$(".cdbig,.disc").forEach(d=>{const goal=d.classList.contains("spin")&&!still()?150:0;let v=d._v||0;v+=(goal-v)*(1-Math.exp(-dt*3));if(!goal&&v<1)v=0;d._v=v;
   if(v){d._a=((d._a||0)+v*dt)%360;d.style.rotate=d._a+"deg"}if(goal||v)moving=true});
  if(moving)requestAnimationFrame(step);else turning=false};
 requestAnimationFrame(step)}
function sync(){
 bar.hidden=cur===null||!!$("#albums");document.body.classList.toggle("playing",!bar.hidden);
 if(cur!==null){const p=P[cur];{const c=bar.querySelector(".cdbig"),r=c.style.rotate;c.style.cssText=cdVars(p);c.style.rotate=r}bar.querySelector("b").textContent=p.cd.name;bar.querySelector("small").textContent=p.cd.title;bar.querySelector(".pp").dataset.pp=cur;
  const v=bar.querySelector(".vol");if(v){v.dataset.for=cur;v.querySelector("input").value=lvl(cur)}}
 $$("[data-pp]").forEach(b=>{const on=+b.dataset.pp===cur&&!AU.paused;b.textContent=on?"Pause":b.dataset.label;b.setAttribute("aria-pressed",on);
  const box=b.closest(".cdcard,#product,.player-bar"),d=box&&box.querySelector(".disc,.cdbig");if(d)d.classList.toggle("spin",on)});
 turnDiscs();
 progress();
}
// every card shows where its own track is, playing or not
function progress(){$$(".cdcard").forEach(c=>{const i=+c.querySelector(".pp").dataset.pp,mine=i===cur,t=mine?AU.currentTime:pos[i]||0,d=mine?AU.duration:durs[i];
 c.querySelector(".seek").value=d?t/d*1000:0;c.querySelector(".time").textContent=fmt(t)+(d?" / "+fmt(d):"")})}
AU.onloadedmetadata=()=>{durs[cur]=AU.duration;if(seek){AU.currentTime=seek;seek=0}progress()};
AU.onplay=AU.onpause=sync;AU.ontimeupdate=progress;
AU.onended=()=>{pos[cur]=0;CDS.length>1?stepTrack(cur,1):sync()};

/* ---------- picks reel: a flat strip that scrolls past, with a spin ---------- */
function syncLucky(){
 const root=$("#lucky");if(!root)return;
 const want=!cart.length||luckyOpen;
 if(want){if(root.dataset.mode!=="open")buildLucky(root);root.querySelector(".luckyhide").hidden=!cart.length}
 else if(root.dataset.mode!=="closed"){root.dataset.mode="closed";luckyRefresh=null;root.innerHTML='<button class="luckybtn" data-lucky="open"><i aria-hidden="true"></i>Feeling lucky? Spin for a pick</button>'}
}
function buildLucky(root){
 root.dataset.mode="open";
 root.innerHTML=`<div class="luckyhead"><h2 id="lh">You might like</h2><button class="luckyhide" data-lucky="close" hidden>Hide</button></div><div class="reel" role="region" aria-label="Product reel"><div class="reel-mark" aria-hidden="true"></div></div><div class="luckypick" aria-live="polite"></div><div class="turns"><button data-nudge="-1" aria-label="Previous">←</button><button class="spinit"><i aria-hidden="true"></i>Spin</button><button data-nudge="1" aria-label="Next">→</button></div>`;
 const L=LIVE(),N=L.length,view=root.querySelector(".reel"),panel=root.querySelector(".luckypick");
 let S=0,M=0,slots=[],pos=0,mode="idle",anim=null,hover=false,drag=null,vel=0,last=0,running=false,quiet=false,landed=0;
 const idxOf=a=>L[((a%N)+N)%N];
 const measure=()=>{const w=view.clientWidth||600;S=w<520?124:158;view.style.setProperty("--S",S+"px");M=Math.ceil(w/S)+3;if(M%2==0)M++;
  while(slots.length<M){const d=document.createElement("div");d.className="rc";d.setAttribute("aria-hidden","true");view.append(d);slots.push(d)}
  while(slots.length>M)slots.pop().remove()};
 const layout=()=>{const w=view.clientWidth,lo=Math.floor(pos-M/2),mid=Math.round(pos);
  slots.forEach((el,j)=>{const a=lo+(((j-lo)%M)+M)%M,idx=idxOf(a);
   if(el.dataset.i!=idx){el.dataset.i=idx;el.innerHTML=`<div class="rcc">${art(P[idx])}<span>${P[idx].n}</span></div>`}
   el.dataset.a=a;el.style.transform=`translate3d(${w/2-S/2+(a-pos)*S}px,0,0)`;el.classList.toggle("on",a===mid&&mode==="landed")})};
 const showPick=idx=>{const keep=(panel.querySelector("select")||{}).value,p=P[idx],ok=s=>capOf(idx,s)>0,pre=keep&&ok(keep)?keep:(ok("M")?"M":SIZES.find(ok)||"M");
  panel.dataset.i=idx;
  panel.innerHTML=`<p class="pname"><b>${p.n}</b><span>$${p.p}</span></p><div class="pactions"><select aria-label="Size">${SIZES.map(s=>`<option value="${s}"${s==pre?" selected":""}${ok(s)?"":" disabled"}>${s}${ok(s)?"":" · sold out"}</option>`).join("")}</select><button class="luckyadd"${SIZES.some(ok)?"":" disabled"}>Add to cart</button><a class="btn ghost" href="/product?id=${idx}">View</a></div>`};
 const prompt=()=>{panel.dataset.i="";panel.innerHTML='<p class="muted">Press Spin, or tap a shirt.</p>'};
 const tick=t=>{if(!view.isConnected){running=false;return}
  const dt=Math.min(.05,(t-last)/1000||0);last=t;let active=false;
  if(anim){vel=0;const k=Math.min(1,(t-anim.t0)/anim.d);pos=anim.from+(anim.to-anim.from)*anim.ease(k);active=true;if(k>=1){const fin=anim.done;anim=null;fin&&fin()}}
  else if(mode==="idle"){const goal=hover||drag||quiet?0:-.45;vel+=(goal-vel)*(1-Math.exp(-dt*4.5));if(!goal&&Math.abs(vel)<.004)vel=0;pos+=vel*dt;active=!!(goal||vel)}
  else vel=0;
  layout();if(active)requestAnimationFrame(tick);else running=false};
 const run=()=>{if(running)return;running=true;last=performance.now();requestAnimationFrame(tick)};
 const land=()=>{pos=Math.round(pos);mode="landed";landed=idxOf(pos);showPick(landed);layout()};
 const go=(to,d,done,ease=k=>1-(1-k)**3)=>{anim={from:pos,to,d:quiet?1:d,t0:performance.now(),ease,done};mode=mode==="idle"?"moving":mode;run()};
 quiet=still();
 root.querySelector(".spinit").onclick=()=>{if(mode==="spin")return;mode="spin";panel.innerHTML='<p class="muted">…</p>';
  go(Math.round(pos)-(N*2+1+Math.floor(Math.random()*N)),3400,land,k=>1-(1-k)**4)};
 root.querySelectorAll("[data-nudge]").forEach(b=>b.onclick=()=>{if(mode==="spin")return;mode="moving";go(Math.round(pos)+ +b.dataset.nudge,380,land)});
 view.onclick=e=>{if(view._dragged){view._dragged=false;return}const el=e.target.closest(".rc");if(!el||mode==="spin")return;mode="moving";go(+el.dataset.a,380,land)};
 view.onpointerdown=e=>{if(mode==="spin")return;drag={x:e.clientX,p:pos,moved:false};anim=null};
 view.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)>5){drag.moved=true;mode="drag";view.setPointerCapture(e.pointerId)}if(drag.moved){pos=drag.p-dx/S;layout()}};
 view.onpointerup=view.onpointercancel=()=>{if(!drag)return;const m=drag.moved;drag=null;if(m){view._dragged=true;mode="moving";go(Math.round(pos),300,land)}else run()};
 view.onmouseenter=()=>hover=true;view.onmouseleave=()=>{hover=false;if(mode==="idle")run()};
 panel.onclick=e=>{const b=e.target.closest(".luckyadd");if(!b)return;const i=+panel.dataset.i,s=panel.querySelector("select").value;
  if(add(i,P[i].c[0],s)){luckyOpen=true;b.textContent="Added ✓";setTimeout(()=>{b.textContent="Add to cart"},1100);draw()}};
 luckyRefresh=()=>{if(view.isConnected&&mode==="landed")showPick(landed)};
 new ResizeObserver(()=>{measure();layout()}).observe(view);
 measure();layout();prompt();run();
}

/* ---------- cart ---------- */
function draw(){
 if(placedView)return;
 const empty=!cart.length;
 $(".cartgrid").classList.toggle("solo",empty);
 $("#items").innerHTML=empty?'<div class="empty"><h2>Nothing in your cart yet</h2><p><a class="btn" href="/shop">Browse all shirts</a></p></div>':cart.map((x,n)=>{const p=P[x.i],bad=out(x.i,x.size);return `<div class="line${bad?" bad":""}"><div style="width:80px">${art(p,x.color)}</div><div style="margin-right:auto"><b>${p.n}</b><div class="edit"><select data-size="${n}" aria-label="Size">${SIZES.map(s=>`<option${s==x.size?" selected":""}>${s}</option>`).join("")}</select>${p.c.map((c,k)=>`<button class="swatch" style="background:${c}" data-l="${n}" data-c="${c}" aria-label="Color ${k+1}" aria-pressed="${c==x.color}"></button>`).join("")}</div>${bad?'<small class="note">Sold out in this size. Pick another size or remove it.</small>':""}</div><span class="qty"><button data-step="-1" data-at="${n}" aria-label="One less">−</button>${x.qty||1}<button data-step="1" data-at="${n}" aria-label="One more">+</button></span><span>$${p.p*(x.qty||1)}</span><button data-n="${n}">Remove</button></div>`}).join("");
 $("#summary").hidden=empty;
 const sum=cart.reduce((s,x)=>s+P[x.i].p*(x.qty||1),0),ship=!sum||sum>=107?0:7;
 $("#sub").textContent="$"+sum;$("#shipcost").textContent=ship?"$"+ship:"Free";$("#total").textContent="$"+(sum+ship);
 $("#bar i").style.width=Math.min(100,sum/107*100)+"%";
 $("#shipnote").textContent=ship?`Add $${107-sum} more for free shipping.`:"You have free shipping.";
 const btn=$("#summary form button"),bad=cart.some(x=>out(x.i,x.size));if(btn)btn.disabled=bad;
 if(bad)$("#formerr").textContent="Remove or change the sold-out items to place your order.";else if($("#formerr").textContent.startsWith("Remove or change"))$("#formerr").textContent="";
 syncLucky();
}
function placed(d,snap,v){
 placedView=true;$("h1").textContent="Order placed";document.title="Order placed | Manpuku";
 $(".cartgrid").classList.add("solo");$("#summary").hidden=true;$("#lucky").hidden=true;
 const sum=snap.reduce((s,x)=>s+P[x.i].p*x.qty,0),total=sum+(sum>=107?0:7);
 $("#items").innerHTML=`<div class="done"><p class="thanks">Thank you, ${esc(v.first)}.</p><div class="ticket"><div><small>Order number</small><b>${esc(d.number)}</b></div><button class="copy" data-copy="${esc(d.number)}">Copy</button></div>
 <ul class="doneitems">${snap.map(x=>`<li>${art(item(x.i),x.color)}<span>${esc(item(x.i).n)}<small>${x.size} × ${x.qty}</small></span><b>$${item(x.i).p*x.qty}</b></li>`).join("")}</ul>
 <div class="row total"><span>Total</span><span>$${total}</span></div>
 <p>Track it any time with this number and <b>${esc(v.email)}</b>. We’ve saved both on this device, so the Track order page will already know them.</p>
 <p class="doneact"><a class="btn" href="/track">Track this order</a><a class="btn ghost" href="/shop">Keep shopping</a></p></div>`;
 scrollTo({top:0,behavior:"instant"});
}
function cartPage(){
 placedView=false;draw();
 $("#items").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.n){cart.splice(b.dataset.n,1);save();draw()}
  if(b.dataset.copy){navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy).then(()=>{b.textContent="Copied";setTimeout(()=>b.textContent="Copy",1400)})}};
 $("#lucky").onclick=e=>{const b=e.target.closest("[data-lucky]");if(!b)return;luckyOpen=b.dataset.lucky==="open";syncLucky();if(luckyOpen)$("#lucky").scrollIntoView({behavior:still()?"auto":"smooth",block:"nearest"})};
 const f=$("#summary form");f.noValidate=true;
 const inputs=[...f.querySelectorAll("input")];
 const check=i=>{const v=i.value.trim(),m=!v?`Add your ${i.placeholder.toLowerCase()} so we can send this.`:i.type=="email"&&!/^\S+@\S+\.\S+$/.test(v)?"Check that email address.":"";
  i.nextElementSibling.textContent=m;i.classList.toggle("bad",!!m);return !m};
 inputs.forEach(i=>{i.insertAdjacentHTML("afterend",'<small class="err" aria-live="polite"></small>');i.oninput=()=>i.classList.contains("bad")&&check(i)});
 f.onsubmit=async e=>{e.preventDefault();const btn=f.querySelector("button");if(btn.classList.contains("busy")||btn.disabled)return;
  const bad=inputs.filter(i=>!check(i));if(bad.length)return bad[0].focus();
  const was=btn.textContent;btn.classList.add("busy");btn.textContent="Placing order…";$("#formerr").textContent="";
  const v=Object.fromEntries(inputs.map(i=>[i.name,i.value.trim()])),snap=cart.map(x=>({...x}));
  try{const r=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({given:v.first,family:v.last,email:v.email,address:v.address,items:cart.map(x=>({i:x.i,size:x.size,color:x.color,qty:x.qty||1}))})}),d=await r.json().catch(()=>({}));
   if(!r.ok||!d.number){$("#formerr").textContent=d.error||"Something went wrong. Try again.";if(r.status==409)loadStock()}
   else{try{localStorage.setItem(LAST,JSON.stringify({no:d.number,email:v.email}))}catch(x){}cart=[];save();placed(d,snap,v);f.reset()}
  }catch(x){$("#formerr").textContent="Can’t reach the store. Try again."}
  btn.classList.remove("busy");btn.textContent=was};
}
const LAST="manpuku-track";

/* ---------- other pages ---------- */
function productPage(){
 const id=+new URLSearchParams(location.search).get("id")||0;
 if(item(id).gone){$("#product").innerHTML='<div><h1>Gone</h1><p>This piece is no longer in the shop.</p><a class="btn" href="/shop">Back to the shop</a></div>';return}
 const p=P[id]||P[0],n=P.indexOf(p),pants=p.t=="pants"||p.t=="shorts";let color=p.c[0],size="M",back=false;
 const fit={S:[.84,104,68],M:[.92,112,71],L:[1,120,74],XL:[1.08,128,77]};
 $("#product").innerHTML=`${pic(p)}<div><h1>${p.n}</h1><p class="price">$${p.p}</p>
 <div class="pick">${p.c.map((c,i)=>`<button class="dot" style="background:${c}" data-c="${c}" aria-label="Color ${i+1}" aria-pressed="${!i}"></button>`).join("")}</div>
 <div class="pick">${SIZES.map(s=>`<button data-s="${s}" aria-pressed="${s==size}">${s}</button>`).join("")}</div>
 <div class="actions"><button id="add">Add to cart</button><button id="flip">See the back</button><a id="view" href="/cart" hidden><u>View cart</u></a></div>
 <p id="low" class="ship"></p><p id="fit"></p><details><summary>Fabric &amp; care</summary><p>${pants?"Midweight cotton twill":p.t=="hoodie"||p.t=="crew"?"Heavyweight cotton fleece":"Heavyweight cotton jersey"}. Wash cold, inside out, and hang to dry. Don’t iron the print.</p></details>
 <details><summary>Shipping &amp; returns</summary><p>Shipping is $7, free from $107. Return within 30 days, unworn and with any CD still sealed. <a href="/faq"><u>More in the FAQ</u></a></p></details>
 <details><summary>Size guide</summary><p>S: chest 104, length 68, waist 68<br>M: chest 112, length 71, waist 76<br>L: chest 120, length 74, waist 84<br>XL: chest 128, length 77, waist 92<br>All in cm.</p></details>
 ${p.cd?`<div class="pick"><b>CD: ${p.cd.title}</b><button class="pp" data-pp="${n}" data-label="Listen" aria-pressed="false">Listen</button> <small>${p.cd.name}</small></div>`:""}</div>`;
 const measure=()=>{const[k,w,l]=fit[size];$("#product .pic").style.setProperty("--s",k);$("#fit").textContent=pants?`Waist ${w-36} cm · Length ${p.t=="shorts"?l-24:l+30} cm`:`Chest ${w} cm · Length ${l} cm`;const left=lowMap[n+size];$("#low").textContent=left?`Only ${left} left in this size.`:""};
 measure();
 $("#product").onclick=e=>{const b=e.target.closest("button");if(!b||b.classList.contains("pp"))return;
  if(b.id=="flip"){back=!back;b.textContent=back?"See the front":"See the back";const s=$(".pic svg");if(s){s.outerHTML=art(p,color,back);$(".pic svg").classList.add("turned")}return}
  if(b.id=="add"){if(add(n,color,size)){b.textContent="Added ✓";setTimeout(()=>b.textContent="Add to cart",900);$("#view").hidden=false}return}
  b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));
  if(b.dataset.s)size=b.dataset.s;else{color=b.dataset.c;const s=$(".pic svg");if(s)s.outerHTML=art(p,color,back)}
  measure();$("#add").textContent="Add to cart"};
 $("main").insertAdjacentHTML("beforeend",'<h2>Also in rotation</h2><div class="grid">'+[1,2,3,4].map(k=>{const L=LIVE(),i=L[(L.indexOf(n)+k)%L.length];return card(P[i],i)}).join("")+'</div>');
}
function shopPage(){
 const filters=$("#filters"),opts=[...filters.children];
 const box=document.createElement("div");box.className="dd";
 box.innerHTML=`<button class="dd-top" aria-expanded="false"></button><div class="dd-list">${opts.map(b=>`<button data-go="${b.dataset.f}">${b.textContent}</button>`).join("")}</div>`;
 filters.before(box);
 const q=document.createElement("input");q.type="search";q.placeholder="Search the shop";q.setAttribute("aria-label","Search");$("#grid").before(q);
 const apply=()=>{const on=$("#filters [aria-pressed=true]"),f=on.dataset.f,s=q.value.trim().toLowerCase();
  [...$("#grid").children].forEach(el=>{const i=+el.querySelector("a").href.split("id=")[1];el.hidden=!((f=="all"||(f=="cd"?P[i].cd:P[i].t==f))&&P[i].n.toLowerCase().includes(s))});box.firstChild.textContent=on.textContent};
 q.oninput=apply;
 filters.onclick=e=>{if(!e.target.dataset.f)return;opts.forEach(b=>b.setAttribute("aria-pressed",b==e.target));apply()};
 const b=location.hash&&opts.find(b=>b.dataset.f==location.hash.slice(1));b?b.click():apply();
}
const STEPTEXT=["We have your order and it’s in the queue.","Your pieces are boxed up, CD included if you picked one.","The courier has it and it’s on the way to you.","At your door. Enjoy it."];
function trackPage(){
 const f=$("#track"),res=$("#result"),err=$("#trackerr"),btn=f.querySelector("button.go"),rem=$("#remember");
 const inNo=$("#no"),inEm=$("#em");
 const render=o=>{const when=new Date(o.created_at).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
  res.innerHTML=`<article class="trackcard"><header><div><small>Order</small><h2>${esc(o.number)}</h2></div><span class="badge s${o.status}">${STATUS[o.status]}</span></header><p class="muted">Placed ${when} · $${o.total}</p>
  <ol class="steps big">${STATUS.map((s,n)=>`<li class="${n<=o.status?"done":""}${n==o.status?" now":""}"><b>${s}</b><span>${STEPTEXT[n]}</span></li>`).join("")}</ol>
  <ul class="doneitems">${o.items.map(x=>`<li>${art(item(x.i),x.color)}<span>${esc(item(x.i).n)}<small>${esc(x.size)} × ${x.qty}</small></span><b>$${(x.price??item(x.i).p)*x.qty}</b></li>`).join("")}</ul></article>`};
 const look=async(no,email,fromSaved)=>{if(btn.classList.contains("busy"))return;
  btn.classList.add("busy");btn.textContent="Tracking…";err.textContent="";res.innerHTML='<div class="loading"><i class="spin" aria-hidden="true"></i><p>Looking for your order…</p></div>';
  try{const r=await fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({no,email})});
   if(!f.isConnected)return;
   if(r.status==404){res.innerHTML="";err.textContent=fromSaved?"We couldn’t find your saved order any more. Check the details and try again.":"No order matches that number and email. Check both and try again.";if(fromSaved){try{localStorage.removeItem(LAST)}catch(e){}rem.hidden=true}}
   else if(!r.ok)throw 0;
   else{const o=await r.json();render(o);try{localStorage.setItem(LAST,JSON.stringify({no:o.number,email}))}catch(e){}rem.hidden=false}
  }catch(x){if(!f.isConnected)return;res.innerHTML="";err.textContent="Can’t reach the store right now. Try again in a moment."}
  btn.classList.remove("busy");btn.textContent="Track"};
 let saved=null,draft=null;try{saved=JSON.parse(localStorage.getItem(LAST));draft=JSON.parse(sessionStorage.getItem("manpuku-track-draft"))}catch(e){}
 if(saved&&saved.no){inNo.value=saved.no;inEm.value=saved.email;look(saved.no,saved.email,true)}else if(draft){inNo.value=draft.no||"";inEm.value=draft.email||""}
 f.oninput=()=>{try{sessionStorage.setItem("manpuku-track-draft",JSON.stringify({no:inNo.value,email:inEm.value}))}catch(e){}};
 f.onsubmit=e=>{e.preventDefault();if(!inNo.value.trim()||!inEm.value.trim()){err.textContent="Enter your order number and email.";return}look(inNo.value.trim(),inEm.value.trim())};
 $("#forget").onclick=()=>{try{localStorage.removeItem(LAST);sessionStorage.removeItem("manpuku-track-draft")}catch(e){}f.reset();res.innerHTML="";err.textContent="";rem.hidden=true;inNo.focus()};
}
const J={"Content-Type":"application/json"};
const A={page:1,per:10,q:"",status:-1,sort:"new"};
let expired=false,adminRows=[],findT,lastAll=null,pollT=null,iq="",ilow=false,lastStock=[],focusSel=null;
const apiURL=(x={})=>"/api/staff?"+new URLSearchParams({page:A.page,per:A.per,q:A.q,status:A.status,sort:A.sort,...x});
// every save goes through here: handles an expired session and network failures in one place
async function put(b){
 try{const r=await fetch("/api/staff",{method:"PUT",headers:J,body:JSON.stringify(b)});
  if(r.status==401){expired=true;const root=$("#staff");if(root)login(root,"Your session expired. Sign in again.");return false}
  if(!r.ok)throw 0;return true}
 catch(e){toast("Couldn’t save that. Check your connection and try again.");return false}}
function pageList(c,n){const s=new Set([1,n,c,c-1,c+1]);if(c<=3){s.add(2);s.add(3)}if(c>=n-2){s.add(n-1);s.add(n-2)}const a=[...s].filter(x=>x>=1&&x<=n).sort((p,q)=>p-q),o=[];a.forEach((x,k)=>{if(k&&x-a[k-1]>1)o.push("…");o.push(x)});return o}
function pagerHTML(page,pages,total,per){const from=total?(page-1)*per+1:0,to=Math.min(total,page*per);
 return `<div class="pager"><p class="range">${total?`Showing ${from}–${to} of ${total}`:"No orders"}</p>${pages>1?`<nav aria-label="Order pages"><button data-pg="${page-1}"${page<2?" disabled":""} aria-label="Previous page">←</button>${pageList(page,pages).map(x=>x==="…"?'<span class="gap" aria-hidden="true">…</span>':`<button data-pg="${x}"${x==page?' aria-current="page"':""} aria-label="Page ${x}">${x}</button>`).join("")}<button data-pg="${page+1}"${page>=pages?" disabled":""} aria-label="Next page">→</button></nav>`:"<span></span>"}<label class="per"><span>Per page</span><select id="per" aria-label="Orders per page">${[10,25,50].map(n=>`<option${n==per?" selected":""}>${n}</option>`).join("")}</select></label></div>`}
const ago=d=>{const m=Math.round((Date.now()-new Date(d))/60000);return m<1?"just now":m<60?m+" min ago":m<1440?Math.round(m/60)+" h ago":Math.round(m/1440)+" d ago"};
const NEXT=["Mark as packed","Mark as shipped","Mark as delivered"];
const orderCard=x=>`<article class="order s${x.status}"><header><div class="ohead"><b class="ono">${esc(x.number)}</b><button class="copybtn" data-copy="${esc(x.number)}" aria-label="Copy order number ${esc(x.number)}">Copy</button><span class="badge s${x.status}">${STATUS[x.status]}</span></div><span class="amt">$${x.total}</span></header>
<div class="ocols"><div class="who"><b>${esc(x.given_name)} ${esc(x.family_name)}</b><a href="mailto:${esc(x.email)}">${esc(x.email)}</a><p>${esc(x.address)}</p><button class="copybtn" data-copy="${esc(x.address)}">Copy address</button></div>
<ul class="oitems">${x.items.map(t=>`<li>${art(item(t.i),t.color)}<span>${esc(item(t.i).n)}<small>${esc(t.size)} × ${t.qty}</small></span></li>`).join("")}</ul></div>
<div class="ofoot"><small title="${esc(new Date(x.created_at).toLocaleString())}">${ago(x.created_at)} · ${new Date(x.created_at).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"})}</small><div class="oact"><select data-o="${esc(x.number)}" data-was="${x.status}" aria-label="Status of ${esc(x.number)}">${STATUS.map((s,k)=>`<option value="${k}"${k==x.status?" selected":""}>${s}</option>`).join("")}</select>${x.status<3?`<button class="next" data-adv="${esc(x.number)}" data-to="${x.status+1}">${NEXT[x.status]} →</button>`:""}<button data-rm="${esc(x.number)}" class="dangerline">Delete</button></div></div></article>`;
function login(root,msg=""){
 root.innerHTML='<form id="login"><h2>Admin sign in</h2><label class="lab"><span>Password</span><input type="password" id="pw" aria-label="Admin password" autocomplete="current-password"></label><button>Sign in</button><small class="err" id="lerr" role="alert"></small><a href="/">← Back to the store</a></form>';
 $("#lerr").textContent=msg;lastAll=null;
 $("#login").onsubmit=async e=>{e.preventDefault();const l=await fetch("/api/staff",{method:"POST",headers:J,body:JSON.stringify({password:$("#pw").value})});
  if(l.ok)staff();else{const d=await l.json().catch(()=>({}));$("#lerr").textContent=l.status==429?d.error:"Wrong password."}};
 $("#pw").focus()}
const SHELL=()=>`<header class="adminbar"><div><b>Manpuku Admin</b><small id="sync"></small></div><div class="abtns"><a class="btn ghost" href="/">View store</a><button id="out">Sign out</button></div></header>
<div class="fresh" id="fresh" hidden role="status"><span></span><button id="showfresh">Show</button></div>
<div class="stats" id="stats"></div>
<details class="panel" id="invd"><summary class="panelhead"><h2>Inventory</h2><span id="isum" class="isum"></span></summary>
<div class="ictl pad"><input type="search" id="ifind" placeholder="Filter products" aria-label="Filter products"><label class="sw"><input type="checkbox" id="ilow"${ilow?" checked":""}><span>Low or sold out only</span></label></div><div id="inv"></div></details>
<details class="panel" id="prodd"><summary class="panelhead"><h2>Products</h2></summary><div class="pad" id="prods"></div></details>
<section class="panel" aria-labelledby="oh"><div class="panelhead"><h2 id="oh">Orders</h2><div class="ictl"><input type="search" id="find" placeholder="Search name, email or order  ( / )" aria-label="Search orders"><select id="sort" aria-label="Sort orders"><option value="new">Newest first</option><option value="old">Oldest first</option></select><button id="csv">Export CSV</button></div></div>
<div class="tabs" id="tabs"></div><div id="olist" aria-live="polite"><p class="none">Loading orders…</p></div><div id="pg"></div></section>`;
function paintProds(){
 const box=$("#prods");if(!box)return;
 box.innerHTML=`<button data-pnew>Add product</button><div id="pform"></div>`+P.map((p,i)=>`<div class="prow${p.gone?" gone":""}">${art(p)}<div><b>${p.n}</b><small>$${p.p}${p.cd?" · CD":""}${p.gone?" · removed":""}</small></div><button data-pedit="${i}" aria-label="Edit ${p.n}">Edit</button><button class="ghostbtn" data-ptoggle="${i}">${p.gone?"Restore":"Remove"}</button></div>`).join("");
}
function editProd(id){
 const p=id===null?{n:"",t:"tee",p:37,c:["#1f4d36"],k:""}:P[id];let photo;
 const box=$("#pform"),shapes={tee:"Tee",long:"Long sleeve",crew:"Crew",hoodie:"Hoodie",pants:"Pants",shorts:"Shorts"};
 box.innerHTML=`<form class="pform"><div class="pview"></div><label>Name<input name="name" required maxlength="40" value="${p.n}"></label><label>Price ($)<input name="price" type="number" min="1" max="999" required value="${p.p}"></label><label>Shape<select name="type">${Object.entries(shapes).map(([v,l])=>`<option value="${v}"${v==p.t?" selected":""}>${l}</option>`).join("")}</select></label><label>Back print (up to 2 characters)<input name="print" value="${p.k||""}"></label><fieldset><legend>Colours shoppers can choose from</legend>${[0,1,2].map(k=>`<span><input type="checkbox" name="use${k}" aria-label="Use colour ${k+1}"${p.c[k]?" checked":""}${k?"":" disabled"}><input type="color" name="c${k}" aria-label="Colour ${k+1}" value="${p.c[k]||"#ffffff"}"></span>`).join("")}</fieldset><label>Photo instead of a drawing (optional)<input type="file" name="file" accept="image/*"></label>${p.img?'<label class="chk"><input type="checkbox" name="nophoto"><span>Remove the current photo</span></label>':""}<p class="perr" role="alert"></p><div><button>Save</button> <button type="button" class="ghostbtn" data-pcancel>Cancel</button></div></form>`;
 const f=box.firstChild,v=n=>f.elements[n].value,colors=()=>[0,1,2].filter(k=>f.elements["use"+k].checked).map(k=>v("c"+k));
 const preview=()=>{f.querySelector(".pview").innerHTML=(q=>q.img?art(q):q.c.map(c=>art(q,c)).join("")+art(q,q.c[0],true))({...p,n:esc(v("name")||"New"),t:v("type"),c:colors(),k:esc(v("print")),img:photo||(f.elements.nophoto&&f.elements.nophoto.checked?"":p.img)})};
 f.oninput=e=>{const m=/^c([12])$/.exec(e.target.name);if(m)f.elements["use"+m[1]].checked=true;preview()};preview();
 f.elements.file.onchange=async e=>{e.stopPropagation();const file=e.target.files[0];if(!file)return;
  try{const bmp=await createImageBitmap(file),side=Math.min(bmp.width,bmp.height),cv=document.createElement("canvas");cv.width=cv.height=600;const g=cv.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,600,600);g.drawImage(bmp,(bmp.width-side)/2,(bmp.height-side)/2,side,side,0,0,600,600);photo=cv.toDataURL("image/jpeg",.8);preview()}catch(x){f.querySelector(".perr").textContent="That file isn’t a picture this browser can read."}};
 f.onsubmit=async e=>{e.preventDefault();e.stopPropagation();
  const body={id,name:v("name"),price:+v("price"),type:v("type"),print:v("print"),colors:colors(),photo:photo||(f.elements.nophoto&&f.elements.nophoto.checked?"":undefined)};
  saveProd(body,f.querySelector(".perr"))};
 box.scrollIntoView({block:"nearest"});f.elements.name.focus()}
// a saved change reloads the page so every list picks it up
async function saveProd(data,err){
 try{const r=await fetch("/api/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  if(r.ok){try{sessionStorage.setItem("prodopen","1")}catch(e){}location.reload();return}
  const m=(await r.json().catch(()=>({}))).error||"Couldn’t save that.";err?err.textContent=m:toast(m)}
 catch(e){toast("Can’t reach the store right now.")}}
function paintInv(){
 const box=$("#inv");if(!box)return;
 const q=new Map(lastStock.map(x=>[x.i+x.size,x.qty]));
 const rows=P.map((p,i)=>{const qs=SIZES.map(s=>q.get(i+s)??0);return{p,i,qs,tot:qs.reduce((a,b)=>a+b,0),flag:qs.some(v=>v<=3)}}).filter(r=>!r.p.gone&&r.p.n.toLowerCase().includes(iq)&&(!ilow||r.flag));
 box.innerHTML=rows.map(r=>`<div class="irow"><div class="iname"><b>${r.p.n}</b><small>${r.tot} in stock</small></div>${SIZES.map((s,k)=>{const v=r.qs[k];return `<div class="icell ${v==0?"out":v<=3?"low":""}"><small>${s}${v==0?" · sold out":v<=3?" · low":""}</small><span class="stepper"><button data-rs="-1" data-i="${r.i}" data-s="${s}" aria-label="One less, ${esc(r.p.n)} ${s}">−</button><input type="number" min="0" max="999" inputmode="numeric" value="${v}" data-set data-i="${r.i}" data-s="${s}" aria-label="${esc(r.p.n)} size ${s} stock"><button data-rs="1" data-i="${r.i}" data-s="${s}" aria-label="One more, ${esc(r.p.n)} ${s}">+</button></span></div>`}).join("")}</div>`).join("")||'<p class="none pad">No products match.</p>';
 if(focusSel){const el=$(focusSel);if(el)el.focus();focusSel=null}
}
async function staff(){
 const root=$("#staff");if(!root)return;let r;
 try{r=await fetch(apiURL())}catch(e){root.innerHTML="<p>Can’t reach the store right now.</p>";return}
 if(!root.isConnected)return;
 if(r.status==401){login(root,expired?"Your session expired. Sign in again.":"");expired=false;return}
 if(!r.ok){root.innerHTML="<p>The store backend isn't reachable.</p>";return}
 if(!$("#olist"))root.innerHTML=SHELL();
 const d=await r.json();A.page=d.page;adminRows=d.orders;lastStock=d.stock;lastAll=d.counts.all;
 const out=d.stock.filter(x=>!x.qty).length,low=d.stock.filter(x=>x.qty>0&&x.qty<=3).length;
 $("#fresh").hidden=true;$("#sync").textContent="Updated "+new Date().toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"});
 $("#stats").innerHTML=`<button class="tile" data-tile="all"><small>Orders</small><b>${d.stats.orders}</b></button><div class="tile"><small>Sales</small><b>$${d.stats.sales}</b></div><button class="tile${d.counts[0]?" hot":""}" data-tile="0"><small>To pack</small><b>${d.counts[0]}</b></button><button class="tile${out?" warn":""}" data-tile="stock"><small>Sizes sold out</small><b>${out}</b>${low?`<em>${low} running low</em>`:""}</button>`;
 $("#isum").textContent=out||low?[out&&`${out} sold out`,low&&`${low} low`].filter(Boolean).join(" · "):"All stocked";
 if(!$("#prods").childElementCount){paintProds();try{if(sessionStorage.getItem("prodopen")){sessionStorage.removeItem("prodopen");$("#prodd").open=true}}catch(e){}}
 paintInv();
 $("#sort").value=A.sort;
 $("#tabs").innerHTML=[["All",-1,d.counts.all],...STATUS.map((s,k)=>[s,k,d.counts[k]])].map(([l,k,n])=>`<button data-st="${k}" aria-pressed="${A.status==k}">${l} <small>${n}</small></button>`).join("");
 $("#olist").removeAttribute("aria-busy");
 $("#olist").innerHTML=d.orders.map(orderCard).join("")||`<p class="none">${A.q||A.status>=0?"No orders match that.":"No orders yet. They’ll show up here."}</p>`;
 $("#pg").innerHTML=pagerHTML(d.page,d.pages,d.total,d.per);
}
const load=()=>{const o=$("#olist");if(o)o.setAttribute("aria-busy","true");return staff()};
async function setStatus(no,to,was){
 if(!await put({number:no,status:to}))return load();
 toast(`${no} is now ${STATUS[to].toLowerCase()}.`,{label:"Undo",fn:async()=>{if(await put({number:no,status:was}))load()}});load()}
// check quietly for new orders while the page is open
async function poll(){
 if(!$("#staff")){clearInterval(pollT);return}
 if(document.hidden||!$("#olist")||lastAll===null)return;
 try{const r=await fetch(apiURL({page:1,per:10,q:"",status:-1}));if(!r.ok)return;const d=await r.json(),n=d.counts.all-lastAll;
  if(n>0){const f=$("#fresh");f.hidden=false;f.querySelector("span").textContent=`${n} new order${n>1?"s":""} came in.`}}catch(e){}}
document.addEventListener("keydown",e=>{const f=$("#find");if(!f)return;
 if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();f.focus()}
 if(e.key==="Escape"&&document.activeElement===f&&f.value){f.value="";A.q="";A.page=1;load()}});
function staffPage(){
 staff();clearInterval(pollT);pollT=setInterval(poll,45000);const root=$("#staff");
 root.onchange=async e=>{const t=e.target,d=t.dataset;
  if(d.o){if(+t.value!==+d.was)setStatus(d.o,+t.value,+d.was);return}
  if(d.set!==undefined){focusSel=`[data-set][data-i="${d.i}"][data-s="${d.s}"]`;if(await put({stock:{i:+d.i,size:d.s,set:t.value}}))toast("Stock updated.");load();return}
  if(t.id=="per"){A.per=+t.value;A.page=1;load()}
  if(t.id=="sort"){A.sort=t.value;A.page=1;load()}
  if(t.id=="ilow"){ilow=t.checked;paintInv()}};
 root.oninput=e=>{const t=e.target;
  if(t.id=="find"){clearTimeout(findT);findT=setTimeout(()=>{A.q=t.value.trim();A.page=1;load()},250)}
  if(t.id=="ifind"){iq=t.value.trim().toLowerCase();paintInv()}};
 root.onclick=async e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset;
  if(d.pnew!==undefined){editProd(null);return}
  if(d.pedit){editProd(+d.pedit);return}
  if(d.pcancel!==undefined){$("#pform").innerHTML="";return}
  if(d.ptoggle){const i=+d.ptoggle,p=P[i];if(!p.gone){const r=await ask({title:`Remove ${p.n}?`,text:"It leaves the shop. Past orders keep it, and you can restore it here.",yes:"Remove"});if(!r.ok)return}saveProd({id:i,removed:!p.gone});return}
  if(d.copy!==undefined){try{await navigator.clipboard.writeText(d.copy);toast("Copied.")}catch(x){toast("Couldn’t copy that.")}return}
  if(d.pg){A.page=+d.pg;await load();$("#tabs").scrollIntoView({block:"start"});return}
  if(d.st){A.status=+d.st;A.page=1;load();return}
  if(d.adv){setStatus(d.adv,+d.to,+d.to-1);return}
  if(d.rs){focusSel=`[data-rs="${d.rs}"][data-i="${d.i}"][data-s="${d.s}"]`;if(await put({stock:{i:+d.i,size:d.s,delta:+d.rs}}))load();return}
  if(d.tile){
   if(d.tile==="all"){A.status=-1;A.q="";$("#find").value="";A.page=1;load()}
   if(d.tile==="0"){A.status=0;A.page=1;load();$("#tabs").scrollIntoView({block:"start"})}
   if(d.tile==="stock"){const det=$("#invd");det.open=true;ilow=true;iq="";$("#ilow").checked=true;$("#ifind").value="";paintInv();det.scrollIntoView({block:"start"})}
   return}
  if(d.rm){const o=adminRows.find(x=>x.number==d.rm);if(!o)return;const n=o.items.reduce((s,t)=>s+t.qty,0);
   const r=await ask({title:`Delete order ${esc(o.number)}?`,text:`${esc(o.given_name)} ${esc(o.family_name)} · $${o.total} · ${n} item${n==1?"":"s"}. This can’t be undone.`,yes:"Delete order",check:"Put the items back in stock"});
   if(r.ok&&await put({remove:d.rm,putBack:r.check})){toast(`Order ${o.number} deleted.`);load()}return}
  if(b.id=="showfresh"){A.status=-1;A.q="";A.sort="new";A.page=1;load();return}
  if(b.id=="out"){await fetch("/api/staff",{method:"DELETE"});root.innerHTML="";staff();return}
  if(b.id=="csv"){const r=await fetch(apiURL({export:1}));if(!r.ok)return;const all=(await r.json()).orders;
   const rows=[["number","placed","name","email","address","total","status","items"],...all.map(x=>[x.number,new Date(x.created_at).toISOString(),x.given_name+" "+x.family_name,x.email,x.address,x.total,STATUS[x.status],x.items.map(t=>t.qty+"x "+P[t.i].n+" "+t.size).join("; ")])];
   const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n")],{type:"text/csv"}));a.download="orders.csv";a.click()}}}

function loadStock(){const mine=gen;return fetch("/api/stock").then(r=>r.ok?r.json():Promise.reject()).then(d=>{if(mine!=gen)return;stock=d.out;lowMap=d.low||{};cap=d.cap||{};applyStock()}).catch(()=>{})}
function applyStock(){
 if($("#items")&&!placedView){fitCart();draw()}if(luckyRefresh)luckyRefresh();
 $$(".card").forEach(c=>{const b=c.querySelector(".quick");if(!b||c.querySelector(".sold"))return;const i=+b.dataset.q,free=SIZES.filter(s=>!out(i,s));
  if(!free.length){b.remove();c.insertAdjacentHTML("beforeend",'<span class="sold">Sold out</span>')}
  else{if(SIZES.some(s=>lowMap[i+s]))c.insertAdjacentHTML("beforeend",'<span class="sold few">Few left</span>')}});
 if($("#add")){const i=+new URLSearchParams(location.search).get("id")||0,btns=$$("#product [data-s]");
  btns.forEach(b=>{if(out(i,b.dataset.s)){b.disabled=true;b.title="Sold out"}});
  const free=btns.filter(b=>!b.disabled);
  if(!free.length){$("#add").disabled=true;$("#add").textContent="Sold out"}else free.find(b=>b.getAttribute("aria-pressed")=="true")?free.find(b=>b.getAttribute("aria-pressed")=="true").click():free[0].click()}
}

/* ---------- runs after every page change ---------- */
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");see.unobserve(e.target)}}));
const norm=p=>p.replace(/\.html$/,"").replace(/\/index$/,"/")||"/";
function page(){
 const mine=++gen;
 document.body.classList.toggle("is-admin",!!$("#staff"));
 if($("#lineup"))$("#lineup").innerHTML=LIVE().slice(0,3).map(i=>`<a href="/product?id=${i}">${art(P[i])}</a>`).join("");
 if($("#stack"))$("#stack").innerHTML=[3,1,8,12].filter(i=>!P[i].gone).map(i=>art(P[i])).join("");
 if($("#tally"))$("#tally").textContent=`${LIVE().length} pieces, ${CDS.length} with a CD`;
 if($("#grid"))$("#grid").innerHTML=P.map(card).join("");
 if($("#discs"))$("#discs").innerHTML=P.map((p,i)=>p.cd?card(p,i):"").join("");
 if($("#albums"))$("#albums").innerHTML=P.map((p,i)=>p.cd&&!p.gone?`<article class="cdcard"><span class="cdbig" style="${cdVars(p)}"></span><div><h2>${p.cd.title}</h2><p>${p.cd.name}</p><div class="player"><input class="seek" type="range" min="0" max="1000" value="0" aria-label="Seek ${p.cd.name}"><span class="time">0:00</span><div class="ctl">${skipBtns(i)[0]}<button class="pp" data-pp="${i}" data-label="Play" aria-pressed="false">Play</button>${skipBtns(i)[1]}${volHTML(i)}</div></div><a class="btn" href="/product?id=${i}">Get it · $${p.p}</a></div></article>`:"").join("");
 if($(".eq"))$(".eq").innerHTML=Array.from({length:64},()=>`<i style="height:${15+Math.random()*85|0}%;animation-duration:${(.35+Math.random()*.8).toFixed(2)}s;animation-delay:-${Math.random().toFixed(2)}s"></i>`).join("");
 if($("#product"))productPage();
 $$(".grid:not(#discs)>a").forEach(l=>{const i=+l.href.split("id=")[1],d=document.createElement("div");d.className="card";l.replaceWith(d);d.innerHTML=`<button class="quick" aria-label="Add to cart" data-q="${i}">+</button>`;d.prepend(l)});
 if($("#filters"))shopPage();
 if($("#items"))cartPage();
 if($("#track"))trackPage();
 if($("#staff"))staffPage();
 const doc=$("main.doc");if(doc){const hs=[...doc.querySelectorAll("h2")];hs.forEach((h,k)=>h.id="s"+k);doc.querySelector("h1").insertAdjacentHTML("afterend",`<nav class="toc" aria-label="On this page"><b>On this page</b>${hs.map((h,k)=>`<a href="#s${k}">${h.textContent}</a>`).join("")}</nav>`)}
 $$(".grid>*,main h2:not(#lh),.text p").forEach((el,i)=>{el.classList.add("rise");el.style.transitionDelay=i%4*80+"ms";see.observe(el)});
 $$("body>nav a:not(:first-child)").forEach(l=>norm(location.pathname)==l.getAttribute("href")?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));
 sync();
 if($(".card,#add,#lucky"))loadStock();
}

/* ---------- record transition + page swapping (keeps the music going) ---------- */
const PAGES=[["index","Home"],["shop","Shop"],["listen","Listen"],["cart","Cart"],["track","Track"],["faq","FAQ"],["contact","Contact"],["privacy","Privacy"]];
const at=u=>{const f=(new URL(u,location.href).pathname.split("/").pop()||"index").replace(".html","");return Math.max(0,PAGES.findIndex(p=>p[0]==(f=="product"?"shop":f)))};
const deck=document.createElement("div");deck.className="deck";deck.setAttribute("aria-hidden","true");
deck.innerHTML='<div class="lp"><i></i><div class="wheel">'+PAGES.map((p,i)=>`<b style="--a:${225+i*36}deg">${p[1]}</b>`).join("")+'</div></div>';
const turn=n=>{deck.querySelector(".wheel").style.rotate=-n*36+"deg";deck.querySelectorAll("b").forEach((b,i)=>b.classList.toggle("on",i==n))};
const key=u=>norm(u.pathname)+u.search;
let shown=new URL(location.href),nav=0,timers=[];
const wait=ms=>new Promise(r=>timers.push(setTimeout(r,ms)));
async function go(url,push,y=0){
 const me=++nav,spin=!still();timers.forEach(clearTimeout);timers=[];
 if(spin){turn(at(shown));deck.className="deck in";timers.push(setTimeout(()=>turn(at(url)),350))}
 let doc;
 try{const[r]=await Promise.all([fetch(url.pathname+url.search),wait(spin?900:0)]);doc=new DOMParser().parseFromString(await r.text(),"text/html");if(!doc.querySelector("body>footer"))throw 0}
 catch(e){if(me==nav)location.href=url.href;return}
 if(me!=nav)return;
 const top=$("body>nav"),foot=$("body>footer");while(top.nextSibling!=foot)top.nextSibling.remove();
 for(let n=doc.querySelector("body>nav").nextSibling;n&&n!=doc.querySelector("body>footer");n=n.nextSibling)foot.before(document.importNode(n,true));
 document.title=doc.title;
 if(push)history.pushState(null,"",url.href);
 shown=url;page();
 scrollTo({top:y,behavior:"instant"});
 if(url.hash&&!y){const t=document.getElementById(url.hash.slice(1));if(t)t.scrollIntoView({behavior:"instant"})}
 const m=$("main");if(m){m.tabIndex=-1;m.focus({preventScroll:true})}
 if(spin){deck.className="deck out";timers.push(setTimeout(()=>deck.className="deck",800))}
}
history.scrollRestoration="manual";
addEventListener("popstate",e=>{const u=new URL(location.href);if(key(u)!=key(shown))go(u,false,e.state&&e.state.y||0)});

/* ---------- one set of listeners for the whole visit ---------- */
document.addEventListener("click",e=>{
 const t=e.target,d=t.dataset,pp=t.closest(".pp"),quick=t.closest(".quick"),dd=$(".dd");
 if(pp)play(+pp.dataset.pp);
 if(t.closest(".stop")){AU.pause();pos[cur]=AU.currentTime;cur=null;sync()}
 const sk=t.closest("[data-skip]");if(sk)stepTrack(sk.dataset.from!==undefined?+sk.dataset.from:cur,+sk.dataset.skip);
 if(quick){const i=+quick.dataset.q,s=["M","L","S","XL"].find(s=>held(i,s)<capOf(i,s))||"M";if(add(i,P[i].c[0],s)){quick.textContent="✓";setTimeout(()=>quick.textContent="+",1000);if(s!=="M")toast(`Added in size ${s}, since M is sold out.`)}}
 if(d.l){cart[d.l].color=d.c;save();draw()}
 if(d.step)stepQty(+d.at,+d.step);
 if(dd){const set=v=>{dd.classList.toggle("open",v);dd.firstChild.setAttribute("aria-expanded",v)};
  if(d.go){$(`[data-f="${d.go}"]`).click();set(false)}else if(t.closest(".dd-top"))set(!dd.classList.contains("open"));else if(!dd.contains(t))set(false)}
 const l=t.closest("a[href]");
 if(!l||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||l.target||l.hasAttribute("download")||!/^\/[a-z]*([?#]|$)/.test(l.getAttribute("href")))return;
 e.preventDefault();const u=new URL(l.href);
 if(key(u)==key(shown)){scrollTo({top:0,behavior:"smooth"});return}
 history.replaceState({y:scrollY},"");go(u,true);
});
document.addEventListener("keydown",e=>{const dd=$(".dd");if(e.key=="Escape"&&dd){dd.classList.remove("open");dd.firstChild.setAttribute("aria-expanded",false)}});
document.addEventListener("change",e=>{const d=e.target.dataset;if(d.size)setSize(+d.size,e.target.value);});
document.addEventListener("input",e=>{const t=e.target;
 const vb=t.closest(".vol");if(vb)setVol(+vb.dataset.for,+t.value);
 if(t.classList.contains("seek")){const c=t.closest(".cdcard"),k=+c.querySelector(".pp").dataset.pp;if(k===cur&&AU.duration)AU.currentTime=t.value/1000*AU.duration;else if(durs[k]){pos[k]=t.value/1000*durs[k];progress()}}});

document.body.append(bar,deck,dlg,toastEl);
save();
// cart count bumps when something lands in it
const count=$("#count");document.body.insertAdjacentHTML("beforeend",'<p class="sr" role="status" id="say"></p>');let last=+count.textContent;new MutationObserver(()=>{const n=+count.textContent;count.classList.remove("bump");if(n>last){void count.offsetWidth;count.classList.add("bump");setTimeout(()=>count.classList.remove("bump"),320);$("#say").textContent=`Added to cart. ${n} ${n==1?"item":"items"} in your cart.`}last=n}).observe(count,{childList:true});
page();
