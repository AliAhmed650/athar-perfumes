/* ===== إعداداتك: غيّر رقم الواتساب هنا (بكود الدولة من غير +)، مثال: 2010xxxxxxxx ===== */
const CONFIG={whatsapp:"201064872534"};

const T={
ar:{brand:"أثر",tag:"كل عطر يترك حكاية.",heroName:"أقوى معك",heroSub:"جوهر الارتباط.",h1a:"أقوى",h1b:"معك",heroP:"عطر يلتقط الدفء والقوة والقرب في زجاجة واحدة.",discover:"اكتشف العطر",scroll:"مرر للأسفل",
nav1:"العطر",nav2:"المكونات",nav3:"التجربة",nav4:"المجموعة",findNav:"اختر عطرك",home:"البداية",menu:"القائمة",bag:"الحقيبة",
e2:"النفحات الافتتاحية",t2a:"الانطباع",t2b:"الأول.",p2:"بداية آسرة من الانتعاش العطري وشخصية نابضة بالحياة.",accords:"المكونات",ac2:"هيل · فلفل وردي · ورق البنفسج",feel:"الإحساس",feel2:"توابل مضيئة وطاقة منعشة",cap2:"الفصل الثاني: توابل عطرية وحيوية خضراء",
e3:"القلب",t3a:"دفء في",t3b:"قلبه.",p3:"طابع غني ومريح يترك انطباعاً لا يُنسى، تقوده المريمية ويغلفه الكستناء والكراميل.",ac3:"كستناء مسكرة · كراميل عنبري · مريمية",
e4:"العمق",t4a:"دفء",t4b:"يأسرك.",p4:"توقيع حسي من الدفء والعمق والرقي يبقى معك لساعات.",ac4:"فانيليا مدخنة · أخشاب عنبرية · أثر مخملي",
e5:"العطر",t5a:"Stronger",t5b:"With You.",p5:"عطر مميز يعرّفه الدفء والشخصية. حرّك الماوس حول الزجاجة.",sName:"العطر",sHouse:"الدار",sConc:"التركيز",sId:"الهوية",amber:"عنبر دافئ",explore:"استكشف العطر",
e6:"الجاذبية",t6a:"للثقة",t6b:"رائحة.",p6:"تعبير عن التفرد والحضور والارتباط.",q6:"طقس خاص: هادئ، جذاب، وحاضر بلا شك.",
e7:"التوقيع الأخير",s7:"اجعل كل لحظة لا تُنسى.",add:"أضف للحقيبة",all:"كل المجموعة",colT:"المجموعة",
f_all:"الكل",f_warm:"دافئ",f_fresh:"منعش",f_night:"للسهرة",details:"التفاصيل",top_n:"المقدمة",mid_n:"القلب",base_n:"القاعدة",
added:"اتضاف للحقيبة",empty:"الحقيبة فاضية. اختار عطر من المجموعة.",send:"أرسل الطلب على واتساب",bagT:"حقيبتك",
q:["بتحب تحس بإيه؟","هتستخدمه إمتى أكتر؟","أنهي ريحة أقرب لقلبك؟"],
a:[["دفا وحنية","انتعاش ونشاط","غموض وفخامة"],["خروجات وسهرات","الشغل والجامعة","مناسبات خاصة"],["فانيليا وكراميل","حمضيات وبحر","أخشاب وتوابل"]],
match:"العطر الأقرب ليك",again:"ابدأ من الأول",index:"فهرس الصفحة",top:"لفوق ↑",ix:["الجوهر","النفحات الأولى","القلب","العمق","العطر","الجاذبية","التوقيع","المجموعة"],
legal:"متجر أثر مستقل وغير تابع لأي دار عطور. أسماء العطور والعلامات ملك لأصحابها وتُذكر للتعريف بالمنتج فقط."},
en:{brand:"ATHAR",tag:"Every scent leaves a story.",heroName:"STRONGER WITH YOU",heroSub:"The Essence of Connection.",h1a:"Stronger",h1b:"With You",heroP:"A fragrance that captures warmth, intensity and connection.",discover:"Discover the fragrance",scroll:"Scroll to explore",
nav1:"The fragrance",nav2:"The notes",nav3:"The experience",nav4:"Collection",findNav:"Find your scent",home:"Home",menu:"MENU",bag:"BAG",
e2:"The opening notes",t2a:"The First",t2b:"Impression.",p2:"A captivating introduction of aromatic freshness and vibrant character.",accords:"Accords",ac2:"Cardamom · Pink Pepper · Violet Leaf",feel:"Sensation",feel2:"Spiced luminosity and crisp energy",cap2:"Chapter II: aromatic spice and green vitality",
e3:"The heart",t3a:"Warmth at",t3b:"Its Heart.",p3:"A rich, comforting character: aromatic sage wrapped in chestnut and caramel.",ac3:"Glazed chestnut · Ambered caramel · Aromatic sage",
e4:"The depth",t4a:"An Addictive",t4b:"Warmth.",p4:"A sensual signature of warmth, depth and sophistication.",ac4:"Smoked vanilla bean · Amberwoods · Velvety trail",
e5:"The fragrance",t5a:"Stronger",t5b:"With You.",p5:"A distinctive fragrance defined by warmth and character. Move around the bottle.",sName:"Fragrance",sHouse:"House",sConc:"Concentration",sId:"Identity",amber:"Warm Amber",explore:"Explore the fragrance",
e6:"The attraction",t6a:"Confidence Has",t6b:"a Scent.",p6:"An expression of individuality, presence and connection.",q6:"An intimate ritual: unhurried, magnetic, unmistakably present.",
e7:"The final signature",s7:"Make Every Moment Unforgettable.",add:"Add to bag",all:"See the collection",colT:"The Collection",
f_all:"All",f_warm:"Warm",f_fresh:"Fresh",f_night:"Evening",details:"Details",top_n:"Top",mid_n:"Heart",base_n:"Base",
added:"Added to your bag",empty:"Your bag is empty. Pick a fragrance from the collection.",send:"Send order on WhatsApp",bagT:"Your bag",
q:["How do you want to feel?","When will you wear it most?","Which smell draws you in?"],
a:[["Warm and close","Fresh and energetic","Mysterious and rich"],["Nights out","Work and study","Special occasions"],["Vanilla and caramel","Citrus and sea","Woods and spice"]],
match:"Your closest match",again:"Start over",index:"Campaign index",top:"Back to top ↑",ix:["The Essence","The Opening Notes","The Heart","The Depth","The Fragrance","The Attraction","The Final Signature","The Collection"],
legal:"ATHAR is an independent store and is not affiliated with any fragrance house. Product names and trademarks belong to their owners and are used only to identify the products."}};

/* العطور: [ar,en] */
const P={
amber:{n:"Stronger With You",h:"Emporio Armani",c:"Eau de Toilette",mood:["warm","night"],top:["هيل، فلفل وردي، ورق البنفسج","Cardamom, pink pepper, violet leaf"],mid:["مريمية","Sage"],base:["فانيليا، كستناء","Vanilla, chestnut"]},
blue:{n:"Pour Homme",h:"Versace",c:"Eau de Toilette",mood:["fresh"],top:["ليمون، برغموت، نيرولي","Lemon, bergamot, neroli"],mid:["ياقوتية، مريمية، جيرانيوم","Hyacinth, sage, geranium"],base:["تونكا، مسك، عنبر","Tonka, musk, amber"]},
night:{n:"Y Eau de Parfum",h:"Yves Saint Laurent",c:"Eau de Parfum",mood:["night","fresh"],top:["تفاح، زنجبيل، برغموت","Apple, ginger, bergamot"],mid:["مريمية، عرعر، جيرانيوم","Sage, juniper, geranium"],base:["تونكا، أخشاب عنبرية، أرز","Tonka, amberwood, cedar"]},
noir:{n:"Sauvage",h:"Dior",c:"Eau de Parfum",mood:["night","fresh"],top:["برغموت كالابريا","Calabrian bergamot"],mid:["فلفل سيتشوان، لافندر، يانسون نجمي","Sichuan pepper, lavender, star anise"],base:["أمبروكسان، فانيليا","Ambroxan, vanilla"]}};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang=store.get("athar-lang","ar"),bag=store.get("athar-bag",{}),mood="all",answers=[];
const t=k=>T[lang][k],L=()=>lang==="ar"?0:1,rtl=()=>lang==="ar";

function render(){
  document.documentElement.lang=lang;document.documentElement.dir=rtl()?"rtl":"ltr";
  $$("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  $$("[data-t^=t5]").forEach(e=>e.lang="en");
  $("#lang").textContent=rtl()?"EN":"عربي";
  $(".filters").innerHTML=["all","warm","fresh","night"].map(f=>`<button data-f="${f}" class="${f===mood?"on":""}">${t("f_"+f)}</button>`).join("");
  $(".grid").innerHTML=Object.entries(P).map(([k,p])=>`<article class="card${mood==="all"||p.mood.includes(mood)?"":" hide"}">
   <button class="ph" data-view="${k}" aria-label="${p.n}"><img src="${IMG(k)}" alt="${p.h} ${p.n}" loading="lazy"></button>
   <h3 dir="ltr">${p.n}</h3><p>${p.h} · ${p.c}</p><div class="acts"><button data-add="${k}">${t("add")}</button><button data-view="${k}">${t("details")}</button></div></article>`).join("");
  const ids=["essence","opening","heart","depth","fragrance","attraction","signature","collection"];
  $("#findex").innerHTML=ids.map((id,i)=>`<li><span>0${i+1}</span><a href="#${id}">${t("ix")[i]}</a></li>`).join("");
  $("#dots").innerHTML=ids.map((id,i)=>`<a href="#${id}" aria-label="${t("ix")[i]}"></a>`).join("");
  quiz();cart();onScroll();
}
/* في ملف HTML الواحد الصور بتبقى مدمجة */
const IMG=k=>(window.ASSETS&&ASSETS[k])||`assets/${k}.webp`;

/* quiz */
function quiz(){
  const box=$(".quiz"),i=answers.length;
  if(i<3){box.innerHTML=`<div class="steps">${[0,1,2].map(n=>`<i class="${n<=i?"on":""}"></i>`).join("")}</div><h2>${t("q")[i]}</h2><div class="opts">${t("a")[i].map((a,n)=>`<button data-ans="${n}">${a}</button>`).join("")}</div>`;return}
  const score={amber:0,blue:0,night:0,noir:0},map=[[["amber"],["blue"],["noir","night"]],[["night","amber"],["blue","night"],["noir","amber"]],[["amber"],["blue"],["noir","night"]]];
  answers.forEach((a,q)=>map[q][a].forEach((k,j)=>score[k]+=(q===2?1.5:1)-j*.2));
  const k=Object.keys(score).sort((a,b)=>score[b]-score[a])[0],p=P[k];
  box.innerHTML=`<div class="result"><img src="${IMG(k)}" alt=""><p class="accords">${t("match")}</p><h2 dir="ltr" style="margin:6px 0">${p.n}</h2><p>${p.h}</p><button class="btn" data-add="${k}">${t("add")}</button><button class="link" data-again>${t("again")}</button></div>`;
}
/* bag */
function cart(){
  const items=Object.entries(bag).filter(([k,q])=>P[k]&&q>0);
  $(".count").textContent=items.reduce((s,[,q])=>s+q,0);
  const msg=(rtl()?"مرحباً، عايز أطلب:\n":"Hello, I'd like to order:\n")+items.map(([k,q])=>`• ${P[k].h} ${P[k].n} × ${q}`).join("\n");
  $("#cart aside").innerHTML=`<button class="close" aria-label="Close">×</button><h3 class="sub">${t("bagT")}</h3>`+(items.length?items.map(([k,q])=>`<div class="row"><img src="${IMG(k)}" alt=""><div dir="ltr">${P[k].n}<br><small>${P[k].h}</small></div><button data-q="${k}" data-d="-1" aria-label="-">−</button><b>${q}</b><button data-q="${k}" data-d="1" aria-label="+">+</button></div>`).join("")+`<a class="btn" style="text-align:center;margin:0" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">${t("send")}</a>`:`<p class="lead">${t("empty")}</p>`);
}
let lastFocus;
function open(id){lastFocus=document.activeElement;$(id).classList.add("open");document.body.classList.add("lock");setTimeout(()=>$(id+" .close")?.focus(),80)}
function closeAll(){if(!$(".overlay.open"))return;$$(".overlay").forEach(o=>o.classList.remove("open"));document.body.classList.remove("lock");lastFocus?.focus({preventScroll:true})}
function view(k){const p=P[k];$("#modal").innerHTML=`<div class="sheet"><img src="${IMG(k)}" alt=""><div class="in-s"><button class="close" aria-label="Close">×</button><h3 dir="ltr">${p.n}</h3><p class="accords">${p.h} · ${p.c}</p><div class="pyr">${["top","mid","base"].map(n=>`<div><b>${t(n+"_n")}</b>${p[n][L()]}</div>`).join("")}</div><button class="btn" data-add="${k}">${t("add")}</button></div></div>`;open("#modal")}
let toastT;
addEventListener("click",e=>{
  const c=e.target.closest("button,a");
  if(!c){if(e.target.classList.contains("overlay"))closeAll();return}
  const d=c.dataset;
  if(c.matches(".close"))closeAll();
  else if(c.id==="menuBtn")open("#menu");
  else if(c.id==="cartBtn")open("#cart");
  else if(c.closest("#menu"))closeAll();
  else if(c.id==="lang"){lang=rtl()?"en":"ar";store.set("athar-lang",lang);render()}
  else if(d.view)view(d.view);
  else if(d.add){bag[d.add]=(bag[d.add]||0)+1;store.set("athar-bag",bag);cart();const x=$("#toast");x.textContent=t("added");x.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>x.classList.remove("on"),1800)}
  else if(d.q){bag[d.q]=Math.max(0,(bag[d.q]||0)+ +d.d);store.set("athar-bag",bag);cart()}
  else if(d.f){mood=d.f;render()}
  else if(d.ans){answers.push(+d.ans);quiz()}
  else if("again" in d){answers=[];quiz()}
});
addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});

/* ===== scroll, pointer ===== */
let mx=0,my=0;const glow=$("#glow");
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;glow.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
  const ph=e.target.closest?.(".card .ph");$$(".card .ph").forEach(c=>{if(c!==ph)c.style.transform=""});
  if(ph&&!calm){const r=ph.getBoundingClientRect();ph.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`}},{passive:true});
function onScroll(){
  $("#progress").style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`;
  let cur=0;const ids=$$("main>section");ids.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)cur=i});
  $$("#dots a").forEach((a,i)=>a.classList.toggle("on",i===cur));
  $$("header nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+ids[cur].id));
}
addEventListener("scroll",onScroll,{passive:true});

/* visibility: run canvases only on screen */
const seen=new Set();
const vis=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)),{rootMargin:"80px"});
const loops=[];function loop(el,fn){vis.observe(el);loops.push([el,fn])}
function tick(ms){const s=ms/1000;for(const[el,fn]of loops)if(seen.has(el))fn(calm?3:s);requestAnimationFrame(tick)}

function fit(c){const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=w*d;c.height=h*d}const g=c.getContext("2d");g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return[g,w,h]}

/* ===== floating ingredients ===== */
const sprites={};const spr=n=>sprites[n]||(sprites[n]=Object.assign(new Image(),{src:IMG(n)}));
/* [sprite, x, y, height(fraction of canvas height), rotation, depth] */
const SCENES={
spice:[["mint",.93,.1,.5,.9,.3,1],["sage",.08,.86,.42,-1.1,.35,1],["pink",.62,.16,.13,0,.7],["pink",.7,.11,.1,0,.6],["pink",.82,.52,.15,0,.9],["pink",.88,.66,.13,0,.8],["pink",.3,.72,.11,0,1],["pink",.78,.74,.1,0,.6],["pink",.93,.4,.12,0,.5],["cardamom",.48,.44,.6,-.55,1],["violet",.72,.82,.55,1.9,1.2],["pepper",.2,.25,.05,0,.4,1],["pepper",.4,.9,.06,0,1.4,1]],
heart:[["chestnut",.93,.14,.34,.4,.4,1],["chestnut",.45,.93,.3,-.6,.5,1],["sage",.9,.82,.36,.8,.5,1],["caramel2",.66,.3,.52,-.25,.55],["chestnut",.6,.45,.4,-.5,1],["chestnut",.82,.55,.34,.35,.8],["chestnut",.74,.17,.22,.9,.65],["caramel1",.68,.66,.7,0,1.2],["chestnut",.97,.45,.16,1.4,1.5,1]],
depth:[["vanilla1",.56,.52,.9,.5,.6],["vanilla2",.72,.58,1.02,.25,1],["vanilla1",.82,.55,.95,.95,.8],["vanilla2",.63,.7,.8,-.65,1.2],["violet",.95,.95,.3,.7,1.4,1],["pepper",.45,.2,.05,0,1.2,1],["pepper",.9,.18,.07,0,.6,1]]};
$$("canvas[data-scene]").forEach(c=>{
  const items=SCENES[c.dataset.scene].map(a=>({a,img:spr(a[0]+(a[6]?"_b":"")),p:Math.random()*7}));
  const dust=Array.from({length:45},()=>[Math.random(),Math.random(),Math.random()*1.8+.4,Math.random()]);
  let born=0;
  loop(c,s=>{
    const[g,w,h]=fit(c),r=c.getBoundingClientRect(),sc=(r.top+r.height/2-innerHeight/2)/innerHeight,m=innerWidth<=820&&!c.closest(".frame"),framed=!!c.closest(".frame");
    born=born||s;const k=calm?1:1-Math.pow(1-Math.min((s-born)/2.2,1),3);
    for(const{a:[n,x,y,size,rot,z,blur],img,p}of items){
      if(!img.complete||!img.naturalWidth)continue;
      let fx=rtl()?1-x:x,fy=y,hh=size*h;
      if(m){fx=.5+(fx-(rtl()?.3:.7))*1.35;fy=y*.62+.04;hh=size*Math.min(h*.6,w*1.15)}
      if(framed&&w<500)hh*=.9;
      const ww=hh*img.naturalWidth/img.naturalHeight;
      const px=fx*w+mx*30*z+Math.sin(s*.35+p)*8*z+(fx-.5)*(1-k)*w*.35;
      const py=fy*h+sc*140*z+my*20*z+Math.sin(s*.6+p)*12*z+(1-k)*80*z;
      g.save();g.translate(px,py);g.rotate((rtl()?-rot:rot)+Math.sin(s*.25+p)*(n.startsWith("caramel")?.04:.13));
      const br=n.startsWith("caramel")?1+Math.sin(s*.8+p)*.025:1;g.scale(br,1/br);
      g.globalAlpha=k*(blur?.85:1);g.drawImage(img,-ww/2,-hh/2,ww,hh);g.restore();
    }
    g.fillStyle="#ffcf8a";for(const[x,y,rad,q]of dust){g.globalAlpha=.15+.35*Math.abs(Math.sin(s+q*9));g.beginPath();g.arc((x*w+Math.sin(s*.3+q*8)*20),((y-s*.012*(q+.3))%1+1)%1*h,rad,0,7);g.fill()}
    g.globalAlpha=1;
  });
});

/* ===== golden ribbons around the bottle ===== */
(()=>{
  const st=$(".stage"),back=$(".back",st),front=$(".front",st),img=$("img",st);
  const R=[[.66,.16,0,46,1],[.44,-.13,2.4,30,-1],[.8,.1,4.1,16,1]];
  loop(st,s=>{
    const layers=[fit(back),fit(front)];
    R.forEach(([y,tilt,ph,width,dir])=>{
      const[,w,h]=layers[0],N=130,rx=Math.min(w*.44,h*.46);
      let prev=null;
      for(let i=0;i<=N;i++){
        const u=i/N,a=u*Math.PI*2.1+s*.45*dir+ph,depth=Math.sin(a);
        const x=w/2+Math.cos(a)*rx*(1+.12*Math.sin(u*7+s)),yy=h*y+depth*h*.07+(u-.5)*h*tilt*2+Math.sin(u*9-s*1.3+ph)*h*.022;
        const th=width*Math.pow(Math.sin(u*Math.PI),1.3)*(.35+.65*Math.abs(Math.sin(u*6+s*.8+ph)))*Math.min(1,w/600+.3);
        if(prev){const g=layers[depth>0?1:0][0];
          for(const[k,col]of[[1,"rgba(196,118,30,.20)"],[.55,"rgba(235,166,64,.30)"],[.13,"rgba(255,232,180,.75)"]]){
            g.strokeStyle=col;g.lineCap="butt";g.lineWidth=Math.max(.3,th*k);g.beginPath();g.moveTo(prev[0],prev[1]-(k<.2?prev[2]*.28:0));g.lineTo(x,yy-(k<.2?th*.28:0));g.stroke()}}
        prev=[x,yy,th];
      }
    });
    for(let i=0;i<26;i++){const[g,w,h]=layers[i%4?0:1],a=i*2.4+s*.12;g.fillStyle=`rgba(240,180,80,${.25+.3*Math.abs(Math.sin(s+i))})`;g.beginPath();g.arc(w/2+Math.cos(a)*w*(.2+(i%7)*.04),h*(.15+(i*37%70)/100)+Math.sin(s+i)*9,1+i%4,0,7);g.fill()}
    img.style.transform=calm?"":`translateY(${Math.sin(s*.9)*9}px) rotateY(${mx*16}deg) rotateX(${-my*7}deg)`;
  });
})();

/* ===== perfume mist ===== */
(()=>{
  const c=$("#mist");let parts=[],last=0;
  loop(c,s=>{
    const[g,w,h]=fit(c),nx=w*.48,ny=h*.45,cyc=s%5;
    if(cyc<.9&&s-last>.015&&!calm){last=s;for(let i=0;i<5;i++)parts.push({x:nx,y:ny,vx:(.4+Math.random())*w*.0022,vy:-(Math.random()*.9+.1)*h*.0022,l:1,r:2+Math.random()*4})}
    parts=parts.filter(p=>p.l>0);
    for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy*=.97;p.r+=.5;p.l-=.009;
      const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);gr.addColorStop(0,`rgba(255,232,200,${.055*p.l})`);gr.addColorStop(1,"rgba(255,232,200,0)");g.fillStyle=gr;g.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2)}
  });
})();

/* ===== WebGL: amber liquid + smoke ===== */
const NOISE=`precision highp float;uniform vec2 res;uniform float t,dir;uniform vec2 m;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.;a*=.5;}return v;}`;
function shader(c,body,scale){
  const gl=c.getContext("webgl",{premultipliedAlpha:false});if(!gl){c.style.background="radial-gradient(circle at 70% 45%,#8a4a14,#1a0e09 70%)";return}
  const P_=gl.createProgram();
  for(const[type,src]of[[35633,"attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}"],[35632,NOISE+body]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,35713))console.error(gl.getShaderInfoLog(s));gl.attachShader(P_,s)}
  gl.linkProgram(P_);gl.useProgram(P_);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
  const u=n=>gl.getUniformLocation(P_,n),res=u("res"),time=u("t"),dir=u("dir"),mouse=u("m");let smx=0,smy=0;
  loop(c,s=>{const w=c.clientWidth*scale|0,h=c.clientHeight*scale|0;if(c.width!==w||c.height!==h){c.width=w;c.height=h;gl.viewport(0,0,w,h)}
    smx+=(mx-smx)*.04;smy+=(my-smy)*.04;gl.uniform2f(res,w,h);gl.uniform1f(time,s);gl.uniform1f(dir,rtl()?-1:1);gl.uniform2f(mouse,smx,smy);gl.drawArrays(4,0,3)});
}
shader($("#liquid"),`
float H(vec2 p){float s=t*.07;vec2 q=vec2(fbm(p+s),fbm(p+vec2(5.2,1.3)-s));vec2 r=vec2(fbm(p+1.6*q+vec2(1.7,9.2)+s*1.4),fbm(p+1.6*q+vec2(8.3,2.8)));
 float v=fbm(p+1.8*r);float wave=.5+.5*sin((p.x*.7+p.y*1.9)+v*5.-t*.25);return v*.7+wave*wave*.3;}
void main(){vec2 uv=gl_FragCoord.xy/res;vec2 U=uv;if(dir<0.)U.x=1.-U.x;
 vec2 p=(U-.5)*vec2(res.x/res.y,1.)*1.7+m*vec2(.15*dir,-.15);
 float e=.015,c=H(p),dx=H(p+vec2(e,0))-c,dy=H(p+vec2(0,e))-c;
 vec3 N=normalize(vec3(-dx/e*.55,-dy/e*.55,1.));vec3 L=normalize(vec3(.5,.6,.6));
 float dif=max(dot(N,L),0.),sp=pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),28.);
 float sp2=pow(max(dot(reflect(-normalize(vec3(-.6,-.2,.5)),N),vec3(0,0,1)),0.),14.);
 vec3 col=mix(vec3(.10,.045,.02),vec3(.52,.23,.055),smoothstep(.3,.75,c));
 col=col*(.35+.85*dif)+vec3(1.,.74,.42)*sp*.85+vec3(.9,.45,.12)*sp2*.35;
 col*=mix(.32,1.,smoothstep(.12,.72,U.x+(c-.5)*.5));
 col*=1.-.35*length(uv-vec2(.5));
 gl_FragColor=vec4(col,1.);}`,.6);
shader($("#smoke"),`
void main(){vec2 uv=gl_FragCoord.xy/res;if(dir<0.)uv.x=1.-uv.x;vec2 p=uv*vec2(res.x/res.y,1.);float a=0.;
 for(int i=0;i<3;i++){float fi=float(i);
  float x=p.x-(.6+fi*.15)*res.x/res.y+(fbm(vec2(uv.y*2.2-t*.12,fi*7.))-.5)*.9+sin(uv.y*7.-t*.6+fi*2.)*.05*uv.y;
  float w=.012+uv.y*.05;
  a+=exp(-x*x/(w*w))*(.35+.65*fbm(vec2(p.x*7.,uv.y*5.-t*.35)+fi))+exp(-x*x/(w*w*14.))*.12;}
 a*=smoothstep(0.,.25,uv.y)*smoothstep(1.,.55,uv.y)*.62;
 gl_FragColor=vec4(.93,.76,.52,clamp(a,0.,.75));}`,.55);

/* ===== start ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
render();requestAnimationFrame(tick);
setTimeout(()=>{$("#loader").classList.add("done");document.body.classList.remove("lock");$$("main>section").forEach(s=>io.observe(s.id==="collection"?$(".head",s).parentNode:s));onScroll()},calm?100:3000);
