/* Snow and Santa, both off since 16 Dec 2026. Plays once per page load in December; ?snow forces it. */
(function(){
  const SNOW=false;   // the whole show is off (16 Dec 2026, Matt); set true to bring the snow back
  if(!SNOW)return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const qs=new URLSearchParams(location.search),tp=qs.get("today");
  const day=tp&&/^\d{4}-\d{2}-\d{2}$/.test(tp)?new Date(tp+"T12:00"):new Date();
  if(!qs.has("snow")&&day.getMonth()!==11)return;

  const RAMP=1,FLY=2,TAPER=.6,FADE=.4,END=RAMP+FLY+TAPER+FADE;   // seconds: the whole show runs 4 s (9 Dec 2026)
  const SANTA=false;   // the sleigh is off (16 Dec 2026, Matt); set true to bring it back
  const FALL=3.2,RATE=3.5;   // the snow falls faster and thicker so it still fills the screen in 4 s
  const cv=document.createElement("canvas"),cx=cv.getContext("2d");
  cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:950;pointer-events:none";
  let W=0,H=0;
  function size(){
    const r=Math.min(window.devicePixelRatio||1,2);
    W=window.innerWidth;H=window.innerHeight;
    cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);
  }

  /* ── the team: sleigh on the left, four pairs, Rudolph out front on the right ── */
  const leg=(hx,hy,k,d,up,lo)=>`<g transform="translate(${hx},${hy})"><g class="sn-j sn-${k}t" style="animation-delay:${d}s">
    <path d="M0 -2V12" stroke="${up}" stroke-width="5"/><g transform="translate(0,12)"><g class="sn-j sn-${k}s" style="animation-delay:${d}s">
    <path d="M0 0V11" stroke="${lo}" stroke-width="2.8"/><path d="M-1.8 10.5h3.8l.9 4h-5.2z" fill="#231610"/></g></g></g></g>`;
  const antler=(dx,c,w)=>`<g transform="translate(${dx},0)" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M29 -35C25 -43 26 -52 33 -58M29 -39l7 -5M27 -45l-7 -3M27.5 -51l-6 -6M30.5 -55.5l0 -8M33 -58l5 -4"/></g>`;
  const deer=(x,y,far,lead,i)=>{
    const d=-(i*.07+(far?.19:0)),B=far?"#6f4727":"#96633a",D=far?"#4d3019":"#74492a",C=far?"#8f6a48":"#c49a6c",A=far?"#a8926f":"#dccaa6";
    return `<g transform="translate(${x},${y})"><g class="sn-j sn-bob" style="animation-delay:${d}s">
    ${leg(-18,2,"h",d-.06,D,D)}${leg(14,3,"f",d-.06,D,D)}
    <path d="M-26 -4q-7 -3 -6 -10q6 1 9 7z" fill="#f6efe4"/>
    <path d="M-25 -5C-23 -13 -9 -12 3 -11C14 -11 21 -9 25 -2C27 6 19 9 8 9.5C-3 10.5 -14 10 -21 7C-27 4 -27 -1 -25 -5Z" fill="${B}"/>
    <path d="M-20 6.5C-9 10.5 8 10.5 19 6C11 12 -11 12 -20 6.5Z" fill="${C}"/>
    ${antler(3.5,far?"#8f7c5e":"#b9a582",1.5)}
    <path d="M11 -10C15 -19 20 -27 26 -31L35 -25C31 -18 27 -8 25 1Z" fill="${B}"/>
    <path d="M21 -5C24 -14 28 -20 34 -25C32 -16 29 -6 25 2Z" fill="${C}"/>
    <path d="M26 -34l-8 -3.5l5.5 6.5z" fill="${D}"/>
    <path d="M24 -32C27 -37 35 -37 39 -32L46.5 -27.5C48.5 -25.5 47.5 -22 44 -22H36C30 -22 25 -26 24 -32Z" fill="${B}"/>
    <ellipse cx="43.5" cy="-24.6" rx="3.6" ry="2.5" fill="${C}"/>
    <circle cx="36" cy="-30.6" r="1.25" fill="#1a100c"/><circle cx="36.4" cy="-31" r=".4" fill="#fff"/>
    ${lead?'<circle class="sn-glow" cx="47.5" cy="-25.6" r="10" fill="url(#sn-nose)"/><circle cx="47.5" cy="-25.6" r="3" fill="#ff2d2d"/><circle cx="46.6" cy="-26.6" r=".9" fill="#ffb3ad"/>':'<circle cx="47.3" cy="-25.6" r="1.9" fill="#231610"/>'}
    ${antler(0,A,1.9)}
    <path d="M13 -11L26 2" stroke="#b71c1c" stroke-width="4.2" stroke-linecap="round"/><path d="M1 -11.5L2.5 10" stroke="#b71c1c" stroke-width="2.6"/>
    <path d="M14 -10L1.5 -6" stroke="#b71c1c" stroke-width="1.6"/>
    <circle cx="16" cy="-8" r="1.7" fill="#f6cf55"/><circle cx="20" cy="-4" r="1.7" fill="#f6cf55"/><circle cx="24" cy="0" r="1.7" fill="#f6cf55"/>
    ${leg(-21,2,"h",d,B,D)}${leg(17,3,"f",d,B,D)}
    </g></g>`;
  };
  const PAIRS=[194,290,386,482];
  const team=document.createElement("div");
  team.setAttribute("aria-hidden","true");
  team.style.cssText="position:fixed;left:0;top:0;z-index:951;pointer-events:none;will-change:transform;display:none";
  team.innerHTML=`<svg viewBox="0 0 644 164" style="display:block;width:100%;overflow:visible"><defs>
    <radialGradient id="sn-nose"><stop offset="0" stop-color="#ff4a3d" stop-opacity=".75"/><stop offset="1" stop-color="#ff4a3d" stop-opacity="0"/></radialGradient>
    <linearGradient id="sn-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e03a35"/><stop offset="1" stop-color="#8c1818"/></linearGradient>
    <linearGradient id="sn-coat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a81d1d"/><stop offset=".6" stop-color="#d93030"/><stop offset="1" stop-color="#b92222"/></linearGradient>
    <linearGradient id="sn-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#c8922a"/></linearGradient>
    <linearGradient id="sn-sack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a06c36"/><stop offset="1" stop-color="#6b431d"/></linearGradient>
  </defs><style>
    .sn-j{transform-origin:0 0;animation:.56s linear infinite}
    .sn-j path{stroke-linecap:round}
    .sn-ft{animation-name:sn-ft}.sn-fs{animation-name:sn-fs}.sn-ht{animation-name:sn-ht}.sn-hs{animation-name:sn-hs}
    .sn-bob{animation-name:sn-bob}.sn-sl{animation:sn-sl 1.9s ease-in-out infinite;transform-origin:70px 140px}
    .sn-glow{animation:sn-glow 1.1s ease-in-out infinite alternate}
    @keyframes sn-ft{0%,100%{transform:rotate(-62deg)}40%{transform:rotate(28deg)}62%{transform:rotate(22deg)}85%{transform:rotate(-38deg)}}
    @keyframes sn-fs{0%,100%{transform:rotate(8deg)}40%{transform:rotate(12deg)}62%{transform:rotate(78deg)}85%{transform:rotate(84deg)}}
    @keyframes sn-ht{0%,100%{transform:rotate(56deg)}40%{transform:rotate(-34deg)}62%{transform:rotate(-46deg)}85%{transform:rotate(18deg)}}
    @keyframes sn-hs{0%,100%{transform:rotate(-6deg)}40%{transform:rotate(58deg)}62%{transform:rotate(22deg)}85%{transform:rotate(4deg)}}
    @keyframes sn-bob{0%,100%{transform:translateY(-2.6px) rotate(-2deg)}50%{transform:translateY(2.6px) rotate(2deg)}}
    @keyframes sn-sl{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
    @keyframes sn-glow{from{opacity:.55}to{opacity:1}}
  </style>
  <!-- far reins and traces, then the far deer of each pair -->
  <path d="M110 76Q160 92 214 76H500" fill="none" stroke="#3d2713" stroke-width="1.1"/>
  ${PAIRS.map((x,i)=>deer(x+13,84,true,false,i)).reverse().join("")}
  <path d="M126 108Q160 104 190 94H574" fill="none" stroke="#4a2e17" stroke-width="2"/>
  <path d="M110 78Q158 100 206 86H586" fill="none" stroke="#5c3b1e" stroke-width="1.4"/>
  ${deer(580,89,false,true,5)}
  ${PAIRS.map((x,i)=>deer(x,93,false,false,i)).reverse().join("")}
  <g class="sn-sl">
    <!-- sack and presents -->
    <rect x="30" y="20" width="17" height="17" rx="1.5" transform="rotate(-10 38 28)" fill="#2f6fd0"/><path d="M38 19.5l3 17M29.5 30l17 -3" stroke="#fff" stroke-width="2"/>
    <rect x="45" y="26" width="15" height="14" rx="1.5" transform="rotate(8 52 33)" fill="#2e8b57"/><path d="M53.5 26l-2 14" stroke="#f6cf55" stroke-width="2"/>
    <path d="M24 34v-12q0 -6 5 -6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M24 31v-3M24 25v-3M25 17.5l2.5 -1.5" stroke="#e03a35" stroke-width="3.4"/>
    <path d="M22 102C8 86 10 52 22 38C30 30 52 30 60 40C70 56 66 90 58 102Z" fill="url(#sn-sack)"/>
    <path d="M24 44q16 8 34 0" fill="none" stroke="#f6cf55" stroke-width="2.2" stroke-linecap="round"/><path d="M26 58q6 20 2 38M40 52q4 24 2 46" fill="none" stroke="#5a3716" stroke-width="1" opacity=".6"/>
    <!-- Santa -->
    <path d="M64 104C60 82 66 66 80 65C95 65 101 80 99 104Z" fill="url(#sn-coat)"/>
    <path d="M81 66v38" stroke="#f7f7f7" stroke-width="5.5"/><path d="M63 92H100" stroke="#1d1d1d" stroke-width="5.5"/><rect x="77" y="88.4" width="8.4" height="7.2" rx="1" fill="none" stroke="url(#sn-gold)" stroke-width="1.8"/>
    <path d="M57 46C50 36 44 38 41 46" fill="none" stroke="#c92a2a" stroke-width="8" stroke-linecap="round"/><circle cx="40" cy="48" r="5.6" fill="#fff"/><circle cx="38.6" cy="46.6" r="2.2" fill="#fff" stroke="#e3e8f0" stroke-width=".6"/>
    <circle cx="85" cy="51" r="10.5" fill="#f1c7a3"/>
    <path d="M72 46C70 28 88 22 96 40Z" fill="#c92a2a"/><path d="M72 46C64 40 58 40 56 45" fill="none" stroke="#c92a2a" stroke-width="7" stroke-linecap="round"/>
    <path d="M72.5 46.5L96 40.5" stroke="#fff" stroke-width="6.6" stroke-linecap="round"/>
    <path d="M74 50C70 68 78 82 88 80C98 78 101 64 97 50C93 57 81 58 74 50Z" fill="#fff"/><path d="M78 68q4 6 10 5M82 61q4 4 9 2" fill="none" stroke="#d5dbe6" stroke-width=".9" stroke-linecap="round"/>
    <path d="M83 57C86 52.5 91 52.5 97 55C93 60.5 87 60.5 83 57Z" fill="#fff" stroke="#d5dbe6" stroke-width=".7"/>
    <circle cx="94.5" cy="52.5" r="2.4" fill="#e89684"/><circle cx="88.5" cy="53.5" r="2.2" fill="#f0a391" opacity=".75"/>
    <circle cx="90" cy="48.4" r="1.15" fill="#1a100c"/><path d="M87.5 45q3 -2.2 5.5 -.2" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>
    <!-- sleigh -->
    <path d="M12 66C5 55 11 42 23 43C32 44 33 55 26 58C35 64 35 88 40 102H100C112 102 113 88 119 79C125 70 138 72 136 83C135 89 127 89 126 84C126 102 124 130 101 130H42C20 130 13 102 12 66Z" fill="url(#sn-red)" stroke="url(#sn-gold)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M22 50C17 50 16 58 21 60M130 78C126 76 123 80 126 84" fill="none" stroke="url(#sn-gold)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M30 108C50 121 92 121 114 104" fill="none" stroke="url(#sn-gold)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M56 113c3 -8 14 -8 14 0c0 5 -8 5 -7 -1M88 112c-3 -8 -14 -7 -13 1" fill="none" stroke="url(#sn-gold)" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M40 102H100" stroke="#fff" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M42 130V152M98 130V152" stroke="url(#sn-gold)" stroke-width="3"/><path d="M42 142C52 142 58 136 58 130M98 142C88 142 82 136 82 130" fill="none" stroke="url(#sn-gold)" stroke-width="1.6"/>
    <path d="M10 143C2 143 0 152 9 153H108C128 153 139 141 138 127C137 118 126 117 125 125C124.5 130 130 131 131 127" fill="none" stroke="url(#sn-gold)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- arm, cuff and mitten on the reins -->
    <path d="M90 74L109 79" stroke="#c92a2a" stroke-width="8.5" stroke-linecap="round"/><path d="M106.5 78.2L109.5 79" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
    <circle cx="113.5" cy="79.5" r="4.6" fill="#1f6b3a"/>
  </g></svg>`;

  const flakes=[],sparks=[];
  let t=0,last=0,owed=0,started=false;
  const ease=k=>k*k*(3-2*k);
  function frame(now){
    const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    if(t>=END){cv.remove();team.remove();window.removeEventListener("resize",size);return}
    const k=Math.min(1,t/RAMP),after=t-RAMP-FLY;
    const thin=Math.max(0,Math.min(1,1-after/TAPER)),out=Math.max(0,Math.min(1,1-(after-TAPER)/FADE));   // the fall thins, then the last flakes fade
    const dark=document.documentElement.dataset.theme==="dark";
    cx.clearRect(0,0,W,H);
    cx.fillStyle=`rgba(20,16,52,${(dark?.3:.56)*ease(k)*(.45+.55*ease(thin))*ease(out)})`;cx.fillRect(0,0,W,H);

    /* snow: a few flakes a second at first, a full fall by the time Santa arrives */
    if(thin>0){
      owed+=dt*Math.max(.6,W/1440)*64*RATE*(.05+.95*k*k)*thin*thin;
      while(owed>=1){owed--;
        const r=.8+Math.random()*(1.2+2.2*k);
        flakes.push({x:Math.random()*(W+120)-60,y:-6,r,vy:FALL*(34+r*20)*(.8+Math.random()*.4),ph:Math.random()*6.3,a:.55+Math.random()*.4});
      }
    }
    cx.fillStyle="#fff";
    for(let i=flakes.length-1;i>=0;i--){
      const f=flakes[i];
      f.y+=f.vy*dt;f.x+=(14+Math.sin(t*1.3+f.ph)*22)*dt;
      if(f.y>H+8){flakes.splice(i,1);continue}
      cx.globalAlpha=f.a*out;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.3);cx.fill();
    }

    /* Santa: in from the left on a shallow arc, out the right */
    const p=(t-RAMP)/FLY;
    if(SANTA&&p>0&&p<1){
      const w=Math.max(330,Math.min(780,W*.62)),s=w/644,span=W+w+80;
      const x=-w-40+span*p,y=H*.34-H*.15*Math.sin(Math.PI*p)+Math.sin(t*2.2)*5;
      const ang=Math.atan2(-H*.15*Math.PI*Math.cos(Math.PI*p),span);
      team.style.width=w+"px";team.style.display="block";
      team.style.transform=`translate(${x}px,${y}px) rotate(${ang}rad)`;
      /* gold trail off the back of the runner: the div turns about its centre, so turn the anchor with it */
      const ox=6*s-w/2,oy=(150-82)*s,ca=Math.cos(ang),sa=Math.sin(ang);
      const tx=x+w/2+ox*ca-oy*sa,ty=y+82*s+ox*sa+oy*ca;
      for(let n=0;n<3;n++)sparks.push({x:tx+(Math.random()-.5)*6*s,y:ty+(Math.random()-.5)*7*s,vx:-20-Math.random()*40,vy:-12+Math.random()*24,l:1,r:.8+Math.random()*1.6});
    }else team.style.display="none";
    cx.fillStyle="#ffe08a";
    for(let i=sparks.length-1;i>=0;i--){
      const q=sparks[i];q.l-=dt*1.1;
      if(q.l<=0){sparks.splice(i,1);continue}
      q.x+=q.vx*dt;q.y+=q.vy*dt;
      cx.globalAlpha=q.l;cx.beginPath();cx.arc(q.x,q.y,q.r,0,6.3);cx.fill();
    }
    cx.globalAlpha=1;
    requestAnimationFrame(frame);
  }
  function start(){
    if(started)return;started=true;
    document.body.append(cv);if(SANTA)document.body.append(team);size();window.addEventListener("resize",size);
    t=Math.max(0,+qs.get("snow")||0);   // ?snow=1.5 jumps to second 1.5 for a look
    last=performance.now();requestAnimationFrame(frame);
  }
  /* starts at once (9 Dec 2026): the script is deferred, so the page is already built */
  if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
