const DAYS={fr:["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"],en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]};
const W=[[720,900],[1020,1410]],H=[[[720,1410]],W,[],W,W,[[1020,1410]],[[720,1410]]];
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
let L="fr",cat=-1;
try{L=localStorage.getItem("lang")||"fr"}catch(e){}
const fm=m=>String(m/60|0).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const hrs=d=>H[d].map(r=>fm(r[0])+" – "+fm(r[1])).join(", ")||T[L].closed;
const pic=(src,c)=>`<div class="pic"><i>✦</i>${src?`<img src="${src}" alt="${c}" loading="lazy" onerror="this.remove()">`:""}</div>`;
const card=(d,i)=>`<article class="dish">${d[5]?pic(d[5],d[1+i]):""}<div><h3>${d[1+i]}</h3><strong>${d[6]}</strong></div></article>`;
function dishes(){const i=L=="fr"?0:1;
if($(".cards"))$(".cards").innerHTML=DISHES.filter(d=>d[5]).map(d=>card(d,i)).join("");
if(!$(".menu"))return;
const q=$("#q").value.trim().toLowerCase();
$(".tabs").innerHTML=[-1,...CATS.keys()].map(c=>`<button class="btn ${c==cat?"gold":""}" data-c="${c}">${c<0?T[L].all:CATS[c][i]}</button>`).join("");
$(".menu").innerHTML=CATS.map((c,k)=>{const l=DISHES.filter(d=>d[0]==k&&(cat<0||cat==k)&&(d[1+i]+d[3+i]).toLowerCase().includes(q));
return l.length?`<div class="group"><h2>✦ ${c[i]} ✦</h2><div>${l.map(d=>card(d,i)).join("")}</div></div>`:""}).join("")||`<p class="center">${T[L].none}</p>`}
function render(){document.documentElement.lang=L;
$$("[data-t]").forEach(e=>e.textContent=T[L][e.dataset.t]);
$$("[data-p]").forEach(e=>e.placeholder=T[L][e.dataset.p]);
const p=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Brussels",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m=p.hour*60+ +p.minute;
if($("#state")){$("#state").textContent=H[d].some(r=>m>=r[0]&&m<r[1])?T[L].open:T[L].shut;$("#now").textContent=hrs(d)}
if($("table"))$("table").innerHTML=[1,2,3,4,5,6,0].map(i=>`<tr class="${i==d?"today":""}"><td>${DAYS[L][i]}</td><td>${hrs(i)}</td></tr>`).join("");
$("#lang").textContent=L=="fr"?"EN":"FR";dishes()}
if($("#q"))$("#q").oninput=dishes;
if($(".tabs"))$(".tabs").onclick=e=>{if(e.target.dataset.c){cat=+e.target.dataset.c;dishes()}};
$("#lang").onclick=()=>{L=L=="fr"?"en":"fr";try{localStorage.setItem("lang",L)}catch(e){}render()};
if($(".gal"))$(".gal").innerHTML=GALLERY.map(s=>pic(s,"Armenian Garden")).join("");
if($("form"))$("form").onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
window.open("https://wa.me/32495147373?text="+encodeURIComponent(`Réservation : ${f.n}, ${f.g} pers., ${f.d} à ${f.h}. ${f.m}`),"_blank")};
$("#yr").textContent=new Date().getFullYear();
addEventListener("scroll",()=>$("header").classList.toggle("on",scrollY>40),{passive:true});
const c=$("canvas"),x=c.getContext("2d"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;let P=[];
const spark=y=>({x:Math.random()*c.width,y,r:Math.random()*1.5+.4,v:Math.random()*.8+.25,s:Math.random()*6});
function size(){c.width=innerWidth;c.height=innerHeight;P=Array.from({length:innerWidth<700?45:100},()=>spark(Math.random()*c.height))}
function draw(t=0){x.clearRect(0,0,c.width,c.height);x.globalCompositeOperation="lighter";
P.forEach((p,i)=>{p.y-=p.v;p.x+=Math.sin(t/800+p.s)*.35;if(p.y<0)P[i]=spark(c.height+10);
const o=Math.max(0,p.y/c.height)*(.55+.45*Math.sin(t/220+p.s*7));
for(const[k,q]of[[5,.08],[2.2,.25],[1,1]]){x.fillStyle=`rgba(255,${k>1?170:220},${k>1?60:150},${o*q})`;x.beginPath();x.arc(p.x,p.y,p.r*k,0,7);x.fill()}});
requestAnimationFrame(draw)}
addEventListener("resize",size);size();if(!calm)draw();
render();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
$$("section h2,.orn,.story>*,.cards,.gal .pic,.visit>*,form,.trio figure").forEach(e=>{e.classList.add("rv");io.observe(e)});
addEventListener("scroll",()=>$(".bar").style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight)})`,{passive:true});
if(matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches){
$$(".gal .pic").forEach(p=>{p.onmousemove=e=>{const r=p.getBoundingClientRect();p.style.transform=`perspective(600px) rotateY(${(e.clientX-r.left)/r.width*14-7}deg) rotateX(${7-(e.clientY-r.top)/r.height*14}deg)`};p.onmouseleave=()=>p.style.transform=""})}
