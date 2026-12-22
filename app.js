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
pants:'M62 24h76l6 30 14 122-40 4-18-100-18 100-40-4 14-122z'};
const MARK=(n,y,X)=>({"Okawari Tee":`<path d="M115 ${70+y}h18q-1 9-9 9t-9-9z" fill="${X}"/>`,"Night Bus Tee + CD":`<rect x="115" y="${66+y}" width="18" height="11" rx="3" fill="none"/>`,"Loud Lunch Tee + CD":`<path d="M115 ${76+y}l5-10 4 7 4-9 5 12" fill="none" stroke="${X}" stroke-width="2"/>`,"Shuden Tee":`<path d="M114 ${74+y}h20" stroke="${X}" stroke-width="3"/>`,"Side B Tee":T("B",78+y,13,124)}[n]||"");
const art=(p,c=p.c[0],back=false)=>{
 const n=parseInt(c.slice(1),16),light=(n>>16)*.3+(n>>8&255)*.6+(n&255)*.1>140,ink=light?"#14241b":"#f4f1e8",X=c=="#d8432f"?"#f0c94a":"#e4572e",t=p.t;
 let d=`<path d="${BODY[t]}" fill="${c}" stroke="#0e2015" stroke-width="2"/>`;
 if(t=="tee")d+=sh("M54 80q12 40 0 92l14 3q8-50-14-95zM146 80q-10 30 4 92l-16 3q-12-55 12-95z")+ln("M56 80L60 52M144 80l-4-28M23 87l25 10M177 87l-25 10M55 166q45 8 90 0")+`<path d="M72 34q28 ${back?14:34} 56 0" fill="none" stroke="#000" opacity=".3" stroke-width="6"/>`;
 if(t=="hoodie")d+=sh("M58 108l4 66 14 2q-6-40-18-68zM142 108l-4 66-18 2q6-45 22-68z")+ln("M58 108l4-44M142 108l-4-44M17 155l25 7M183 155l-25 7M56 163q44 7 88 0")+(back?`<path d="M74 42q-4 46 26 52q30-6 26-52q-26 10-52 0z" fill="${c}" stroke="#0e2015" stroke-width="2"/>`+sh("M100 52v42q-30-6-26-52z"):`<path d="M74 42q2-30 26-30t26 30q-10 30-26 34q-16-4-26-34z" fill="${c}" stroke="#0e2015" stroke-width="2"/>`+sh("M82 40q4-18 18-18t18 18q-8 20-18 24q-10-4-18-24z")+`<path d="M70 130h60l12 32H58z" fill="#000" fill-opacity=".08" stroke="#0e2015"/><path d="M90 72v34M110 72v34" stroke="${ink}" stroke-width="2.5"/>`);
 if(t=="pants")d+=sh("M62 54l-8 110 16 2 14-110zM138 54l8 110-16 2-14-110z")+ln("M60 36h80M100 36v44M66 36q0 24-20 28M134 36q0 24 20 28M45 166l39 4M155 166l-39 4")+(p.n=="Platform Cargo"?`<path d="M50 96h26l-4 34H46zM150 96h-26l4 34h26z" fill="${c}" stroke="#0e2015"/>`+ln("M49 105h26M151 105h-26"):p.n=="Crosswalk Pants"?[96,110,124,138].map(y=>`<path d="M${62-(y-96)/9} ${y}h18" stroke="${ink}" stroke-width="6"/>`).join(""):"");
 if(t!="pants"){const y=t=="hoodie"?12:0;
  if(back){const f=BACK[p.n];if(f)d+=`<g fill="${ink}" stroke="${ink}" transform="translate(${t=="hoodie"?"15 30) scale(.85":"0 0"})">${f(X)}</g>`}
  else d+=`<g fill="${ink}">${p.n=="Static Tee"||p.n=="Signal Tee"?"":MARK(p.n,y,X)+T(p.n.split(" ")[0].toUpperCase(),86+y,7,124)}</g>`}
 return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.n}, ${back?"back":"front"}" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`};
const disc=p=>`<span class="disc" style="--a:${p.f=="nightbus"?"#5b6cff":"#ff5a36"};--b:${p.f=="nightbus"?"#101338":"#ffd23f"}"></span>`;
// Photo in images/ (tee.jpg, hoodie.jpg, pants.jpg) replaces the drawing
const pic=p=>`<div class="pic">${art(p)}<img src="images/${p.n.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.jpg" alt="${p.n}" hidden onload="this.hidden=false;this.previousElementSibling.remove()">${p.cd?disc(p):""}</div>`;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const SIZES=["S","M","L","XL"],STATUS=["Received","Packed","Shipped","Delivered"];
let stock=[],lowMap={},gen=0;
const out=(i,s)=>stock.includes(i+s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let cart=[];try{cart=JSON.parse(localStorage.getItem("manpuku2"))||[]}catch(e){}
function add(i,color,size){if(out(i,size))return;const x=cart.find(x=>x.i==i&&x.color==color&&x.size==size);x?x.qty=(x.qty||1)+1:cart.push({i,color,size,qty:1});save()}
function save(){try{localStorage.setItem("manpuku2",JSON.stringify(cart))}catch(e){}$("#count").textContent=cart.reduce((s,x)=>s+(x.qty||1),0)}
const row=(p)=>`<div class="row"><span>${p.n}</span><span>$${p.p}</span></div>`;
const card=(p,i)=>`<a href="/product?id=${i}">${pic(p)}${row(p)}</a>`;
const cdVars=p=>`--a:${p.f=="nightbus"?"#5b6cff":"#ff5a36"};--b:${p.f=="nightbus"?"#101338":"#ffd23f"}`;

/* ---------- music: one player that outlives page changes ---------- */
const AU=new Audio();AU.preload="none";let cur=null,level=40;
try{const v=localStorage.getItem("volume");if(v!==null)level=+v}catch(e){}
// squared so the low end of the slider has room
const setVolume=v=>{level=v;AU.volume=(v/100)**2;try{localStorage.setItem("volume",v)}catch(e){}$$(".vol input").forEach(i=>i.value=v)};
setVolume(level);
// iOS ignores volume set from a page, so no slider there
const canVolume=(()=>{const a=new Audio();a.volume=.5;return a.volume===.5})()&&!/iP(hone|ad|od)/.test(navigator.userAgent);
const volHTML=()=>canVolume?`<label class="vol"><span>Vol</span><input type="range" min="0" max="100" value="${level}" aria-label="Volume"></label>`:"";
const fmt=s=>isFinite(s)?Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"0:00";
function play(i){if(cur===i){AU.paused?AU.play():AU.pause();return}cur=i;AU.src=P[i].cd.track+".mp3";AU.play().catch(()=>{})}
const bar=document.createElement("aside");bar.className="player-bar";bar.hidden=true;bar.setAttribute("aria-label","Music player");
bar.innerHTML=`<span class="cdbig"></span><div class="now"><b></b><small></small></div><button class="pp" data-label="Play">Play</button>${volHTML()}<button class="stop" aria-label="Stop and close player">✕</button>`;
function sync(){
 bar.hidden=cur===null||!!$("#albums");document.body.classList.toggle("playing",!bar.hidden);
 if(cur!==null){const p=P[cur];bar.querySelector(".cdbig").style.cssText=cdVars(p);bar.querySelector("b").textContent=p.cd.name;bar.querySelector("small").textContent=p.cd.title;bar.querySelector(".pp").dataset.pp=cur}
 $$("[data-pp]").forEach(b=>{const on=+b.dataset.pp===cur&&!AU.paused;b.textContent=on?"Pause":b.dataset.label;b.setAttribute("aria-pressed",on);
  const box=b.closest(".cdcard,#product,.player-bar"),d=box&&box.querySelector(".disc,.cdbig");if(d)d.classList.toggle("spin",on)});
 progress();
}
function progress(){$$(".cdcard").forEach(c=>{const mine=+c.querySelector(".pp").dataset.pp===cur;c.querySelector(".seek").value=mine?AU.currentTime/(AU.duration||1)*1000:0;c.querySelector(".time").textContent=mine?fmt(AU.currentTime)+" / "+fmt(AU.duration):"0:00"})}
AU.onplay=AU.onpause=AU.onended=sync;AU.ontimeupdate=progress;

/* ---------- empty cart: the capsule ring ---------- */
const emptyHTML=()=>`<div class="empty"><h2>Nothing in your cart yet</h2><p><a class="btn" href="/shop">Browse all shirts</a></p></div>
<section class="gacha" aria-labelledby="gh"><h2 id="gh">You might like</h2>
<div class="stage"><div class="ring">${P.map((p,i)=>`<a href="/product?id=${i}" style="--i:${i}" draggable="false" aria-label="${p.n}, $${p.p}">${art(p)}</a>`).join("")}</div></div>
<p class="pickname" aria-live="polite"></p>
<div class="turns"><button data-turn="-1" aria-label="Previous">←</button><button class="spinit"><i aria-hidden="true"></i>Spin</button><button data-turn="1" aria-label="Next">→</button></div></section>`;
function gacha(){
 const g=$(".gacha");if(!g)return;const ring=g.querySelector(".ring"),items=[...ring.children],N=items.length,name=g.querySelector(".pickname");let k=0,timer,x0=null,dragged=false;
 const go=(n,long)=>{k=n;const front=((k%N)+N)%N,wait=still()?0:long?2600:450;
  ring.style.transitionDuration=wait+"ms";ring.style.setProperty("--k",k);clearTimeout(timer);
  items.forEach((a,i)=>{a.classList.toggle("front",i==front&&!long);a.tabIndex=i==front?0:-1});
  const land=()=>{items[front].classList.add("front");name.innerHTML=`<a href="/product?id=${front}">${P[front].n} · $${P[front].p}</a>`};
  if(long){name.textContent="…";timer=setTimeout(land,wait)}else land()};
 go(0);
 g.querySelectorAll("[data-turn]").forEach(b=>b.onclick=()=>go(k+ +b.dataset.turn));
 g.querySelector(".spinit").onclick=()=>go(k+N*2+1+Math.random()*(N-1)|0,true);
 // a side item turns to the front first; the front one opens
 ring.onclick=e=>{const a=e.target.closest("a");if(!a)return;const i=items.indexOf(a),front=((k%N)+N)%N;if(dragged||i!=front){e.preventDefault();e.stopPropagation();if(!dragged){let d=i-front;if(d>N/2)d-=N;if(d<-N/2)d+=N;go(k+d)}}};
 const stage=g.querySelector(".stage");
 stage.onpointerdown=e=>{x0=e.clientX;dragged=false};
 stage.onpointerup=stage.onpointercancel=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>30){dragged=true;go(k-Math.sign(d)*Math.max(1,Math.round(Math.abs(d)/90)))}};
}

/* ---------- cart ---------- */
function draw(){
 const empty=!cart.length;
 $(".cartgrid").classList.toggle("solo",empty);
 $("#items").innerHTML=empty?emptyHTML():cart.map((x,n)=>{const p=P[x.i];return `<div class="line"><div style="width:80px">${art(p,x.color)}</div><div style="margin-right:auto"><b>${p.n}</b><div class="edit"><select data-size="${n}" aria-label="Size">${SIZES.map(s=>`<option${s==x.size?" selected":""}>${s}</option>`).join("")}</select>${p.c.map((c,k)=>`<button class="swatch" style="background:${c}" data-l="${n}" data-c="${c}" aria-label="Color ${k+1}" aria-pressed="${c==x.color}"></button>`).join("")}</div></div><span class="qty"><button data-step="-1" data-at="${n}" aria-label="One less">−</button>${x.qty||1}<button data-step="1" data-at="${n}" aria-label="One more">+</button></span><span>$${p.p*(x.qty||1)}</span><button data-n="${n}">Remove</button></div>`}).join("");
 $("#summary").hidden=empty;if(empty)gacha();
 const sum=cart.reduce((s,x)=>s+P[x.i].p*(x.qty||1),0),ship=!sum||sum>=107?0:7;
 $("#sub").textContent="$"+sum;$("#shipcost").textContent=ship?"$"+ship:"Free";$("#total").textContent="$"+(sum+ship);
 $("#bar i").style.width=Math.min(100,sum/107*100)+"%";
 $("#shipnote").textContent=ship?`Add $${107-sum} more for free shipping.`:"You have free shipping.";
}
function cartPage(){
 draw();
 $("#items").onclick=e=>{const n=e.target.dataset.n;if(n){cart.splice(n,1);save();draw()}};
 const f=$("#summary form");f.noValidate=true;
 const inputs=[...f.querySelectorAll("input")];
 const check=i=>{const v=i.value.trim(),m=!v?`Add your ${i.placeholder.toLowerCase()} so we can send this.`:i.type=="email"&&!/^\S+@\S+\.\S+$/.test(v)?"Check that email address.":"";
  i.nextElementSibling.textContent=m;i.classList.toggle("bad",!!m);return !m};
 inputs.forEach(i=>{i.insertAdjacentHTML("afterend",'<small class="err" aria-live="polite"></small>');i.oninput=()=>i.classList.contains("bad")&&check(i)});
 f.onsubmit=async e=>{e.preventDefault();const bad=inputs.filter(i=>!check(i));if(bad.length)return bad[0].focus();
  const btn=f.querySelector("button"),note=$("#shipnote"),was=btn.textContent;btn.disabled=true;btn.textContent="Placing order…";
  const v=Object.fromEntries(inputs.map(i=>[i.name,i.value.trim()]));
  try{const r=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({given:v.first,family:v.last,email:v.email,address:v.address,items:cart.map(x=>({i:x.i,size:x.size,color:x.color,qty:x.qty||1}))})}),d=await r.json().catch(()=>({}));
   if(!r.ok||!d.number)$("#formerr").textContent=d.error||"Something went wrong. Try again.";
   else{cart=[];save();draw();$("#items").innerHTML=`<div class="empty"><h2>Order placed</h2><p>Your order number is <b>${esc(d.number)}</b>. Keep it, with your email, to track the order.</p><p><a class="btn" href="/track">Track this order</a></p></div>`;f.reset();scrollTo({top:0})}
  }catch(x){$("#formerr").textContent="Can’t reach the store. Try again."}
  btn.disabled=false;btn.textContent=was};
}

/* ---------- other pages ---------- */
function productPage(){
 const id=+new URLSearchParams(location.search).get("id")||0,p=P[id]||P[0],n=P.indexOf(p),pants=p.t=="pants";let color=p.c[0],size="M",back=false;
 const fit={S:[.84,104,68],M:[.92,112,71],L:[1,120,74],XL:[1.08,128,77]};
 $("#product").innerHTML=`${pic(p)}<div><h1>${p.n}</h1><p class="price">$${p.p}</p>
 <div class="pick">${p.c.map((c,i)=>`<button class="dot" style="background:${c}" data-c="${c}" aria-label="Color ${i+1}" aria-pressed="${!i}"></button>`).join("")}</div>
 <div class="pick">${SIZES.map(s=>`<button data-s="${s}" aria-pressed="${s==size}">${s}</button>`).join("")}</div>
 <div class="actions"><button id="add">Add to cart</button><button id="flip">See the back</button><a id="view" href="/cart" hidden><u>View cart</u></a></div>
 <p id="low" class="ship"></p><p id="fit"></p><details><summary>Size guide</summary><p>S: chest 104, length 68, waist 68<br>M: chest 112, length 71, waist 76<br>L: chest 120, length 74, waist 84<br>XL: chest 128, length 77, waist 92<br>All in cm.</p></details>
 ${p.cd?`<div class="pick"><b>CD: ${p.cd.title}</b><button class="pp" data-pp="${n}" data-label="Listen" aria-pressed="false">Listen</button> <small>${p.cd.name}</small></div>`:""}</div>`;
 const measure=()=>{const[k,w,l]=fit[size];$("#product .pic").style.setProperty("--s",k);$("#fit").textContent=pants?`Waist ${w-36} cm · Length ${l+30} cm`:`Chest ${w} cm · Length ${l} cm`;const left=lowMap[n+size];$("#low").textContent=left?`Only ${left} left in this size.`:""};
 measure();
 $("#product").onclick=e=>{const b=e.target.closest("button");if(!b||b.classList.contains("pp"))return;
  if(b.id=="flip"){back=!back;b.textContent=back?"See the front":"See the back";const s=$(".pic svg");if(s){s.outerHTML=art(p,color,back);$(".pic svg").classList.add("turned")}return}
  if(b.id=="add"){add(n,color,size);b.textContent="Added ✓";setTimeout(()=>b.textContent="Add to cart",900);$("#view").hidden=false;return}
  b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));
  if(b.dataset.s)size=b.dataset.s;else{color=b.dataset.c;const s=$(".pic svg");if(s)s.outerHTML=art(p,color,back)}
  measure();$("#add").textContent="Add to cart"};
 $("main").insertAdjacentHTML("beforeend",'<h2>Also in rotation</h2><div class="grid">'+[1,2,3,4].map(k=>{const i=(n+k)%P.length;return card(P[i],i)}).join("")+'</div>');
}
function shopPage(){
 const filters=$("#filters"),opts=[...filters.children];
 const box=document.createElement("div");box.className="dd";
 box.innerHTML=`<button class="dd-top" aria-expanded="false"></button><div class="dd-list">${opts.map(b=>`<button data-go="${b.dataset.f}">${b.textContent}</button>`).join("")}</div>`;
 filters.before(box);
 const q=document.createElement("input");q.type="search";q.placeholder="Search shirts, pants, hoodies";q.setAttribute("aria-label","Search");$("#grid").before(q);
 const apply=()=>{const on=$("#filters [aria-pressed=true]"),f=on.dataset.f,s=q.value.trim().toLowerCase();
  [...$("#grid").children].forEach((el,i)=>el.hidden=!((f=="all"||(f=="cd"?P[i].cd:P[i].t==f))&&P[i].n.toLowerCase().includes(s)));box.firstChild.textContent=on.textContent};
 q.oninput=apply;
 filters.onclick=e=>{if(!e.target.dataset.f)return;opts.forEach(b=>b.setAttribute("aria-pressed",b==e.target));apply()};
 const b=location.hash&&opts.find(b=>b.dataset.f==location.hash.slice(1));b?b.click():apply();
}
function trackPage(){
 $("#track").onsubmit=async e=>{e.preventDefault();const res=$("#result");
  try{const r=await fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({no:$("#no").value,email:$("#em").value})});
   if(r.status==404){res.innerHTML="<p>No order matches that number and email.</p>";return}
   if(!r.ok)throw 0;const o=await r.json();
   res.innerHTML=`<h2>${esc(o.number)}</h2><ol class="steps">${STATUS.map((s,n)=>`<li class="${n<=o.status?"done":""}">${s}</li>`).join("")}</ol>`
  }catch(x){res.innerHTML="<p>Can’t reach the store. Try again.</p>"}};
}
const J={"Content-Type":"application/json"},put=b=>fetch("/api/staff",{method:"PUT",headers:J,body:JSON.stringify(b)});
async function staff(){const r=await fetch("/api/staff");
 if(r.status==401){$("#staff").innerHTML='<form id="login"><label class="lab"><span>Staff password</span><input type="password" id="pw" aria-label="Staff password" autocomplete="current-password"></label><button>Sign in</button><small class="err" id="lerr"></small></form>';
  $("#login").onsubmit=async e=>{e.preventDefault();const l=await fetch("/api/staff",{method:"POST",headers:J,body:JSON.stringify({password:$("#pw").value})});l.ok?staff():$("#lerr").textContent="Wrong password."};return}
 if(!r.ok){$("#staff").innerHTML="<p>The store backend isn't reachable.</p>";return}
 const{orders:o,stock:st}=await r.json(),money=o.reduce((s,x)=>s+x.total,0),q=new Map(st.map(x=>[x.i+x.size,x.qty]));window.__orders=o;
 const inv=P.map((p,i)=>`<div class="line"><b style="margin-right:auto">${p.n}</b>${SIZES.map(s=>`<span class="qty"><small>${s}</small><button data-rs="-1" data-i="${i}" data-s="${s}" aria-label="One less ${s}">−</button><span class="${q.get(i+s)?"":"zero"}">${q.get(i+s)??0}</span><button data-rs="1" data-i="${i}" data-s="${s}" aria-label="One more ${s}">+</button></span>`).join("")}</div>`).join("");
 $("#staff").innerHTML=`<div class="stats"><b>${o.length}<small>Orders</small></b><b>$${money}<small>Sales</small></b><b>${o.filter(x=>x.status<2).length}<small>To ship</small></b><b>${st.filter(x=>!x.qty).length}<small>Sizes sold out</small></b></div>`
 +`<details><summary>Inventory</summary>${inv}</details><h2>Orders</h2><div class="pick"><input type="search" id="find" placeholder="Search orders" aria-label="Search orders"><button id="csv">Export CSV</button><button id="out">Sign out</button></div>`
 +o.map(x=>`<article class="order" data-t="${esc((x.number+x.given_name+" "+x.family_name+x.email).toLowerCase())}"><div class="row"><span>${esc(x.number)} · ${esc(x.given_name)} ${esc(x.family_name)}</span><span>$${x.total}</span></div><p>${x.items.map(t=>`${t.qty}× ${esc(P[t.i].n)}, ${t.size}`).join("<br>")}</p><p>${esc(x.address)} · ${esc(x.email)}</p><div class="pick"><select data-o="${esc(x.number)}" aria-label="Status">${STATUS.map((s,k)=>`<option value="${k}"${k==x.status?" selected":""}>${s}</option>`).join("")}</select><button data-rm="${esc(x.number)}">Delete</button></div></article>`).join("")||"<p>No orders yet.</p>"}
function staffPage(){staff();
 $("#staff").onchange=async e=>{if(e.target.dataset.o){await put({number:e.target.dataset.o,status:+e.target.value});staff()}};
 $("#staff").oninput=e=>{if(e.target.id=="find")document.querySelectorAll(".order").forEach(x=>x.hidden=!x.dataset.t.includes(e.target.value.toLowerCase()))};
 $("#staff").onclick=async e=>{const d=e.target.dataset;
  if(d.rs){await put({restock:{i:+d.i,size:d.s,delta:+d.rs}});const open=document.querySelector("#staff details").open;await staff();document.querySelector("#staff details").open=open}
  if(d.rm&&confirm("Delete order "+d.rm+"?")){await put({remove:d.rm});staff()}
  if(e.target.id=="out"){await fetch("/api/staff",{method:"DELETE"});staff()}
  if(e.target.id=="csv"){const rows=[["number","name","email","address","total","status","items"],...window.__orders.map(x=>[x.number,x.given_name+" "+x.family_name,x.email,x.address,x.total,STATUS[x.status],x.items.map(t=>t.qty+"x "+P[t.i].n+" "+t.size).join("; ")])];
   const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n")],{type:"text/csv"}));a.download="orders.csv";a.click()}}}

function applyStock(){
 $$(".card").forEach(c=>{const b=c.querySelector(".quick");if(!b||c.querySelector(".sold"))return;const i=+b.dataset.q,free=SIZES.filter(s=>!out(i,s));
  if(!free.length){b.remove();c.insertAdjacentHTML("beforeend",'<span class="sold">Sold out</span>')}
  else{if(out(i,"M"))b.onclick=()=>add(i,P[i].c[0],free[0]);if(SIZES.some(s=>lowMap[i+s]))c.insertAdjacentHTML("beforeend",'<span class="sold few">Few left</span>')}});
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
 if($("#lineup"))$("#lineup").innerHTML=P.slice(0,3).map((p,i)=>`<a href="/product?id=${i}">${art(p)}</a>`).join("");
 if($("#stack"))$("#stack").innerHTML=[3,1,8,12].map((i,k)=>art(P[i],["#2b2b2b","#8fa68b","#ffffff","#2b2b2b"][k])).join("");
 if($("#tally"))$("#tally").textContent=`${P.length} pieces, ${P.filter(p=>p.cd).length} with a CD`;
 if($("#grid"))$("#grid").innerHTML=P.map(card).join("");
 if($("#discs"))$("#discs").innerHTML=P.map((p,i)=>p.cd?card(p,i):"").join("");
 if($("#albums"))$("#albums").innerHTML=P.map((p,i)=>p.cd?`<article class="cdcard"><span class="cdbig" style="${cdVars(p)}"></span><div><h2>${p.cd.title}</h2><p>1. ${p.cd.name}</p><div class="player"><button class="pp" data-pp="${i}" data-label="Play" aria-pressed="false">Play</button><input class="seek" type="range" min="0" max="1000" value="0" aria-label="Seek ${p.cd.name}"><span class="time">0:00</span>${volHTML()}</div><a class="btn" href="/product?id=${i}">Get the shirt · $${p.p}</a></div></article>`:"").join("");
 if($(".eq"))$(".eq").innerHTML=Array.from({length:64},()=>`<i style="height:${15+Math.random()*85|0}%;animation-duration:${(.35+Math.random()*.8).toFixed(2)}s;animation-delay:-${Math.random().toFixed(2)}s"></i>`).join("");
 if($("#product"))productPage();
 $$(".grid:not(#discs)>a").forEach(l=>{const i=+l.href.split("id=")[1],d=document.createElement("div");d.className="card";l.replaceWith(d);d.innerHTML=`<button class="quick" aria-label="Add to cart" data-q="${i}">+</button>`;d.prepend(l)});
 if($("#filters"))shopPage();
 if($("#items"))cartPage();
 if($("#track"))trackPage();
 if($("#staff"))staffPage();
 $$(".grid>*,main h2:not(#gh),.text p").forEach((el,i)=>{el.classList.add("rise");el.style.transitionDelay=i%4*80+"ms";see.observe(el)});
 $$("body>nav a:not(:first-child)").forEach(l=>norm(location.pathname)==l.getAttribute("href")?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));
 sync();
 if($(".card,#add"))fetch("/api/stock").then(r=>r.ok?r.json():Promise.reject()).then(d=>{if(mine!=gen)return;stock=d.out;lowMap=d.low||{};applyStock()}).catch(()=>{});
}

/* ---------- record transition + page swapping (keeps the music going) ---------- */
const PAGES=[["index","Home"],["shop","Shirts"],["listen","Listen"],["cart","Cart"],["track","Track"],["faq","FAQ"],["contact","Contact"],["privacy","Privacy"],["staff","Staff"]];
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
 if(t.closest(".stop")){AU.pause();cur=null;sync()}
 if(quick){const i=+quick.dataset.q;add(i,P[i].c[0],"M");quick.textContent="✓";setTimeout(()=>quick.textContent="+",1000)}
 if(d.l){cart[d.l].color=d.c;save();draw()}
 if(d.step){const x=cart[d.at];x.qty=Math.max(1,(x.qty||1)+ +d.step);save();draw()}
 if(dd){const set=v=>{dd.classList.toggle("open",v);dd.firstChild.setAttribute("aria-expanded",v)};
  if(d.go){$(`[data-f="${d.go}"]`).click();set(false)}else if(t.closest(".dd-top"))set(!dd.classList.contains("open"));else if(!dd.contains(t))set(false)}
 const l=t.closest("a[href]");
 if(!l||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||l.target||l.hasAttribute("download")||!/^\/[a-z]*([?#]|$)/.test(l.getAttribute("href")))return;
 e.preventDefault();const u=new URL(l.href);
 if(key(u)==key(shown)){scrollTo({top:0,behavior:"smooth"});return}
 history.replaceState({y:scrollY},"");go(u,true);
});
document.addEventListener("keydown",e=>{const dd=$(".dd");if(e.key=="Escape"&&dd){dd.classList.remove("open");dd.firstChild.setAttribute("aria-expanded",false)}});
document.addEventListener("change",e=>{const d=e.target.dataset;if(d.size){cart[d.size].size=e.target.value;save()}});
document.addEventListener("input",e=>{const t=e.target;
 if(t.closest(".vol"))setVolume(+t.value);
 const c=t.classList.contains("seek")&&t.closest(".cdcard");if(c&&+c.querySelector(".pp").dataset.pp===cur&&AU.duration)AU.currentTime=t.value/1000*AU.duration});

document.body.append(bar,deck);
save();
// cart count bumps when something lands in it
const count=$("#count");document.body.insertAdjacentHTML("beforeend",'<p class="sr" role="status" id="say"></p>');let last=+count.textContent;new MutationObserver(()=>{const n=+count.textContent;count.classList.remove("bump");if(n>last){void count.offsetWidth;count.classList.add("bump");setTimeout(()=>count.classList.remove("bump"),320);$("#say").textContent=`Added to cart. ${n} ${n==1?"item":"items"} in your cart.`}last=n}).observe(count,{childList:true});
page();
