"use strict";
/* Work cards. Metrics come from each linked repository. Leave href empty when there is no public code. */
var PROJECTS=[
 {file:"vision-pipeline",cat:"models",label:"Models",title:"Computer vision pipelines",
  desc:"Pipelines that extract features from packaging dielines into JSON and SVG, built at Manage Artworks.",
  metric:"Production internship work, 2025",tags:["Computer vision","Python","JSON","SVG"],href:"",
  mock:'<div class="mock-lines mono"><span class="k">extract</span>(dieline) - features<br>output <span class="v">json</span> + <span class="v">svg</span><br>pipeline <span class="ok">in production</span></div>'},
 {file:"fastapi-service",cat:"agents",label:"Agents and services",title:"Production FastAPI services",
  desc:"FastAPI services deployed for real-time AI analysis, with AI backend logic for an Adobe Illustrator plugin.",
  metric:"Deployed in production, 2025",tags:["FastAPI","APIs","Docker","CI"],href:"",
  mock:'<div class="mock-lines mono"><span class="k">POST</span> /analyse - real time<br>backend <span class="v">fastapi</span> - plugin logic<br>service <span class="ok">deployed</span></div>'},
 {file:"dynr-crm",cat:"data",label:"Data products",title:"dynR CRM platform",
  desc:"Live multi-tenant SaaS CRM platform for independent restaurants, founded and built by Adesh.",
  metric:"Live at dynr.co.uk",tags:["SaaS","CRM","React","PostgreSQL"],href:"https://dynr.co.uk",
  mock:'<div class="bars"><i style="height:42%"></i><i style="height:58%"></i><i style="height:50%"></i><i style="height:72%"></i><i style="height:64%"></i><i class="hot" style="height:92%"></i><i style="height:80%"></i></div>'},
 {file:"llm-agent-eval",cat:"agents",label:"Agents and services",title:"LLM agent and evaluation harness",
  desc:"A ReAct agent written without a framework, tested on 30 tasks with every failure grouped by cause.",
  metric:"Tools raised task success from 6.7% to 50%",tags:["LLM agents","Tool calling","Evaluation","SQL"],href:"https://github.com/me-ar/llm-agent-eval-harness",
  mock:'<div class="mock-lines mono"><span class="k">agent</span> - tool - observe<br>no tools <span class="v">6.7%</span><br>with tools <span class="ok">50%</span></div>'},
 {file:"rag-evaluation",cat:"agents",label:"Agents and services",title:"RAG retrieval evaluation",
  desc:"Five retrieval methods compared on 300 BEIR SciFact queries, plus a FastAPI service that returns cited answers.",
  metric:"Hybrid search: 96.5% Recall@100",tags:["RAG","Embeddings","BM25","FastAPI"],href:"https://github.com/me-ar/rag-retrieval-evaluation",
  mock:'<div class="mock-lines mono"><span class="k">recall@100</span><br>bm25 <span class="v">86.6%</span><br>hybrid <span class="ok">96.5%</span></div>'},
 {file:"intent-lora",cat:"models",label:"Models",title:"Intent classification with LoRA",
  desc:"DistilBERT, LoRA, sentence embeddings and TF-IDF compared on 77 banking intents.",
  metric:"Embeddings matched fine-tuning at 6x lower latency",tags:["PyTorch","Transformers","LoRA","NLP"],href:"https://github.com/me-ar/transformer-text-classification",
  mock:'<div class="mock-lines mono"><span class="k">accuracy</span><br>fine-tuned <span class="v">92.2%</span><br>embeddings <span class="ok">92.7%</span></div>'},
 {file:"ab-testing",cat:"models",label:"Models",title:"A/B testing toolkit",
  desc:"A tested Python library for frequentist and Bayesian experiments, used on a 90,000-player mobile game test.",
  metric:"Found a 0.82 point drop in 7-day retention",tags:["A/B testing","Bayesian","Power analysis","CUPED"],href:"https://github.com/me-ar/ab-testing-toolkit",
  mock:'<div class="bars"><i style="height:52%"></i><i style="height:66%"></i><i style="height:59%"></i><i style="height:78%"></i><i class="hot" style="height:94%"></i><i style="height:84%"></i><i style="height:71%"></i></div>'},
 {file:"backend-sql",cat:"data",label:"Data products",title:"Backend and databases",
  desc:"Backend business modules in ASP.NET and C#, with SQL Server query tuning and stored procedures at PVVN Tek Ventures.",
  metric:"Software internship, 2024 to 2025",tags:["ASP.NET","C#","SQL Server","SQL"],href:"",
  mock:'<div class="mock-lines mono"><span class="k">query</span> tuned - stored procedures<br>modules <span class="v">asp.net</span> + <span class="v">c#</span><br>database <span class="ok">sql server</span></div>'}
];
document.getElementById("grid").innerHTML=PROJECTS.map(function(p,i){
 return '<article class="card rv'+(i%2?" d1":"")+'" data-cat="'+p.cat+'">'
 +'<div class="mock"><div class="mock-top"><span class="mock-dots"><i></i><i></i><i></i></span><span class="mock-file mono">'+p.file+'</span></div>'+p.mock+'</div>'
 +'<div class="card-body"><p class="card-cat">'+p.label+'</p><h3 class="glitch" data-text="'+p.title+'">'+p.title+'</h3><p>'+p.desc+'</p>'
 +'<div class="metrics">'+p.tags.map(function(t){return '<span class="metric">'+t+"</span>"}).join("")+"</div>"
 +'<p class="card-metric">'+p.metric+'</p>'
 +(p.href?'<a class="card-link" href="'+p.href+'" target="_blank" rel="noopener">Open project <span class="arr">&#8594;</span></a>':'<span class="card-link" aria-hidden="true"></span>')+'</div></article>';
}).join("");

var TICK=["Python","PyTorch","SQL","XGBoost","LightGBM","Hugging Face","RAG","LLM agents","FastAPI","Docker","GitHub Actions","A/B testing"];
var tickHtml=TICK.map(function(t){return "<span>"+t+"</span>"}).join("");
document.getElementById("ticker").innerHTML=tickHtml+tickHtml;

var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer=matchMedia("(hover:hover) and (pointer:fine)").matches;

/* Animated filtering */
document.getElementById("filters").addEventListener("click",function(e){
 var b=e.target.closest(".filter"); if(!b||b.classList.contains("on"))return;
 this.querySelectorAll(".filter").forEach(function(x){x.classList.toggle("on",x===b)});
 var f=b.dataset.f,delay=0;
 document.querySelectorAll("#grid .card").forEach(function(c){
   var show=f==="all"||c.dataset.cat===f;
   if(show){
     c.classList.remove("hide");c.classList.add("in");
     if(!reduced&&c.animate){
       c.animate([
         {opacity:0,transform:"perspective(1200px) rotateX(14deg) translateY(34px) scale(.965)"},
         {opacity:1,transform:"perspective(1200px) rotateX(0deg) translateY(0) scale(1)"}
       ],{duration:720,delay:delay,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"});
       delay+=70;
     }
   }else{
     c.classList.add("hide");
   }
 });
});

var nav=document.getElementById("nav");
var progress=document.getElementById("progress");
var hero=document.querySelector(".hero");
var heroIn=document.querySelector(".hero-in"),bannerBig=document.querySelector(".banner .big");

/* 3D scroll reveals with stagger from the d1-d3 classes */
var io=new IntersectionObserver(function(es){
 es.forEach(function(en){
  if(!en.isIntersecting)return;
  var el=en.target;el.classList.add("in");
  if(el.animate&&!reduced){
    var d=el.classList.contains("d3")?270:el.classList.contains("d2")?180:el.classList.contains("d1")?90:0;
    el.animate([
      {opacity:0,transform:"perspective(1300px) rotateX(10deg) translateY(42px) scale(.982)"},
      {opacity:1,transform:"perspective(1300px) rotateX(0deg) translateY(0) scale(1)"}
    ],{duration:1050,delay:d,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"});
  }
  io.unobserve(el);
 });
},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});

/* Pointer tilt with glare on cards */
function addTilt(el,max){
 if(!finePointer||reduced)return;
 el.addEventListener("pointermove",function(e){
   var r=el.getBoundingClientRect();
   var px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
   el.classList.add("tilting");
   el.style.setProperty("--ry",((px-.5)*max*2).toFixed(2)+"deg");
   el.style.setProperty("--rx",((.5-py)*max*2).toFixed(2)+"deg");
   el.style.setProperty("--mx",(px*100).toFixed(1)+"%");
   el.style.setProperty("--my",(py*100).toFixed(1)+"%");
 });
 el.addEventListener("pointerleave",function(){
   el.classList.remove("tilting");
   el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg");
 });
}
document.querySelectorAll(".card").forEach(function(c){addTilt(c,3.2)});

/* Pointer tracking for hero parallax and matrix depth. */
var tx=0,ty=0,px2=0,py2=0;
if(finePointer&&!reduced){
  hero.addEventListener("pointermove",function(e){
    var r=hero.getBoundingClientRect();
    tx=((e.clientX-r.left)/r.width-.5)*2;
    ty=((e.clientY-r.top)/r.height-.5)*2;
    hero.style.setProperty("--sx",((e.clientX-r.left)/r.width*100)+"%");
    hero.style.setProperty("--sy",((e.clientY-r.top)/r.height*100)+"%");
  });
  hero.addEventListener("pointerleave",function(){tx=0;ty=0});
}

/* One smoothed animation loop: parallax and progress */
var heroVisible=true,lastY=-1;
new IntersectionObserver(function(es){heroVisible=es[0].isIntersecting}).observe(hero);
function loop(){
  px2+=(tx-px2)*0.045;py2+=(ty-py2)*0.045;
  if(scrollY!==lastY||Math.abs(tx-px2)>0.001){
    lastY=scrollY;
    nav.classList.toggle("scrolled",scrollY>24);
    var max=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform="scaleX("+(max>0?scrollY/max:0)+")";
    if(!reduced){
      var hp=Math.min(scrollY/Math.max(hero.offsetHeight,1),1);
      heroIn.style.transform="translate3d("+(px2*-10).toFixed(1)+"px,"+(hp*-64+py2*-6).toFixed(1)+"px,0)"
        +" rotateX("+(hp*9-py2*1.4).toFixed(2)+"deg) rotateY("+(px2*1.8).toFixed(2)+"deg)";
      heroIn.style.opacity=(1-hp*0.5).toFixed(3);
      if(bannerBig){
        var br=bannerBig.getBoundingClientRect();
        if(br.bottom>0&&br.top<innerHeight){
          var bp=(innerHeight-br.top)/(innerHeight+br.height);
          bannerBig.style.transform="translate3d("+((bp-0.5)*-44).toFixed(1)+"px,0,0)";
        }
      }
    }
  }
  if(!reduced)requestAnimationFrame(loop);
}
if(reduced){nav.classList.toggle("scrolled",scrollY>24)}
else requestAnimationFrame(loop);

/* Red section wipe on in-page navigation. */
(function(){
  var w=document.getElementById("wipe"),wt=document.getElementById("wipeText");
  if(!w||reduced)return;
  var LABELS={"#top":"Adesh.","#about":"About.","#what":"What I do.","#work":"Selected work.",
    "#also":"Also live.","#journey":"Journey.","#contact":"Contact."};
  var running=false;
  document.addEventListener("click",function(e){
    var a=e.target.closest?e.target.closest('a[href^="#"]'):null;
    if(!a||running||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var id=a.getAttribute("href");
    var tg=id.length>1?document.querySelector(id):null;
    if(!tg)return;
    e.preventDefault();running=true;
    wt.textContent=LABELS[id]||"Adesh.";
    w.classList.remove("run");void w.offsetWidth;w.classList.add("run");
    setTimeout(function(){
      var y=tg.getBoundingClientRect().top+scrollY-64;
      document.documentElement.style.scrollBehavior="auto";
      scrollTo(0,Math.max(0,y));
      document.documentElement.style.scrollBehavior="";
      try{history.replaceState(null,"",id)}catch(_){}
    },470);
    setTimeout(function(){w.classList.remove("run");running=false},1020);
  });
})();

/* Magnetic buttons on fine pointers. */
if(finePointer&&!reduced){
  document.querySelectorAll(".btn").forEach(function(el){
    el.addEventListener("pointermove",function(e){
      var r=el.getBoundingClientRect();
      el.style.transform="translate("+((e.clientX-r.left-r.width/2)*0.18).toFixed(1)+"px,"
        +((e.clientY-r.top-r.height/2)*0.28-2).toFixed(1)+"px)";
    });
    el.addEventListener("pointerleave",function(){el.style.transform=""});
  });
}

/* Matrix rain in the dark red palette. One rain engine drives two canvases:
   a stronger hero layer masked to fade behind the headline, and a subtler
   fixed ambient layer behind the sections. Three depth layers - small slow
   faint glyphs behind larger faster ones, with gentle pointer parallax per
   layer so it reads 3D. Density and frame rate are capped on mobile, drawing
   pauses when hidden or off screen, and reduced motion gets one static
   faint frame with no rain movement. */
(function(){
  var GLYPHS="アィウェオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモ0123456789<>/=+*#$";
  function glyph(){return GLYPHS.charAt(Math.floor(Math.random()*GLYPHS.length))}
  function makeRain(cv,opts){
    if(!cv)return null;
    var ctx=cv.getContext("2d");if(!ctx){cv.style.display="none";return null}
    var W=0,H=0,cols=[],mobile=false;
    function build(){
      mobile=innerWidth<760;
      var dpr=mobile?1:Math.min(devicePixelRatio||1,1.5);
      W=opts.width();H=opts.height();
      cv.width=Math.max(2,Math.floor(W*dpr));cv.height=Math.max(2,Math.floor(H*dpr));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      var spacing=mobile?opts.spacingMobile:opts.spacing;
      var count=Math.ceil(W/spacing);
      cols=[];
      for(var i=0;i<count;i++){
        var r=Math.random();
        var layer=r<.45?0:(r<.8?1:2);
        var L=opts.layers[layer];
        var len=opts.trail[0]+Math.floor(Math.random()*(opts.trail[1]-opts.trail[0]));
        var chars=[];
        for(var j=0;j<len;j++)chars.push(glyph());
        cols.push({
          x:i*spacing+spacing/2+(Math.random()*8-4),
          y:Math.random()*(H+240)-240,
          layer:layer,len:len,chars:chars,
          speed:L.speed*(0.75+Math.random()*0.6),
          mutate:Math.random()*0.4
        });
      }
    }
    function draw(dt,advance,alphaScale){
      ctx.clearRect(0,0,W,H);
      ctx.textAlign="center";ctx.textBaseline="top";
      for(var i=0;i<cols.length;i++){
        var c=cols[i],L=opts.layers[c.layer];
        if(advance){
          c.y+=c.speed*dt;
          c.mutate-=dt;
          if(c.mutate<=0){
            c.mutate=0.12+Math.random()*0.35;
            c.chars[Math.floor(Math.random()*c.len)]=glyph();
            c.chars.unshift(glyph());c.chars.pop();
          }
          if(c.y-c.len*L.size*1.25>H+40){
            c.y=-Math.random()*220;
            c.speed=L.speed*(0.75+Math.random()*0.6);
          }
        }
        var x=c.x+px2*L.par;
        var step=L.size*1.25;
        ctx.font="600 "+L.size+"px ui-monospace,Menlo,Consolas,monospace";
        for(var j=c.len-1;j>=0;j--){
          var y=c.y-j*step+py2*L.par*0.6;
          if(y<-step||y>H)continue;
          if(j===0){
            ctx.fillStyle="rgba(255,196,188,"+(Math.min(.8,L.alpha*2.6)*alphaScale).toFixed(3)+")";
          }else{
            var fade=Math.pow(1-j/c.len,1.5);
            ctx.fillStyle=c.layer===0
              ?"rgba(150,10,4,"+(L.alpha*fade*alphaScale).toFixed(3)+")"
              :"rgba(225,6,0,"+(L.alpha*fade*alphaScale).toFixed(3)+")";
          }
          ctx.fillText(c.chars[j],x,y);
        }
      }
    }
    build();
    return {build:build,draw:draw,isMobile:function(){return mobile}};
  }
  var ambient=makeRain(document.getElementById("bg3d"),{
    width:function(){return innerWidth},height:function(){return innerHeight},
    spacing:28,spacingMobile:36,trail:[8,18],
    layers:[
      {size:11,alpha:.12,speed:38,par:3},
      {size:15,alpha:.17,speed:62,par:7},
      {size:20,alpha:.22,speed:94,par:12}
    ]
  });
  var heroCv=document.getElementById("hero3d");
  var heroRain=makeRain(heroCv,{
    width:function(){return hero.clientWidth},height:function(){return hero.clientHeight},
    spacing:24,spacingMobile:30,trail:[7,15],
    layers:[
      {size:12,alpha:.17,speed:46,par:4},
      {size:16,alpha:.25,speed:74,par:9},
      {size:22,alpha:.34,speed:112,par:15}
    ]
  });
  var resizeTimer=null;
  addEventListener("resize",function(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(function(){
      if(ambient)ambient.build();
      if(heroRain)heroRain.build();
      if(reduced){
        if(ambient)ambient.draw(0,false,.6);
        if(heroRain)heroRain.draw(0,false,.55);
      }
    },160);
  },{passive:true});
  if(reduced){
    if(ambient)ambient.draw(0,false,.6);
    if(heroRain)heroRain.draw(0,false,.55);
    return;
  }
  var last=performance.now(),lastDraw=0;
  (function frame(now){
    requestAnimationFrame(frame);
    if(document.hidden){last=now;return}
    var mobile=innerWidth<760;
    if(mobile&&now-lastDraw<33)return;
    var dt=Math.min((now-last)/1000,.05);
    last=now;lastDraw=now;
    if(ambient)ambient.draw(dt,true,1);
    if(heroRain&&heroVisible)heroRain.draw(dt,true,1);
  })(last);
})();

/* Glitch wiring: tagline headings, kicker and section tags, desynchronised
   ambient bursts, slice bars on card blocks, and one tasteful ambient
   card burst at a time. Fully off under reduced motion. */
(function(){
  document.querySelectorAll(".sec-head h2,.banner h2,.contact h2").forEach(function(h){
    h.classList.add("glitch-head");
  });
  document.querySelectorAll(".hero-kicker,.sec-tag").forEach(function(el){
    var s=document.createElement("span");
    s.className="glitch";
    s.dataset.text=el.textContent.trim();
    s.textContent=el.textContent.trim();
    el.textContent="";
    el.appendChild(s);
  });
  document.querySelectorAll(".glitch,.glitch-head").forEach(function(el,i){
    el.style.setProperty("--gd",(-((i*1.37)%7)).toFixed(2)+"s");
  });
  var blocks=document.querySelectorAll(".card,.svc-cell,.j-row");
  blocks.forEach(function(b){
    var bars=document.createElement("span");
    bars.className="glitch-bars";
    bars.setAttribute("aria-hidden","true");
    b.appendChild(bars);
  });
  if(reduced)return;
  setInterval(function(){
    if(document.hidden)return;
    var visible=[];
    blocks.forEach(function(b){
      if(b.classList.contains("hide")||b.matches(":hover"))return;
      var r=b.getBoundingClientRect();
      if(r.bottom>0&&r.top<innerHeight&&r.width>0)visible.push(b);
    });
    if(!visible.length)return;
    var pick=visible[Math.floor(Math.random()*visible.length)];
    pick.classList.add("glitch-live");
    setTimeout(function(){pick.classList.remove("glitch-live")},420);
  },5200);
})();
