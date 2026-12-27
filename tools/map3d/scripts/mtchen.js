// Hand-built scenes for the Holy Mount Chen: one per room, taken from its in-game description.
// scenery.js calls mtchen(ctx) for every Mt Chen region. Floor is y=0, the room is about ±0.9, north is -z.
export function mtchen({r,R,S,Gl,W,flames,mist,ex,TOP}){
  const id=r.id.split('@')[0], zone=r.id.split('@')[1], PI=Math.PI, H=PI/2;
  const pick=a=>a[R(0,a.length)|0];
  const BARK=0x5a3a24, IRON=0x3a3a44, GOLD=0xe0b040, WHITE=0xf2f0ea, ROCK=0x6e6a70, STONE=0x8a8288, DARKSTONE=0x4e484e, EARTH=0x8a7050;
  const has=d=>ex.has(d);
  const DIR={n:[0,-.9],s:[0,.9],e:[.9,0],w:[-.9,0],ne:[.9,-.9],nw:[-.9,-.9],se:[.9,.9],sw:[-.9,.9]};
  const exits=[...ex].filter(d=>DIR[d]);
  const segDist=(x,z,[ax,az])=>{const l=ax*ax+az*az,t=Math.max(0,Math.min(1,(x*ax+z*az)/l));return Math.hypot(x-ax*t,z-az*t)};
  const offPath=(x,z,m=.27)=>exits.every(d=>segDist(x,z,DIR[d])>m);
  // random spot away from the paths and, optionally, from the middle
  const free=(m=.27,mid=.22)=>{for(let k=0;k<40;k++){const x=R(-.82,.82),z=R(-.82,.82);if(offPath(x,z,m)&&Math.hypot(x,z)>mid)return [x,z]}return null};
  const scatter=(n,f,m,mid)=>{for(let i=0;i<n;i++){const p=free(m,mid);if(p)f(p[0],p[1],i)}};

  /* ---------- nature ---------- */
  const trail=(c=EARTH,w=.3,worn=true)=>{S('disc',c,0,.011,0,w*1.15,.008,w*1.15);for(const d of exits){const [x,z]=DIR[d],l=Math.hypot(x,z),a=Math.atan2(x,z);S('box',c,x/2,.01,z/2,w,.008,l+.08,0,a,0);
      if(worn)for(let i=0;i<7;i++){const t=R(.1,1),o=R(-w/2,w/2);S('ball',pick([0x9a9288,0x6a5640]),x*t+Math.cos(a)*o,.016,z*t-Math.sin(a)*o,R(.025,.06),.012,R(.02,.05))}}};
  const highway=(broken=.3,w=.44)=>{trail(0x7a6448,w,false);for(const d of exits){const [x,z]=DIR[d],l=Math.hypot(x,z),a=Math.atan2(x,z);for(let t=.08;t<l+.02;t+=.11)for(let o=-w/2+.07;o<w/2-.03;o+=.11){if(R()<broken)continue;
        const u=x/l*t+Math.cos(a)*o,v=z/l*t-Math.sin(a)*o;S('box',pick([0x9a948a,0x8a847c,0xa8a296]),u,.018,v,.095,.012,.095,R()<broken*.4?R(-.3,.3):0,a+R(-.25,.25),0)}}};
  const tuft=(x,z,c=0x5a8a3a,s=1)=>{for(let k=0;k<5;k++)S('cone',c,x+R(-.04,.04)*s,.035*s,z+R(-.04,.04)*s,.022*s,R(.05,.11)*s,.022*s,R(-.4,.4),0,R(-.4,.4))};
  const weeds=(n,m=.1)=>scatter(n,(x,z)=>tuft(x,z,pick([0x5a8a3a,0x7a8a3a,0x4a7a34])),m,.08);
  const pine=(x,z,h=.6,c=0x2f5e38)=>{S('cyl',BARK,x,h*.13,z,.05,h*.26,.05);for(let i=0;i<4;i++){const w=h*(.56-i*.11);S('cone',i%2?c:c+0x081008,x,h*(.33+i*.185),z,w,h*.3,w,0,R(0,1),0)}};
  const oak=(x,z,h=.55,c=0x4a7a34)=>{S('taper',BARK,x,h*.28,z,.09,h*.56,.09);for(let i=0;i<5;i++)S('ball',pick([c,c+0x0a140a,c-0x080c06]),x+R(-.1,.1)*h,h*R(.62,.9),z+R(-.1,.1)*h,h*R(.32,.46),h*R(.26,.36),h*R(.32,.46),R(0,3),R(0,3),0)};
  const woods=(n,h0=.4,h1=.75,m=.28)=>scatter(n,(x,z)=>{const near=z>.35?.6:1,h=R(h0,h1)*near;R()<.72?pine(x,z,h):oak(x,z,h*.85)},m,.34);
  const bush=(x,z,s=.14,c=0x3e6a30)=>{for(let i=0;i<4;i++)S('ball',pick([c,c+0x10180c,c-0x0a1006]),x+R(-.5,.5)*s,s*R(.25,.5),z+R(-.5,.5)*s,s*R(.7,1),s*R(.55,.8),s*R(.7,1),R(0,3),R(0,3),0)};
  const thorn=(x,z,s=.17)=>{for(let i=0;i<9;i++){const a=R(0,6.3),t=R(.3,1.1),l=s*R(.7,1.3);S('cyl',pick([0x5a4028,0x6a4a30,0x44301e]),x+Math.cos(a)*s*.25,l*.35,z+Math.sin(a)*s*.25,.014,l,.014,Math.sin(a)*t,0,-Math.cos(a)*t);
      for(let k=0;k<2;k++)S('cone',0xd0c0a0,x+Math.cos(a)*R(.02,s*.8),R(.03,s*.8),z+Math.sin(a)*R(.02,s*.8),.012,.035,.012,R(-1.5,1.5),0,R(-1.5,1.5))}
    for(let i=0;i<3;i++)S('ball',0x4a5a28,x+R(-s,s)*.5,R(.04,s*.6),z+R(-s,s)*.5,.06,.04,.06)};
  const brambles=(n,m=.24)=>scatter(n,(x,z)=>thorn(x,z,R(.11,.2)),m,.18);
  const rock=(x,z,s,c=ROCK)=>S('ball',c,x,s*.3,z,s*R(.8,1.35),s*R(.6,1),s*R(.8,1.2),R(0,3),R(0,3),0);
  const stones=(n,s0=.04,s1=.09,m=.08)=>scatter(n,(x,z)=>rock(x,z,R(s0,s1),pick([ROCK,0x8a847c,0x5c585e])),m,.1);
  const needles=n=>{for(let i=0;i<n;i++)S('box',pick([0x9a6a34,0x7a5028,0xb08040]),R(-.86,.86),.019,R(-.86,.86),.008,.003,.07,0,R(0,3),0)};
  const fallen=(x,z,len,ry,d=.17)=>{const c=Math.cos(ry),s=Math.sin(ry);S('cyl',0x6a4a30,x,d*.55,z,d,len,d,0,ry,H);for(const e of[-1,1]){S('cyl',0xc8a070,x+c*e*len/2,d*.55,z-s*e*len/2,d*.86,.008,d*.86,0,ry,H);S('ring',BARK,x+c*e*(len/2+.006),d*.55,z-s*e*(len/2+.006),d*.45,d*.45,.4,0,ry+H,0)}
    for(let i=0;i<5;i++){const t=R(-.4,.4)*len;S('taper',0x5a3c26,x+c*t,d*1.1,z-s*t,.035,.14,.035,R(-.8,.8),0,R(-.8,.8))}for(let i=0;i<6;i++){const t=R(-.45,.45)*len;S('ball',0x5a7a38,x+c*t,d*1.02,z-s*t,.07,.025,.06)}};
  const roots=(x,z)=>{for(let i=0;i<8;i++){const a=i*.8;S('taper',0x5a3c26,x+Math.cos(a)*.08,.08+Math.sin(a)*.08,z,.04,.2,.04,R(-.5,.5),0,a)}rock(x,z+.05,.1,0x6a5238)};
  const flower=(x,z,c)=>{S('cyl',0x4a7a30,x,.03,z,.008,.06,.008);S('ball',c,x,.068,z,.03,.022,.03)};
  const bird=(x,y,z,c=0x30303a)=>{for(const e of[-1,1])S('box',c,x+e*.028,y,z,.06,.006,.022,0,0,e*.45);S('ball',c,x,y-.008,z,.022,.018,.03)};
  const paws=(n,s=1)=>{for(let i=0;i<n;i++){const t=i/n,x=-.55+t*1.1+(i%2?.06:-.06),z=.42-t*.85;S('disc',0x3a2c20,x,.02,z,.07*s,.004,.06*s,0,-.9,0);for(let k=-1.5;k<2;k++)S('disc',0x3a2c20,x+.042*s*Math.cos(k*.55-.9),.02,z-.042*s*Math.cos(k*.3)+k*.018*s,.022*s,.004,.022*s)}};
  const elephant=(x,z,s=1,c=0x7a7a82)=>{S('ball',c,x,.24*s,z,.36*s,.24*s,.22*s);for(const a of[-.1,.1])for(const b of[-.06,.06])S('cyl',c,x+a*s,.08*s,z+b*s,.07*s,.16*s,.07*s);S('ball',c,x+.2*s,.3*s,z,.17*s,.17*s,.15*s);
    for(const e of[-.09,.09])S('disc',0x6c6c74,x+.17*s,.3*s,z+e*s,.15*s,.014,.17*s,H,0,0);for(let i=0;i<4;i++)S('cyl',c,x+(.29+i*.012)*s,(.27-i*.06)*s,z,(.055-i*.008)*s,.08*s,(.055-i*.008)*s,0,0,.15);for(const e of[-.04,.04])S('cone',WHITE,x+.29*s,.2*s,z+e*s,.02,.1*s,.02,0,0,-2.2)};
  const critter=(x,z)=>{S('ball',0x9a7048,x,.05,z,.11,.07,.07);S('ball',0x9a7048,x+.065,.085,z,.055,.05,.05);for(const e of[-.015,.015])S('cone',0x6a4a30,x+.07,.125,z+e,.018,.04,.018);for(let i=0;i<3;i++)S('ball',0xc0a070,x-.06-i*.03,.08+i*.03,z,.05,.05,.04);for(let i=1;i<5;i++)S('ball',0xb8a888,x-.1-i*.08,.015,z+R(-.03,.03),.03,.008,.03)};
  // Mt Chen on the southern horizon: a small snow-capped peak with mist round its foot
  const peak=(x,z,s=1,fogged=true)=>{S('cone',0x565066,x,.2*s,z,.62*s,.4*s,.4*s);S('cone',0x645c74,x-.2*s,.12*s,z+.03,.34*s,.24*s,.26*s);S('cone',0x4c4860,x+.22*s,.14*s,z+.02,.36*s,.28*s,.28*s);S('cone',WHITE,x,.34*s,z,.19*s,.125*s,.13*s);
    if(fogged){for(let i=0;i<7;i++)S('ball',0xd8dce4,x+R(-.3,.3)*s,.04,z+R(.06,.12),.17*s,.05*s,.1*s);mist.push([x,TOP+.14,z+.1,.9,'#dfe4ee',.3,0])}};
  const deep=(dark=true)=>{S('disc',0x22301e,0,.004,0,1.82,.008,1.82);if(dark)mist.push([0,TOP+.3,0,1.5,'#0c140c',.3,2])};

  /* ---------- masonry ---------- */
  const paving=(a=0x8a8086,b=0x7a727a,n=6)=>{S('box',0x3e3a42,0,.003,0,1.82,.006,1.82);const s=1.8/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)S('box',(i+j)%2?a:b,-.9+s*(i+.5),.009,-.9+s*(j+.5),s-.014,.012,s-.014)};
  // walls with a doorway on each exit; the south wall stays low so the room can be seen
  const walls=(c=STONE,h=.62,w=.29)=>{for(const d of['n','s','e','w']){const side=d==='e'||d==='w',sgn=d==='n'||d==='w'?-1:1,hh=d==='s'?Math.min(h*.28,.18):h;
      const at=(u,y,v,su,sy,sv,col)=>side?S('box',col,sgn*.89+v,y,u,sv,sy,su):S('box',col,u,y,sgn*.89+v,su,sy,sv);
      const seg=(a,b)=>{const m=(a+b)/2,l=b-a;at(m,hh/2,0,l,hh,.09,c);at(m,hh+.012,0,l,.028,.12,DARKSTONE);
        for(let y=.12,k=0;y<hh-.02;y+=.12,k++){at(m,y,-sgn*.047,l,.007,.004,0x4c464e);for(let u=a+(k%2?.11:.22);u<b-.03;u+=.23)at(u,y-.06,-sgn*.047,.007,.12,.004,0x4c464e)}};
      if(has(d)){seg(-.89,-w);seg(w,.89);for(const u of[-w-.02,w+.02]){const x=side?sgn*.89:u,z=side?u:sgn*.89;S('box',DARKSTONE,x,hh/2+.015,z,.09,hh+.03,.13)}}else seg(-.89,.89)}};
  const column=(x,z,h=1.05,c=0xa89c98)=>{S('box',DARKSTONE,x,.03,z,.19,.06,.19);S('disc',c,x,.075,z,.15,.03,.15);S('cyl',c,x,h/2+.06,z,.11,h,.11);S('disc',c,x,h+.07,z,.15,.03,.15);S('box',DARKSTONE,x,h+.11,z,.18,.05,.18)};
  const brazier=(x,z,c=0xff9030)=>{S('taper',IRON,x,.08,z,.1,.16,.1);S('disc',IRON,x,.17,z,.14,.03,.14);for(let i=0;i<5;i++){const h=R(.06,.14);Gl('cone',i%2?c:0xffd040,x+R(-.035,.035),.18+h/2,z+R(-.035,.035),.045,h,.045)}flames.push([x,TOP+.25,z,c])};

  /* ---------- the halls of the seasons ---------- */
  // a painted panel on the north wall (face='n') or an inner face of the east or west wall
  const mural=(face,sky,land,draw)=>{const W2=1.36;
    const P=(kind,c,u,y,su,sy,d=.008,rz=0)=>{ if(face==='n')S(kind,c,u,y,-.838+d*.5,su,sy,.006,0,0,rz);
      else{const s=face==='w'?-1:1;S(kind,c,s*(.838-d*.5),y,u,.006,sy,su,s<0?-rz:rz,0,0)}};
    P('box',GOLD,0,.335,W2+.05,.45,0);P('box',sky,0,.335,W2,.4,.008);P('box',land,0,.21,W2,.15,.012);draw(P)};
  const statue=(x,z,body,trim,gem)=>{S('box',DARKSTONE,x,.05,z,.34,.1,.34);S('box',STONE,x,.12,z,.26,.05,.26);S('taper',body,x,.3,z,.25,.32,.2);S('ball',trim,x,.44,z,.22,.1,.14);
    for(const e of[-.12,.12]){S('cyl',body,x+e,.37,z+.02,.05,.2,.05,0,0,e>0?.25:-.25);S('ball',trim,x+e*1.2,.27,z+.02,.055,.055,.055)}S('ball',body,x,.54,z,.13,.15,.13);S('cone',trim,x,.645,z,.15,.09,.15);
    S('ring',trim,x,.33,z,.2,.2,.5,H,0,0);Gl('ball',gem,x,.565,z+.068,.05,.06,.03);flames.push([x,TOP+.565,z+.1,gem]);for(const e of[-.25,.25])brazier(x+e,z+.06,gem)};
  const seasonFloor=(c,n=40)=>{for(let i=0;i<n;i++)S('box',c,R(-.6,.6),.02,R(-.5,.7),.026,.003,.018,0,R(0,3),0)};

  /* ---------- the Wheel of Time ---------- */
  // a narrow rock passage along the room's exits, sand blown counter-clockwise and claw scratches
  const wheel=()=>{const half=.34, hN=.52;S('box',0x1c1820,0,.002,0,1.82,.004,1.82);
    const paths=exits.length===2?[[DIR[exits[0]],[0,0],DIR[exits[1]]]]:exits.map(d=>[[0,0],[DIR[d][0]/2,DIR[d][1]/2],DIR[d]]);
    const at=(p,t)=>[0,1].map(i=>(1-t)*(1-t)*p[0][i]+2*(1-t)*t*p[1][i]+t*t*p[2][i]);
    const pts=[];for(const p of paths)for(let i=0;i<=26;i++){const t=i/26,a=at(p,t),b=at(p,Math.min(1,t+.02)),c=at(p,Math.max(0,t-.02)),dx=b[0]-c[0],dz=b[1]-c[1],l=Math.hypot(dx,dz)||1;pts.push([a[0],a[1],dx/l,dz/l])}
    for(const [x,z,dx,dz] of pts){const d=2*Math.min(half,.93-Math.max(Math.abs(x),Math.abs(z)));if(d>.05)S('disc',0x6a5e5a,x,.007+R(0,.003),z,d,.008,d)}
    for(const d of exits){const [x,z]=DIR[d],l=Math.hypot(x,z);S('box',0x6a5e5a,x*.84,.005,z*.84,half*1.5,.007,l*.3,0,Math.atan2(x,z),0)}
    for(const [x,z,dx,dz] of pts)for(const s of[-1,1]){const wx=x-dz*half*s,wz=z+dx*half*s;if(Math.abs(wx)>.9||Math.abs(wz)>.9)continue;
      if(pts.some(([u,v])=>Math.hypot(wx-u,wz-v)<half-.035))continue;const h=(wz>z+.12?.15:hN)*R(.9,1.08),a=Math.atan2(dx,dz);
      S('box',pick([0x4a4248,0x544c52,0x3e3840]),wx,h/2,wz,.11,h,.095,0,a,0);
      if(h>.3&&R()<.3)for(let k=0;k<3;k++)S('box',0xb8aaa0,wx+dz*.058*s,h*.55+k*.035-.035,wz-dx*.058*s,.004,.011,.11,.55,a,0)}
    for(const [x,z,dx,dz] of pts){const o=R(-.26,.26);let fx=dx,fz=dz;if(fx*z-fz*x<0){fx=-fx;fz=-fz}
      if(R()<.6)S('box',pick([0xd8c498,0xc0a878]),x-dz*o,R(.03,.26),z+dx*o,.006,.005,R(.05,.13),0,Math.atan2(fx,fz),0);
      if(R()<.5)S('ball',pick([0xa89068,0x8a7a6a]),x-dz*o,.018,z+dx*o,R(.02,.045),.012,R(.02,.04))}
    mist.push([0,TOP+.18,0,1.2,'#c8a870',.16,R(0,6)])};

  /* ---------- rooms ---------- */
  if(zone==='yamato'){highway(.45,.42);weeds(34,.2);stones(8);
    for(let i=0;i<9;i++)S('ball',0x6a7a3a,-.82+i*.04,.03+Math.sin(i/8*PI)*.04,R(-.3,.3),.2,.1,.2);
    for(let i=0;i<5;i++)rock(-.72+R(-.1,.1),-.55+i*.04,.2-i*.02,0x6a7a4a);oak(-.68,-.6,.55);pine(.66,-.55,.65);pine(.7,.5,.4);return}
  if(zone==='yamruins'){trail(0x7a6448,.22);weeds(40,.14);stones(14);
    for(const [x,z,h] of[[-.55,.5,.2],[-.3,.66,.11],[.42,.55,.28],[.68,.62,.13]]){S('box',0x9a9088,x,h/2,z,.14,h,.12);S('box',0x8a8078,x+.02,h+.03,z,.1,.05,.09,0,0,.35);for(let i=0;i<4;i++)S('box',pick([0x9a9088,0x7a706a]),x+R(-.16,.16),.03,z+R(-.12,.12),R(.05,.1),.05,R(.05,.09),R(-.4,.4),R(0,3),0)}
    pine(-.65,-.5,.7);oak(.66,-.45,.55);return}

  switch(id){
  /* --- the Imperial Highway --- */
  case 'imp01':highway(.22,.5);weeds(46,.08);S('cyl',BARK,.42,.16,-.3,.04,.32,.04);S('box',0xb08a58,.42,.32,-.3,.22,.1,.02);for(const e of[.335,.305])S('box',0x3a2414,.42,e,-.288,.15,.012,.004);woods(6,.45,.65,.4);break;
  case 'imp03':highway(.45,.46);weeds(56,.05);stones(10);woods(9,.45,.72,.34);break;
  case 'imp07':highway(.7,.32);trail(EARTH,.16);weeds(52,.08);woods(8,.45,.7,.3);for(const x of[-.3,.3])tuft(x,0,0x7a8a3a,1.6);break;
  case 'imp12':highway(.82,.24);trail(EARTH,.16);weeds(30,.12);for(const [x,z] of[[-.66,-.6],[-.55,.15],[-.68,.62],[.66,-.55],[.56,.1],[.68,.6]])pine(x,z,z>.3?.45:.75,0x24482c);
    for(const x of[-.74,.74])for(const e of[-.03,.03])Gl('ball',0xffc020,x+e,.14,-.18,.022,.014,.014);break;
  case 'imp18':highway(.4,.42);weeds(24);fallen(0,.42,1.55,.04,.3);roots(-.8,.42);for(let i=0;i<14;i++)S('ball',pick([0x3e6a30,0x5a7a38]),R(.45,.9),R(.1,.26),.42+R(-.22,.22),R(.12,.22),R(.08,.16),R(.12,.2));woods(5,.4,.65,.34);break;
  case 'imp25':highway(.42,.42);weeds(20);fallen(.02,-.46,1.4,-.1,.28);fallen(-.16,-.62,.9,.35,.18);roots(.74,-.4);for(let i=0;i<10;i++)S('taper',0x5a3c26,R(-.5,.5),R(.1,.3),-.55+R(-.14,.14),.03,R(.2,.36),.03,R(-1.2,1.2),0,R(-1.2,1.2));brambles(4,.3);woods(5,.4,.65,.34);break;
  case 'imp31':highway(.72,.4);weeds(70,.02);woods(9,.45,.72,.32);break;
  case 'imp36':highway(.45,.4);stones(20,.08,.17,.28);weeds(16);for(const [x,z] of[[-.66,-.66],[.68,-.6],[-.7,-.2]])pine(x,z,.6);peak(.5,.66,.75,false);S('cyl',BARK,-.5,.07,.56,.09,.14,.09);S('disc',0xc8a070,-.5,.143,.56,.085,.006,.085);break;
  case 'imp40':highway(.6,.36);for(let i=0;i<5;i++)S('box',0x8a7050,0,.02+i*.012,-.5+i*.16,.34,.012,.1,.1,0,0);scatter(16,(x,z)=>bush(x,z,R(.08,.13),0x6a7a44),.26,.3);stones(16,.09,.2,.3);peak(-.55,.66,.6,false);peak(.55,.62,.85,false);break;
  case 'imp42':highway(.9,.2);trail(EARTH,.14);weeds(22);stones(10,.07,.15,.24);peak(-.56,.5,1.05);peak(.56,.52,1.15);break;

  /* --- the Imperial Forest --- */
  case 'imp02':trail(EARTH,.18,false);brambles(20,.17);for(let i=0;i<12;i++){const p=free(.16,.15);if(p)bush(p[0],p[1],.12,0x4a5a28)}woods(4,.4,.6,.36);break;
  case 'imp04':trail();S('dome',0x5a8a44,.4,0,.34,.72,.3,.62);peak(.32,.66,.78);for(const [x,z] of[[-.62,.56],[-.72,.2],[.74,-.1]])pine(x,z,.42);for(const [x,z] of[[.1,.7],[.7,.72],[.62,.4],[-.3,.66]])rock(x,z,.13);woods(5,.4,.65,.34);break;
  case 'imp05':trail();needles(260);for(const [x,z] of[[-.6,-.6],[-.15,-.66],[.55,-.62],[-.66,0],[-.55,.55],[.62,.6]])pine(x,z,z>.3?.48:.85);for(let i=0;i<6;i++)S('disc',0x6a4424,.28+(i%2?.07:-.02),.02,.62-i*.1,.05,.004,.1,0,.3,0);break;
  case 'imp06':deep(false);trail();woods(16,.45,.8,.24);scatter(8,(x,z)=>bush(x,z,.11),.22,.24);critter(.14,-.12);break;
  case 'imp08':trail(EARTH,.14,false);brambles(18,.16);stones(26,.04,.09,.05);woods(4,.4,.6,.38);break;
  case 'imp09':trail();deep(false);woods(9,.45,.75,.26);scatter(14,(x,z)=>bush(x,z,.17,0x2e5228),.25,.3);for(let i=0;i<4;i++)mist.push([R(-.5,.5),TOP+.2,R(-.5,.3),.9,'#c8d8c8',.28,i]);bird(.3,.6,-.3);break;
  case 'imp10':trail(0x5a4632,.34,false);paws(9,1.25);woods(8,.45,.72,.34);for(let i=0;i<14;i++)S('ball',0x4a3a2a,R(-.5,.5),.014,R(-.5,.5),.09,.01,.07);break;
  case 'imp11':trail();woods(17,.62,.66,.26);break;
  case 'imp13':trail(EARTH,.14);S('dome',0x4e6e36,.62,0,.1,.72,.5,1.2);for(const z of[-.3,0,.3])bush(.52,z,.17);for(const z of[-.6,.6])pine(.66,z,.55);
    spearAt(.6,.2,-.12);spearAt(.66,.2,.12);for(let i=0;i<10;i++)bush(-.34+R(-.04,.04),-.75+i*.16,.09,0x3a5a2c);woods(3,.4,.6,.4);break;
  case 'imp14':trail();for(const [x,z] of[[-.55,-.6],[.35,-.66],[.68,-.2],[.66,.55],[-.6,.55],[-.7,-.1]])pine(x,z,z>.3?.55:.95,0x2a6a3c);bird(-.2,.66,-.45);bird(.34,.74,.05,0xa04030);bird(.1,.6,-.6,0x2a5a9a);
    for(let i=0;i<3;i++){S('ball',GOLD,-.3+i*.07,.55+i*.07,-.2,.03,.022,.02);S('box',GOLD,-.288+i*.07,.585+i*.07,-.2,.006,.07,.006)}break;
  case 'imp15':deep();trail(EARTH,.2);woods(18,.5,.85,.24);for(const e of[-.035,.035])Gl('ball',0xffd020,-.56+e,.17,-.52,.03,.018,.018);S('ball',0x14100c,-.56,.14,-.56,.2,.15,.1);break;
  case 'imp16':trail();for(const [cx,cz] of[[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]])for(let i=0;i<4;i++)pine(cx+R(-.16,.16),cz+R(-.16,.16),cz>0?.4:R(.5,.7));break;
  case 'imp17':trail();woods(10,.45,.75,.28);for(const [x,z] of[[-.55,-.3],[.45,.4]])for(let i=0;i<5;i++)S('box',0x6a5236,x,.016,z+i*.06,.32,.01,.02,0,.15,0);for(let i=0;i<4;i++)S('box',0x8a847c,-.62+i*.07,.035,.46,.06,.05,.07);break;
  case 'imp19':trail(EARTH,.2);S('dome',0x5a8444,0,0,0,.86,.2,.86);S('disc',0xa89068,0,.101,0,.22,.006,.22);peak(.45,.68,.6);woods(9,.35,.55,.34);break;
  case 'imp20':deep(false);trail();elephant(-.62,-.56,.85,0x707078);woods(13,.45,.75,.26);for(let i=0;i<2;i++)mist.push([-.5,TOP+.25,-.5,.8,'#b8c4c0',.3,i]);break;
  case 'imp21':trail();{const x=-.42,z=-.42;S('disc',0x6a6a64,x,.016,z,.66,.024,.6);W('disc',0x4aa8d8,x,.032,z,.54,.012,.48);for(let i=0;i<14;i++){const a=i*.449;rock(x+Math.cos(a)*.31,z+Math.sin(a)*.28,.09,0x8a8a80)}
      for(const s of[.14,.3])S('ring',0x9ad4ee,x+.02,.041,z,s,s,.04,H,0,0);for(let i=0;i<9;i++)Gl('ball',0xbff0ff,x+R(-.2,.2),.05,z+R(-.17,.17),.016,.01,.016);for(let i=0;i<4;i++)Gl('ball',0xbff0ff,x+R(-.03,.03),.07+i*.04,z+R(-.03,.03),.022,.022,.022)}
    for(let i=0;i<12;i++)flower(R(-.85,-.05),R(-.1,.15),pick([0xf0e060,0xf0f0ff,0xa080e0]));woods(7,.45,.7,.34);break;
  case 'imp22':trail(EARTH,.16,false);for(let i=0;i<11;i++){const a=i*PI*2/11+.29,x=Math.cos(a)*.6,z=Math.sin(a)*.6;if(!offPath(x,z,.13))continue;const h=z>.25?.2:R(.34,.46);
      S('box',pick([0x8a8a90,0x76767e,0x96969c]),x,h/2,z,.16,h,.11,0,-a+H,R(-.09,.09));S('ball',0x8a8a90,x,h,z,.17,.08,.12,0,-a+H,0);S('ball',0x5a7a44,x,.04,z,.2,.08,.16)}
    S('disc',0xc8d0c0,0,.02,0,.34,.014,.34);S('ring',0xfff0b0,0,.03,0,.42,.42,.1,H,0,0);for(let i=0;i<14;i++)Gl('ball',0xfff4c0,R(-.24,.24),R(.06,.5),R(-.24,.24),.017,.017,.017);flames.push([0,TOP+.2,0,0xfff0b0]);woods(5,.4,.6,.46);break;
  case 'imp23':deep();trail();woods(10,.7,.95,.3);for(let i=0;i<16;i++)S('ball',pick([0x1e3a22,0x274a2a]),R(-.8,.8),R(.82,.95),R(-.85,-.25),R(.2,.34),R(.07,.12),R(.2,.3));
    S('cyl',0x6a4a30,.34,.075,.32,.15,.44,.15,0,.5,H);S('disc',0x140e0a,.34+.2,.075,.32-.108,.11,.006,.11,0,.5,H);S('ball',0xb89060,.6,.035,.18,.06,.06,.05);break;
  case 'imp24':trail(EARTH,.13,false);scatter(30,(x,z)=>bush(x,z,R(.1,.19),pick([0x3e6a30,0x2e5a2c])),.15,.14);brambles(7,.17);for(let i=0;i<10;i++){const x=R(-.8,.8),z=R(-.8,.8);for(let k=0;k<6;k++)S('ball',0x5a8a34,x+Math.sin(k)*.035,.04+k*.035,z+Math.cos(k*1.7)*.035,.03,.03,.012)}woods(3,.5,.7,.4);break;
  case 'imp26':trail();woods(12,.45,.75,.28);S('box',0x8a847c,-.42,.04,-.4,.44,.07,.05);S('box',0x8a847c,-.62,.07,-.26,.05,.13,.3);S('box',0x76706a,-.4,.025,-.14,.2,.04,.05);S('cyl',0x6a645c,.4,.14,.42,.1,.28,.1);S('box',0x5a544c,.4,.31,.42,.12,.07,.12);for(let i=0;i<8;i++)S('ball',0x4a7a34,R(-.66,-.2),.06,R(-.46,-.1),.09,.06,.09);break;
  case 'imp27':trail();woods(14,.45,.75,.26);scatter(12,(x,z)=>bush(x,z,.13),.24,.24);S('box',0xf0e6c8,.14,.022,.16,.2,.004,.14,0,.4,0);for(const e of[-.04,0,.04])S('box',0x8a5a30,.14+e*.6,.026,.16+e,.13,.002,.006,0,-.5,0);Gl('ball',0xc03020,.17,.03,.14,.02,.008,.02);break;
  case 'imp28':trail(EARTH,.2);scatter(16,(x,z)=>bush(x,z,.18,pick([0x4aa03a,0x36b050,0x6ab83a])),.24,.24);for(let i=0;i<7;i++){const p=free(.3,.34);if(p)oak(p[0],p[1],R(.45,.68),0x42a838)}
    for(let i=0;i<20;i++){const p=free(.12,.1);if(p)flower(p[0],p[1],pick([0xf06090,0xf0e040,0x90c0ff]))}break;
  case 'imp29':trail();pine(.56,-.5,1.05,0x2a6a3c);S('cyl',BARK,.3,.04,-.38,.08,.08,.08);S('disc',0xb08a58,.3,.083,-.38,.14,.012,.14);woods(8,.4,.65,.32);for(let i=0;i<9;i++)mist.push([R(-.7,.7),TOP+R(.42,.56),R(-.7,.5),.75,'#e8f0f4',.26,i]);for(let i=0;i<9;i++){const p=free(.05,0);if(p)W('disc',0x88b8d8,p[0],.016,p[1],R(.05,.11),.006,R(.04,.09))}break;
  case 'imp30':deep();trail(0x4a3c2c);woods(18,.55,.9,.24);Gl('taper',0xf8e8a0,.14,.34,-.1,.11,.66,.11,0,0,.28);Gl('disc',0xfff4c0,.24,.022,-.1,.2,.006,.15);
    for(let i=0;i<18;i++){const p=free(.14,.12);if(p)S('cyl',0x3a4a22,p[0],.04,p[1],.012,R(.1,.24),.012,R(-1.2,1.2),0,R(-1.2,1.2))}mist.push([0,TOP+.4,0,1.5,'#040804',.4,4]);break;
  case 'imp32':trail(EARTH,.14,false);brambles(19,.16);stones(30,.03,.07,.03);woods(4,.4,.6,.38);break;
  case 'imp33':trail();woods(20,.4,.8,.23);scatter(10,(x,z)=>bush(x,z,.1),.2,.22);break;
  case 'imp34':trail();needles(200);for(const [x,z] of[[-.62,-.6],[.6,.5],[-.6,.1],[.55,-.66],[-.45,.6]])pine(x,z,z>.3?.5:.8);scatter(15,(x,z)=>bush(x,z,.16,0x2c4e28),.26,.3);break;
  case 'imp35':deep();trail(0x4a3c2c,.24);woods(16,.55,.9,.24);scatter(14,(x,z)=>bush(x,z,.13,0x2a6a2a),.2,.22);for(let i=0;i<12;i++)S('ball',0x16301a,R(-.85,.85),R(.75,.95),R(-.85,-.15),R(.25,.4),R(.08,.14),R(.25,.35));
    for(const x of[-.7,.68])for(let k=0;k<9;k++)S('ball',0x3a8a34,x+Math.sin(k*1.4)*.045,.04+k*.055,-.4+Math.cos(k*1.4)*.045,.04,.04,.015);break;
  case 'imp37':trail();woods(8,.4,.65,.32);scatter(9,(x,z)=>bush(x,z,.12),.26,.28);for(let i=0;i<16;i++){const p=free(.14,.1);if(p)flower(p[0],p[1],pick([0xf0f0ff,0xf0d040]))}critter(-.34,-.3);bird(.2,.62,-.4);break;
  case 'imp38':trail();woods(10,.45,.75,.28);for(const [x,z] of[[-.24,.62],[.25,.72]]){S('cyl',BARK,x,.15,z,.03,.3,.03);S('box',0xa04030,x,.28,z,.12,.07,.012,0,0,.12)}thorn(-.36,.66,.16);thorn(.38,.6,.16);S('ball',0xddd6c0,.2,.045,.5,.08,.07,.085);for(const e of[-.016,.016])S('box',0x15121a,.2+e,.05,.543,.016,.016,.006);break;
  case 'imp39':trail();deep(false);woods(13,.45,.8,.26);brambles(8,.22);break;
  case 'imp41':trail(EARTH,.14,false);brambles(22,.15);stones(12,.05,.16,.14);break;

  /* --- the mountain and the temple --- */
  case 'out_temple':{S('disc',0x4a4650,0,.004,0,1.82,.008,1.82);highway(.55,.34);
      for(const s of[-1,1]){for(let i=0;i<9;i++){const x=s*(.5+R(0,.34)),z=R(.25,.82),h=R(.25,.6)*(z>.55?1:.8);S('cone',pick([0x565066,0x645c74,0x4c4860]),x,h/2,z,R(.3,.46),h,R(.28,.4),0,R(0,3),0)}
        S('cone',WHITE,s*.68,.66,.66,.13,.13,.13);S('cone',0x565066,s*.68,.36,.66,.42,.72,.38)}
      for(let i=0;i<7;i++){const y=.02+i*.035,z=.02+i*.1;S('box',i%2?0x9a9298:0x8a8288,0,y/2+.008,z,.58,y,.1);for(const e of[-.33,.33])S('box',DARKSTONE,e,y/2+.04,z,.07,y+.07,.1)}
      for(const e of[-.26,.26]){S('box',STONE,e,.46,.74,.12,.42,.14);brazier(e*1.55,-.04)}S('arch',0xa89c98,0,.66,.74,.54,.34,.9);S('box',STONE,0,.86,.74,.68,.06,.16);S('box',0x0c0a10,0,.4,.8,.4,.32,.02);
      for(let i=0;i<4;i++)mist.push([R(-.7,.7),TOP+.55,R(.4,.8),1,'#8a80a0',.3,i]);break}
  case 'temple1':paving(0x9a8c90,0x867a80);walls(STONE,.8,.36);for(const x of[-.66,.66])for(const z of[-.58,-.05,.48])column(x,z,z>.3?.5:.85);
    S('box',0x8a2a30,0,.018,0,.4,.006,1.8);for(const e of[-.17,.17])S('box',GOLD,e,.023,0,.02,.004,1.8);for(const x of[-.4,.4])brazier(x,-.58);break;
  case 'temple2':{paving(0x9a8c90,0x867a80);walls(STONE,.8,.3);for(const x of[-.66,.66])for(const z of[-.55,-.02])column(x,z,.85);
      for(let i=0;i<3;i++)S('box',[0x7a6e76,0x8a7e86,0x9a8e96][i],0,.028+i*.05,.56+i*.05,1.5-i*.22,.056,.5-i*.1);
      for(const e of[-.22,.22])S('box',DARKSTONE,e,.34,.8,.1,.34,.12);S('arch',0x6a6068,0,.5,.8,.44,.3,1);S('box',0x0a0810,0,.33,.84,.32,.32,.02);
      // the Ki-rin: a regal white-maned beast with a single long horn
      const x=-.08,z=.12,y=.02;S('ball',0xe8d8a8,x,y+.21,z,.34,.19,.16);for(const a of[-.11,.11])for(const b of[-.045,.045]){S('cyl',0xd8c898,x+a,y+.09,z+b,.035,.17,.035);S('cyl',GOLD,x+a,y+.015,z+b,.045,.03,.045)}
      S('cyl',0xe8d8a8,x+.16,y+.32,z,.08,.2,.08,0,0,-.6);S('ball',0xe8d8a8,x+.23,y+.42,z,.15,.11,.1);S('ball',0xd8c898,x+.29,y+.39,z,.08,.065,.07);
      for(let i=0;i<9;i++)S('ball',WHITE,x+.2-i*.022,y+.42-i*.022+R(-.01,.01),z+R(-.05,.05),.075,.085,.08);for(let i=0;i<6;i++)S('ball',WHITE,x-.18-i*.022,y+.24-i*.03,z,.07,.09,.05);
      Gl('cone',0xffe890,x+.3,y+.57,z,.028,.24,.028,0,0,-.55);for(const e of[-.035,.035])Gl('ball',0x60d0ff,x+.29,y+.43,z+e,.016,.016,.016);flames.push([x+.3,TOP+y+.6,z,0xffe890]);
      for(const e of[-.6,.6])brazier(e,.46,0xffd060);break}
  case 'temple3':paving(0x6e6878,0x5e5868);walls(0x5c5668,.85,.3);for(const x of[-.66,.66])for(const z of[-.58,-.02,.5])column(x,z,z>.3?.55:.95,0x8a8494);
    // the Dragon looped over itself: four seasons set round the Wheel in the floor
    for(let i=0;i<4;i++){const a=i*H;S('disc',[0x3a8a4a,0x2a9a3a,0xb07030,0x6aa8e0][i],Math.cos(a)*.26,.02,Math.sin(a)*.26,.2,.006,.2)}S('ring',GOLD,0,.025,0,.54,.54,.3,H,0,0);S('ring',GOLD,0,.025,0,.24,.24,.3,H,0,0);
    for(let i=0;i<4;i++)S('box',GOLD,0,.024,0,.56,.004,.014,0,i*PI/4,0);mist.push([0,TOP+1.0,-.2,1.7,'#05040a',.55,0]);mist.push([0,TOP+1.05,.1,1.6,'#05040a',.45,3]);break;
  case 'temple4':{paving(0x6e6878,0x5e5868);walls(0x5c5668,.85,.3);for(const x of[-.66,.66])for(const z of[-.45,.1,.6])column(x,z,z>.3?.55:.95,0x8a8494);
      // the painted dragon, curled into a loop and spinning
      const cx=0,cz=.18,rr=.36;for(let i=0;i<34;i++){const a=i/34*PI*1.86,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr,w=.05+.075*(i/34);S('disc',i%2?0x2fa868:0xe0b040,x,.019+i*.0003,z,w,.006,w);
        if(i%5===2)S('cone',0xd03828,cx+Math.cos(a)*(rr+w*.62),.022,cz+Math.sin(a)*(rr+w*.62),.035,.07,.006,H,0,a-H)}
      const a=PI*1.9,hx=cx+Math.cos(a)*rr,hz=cz+Math.sin(a)*rr;S('disc',0x2fa868,hx,.032,hz,.17,.008,.14,0,-a,0);for(const e of[-.04,.04]){Gl('disc',0xff5030,hx+e,.039,hz+.01,.028,.004,.028);S('cone',0xf4ecd0,hx+e*1.8,.035,hz-.09,.025,.11,.008,-H,0,e*6)}
      for(let i=0;i<3;i++)S('arch',0xf0e0b0,cx,.021,cz,.34,.34,.08,-H,0,i*2.1);
      // the stone dragon's head on the north wall, mouth closed, one eye on you
      const y=.56,z=-.78;S('ball',0x7a8478,0,y,z,.4,.3,.22);S('box',0x848e82,0,y-.04,z+.13,.24,.11,.2);S('box',0x6a746a,0,y-.12,z+.13,.22,.05,.19);S('box',0x20241e,0,y-.094,z+.232,.22,.008,.004);
      for(const e of[-.06,-.02,.02,.06])S('cone',WHITE,e,y-.1,z+.232,.016,.03,.008,PI,0,0);for(const e of[-.05,.05])S('ball',0x2a3028,e,y,z+.235,.03,.022,.016);
      for(const e of[-1,1]){S('ball',0x6a746a,e*.11,y+.09,z+.1,.11,.06,.08);S('cone',0xc8c0a8,e*.14,y+.22,z,.06,.24,.06,0,0,-e*.6);for(let k=0;k<4;k++)S('cone',0x6a746a,e*(.2+k*.02),y+.06-k*.07,z,.06,.16,.05,0,0,-e*(1.5+k*.3))}
      S('ball',0x14181a,-.105,y+.04,z+.13,.05,.04,.03);Gl('ball',0xffc040,.105,y+.045,z+.14,.055,.042,.032);S('box',0x1a1008,.105,y+.045,z+.158,.008,.036,.004);flames.push([.105,TOP+y+.05,z+.2,0xffc040]);break}

  /* --- the halls of the seasons --- */
  case 'north_sect1':{paving(0x5e6e62,0x526256);walls(0x55685a,.66);const scene=P=>{for(let i=0;i<9;i++)P('box',0xbfe4f4,-.6+i*.15,.2+R(-.02,.02),.09,.008,.022);P('box',0x2a80b0,-.45,.22,.46,.11,.016);
        for(let i=0;i<5;i++){const u=-.05+i*.16+R(-.03,.03);P('box',0x5a3a20,u,.3,.018,.11,.022);P('disc',pick([0x2f8a3a,0x46a840]),u,.37,.12,.12,.024)}
        for(let i=0;i<4;i++){const u=.0+i*.17;P('box',0x3a2a5a,u,.21,.026,.07,.028);P('disc',0xe0b890,u,.258,.032,.032,.03);P('cone',0xc8a040,u,.285,.06,.03,.032)}
        for(let i=0;i<3;i++){const u=.42+i*.08;P('box',0xa02828,u,.22,.03,.1,.028);P('box',0xc8ced8,u+.028,.26,.008,.2,.03)}};
      mural('w',0x9ad8f0,0x6aa83a,scene);mural('e',0x9ad8f0,0x6aa83a,scene);statue(0,-.52,0x1e5a30,0x0e3a1e,0x30ff70);seasonFloor(0x4a9a3a);break}
  case 'north_sect2':paving(0x5e6e62,0x526256);walls(0x55685a,.66);for(const [x,z] of[[-.55,-.45],[.55,-.45],[-.55,.3],[.55,.3]]){S('box',0x55685a,x,.33,z,.42,.66,z<0?.5:.4)}
    for(const x of[-.3,.3]){brazier(x,-.7,0x40ff80)}for(let i=0;i<22;i++)S('box',0xe0d0a8,R(-.25,.25),R(.03,.3),R(.1,.85),.006,.005,R(.06,.12),0,R(-.2,.2),0);mist.push([0,TOP+.2,.6,.9,'#c8a870',.2,1]);break;
  case 'south_sect1':{paving(0x7a88a0,0x687690);walls(0x6a7488,.66);const scene=P=>{for(let i=0;i<34;i++)P('disc',WHITE,R(-.66,.66),R(.3,.52),.016,.016,.03);
        for(let i=0;i<3;i++){const u=-.42+i*.42;P('box',0x6a4a30,u,.27,.22,.13,.02);P('box',WHITE,u-.06,.355,.16,.045,.028,-.55);P('box',WHITE,u+.06,.355,.16,.045,.028,.55);P('box',0xffb040,u,.265,.085,.085,.028);
          P('disc',0x2a1c2a,u-.022,.25,.028,.045,.036);P('disc',0x2a1c2a,u+.024,.255,.028,.055,.036);P('cone',0xff5020,u,.245,.03,.048,.04)}
        for(const u of[-.21,.21]){P('box',0x4a3424,u,.29,.014,.11,.022);for(const a of[-.8,0,.8])P('box',0x4a3424,u+a*.025,.35,.008,.075,.026,-a)}};
      mural('w',0x34507a,0xeef4fc,scene);mural('e',0x34507a,0xeef4fc,scene);
      // the statue stands against the plain south wall
      statue(0,.52,0x2a5ac0,0xf0f4ff,0x80d0ff);seasonFloor(0xf4f8ff,70);mist.push([0,TOP+.35,0,1.1,'#dce8ff',.14,2]);break}
  case 'south_sect2':paving(0x7a88a0,0x687690);walls(0x6a7488,.66);for(const [x,z] of[[-.56,-.35],[.56,-.35],[-.56,.4],[.56,.4]])S('box',0x6a7488,x,z>0?.13:.33,z,.44,z>0?.26:.66,z>0?.36:.6);
    for(let i=0;i<22;i++)S('box',0xe8f0ff,R(-.24,.24),R(.03,.3),R(-.85,.6),.006,.005,R(.06,.12),0,R(-.2,.2),0);for(const x of[-.34,.34])brazier(x,.04,0x60b0ff);seasonFloor(0xf4f8ff,24);break;
  case 'east_sect1':{paving(0x8a9a5a,0x7a8a4c);walls(0x6e7a54,.7);mural('n',0x8ad0f8,0x7ab83a,P=>{
        for(let i=0;i<4;i++){P('cone',0x6a6a86,.3+i*.11,.37,.19,.19+R(-.04,.04),.014);P('cone',WHITE,.3+i*.11,.43,.06,.055,.016)}
        for(let i=0;i<4;i++){const u=-.56+i*.17;P('box',0x6a3a2a,u,.3,.018,.11,.024);for(let k=0;k<5;k++)P('disc',pick([0xffb0c8,0xff88b0,0xffd8e4]),u+R(-.05,.05),.37+R(-.03,.04),.07,.07,.028+k*.001)}
        for(let i=0;i<4;i++){const u=-.45+i*.15;P('box',0x3a3a6a,u,.2,.026,.06,.03);P('disc',0xe0b890,u,.243,.03,.03,.032);P('box',0x4a7a20,u+.04,.175,.05,.012,.032)}
        for(let i=0;i<3;i++){const u=.28+i*.1;P('box',0xa02828,u,.27,.032,.08,.03);P('box',0xc8ced8,u+.03,.31,.007,.16,.032);P('disc',0x3a5a28,u+.07,.265,.05,.06,.03)}
        for(const u of[-.3,0,.18]){P('box',0x2a2a3a,u-.018,.48,.045,.008,.03,-.5);P('box',0x2a2a3a,u+.018,.48,.045,.008,.03,.5)}});
      statue(.56,.05,0x3a9a3a,0xe8d030,0x90ff40);seasonFloor(0xffc0d4,46);break}
  case 'east_sect2':paving(0x8a9a5a,0x7a8a4c);walls(0x6e7a54,.66);for(const [x,z] of[[-.35,-.56],[.4,-.56],[-.35,.56],[.4,.56]])S('box',0x6e7a54,x,z>0?.11:.33,z,.6,z>0?.22:.66,.44);
    for(const z of[-.3,.3])brazier(.7,z,0x90ff40);for(const z of[-.29,.29])brazier(-.7,z,0x90ff40);seasonFloor(0xffc0d4,16);break;
  case 'west_sect1':{paving(0x9a7a52,0x8a6a46);walls(0x7a6248,.7);mural('n',0xf0c070,0xa87828,P=>{
        for(let i=0;i<22;i++){const u=-.62+i*.028;P('box',0xf0d050,u,.22+R(0,.015),.008,.09,.022,R(-.2,.2))}
        for(let i=0;i<3;i++){const u=-.52+i*.2;P('box',0x3a2a5a,u,.24,.028,.07,.03);P('disc',0xe0b890,u,.288,.032,.032,.032);P('box',0xc8ced8,u+.03,.245,.05,.008,.034,.8)}
        for(let i=0;i<3;i++){const u=-.02+i*.14;P('box',0x5a3418,u,.3,.022,.12,.024);for(let k=0;k<5;k++)P('disc',pick([0xd04020,0xe88020,0xe8b020]),u+R(-.05,.05),.38+R(-.035,.045),.075,.075,.028+k*.001)}
        for(let i=0;i<3;i++){const u=.38+i*.11;P('box',0x6a4420,u,.22,.09,.075,.03);P('cone',i%2?0xc03030:0x2a60a0,u,.29,.11,.06,.032);for(let k=0;k<3;k++)P('disc',pick([0xe0a020,0xd03020,0x70a030]),u-.025+k*.025,.262,.024,.024,.036)}});
      statue(-.56,.05,0x7a5a28,0xe0b838,0xffa030);for(let i=0;i<60;i++)S('box',pick([0xd04020,0xe88020,0xe8b020,0x8a4a18]),R(-.75,.75),.02,R(-.45,.75),.03,.003,.024,0,R(0,3),0);break}
  case 'west_sect2':paving(0x9a7a52,0x8a6a46);walls(0x7a6248,.66);for(const [x,z] of[[-.4,-.56],[.35,-.56],[-.4,.56],[.35,.56]])S('box',0x7a6248,x,z>0?.11:.33,z,.6,z>0?.22:.66,.44);
    for(const z of[-.3,.3])brazier(-.72,z,0xffa030);for(let i=0;i<22;i++)S('box',0xe0d0a8,R(.45,.85),R(.03,.3),R(-.3,.3),.006,.005,R(.06,.12),0,R(-.2,.2),0);mist.push([.7,TOP+.2,0,.9,'#c8a870',.2,1]);break;

  case 'control_room':paving();walls();break;
  default: if(id.startsWith('wheel'))wheel();else trail();
  }
  // two spears left at an ambush point
  function spearAt(x,y,lean){S('cyl',0x6a4a28,x,y+.22,.0+lean*2,.016,.5,.016,lean,0,.3);S('cone',0xc8ced8,x-.085,y+.5,lean*2.6,.04,.09,.04,lean,0,.3)}
}
