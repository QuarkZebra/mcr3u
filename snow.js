/* Snow, then Santa. Plays once per page load in December; ?snow forces it. */
(function(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const qs=new URLSearchParams(location.search),tp=qs.get("today");
  const day=tp&&/^\d{4}-\d{2}-\d{2}$/.test(tp)?new Date(tp+"T12:00"):new Date();
  if(!qs.has("snow")&&day.getMonth()!==11)return;

  const RAMP=12,FLY=7.5,CLEAR=4.5,END=RAMP+FLY+CLEAR;   // seconds
  const cv=document.createElement("canvas"),cx=cv.getContext("2d");
  cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:950;pointer-events:none";
  let W=0,H=0;
  function size(){
    const r=Math.min(window.devicePixelRatio||1,2);
    W=window.innerWidth;H=window.innerHeight;
    cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);
  }

  /* ── the team: sleigh on the left, Rudolph out front on the right ── */
  const deer=(x,lead,i)=>`<g transform="translate(${x},72)"><g class="sn-bob" style="animation-delay:${-i*.11}s">
    <path class="sn-leg" style="animation-delay:${-i*.11}s" d="M-15 4v21"/><path class="sn-leg sn-b" style="animation-delay:${-i*.11}s" d="M-11 4v21"/>
    <path class="sn-leg sn-b" style="animation-delay:${-i*.11}s" d="M12 4v21"/><path class="sn-leg" style="animation-delay:${-i*.11}s" d="M16 4v21"/>
    <path d="M-23 -3q-5 -4 -3 -8q4 2 5 7z" fill="#f3e9dc"/>
    <ellipse rx="22" ry="9" fill="#8a5a33"/><ellipse cx="-2" cy="4" rx="15" ry="4" fill="#a87447"/>
    <path d="M12 -6L26 -24L34 -18L22 4z" fill="#8a5a33"/>
    <path d="M27 -27q-7 -9 -3 -19m-1 9q-6 -1 -8 -7m15 15q1 -10 8 -15m-6 8q6 -1 8 -6" fill="none" stroke="#5c3b1e" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="32" cy="-22" rx="9" ry="5.5" transform="rotate(12 32 -22)" fill="#8a5a33"/>
    <path d="M24 -26l-5 -5l7 1z" fill="#6d4526"/><circle cx="33" cy="-24" r="1.2" fill="#1c1210"/>
    ${lead?'<circle cx="41" cy="-20" r="7" fill="#ff3b30" opacity=".3"/><circle cx="41" cy="-20" r="3.2" fill="#ff3b30"/>':'<circle cx="41" cy="-20" r="2.2" fill="#2a1a12"/>'}
    <path d="M15 -9l9 9" stroke="#c62828" stroke-width="4" stroke-linecap="round"/><circle cx="21" cy="1" r="2.4" fill="#f5c542"/>
  </g></g>`;
  const team=document.createElement("div");
  team.setAttribute("aria-hidden","true");
  team.style.cssText="position:fixed;left:0;top:0;z-index:951;pointer-events:none;will-change:transform;display:none";
  team.innerHTML=`<svg viewBox="0 0 500 140" style="display:block;width:100%;overflow:visible"><style>
    .sn-leg{fill:none;stroke:#6d4526;stroke-width:4;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 0;animation:sn-run .44s ease-in-out infinite alternate}
    .sn-b{animation-direction:alternate-reverse}
    .sn-bob{animation:sn-bob .44s ease-in-out infinite alternate}
    @keyframes sn-run{from{transform:rotate(-40deg)}to{transform:rotate(40deg)}}
    @keyframes sn-bob{from{transform:translateY(-2.5px)}to{transform:translateY(2.5px)}}
  </style>
  <path d="M92 74Q130 82 176 66H444" fill="none" stroke="#5c3b1e" stroke-width="1.6"/>
  ${[432,348,264,180].map((x,i)=>deer(x,i===0,i)).join("")}
  <g class="sn-bob" style="animation-duration:.88s">
    <path d="M20 90q-14 -12 -6 -30q8 -14 24 -8q12 6 8 38z" fill="#7a4a21"/><path d="M26 52q4 -8 12 -2" fill="none" stroke="#f5c542" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="62" cy="76" rx="14" ry="18" fill="#c62828"/>
    <circle cx="65" cy="50" r="8.5" fill="#f3c9a5"/>
    <path d="M57 52q0 16 10 15q9 -1 7 -15q-8 5 -17 0z" fill="#fff"/><circle cx="68" cy="49" r="1.1" fill="#1c1210"/><circle cx="73" cy="52" r="1.8" fill="#e58d7c"/>
    <path d="M56 47Q58 30 73 43z" fill="#c62828"/><path d="M58 37Q48 30 42 38" fill="none" stroke="#c62828" stroke-width="6" stroke-linecap="round"/>
    <circle cx="41" cy="39" r="4" fill="#fff"/><path d="M56 47L74 43" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 64C8 56 19 56 21 66L25 88H78C91 88 92 74 101 69C110 65 116 73 110 79C104 82 105 106 86 106H30C13 106 8 90 8 64Z" fill="#c62828" stroke="#f5c542" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M30 106v12M80 106v12" stroke="#f5c542" stroke-width="3"/>
    <path d="M10 119H96q16 0 17 -15q0 -7 -7 -6" fill="none" stroke="#f5c542" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M66 68L88 73" stroke="#c62828" stroke-width="7" stroke-linecap="round"/><circle cx="91" cy="74" r="4" fill="#1f6b3a"/>
  </g></svg>`;

  const flakes=[],sparks=[];
  let t=0,last=0,owed=0,started=false;
  const ease=k=>k*k*(3-2*k);
  function frame(now){
    const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    if(t>=END){cv.remove();team.remove();window.removeEventListener("resize",size);return}
    const k=Math.min(1,t/RAMP),out=t>RAMP+FLY?Math.max(0,1-(t-RAMP-FLY)/CLEAR):1;
    const dark=document.documentElement.dataset.theme==="dark";
    cx.clearRect(0,0,W,H);
    cx.fillStyle=`rgba(20,16,52,${(dark?.3:.56)*ease(k)*ease(out)})`;cx.fillRect(0,0,W,H);

    /* snow: a few flakes a second at first, a full fall by the time Santa arrives */
    if(out===1){
      owed+=dt*Math.max(.6,W/1440)*64*(.05+.95*k*k);
      while(owed>=1){owed--;
        const r=.8+Math.random()*(1.2+2.2*k);
        flakes.push({x:Math.random()*(W+120)-60,y:-6,r,vy:(34+r*20)*(.8+Math.random()*.4),ph:Math.random()*6.3,a:.55+Math.random()*.4});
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
    if(p>0&&p<1){
      const w=Math.max(250,Math.min(540,W*.42)),s=w/500,span=W+w+80;
      const x=-w-40+span*p,y=H*.36-H*.15*Math.sin(Math.PI*p)+Math.sin(t*2.2)*5;
      const ang=Math.atan2(-H*.15*Math.PI*Math.cos(Math.PI*p),span);
      team.style.width=w+"px";team.style.display="block";
      team.style.transform=`translate(${x}px,${y}px) rotate(${ang}rad)`;
      for(let n=0;n<2;n++)sparks.push({x:x+10*s,y:y+(96+Math.random()*24)*s,vx:-30-Math.random()*50,vy:-10+Math.random()*50,l:1,r:.8+Math.random()*1.6});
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
    document.body.append(cv,team);size();window.addEventListener("resize",size);
    t=Math.max(0,+qs.get("snow")||0);   // ?snow=14 jumps to second 14 for a look
    last=performance.now();requestAnimationFrame(frame);
  }
  const go=()=>setTimeout(start,1200);
  if(document.readyState==="complete")go();else window.addEventListener("load",go);
})();
