const P=[
{n:"Everyday Tee",t:"tee",p:28,c:["#ffffff","#1f4d36","#d9b44a"]},
{n:"Slow Hoodie",t:"hoodie",p:64,c:["#8fa68b","#ece6d8","#2b2b2b"]},
{n:"Wide Pants",t:"pants",p:52,c:["#4d5b3c","#c8b594","#2b2b2b"]},
{n:"Night Bus Tee + CD",t:"tee",f:"nightbus",p:42,c:["#2b2b2b","#ffffff"],cd:{title:"Night Bus",bpm:92,notes:[220,262,330,262,196,247,294,247]}},
{n:"Loud Lunch Tee + CD",t:"tee",f:"overdrive",p:42,c:["#c6f432","#ffffff"],cd:{title:"Loud Lunch",bpm:140,notes:[330,330,392,440,330,494,440,392]}}];
P.push(
{n:"Shuden Tee",t:"tee",p:32,c:["#111111","#ffffff"],k:"終電"},
{n:"Static Tee",t:"tee",p:32,c:["#ffffff","#1f4d36"],k:"雑音"},
{n:"Yakin Tee",t:"tee",p:34,c:["#1f4d36","#111111"],k:"夜勤"},
{n:"Side B Tee",t:"tee",p:32,c:["#c6f432","#ffffff"],k:"裏面"},
{n:"Signal Tee",t:"tee",p:34,c:["#d8432f","#111111"],k:"信号"},
{n:"Okujo Hoodie",t:"hoodie",p:68,c:["#111111","#1f4d36"],k:"屋上"},
{n:"Feedback Hoodie",t:"hoodie",p:72,c:["#c6f432","#8a8f8a"],k:"残響"},
{n:"Crosswalk Pants",t:"pants",p:56,c:["#111111","#8a8f8a"],k:""},
{n:"Platform Cargo",t:"pants",p:62,c:["#4d5b3c","#c8b594"],k:""});
const S={
tee:'<path d="M70 35L30 55l15 40 22-8v78h66V87l22 8 15-40-40-20q-30 25-60 0z"/><path fill="none" d="M70 35q30 40 60 0M67 156h66"/>',
hoodie:'<path d="M72 45q28-45 56 0l32 18 18 108-24 4-16-80v77H62V95l-16 80-24-4L40 63z"/><path fill="none" d="M72 45q28 55 56 0M80 135h40l12 30H68zM92 70v28M108 70v28"/>',
pants:'<path d="M58 25h84l20 155h-48l-14-95-14 95H38z"/><path fill="none" d="M57 40h86M100 40v45M65 40q0 25-18 30M135 40q0 25 18 30"/>'};
const art=(p,c=p.c[0])=>`<svg viewBox="0 0 200 200" role="img" aria-label="${p.n}" fill="${c}" stroke="#12301f" stroke-width="2" stroke-linejoin="round">${S[p.t]}${p.k?`<text x="100" y="112" text-anchor="middle" font-family="Dela Gothic One,sans-serif" font-size="26" fill="#c6f432" stroke="#12301f" stroke-width="4" paint-order="stroke">${p.k}</text>`:""}</svg>`;
const disc='<span class="disc"></span>';
// Photo in images/ (tee.jpg, hoodie.jpg, pants.jpg) replaces the drawing
const pic=p=>`<div class="pic">${art(p)}<img src="images/${p.n.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.jpg" alt="${p.n}" hidden onload="this.hidden=false;this.previousElementSibling.remove()">${p.cd?disc:""}</div>`;
const $=s=>document.querySelector(s);
let cart=[];try{cart=JSON.parse(localStorage.getItem("manpuku2"))||[]}catch(e){}
function save(){try{localStorage.setItem("manpuku2",JSON.stringify(cart))}catch(e){}$("#count").textContent=cart.length}
save();
if($("#lineup"))$("#lineup").innerHTML=P.slice(0,3).map((p,i)=>`<a href="product.html?id=${i}">${art(p)}</a>`).join("");
if($("#grid"))$("#grid").innerHTML=P.map((p,i)=>`<a href="product.html?id=${i}">${pic(p)}<div class="row"><span>${p.n}</span><span>$${p.p}</span></div></a>`).join("");
if($("#product")){
 const p=P[new URLSearchParams(location.search).get("id")]||P[0];let color=p.c[0],size="M";
 $("#product").innerHTML=`${pic(p)}<div><h1>${p.n}</h1><h2>$${p.p}</h2>
 <div class="pick">${p.c.map((c,i)=>`<button class="dot" style="background:${c}" data-c="${c}" aria-label="Color ${i+1}" aria-pressed="${!i}"></button>`).join("")}</div>
 <div class="pick">${["S","M","L","XL"].map(s=>`<button data-s="${s}" aria-pressed="${s==size}">${s}</button>`).join("")}</div><button id="add">Add to cart</button>${p.cd?`<div class="pick"><b>CD: ${p.cd.title}</b><button id="play">Play preview</button></div>`:""}</div>`;
 $("#product").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.id=="play")return play(b,p.cd);
  if(b.id){cart.push({i:P.indexOf(p),color,size});save();b.textContent="Added";$("#view").hidden=false;return}
  b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));
  if(b.dataset.s)size=b.dataset.s;else{color=b.dataset.c;const s=$(".pic svg");if(s)s.setAttribute("fill",color)}
  $("#add").textContent="Add to cart"};
}
function draw(){
 $("#items").innerHTML=cart.map((x,n)=>`<div class="line"><div style="width:70px">${art(P[x.i],x.color)}</div><b style="margin-right:auto">${P[x.i].n}, ${x.size}</b><span>$${P[x.i].p}</span><button data-n="${n}">Remove</button></div>`).join("")||'<p>Your cart is empty. <a href="shop.html"><u>Go to the shop</u></a></p>';
 $("#total").textContent="$"+cart.reduce((a,x)=>a+P[x.i].p,0);$("form").hidden=!cart.length;
}
if($("#items")){draw();
 $("#items").onclick=e=>{const n=e.target.dataset.n;if(n){cart.splice(n,1);save();draw()}};
 $("form").onsubmit=e=>{e.preventDefault();cart=[];save();draw();$("#items").innerHTML="<h2>Order placed. Thank you.</h2>";e.target.reset()};
}

let audio,timer,playing;
function stop(){clearInterval(timer);if(playing){playing.textContent="Play preview";$(".disc").classList.remove("spin")}playing=null}
function play(btn,cd){
 if(playing)return stop();
 audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();
 let i=0;playing=btn;btn.textContent="Stop";$(".disc").classList.add("spin");
 timer=setInterval(()=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
  o.type="triangle";o.frequency.value=cd.notes[i++%cd.notes.length];
  g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);
  o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.3)},30000/cd.bpm);
}
if($("#discs"))$("#discs").innerHTML=P.map((p,i)=>p.cd?`<a href="product.html?id=${i}">${pic(p)}<div class="row"><span>${p.n}</span><span>$${p.p}</span></div></a>`:"").join("");

if($("#filters"))$("#filters").onclick=e=>{const f=e.target.dataset.f;if(!f)return;
 $("#filters").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b==e.target));
 $("#grid").querySelectorAll("a").forEach((el,i)=>el.hidden=!(f=="all"||(f=="cd"?P[i].cd:P[i].t==f)))};

document.querySelectorAll("nav a:not(:first-child)").forEach(l=>{if(location.pathname.endsWith(l.getAttribute("href")))l.setAttribute("aria-current","page")});
