// Hand-built scenes for the zones around Haon Dor, one per room, from each room's in-game description.
// Floor is y=0, the room is about ±0.9, north is -z. Helpers are shared with yamato.js and haon.js.
export function around({r,R,S,Gl,W,flames,mist,ex,TOP}){
  const id=r.id.split('@')[0], zone=r.id.split('@')[1], PI=Math.PI, H=PI/2;
  const pick=a=>a[R(0,a.length)|0], has=d=>ex.has(d);
  const WOOD=0x7a5030, DWOOD=0x4a2e1c, MAHOG=0x6e1e18, RED=0xa82820, ROOF=0x3a4656, GOLD=0xe0b040, WHITE=0xf2f0ea, PAPER=0xf0e8d0, STONE=0x9a949a, DSTONE=0x5a545c,
        IRON=0x3a3a44, ROCK=0x74706a, EARTH=0x8a7050, COBBLE=0x948e86, STRAW=0xd0a848, GREEN=0x4a7a34, PINK=0xf4a8c0;
  const DIR={n:[0,-.9],s:[0,.9],e:[.9,0],w:[-.9,0]};
  const exits=[...ex].filter(d=>DIR[d]);
  const segDist=(x,z,[ax,az])=>{const l=ax*ax+az*az,t=Math.max(0,Math.min(1,(x*ax+z*az)/l));return Math.hypot(x-ax*t,z-az*t)};
  const off=(x,z,m)=>exits.every(d=>segDist(x,z,DIR[d])>m);
  const free=(m=.27,mid=.22)=>{for(let k=0;k<40;k++){const x=R(-.82,.82),z=R(-.82,.82);if(off(x,z,m)&&Math.hypot(x,z)>mid)return [x,z]}return null};
  const scatter=(n,f,m,mid)=>{for(let i=0;i<n;i++){const p=free(m,mid);if(p)f(p[0],p[1],i)}};

  /* ---------- ground and nature ---------- */
  const road=(c=EARTH,w=.42)=>{S('box',c,0,.01,0,w,.008,w);for(const d of exits){const [x,z]=DIR[d];S('box',c,x/2,.01,z/2,x?.92:w,.008,z?.92:w)}};
  const paved=(broken=.1,w=.46,cols=[0x9a948a,0x8a847c,0xa8a296])=>{road(0x6a5c4a,w);for(const d of exits){const [x,z]=DIR[d];for(let t=.06;t<.92;t+=.115)for(let o=-w/2+.07;o<w/2-.03;o+=.115){if(R()<broken)continue;
    const u=x?x/.9*t:o,v=z?z/.9*t:o;S('box',pick(cols),u,.02,v,.1,.014,.1,R()<broken*.5?R(-.3,.3):0,R()<broken?R(-.5,.5):0,0)}}};
  const tuft=(x,z,c=0x6a8a3a,s=1)=>{for(let k=0;k<5;k++)S('cone',c,x+R(-.04,.04)*s,.035*s,z+R(-.04,.04)*s,.022*s,R(.05,.11)*s,.022*s,R(-.4,.4),0,R(-.4,.4))};
  const weeds=(n,m=.08)=>scatter(n,(x,z)=>tuft(x,z,pick([0x5a8a3a,0x7a8a3a,0x4a7a34])),m,.08);
  const grass=n=>scatter(n,(x,z)=>tuft(x,z,pick([0xb0a850,0x8aa040,0x9aaa4a,0x6a8a3a]),R(.9,1.5)),.12,.1);
  const rock=(x,z,s,c=ROCK)=>S('ball',c,x,s*.3,z,s*R(.8,1.35),s*R(.6,1),s*R(.8,1.2),R(0,3),R(0,3),0);
  const stones=(n,s0=.04,s1=.09,m=.08)=>scatter(n,(x,z)=>rock(x,z,R(s0,s1),pick([ROCK,0x8a847c,0x5c585e])),m,.1);
  const bush=(x,z,s=.14,c=0x3e6a30)=>{for(let i=0;i<4;i++)S('ball',pick([c,c+0x10180c,c-0x0a1006]),x+R(-.5,.5)*s,s*R(.25,.5),z+R(-.5,.5)*s,s*R(.7,1),s*R(.55,.8),s*R(.7,1),R(0,3),R(0,3),0)};
  const thorn=(x,z,s=.15)=>{for(let i=0;i<8;i++){const a=R(0,6.3),t=R(.3,1.1),l=s*R(.7,1.3);S('cyl',pick([0x5a4028,0x6a4a30]),x+Math.cos(a)*s*.25,l*.35,z+Math.sin(a)*s*.25,.014,l,.014,Math.sin(a)*t,0,-Math.cos(a)*t)}S('ball',0x4a5a28,x,s*.2,z,.09,.05,.09)};
  const pine=(x,z,h=.6,c=0x2f5e38)=>{S('cyl',DWOOD,x,h*.13,z,.05,h*.26,.05);for(let i=0;i<4;i++){const w=h*(.56-i*.11);S('cone',i%2?c:c+0x081008,x,h*(.33+i*.185),z,w,h*.3,w,0,R(0,1),0)}};
  const oak=(x,z,h=.55,c=GREEN)=>{S('taper',DWOOD,x,h*.28,z,.09,h*.56,.09);for(let i=0;i<5;i++)S('ball',pick([c,c+0x0a140a,c-0x080c06]),x+R(-.1,.1)*h,h*R(.62,.9),z+R(-.1,.1)*h,h*R(.32,.46),h*R(.26,.36),h*R(.32,.46),R(0,3),R(0,3),0)};
  const woods=(n,h0=.4,h1=.75,m=.28)=>scatter(n,(x,z)=>{const h=R(h0,h1)*(z>.35?.6:1);R()<.65?pine(x,z,h):oak(x,z,h*.85)},m,.34);
  const cherry=(x,z,h=.5,dead=false)=>{S('taper',DWOOD,x,h*.3,z,.08,h*.6,.08);for(let i=0;i<5;i++){const a=i*1.26;S('cyl',DWOOD,x+Math.cos(a)*h*.13,h*.62,z+Math.sin(a)*h*.13,.022,h*.34,.022,Math.sin(a)*.8,0,-Math.cos(a)*.8)}
    if(!dead){for(let i=0;i<9;i++)S('ball',pick([PINK,0xf8c4d4,0xe888a8]),x+R(-.3,.3)*h,h*R(.66,.95),z+R(-.3,.3)*h,h*.26,h*.2,h*.26);for(let i=0;i<8;i++)S('ball',PINK,x+R(-.4,.4)*h,.022,z+R(-.4,.4)*h,.024,.006,.02)}};
  const flower=(x,z,c)=>{S('cyl',0x4a7a30,x,.03,z,.008,.06,.008);S('ball',c,x,.068,z,.032,.024,.032)};
  const flowers=(x,z,w,c,n=10)=>{S('box',0x4a3420,x,.02,z,w,.03,w*.7);for(let i=0;i<n;i++){const u=x+R(-.5,.5)*w,v=z+R(-.33,.33)*w;S('ball',0x3a6a2c,u,.045,v,.06,.035,.06);flower(u,v+.01,c)}};
  const water=(x,z,sx,sz,c=0x2a6888)=>{S('box',0x1c3c52,x,.012,z,sx,.01,sz);W('box',c,x,.022,z,sx,.008,sz)};
  const paws=(n,c=0x4a3a2c,s=1)=>{for(let i=0;i<n;i++){const d=exits[i%exits.length]||'n',[x,z]=DIR[d],t=R(.1,.85),o=(i%2?.07:-.07);S('disc',c,x*t+(z?o:0),.028,z*t+(x?o:0),x?.055*s:.032*s,.004,z?.055*s:.032*s)}};
  const rat=(x,z,c=0x4a4450,s=1)=>{const a=R(0,6.3),cx=Math.cos(a),cz=Math.sin(a);S('ball',c,x,.04*s,z,.11*s,.055*s,.065*s,0,-a,0);S('ball',c,x+cx*.07*s,.045*s,z+cz*.07*s,.05*s,.042*s,.042*s);for(let i=1;i<5;i++)S('ball',0xb08880,x-cx*(.05+i*.028)*s,.02,z-cz*(.05+i*.028)*s,.022*s,.01,.022*s)};
  const eyes=(x,y,z,c=0xff2010)=>{for(const e of[-.028,.028])Gl('ball',c,x+e,y,z,.024,.015,.015)};
  const bird=(x,y,z,c=0x30303a)=>{for(const e of[-1,1])S('box',c,x+e*.028,y,z,.06,.006,.022,0,0,e*.45);S('ball',c,x,y-.008,z,.022,.018,.03)};
  const snake=(x,z,c=0x5a7a2a)=>{for(let i=0;i<12;i++)S('ball',c,x+i*.025,.022,z+Math.sin(i*.9)*.04,.04,.028,.04);S('ball',c,x+.31,.03,z+Math.sin(10.8)*.04,.06,.035,.05);S('box',0xd03020,x+.35,.025,z+Math.sin(10.8)*.04,.04,.004,.006)};
  const fog=(c,o=.25,n=3,y=.2)=>{for(let i=0;i<n;i++)mist.push([R(-.5,.5),TOP+y,R(-.5,.5),.9,c,o,i])};

  /* ---------- building blocks ---------- */
  const floorBoards=(a=0x9a6a3c,b=0x8a5c34)=>{for(let i=0;i<12;i++)S('box',i%2?a:b,0,.008,-.825+i*.15,1.8,.012,.144)};
  const tiles=(a=0x8a8690,b=0x7a7680,n=6)=>{S('box',0x3e3a42,0,.003,0,1.82,.006,1.82);const s=1.8/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)S('box',(i+j)%2?a:b,-.9+s*(i+.5),.009,-.9+s*(j+.5),s-.012,.012,s-.012)};
  // walls with a doorway on each exit; the south wall stays low so the room can be seen
  const walls=(c=0xd8ccb0,h=.5,post=DWOOD,w=.24)=>{for(const d of['n','s','e','w']){const side=d==='e'||d==='w',sg=d==='n'||d==='w'?-1:1,hh=d==='s'?.12:h;
    const at=(u,y,su,sy,sv,col,v=0)=>side?S('box',col,sg*.89+v,y,u,sv,sy,su):S('box',col,u,y,sg*.89+v,su,sy,sv);
    const seg=(a,b)=>{const m=(a+b)/2,l=b-a;at(m,hh/2,l,hh,.055,c);at(m,hh,l,.035,.085,post);at(m,.025,l,.05,.085,post);for(let u=a;u<=b+.01;u+=l/Math.ceil(l/.4))at(u,hh/2,.04,hh,.085,post)};
    if(has(d)){seg(-.87,-w);seg(w,.87)}else seg(-.87,.87)}};
  // an open-fronted roof along the north edge, so the inside stays visible
  const eaves=(c=ROOF,y=.6,w=1.84)=>{S('box',c,0,y,-.82,w,.05,.28,.35,0,0);S('box',c,0,y+.055,-.9,w,.06,.07);for(const e of[-1,1])S('cone',c,e*(w/2-.03),y+.1,-.9,.08,.12,.08,0,0,-e*.6)};
  // a small house front standing by the road; face: which way its door looks
  const house=(x,z,w=.5,c=0xd8ccb0,roof=ROOF,opt={})=>{const h=opt.h||.3,d=w*.7;S('box',c,x,h/2,z,w,h,d);for(const e of[-1,1])S('box',DWOOD,x+e*w/2,h/2,z+d/2,.035,h,.035);
    S('box',roof,x,h+.04,z+d*.22,w+.14,.035,d*.68,.42,0,0);S('box',roof,x,h+.04,z-d*.22,w+.14,.035,d*.68,-.42,0,0);S('box',roof-0x101010,x,h+.13,z,w+.1,.035,.05);
    S('box',opt.boarded?0x2a1c12:0x1a1210,x,h*.36,z+d/2+.006,w*.22,h*.68,.008);
    for(const e of[-.3,.3]){S('box',opt.boarded?0x140e0a:0xf0d890,x+e*w,h*.56,z+d/2+.006,w*.16,h*.26,.006);if(opt.boarded){for(const t of[-.6,.6])S('box',0x8a6a44,x+e*w,h*.56,z+d/2+.014,w*.24,.025,.008,0,0,t)}}
    if(opt.ruin){S('box',0x1a1612,x+w*.2,h+.06,z+d*.18,w*.3,.06,d*.4,.42,0,0);for(let i=0;i<5;i++)S('box',roof,x+R(-w,w)*.6,.02,z+d/2+R(.02,.12),.07,.012,.05,0,R(0,3),R(-.4,.4))}};
  const lantern=(x,y,z,c=0xff9040)=>{S('cyl',DWOOD,x,y+.06,z,.008,.06,.008);Gl('ball',c,x,y,z,.065,.085,.065);S('disc',DWOOD,x,y+.045,z,.045,.012,.045);S('disc',DWOOD,x,y-.045,z,.045,.012,.045);flames.push([x,TOP+y,z,c])};
  const post=(x,z,h=.3)=>S('cyl',DWOOD,x,h/2,z,.045,h,.045);
  const torii=(x,z,ry=0,c=RED)=>{const u=Math.cos(ry),v=-Math.sin(ry);for(const e of[-.27,.27]){S('cyl',c,x+u*e,.3,z+v*e,.055,.6,.055);S('disc',DSTONE,x+u*e,.02,z+v*e,.09,.04,.09)}S('box',c,x,.52,z,.64,.04,.05,0,ry,0);S('box',c,x,.62,z,.74,.055,.07,0,ry,0);S('box',0x1a1210,x,.66,z,.8,.028,.09,0,ry,0)};
  const lion=(x,z,c=STONE)=>{S('box',DSTONE,x,.05,z,.14,.1,.14);S('ball',c,x,.15,z,.1,.11,.12);S('ball',c,x,.23,z+.04,.09,.09,.09);S('ring',c,x,.23,z+.025,.1,.1,.6);for(const e of[-.025,.025])S('cyl',c,x+e,.13,z+.06,.025,.08,.025)};
  const person=(x,z,robe,opt={})=>{const s=opt.s||1;S('taper',robe,x,.11*s,z,.13*s,.22*s,.11*s);S('ball',opt.skin||0xe8c098,x,.265*s,z,.075*s,.085*s,.075*s);S('ball',opt.hair||0x181418,x,.3*s,z-.008,.078*s,.05*s,.078*s);for(const e of[-1,1])S('cyl',robe,x+e*.07*s,.15*s,z,.03*s,.14*s,.03*s,0,0,e*.3);if(opt.belt)S('disc',opt.belt,x,.12*s,z,.12*s,.03,.1*s);
    if(opt.hat)S('cone',opt.hat,x,.34*s,z,.14*s,.06*s,.14*s);if(opt.spear){S('cyl',WOOD,x+.11*s,.22*s,z,.014,.44*s,.014);S('cone',0xd0d4d8,x+.11*s,.47*s,z,.03,.07,.02)}if(opt.sword)S('box',0xd8dce0,x-.09*s,.11*s,z+.03,.012,.18*s,.01,0,0,-.7)};
  const spirit=(x,z,c=0xa8e8ff,opt={})=>{const s=opt.s||1;Gl('taper',c,x,.14*s,z,.09*s,.2*s,.08*s);Gl('ball',c,x,.29*s,z,.07*s,.075*s,.07*s);for(const e of[-.022,.022])S('box',0x102030,x+e*s,.295*s,z+.036*s,.012,.016,.006);for(let i=0;i<4;i++)Gl('ball',c,x+R(-.05,.05),.02+i*.012,z+R(-.05,.05),.03,.015,.03);
    if(opt.spear){S('cyl',0x6a8a9a,x+.09,.22,z,.012,.44,.012);Gl('cone',c,x+.09,.47,z,.03,.07,.02)}if(opt.sword){Gl('box',0xff5040,x-.09,.2,z+.02,.012,.22,.01)}flames.push([x,TOP+.2,z,c])};
  const table=(x,z,w=.34,d=.24,h=.1,c=WOOD)=>{S('box',c,x,h,z,w,.028,d);for(const a of[-1,1])for(const b of[-1,1])S('box',DWOOD,x+a*(w/2-.03),h/2,z+b*(d/2-.03),.03,h,.03)};
  const stool=(x,z,c=WOOD)=>{S('disc',c,x,.07,z,.09,.03,.09);S('cyl',DWOOD,x,.035,z,.04,.07,.04)};
  const counter=(x,z,w=.7,ry=0)=>{S('box',WOOD,x,.09,z,w,.18,.16,0,ry,0);S('box',DWOOD,x,.19,z,w+.06,.028,.2,0,ry,0)};
  const bed=(x,z,c=0x8a3a34,w=.2,l=.36,ry=0)=>{const u=Math.sin(ry),v=Math.cos(ry);S('box',DWOOD,x,.04,z,w,.08,l,0,ry,0);S('box',c,x,.09,z,w-.03,.035,l-.05,0,ry,0);S('ball',WHITE,x-u*l*.34,.12,z-v*l*.34,w*.6,.045,.07,0,ry,0)};
  const chest=(x,z,c=WOOD)=>{S('box',c,x,.06,z,.18,.12,.12);S('cyl',c,x,.12,z,.12,.18,.12,0,0,H);for(const e of[-.06,.06])S('box',GOLD,x+e,.07,z+.062,.016,.14,.006);S('box',GOLD,x,.1,z+.065,.03,.035,.008)};
  const barrel=(x,z,s=1)=>{S('cyl',WOOD,x,.09*s,z,.13*s,.18*s,.13*s);for(const y of[.04,.14])S('disc',IRON,x,y*s,z,.138*s,.018,.138*s);S('disc',DWOOD,x,.182*s,z,.11*s,.006,.11*s)};
  const crate=(x,z,s=.15,y=0)=>{const ry=R(-.3,.3);S('box',pick([0x9a7444,0x8a6434]),x,y+s/2,z,s,s,s,0,ry,0);S('box',DWOOD,x,y+s,z,s+.012,.014,s+.012,0,ry,0);S('box',DWOOD,x,y+s/2,z,s+.012,.016,s+.012,0,ry,0)};
  const sack=(x,z,c=0xc0a878)=>{S('ball',c,x,.07,z,.13,.14,.12);S('cone',c,x,.155,z,.05,.05,.05)};
  const shelf=(x,z,w=.6,items=[0x60c0ff,0xff60a0,0x80ff80,0xffd060],glow=false)=>{for(const e of[-1,1])S('box',DWOOD,x+e*w/2,.2,z,.035,.4,.1);for(const y of[.14,.28,.4]){S('box',WOOD,x,y,z,w,.018,.11);if(y<.4)for(let u=-w/2+.06;u<w/2-.03;u+=.085){const c=pick(items);(glow?Gl:S)('ball',c,x+u,y+.04,z+.01,.045,.055,.045);S('cyl',c,x+u,y+.08,z+.01,.016,.03,.016)}}};
  const scroll=(x,z,ry=0)=>{S('cyl',PAPER,x,.02,z,.035,.13,.035,0,ry,H);for(const e of[-1,1])S('ball',RED,x+Math.cos(ry)*e*.07,.02,z-Math.sin(ry)*e*.07,.03,.03,.03)};
  // hanging cloth / painting on the north ('n'), east ('e') or west ('w') inner face
  const panel=(face,u,y,su,sy,c,draw)=>{const P=(col,du,dy,a,b,d=.012,rz=0)=>{if(face==='n')S('box',col,u+du,y+dy,-.855+d/2,a,b,d,0,0,rz);else{const s=face==='w'?-1:1;S('box',col,s*(.855-d/2),y+dy,u+du,d,b,a,s<0?-rz:rz,0,0)}};P(GOLD,0,0,su+.035,sy+.035,.006);P(c,0,0,su,sy,.014);draw&&draw(P)};
  const banner=(face,u,c=PAPER,ink=0x201818,y=.28,h=.34)=>panel(face,u,y,.14,h,c,P=>{for(let i=0;i<5;i++)P(ink,R(-.02,.02),h*.36-i*h*.17,R(.04,.09),.02,.02)});
  const painting=(face,u,kind,w=.3,y=.3)=>panel(face,u,y,w,.2,kind==='war'?0x8a3a2a:kind==='land'?0x88b8d8:PAPER,P=>{
    if(kind==='crane'){P(0xc0c8d0,0,-.02,.1,.035,.02);P(0x303040,.05,.02,.022,.09,.022,-.5);P(RED,.075,.065,.028,.022,.024);P(0x303040,-.01,-.06,.008,.06,.022);P(WHITE,-.05,.01,.08,.02,.022,.5)}
    else if(kind==='war'){for(let i=0;i<12;i++){const a=R(-w/2+.03,w/2-.03),b=R(-.06,.02);P(pick([0x181418,0x2a2a3a,0xe0d0a0]),a,b,.02,.05,.02,R(-.4,.4));P(0xc8ccd0,a+.02,b+.03,.006,.07,.022,R(-.9,.9))}}
    else if(kind==='man'){P(0x282838,0,-.04,.08,.1,.02);P(0xe8c098,0,.035,.04,.05,.022);P(0x181418,0,.065,.05,.025,.024)}
    else{P(0x5a7a44,0,-.06,w,.07,.018);P(0x56507a,-w*.18,0,.07,.07,.02,.785);P(WHITE,-w*.18,.035,.03,.03,.022,.785);P(0x4aa8d8,w*.18,-.05,.12,.02,.022)}});
  const rack=(x,z,w=.4,face='n')=>{const side=face!=='n';const at=(u,y,v,kind,c,sx,sy,sz,rz=0)=>side?S(kind,c,x+v,y,z+u,sz,sy,sx,rz,0,0):S(kind,c,x+u,y,z+v,sx,sy,sz,0,0,rz);
    for(const e of[-1,1])at(e*w/2,.13,0,'box',DWOOD,.035,.26,.05);at(0,.22,0,'box',WOOD,w,.025,.05);for(let u=-w/2+.07;u<w/2-.03;u+=.1){at(u,.2,.035,'box',0xd0d4d8,.016,.24,.008,.15);at(u-.02,.09,.035,'box',DWOOD,.03,.05,.016,.15)}};
  const armor=(x,z,c=0x6a2028)=>{post(x,z,.16);S('taper',c,x,.23,z,.17,.18,.1,PI,0,0);for(const y of[.18,.22,.26])S('box',GOLD,x,y,z+.052,.11,.008,.006);for(const e of[-.1,.1])S('box',c,x+e,.29,z,.06,.02,.08,0,0,e*-4);S('dome',c,x,.34,z,.11,.09,.11);S('ring',GOLD,x,.4,z,.07,.07,.6,0,0,0)};
  const anvil=(x,z)=>{S('box',DWOOD,x,.05,z,.12,.1,.1);S('box',IRON,x,.13,z,.09,.05,.07);S('box',0x50505c,x,.18,z,.2,.05,.09);S('cone',0x50505c,x+.14,.18,z,.06,.1,.06,0,0,-H)};
  const forge=(x,z,lit=true)=>{S('box',DSTONE,x,.1,z,.34,.2,.24);S('box',DSTONE,x,.37,z-.07,.16,.36,.1);S('box',0x140c08,x,.205,z+.02,.24,.012,.16);
    if(lit){for(let i=0;i<8;i++)Gl('ball',pick([0xff6010,0xffa020,0xd03010]),x+R(-.1,.1),.22,z+R(-.04,.08),.045,.025,.045);for(let i=0;i<3;i++)Gl('cone',0xffc040,x+R(-.06,.06),.27,z+R(-.02,.05),.035,.08,.035);flames.push([x,TOP+.3,z,0xff7020])}else for(let i=0;i<6;i++)S('ball',0x2a2624,x+R(-.1,.1),.22,z+R(-.04,.08),.045,.025,.045)};
  const bellows=(x,z)=>{S('taper',0x6a4028,x,.08,z,.14,.2,.07,0,0,H);S('cyl',IRON,x+.13,.08,z,.02,.08,.02,0,0,H)};
  const weaponsWall=()=>{for(let i=0;i<7;i++){const u=-.6+i*.2;panel('n',u,.3,.1,.26,DWOOD,P=>{P(0xd8dce0,0,.02,.016,.18,.022,i%2?.5:-.5);P(GOLD,0,-.07,.05,.016,.024)})}};
  const sign=(x,z,c=WOOD)=>{post(x,z,.2);S('box',c,x,.23,z,.2,.12,.025);for(const y of[.255,.23,.205])S('box',0x2a1a10,x,y,z+.015,.14,.01,.004)};
  const board=(u,c=0x8a6a44)=>panel('n',u,.3,.36,.2,c,P=>{for(let i=0;i<8;i++)P(pick([PAPER,WHITE,0xe8d8a0]),-.12+(i%4)*.08,i<4?.04:-.045,.055,.065,.022,R(-.15,.15))});
  const stairs=(x,z,up=true,c=WOOD)=>{for(let i=0;i<6;i++){const y=.035+i*.05;S('box',i%2?c:c+0x0c0804,x,up?y/2:.012,z+.2-i*.075,.34,up?y:.014,.075)}if(!up){S('box',0x0c0a10,x,.014,z-.02,.36,.014,.48);for(let i=0;i<5;i++)S('box',c-i*0x0a0806,x,.026,z+.16-i*.08,.32,.008,.05)}};
  const horse=(x,z,c=0x7a4a2a,s=1)=>{S('ball',c,x,.19*s,z,.28*s,.15*s,.13*s);for(const a of[-.09,.09])for(const b of[-.04,.04])S('cyl',c-0x101008,x+a*s,.07*s,z+b*s,.028*s,.14*s,.028*s);S('cyl',c,x+.14*s,.27*s,z,.065*s,.17*s,.055*s,0,0,-.6);S('ball',c,x+.2*s,.34*s,z,.11*s,.065*s,.06*s,0,0,-.4);for(const e of[-.02,.02])S('cone',c,x+.18*s,.39*s,z+e*s,.022,.045,.022);S('box',0x1c120c,x+.11*s,.31*s,z,.03*s,.13*s,.02,0,0,-.6);S('cone',0x1c120c,x-.17*s,.16*s,z,.05*s,.17*s,.05*s,0,0,.35)};
  const hay=(x,z)=>{S('box',STRAW,x,.06,z,.22,.12,.14,0,R(-.2,.2),0);for(const e of[-.05,.05])S('box',0x8a6a28,x+e,.06,z,.014,.125,.146)};
  const saddle=(x,y,z,c=0x6a3418)=>{S('ball',c,x,y,z,.15,.07,.1);S('ball',c-0x101008,x-.06,y+.03,z,.05,.07,.09);S('ball',c-0x101008,x+.065,y+.035,z,.035,.06,.04);S('ring',0xc0c4c8,x+.02,y-.07,z+.05,.04,.04,1.4)};
  const gold=(x,z,n=14,s=.12)=>{for(let i=0;i<n;i++)S('disc',pick([GOLD,0xf0c850,0xc89830]),x+R(-s,s),.02+R(0,.035),z+R(-s,s)*.7,.035,.008,.035,R(-.3,.3),0,R(-.3,.3))};

  /* ---------- palace ---------- */
  const carpet=(c=RED,w=.34)=>{for(const d of exits){const [x,z]=DIR[d];S('box',c,x/2,.02,z/2,x?.92:w,.006,z?.92:w);for(const e of[-1,1])S('box',GOLD,x/2+(z?e*(w/2-.02):0),.025,z/2+(x?e*(w/2-.02):0),x?.92:.018,.004,z?.92:.018)}S('box',c,0,.021,0,w,.006,w)};
  const pot=(x,z,h=.55,c=0x2e6a34)=>{S('taper',DSTONE,x,.08,z,.22,.16,.22,PI,0,0);S('disc',0x3a2a1c,x,.162,z,.17,.008,.17);S('cyl',DWOOD,x,.16+h*.2,z,.035,h*.4,.035);for(let i=0;i<6;i++)S('ball',pick([c,c+0x0c180c,c-0x061006]),x+R(-.08,.08),.16+h*R(.42,.66),z+R(-.08,.08),.17,.14,.17)};
  const throne=(x,z,ry)=>{const u=Math.sin(ry),v=Math.cos(ry);S('box',DSTONE,x,.035,z,.44,.07,.62);S('box',0x8a8088,x,.085,z,.34,.04,.48);S('box',GOLD,x,.17,z,.2,.05,.22);S('box',RED,x,.2,z,.17,.02,.18);S('box',GOLD,x-u*.11,.33,z-v*.11,v?.24:.035,.34,v?.035:.24);S('ball',GOLD,x-u*.11,.53,z-v*.11,.08,.08,.08);for(const e of[-.13,.13])S('box',GOLD,x+v*e,.23,z+u*e,v?.035:.18,.06,v?.18:.035)};
  const chandelier=(x,z,y=.7)=>{S('cyl',IRON,x,y+.14,z,.01,.2,.01);S('ring',GOLD,x,y,z,.36,.36,.25,H,0,0);S('ring',GOLD,x,y+.06,z,.2,.2,.25,H,0,0);for(let i=0;i<8;i++){const a=i*PI/4;Gl('cone',0xffe090,x+Math.cos(a)*.17,y+.045,z+Math.sin(a)*.17,.025,.055,.025)}flames.push([x,TOP+y,z,0xffd070])};
  const mats=(n=4,c=0xc8b060)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const s=1.4/n;S('box',(i+j)%2?c:c-0x181808,-.7+s*(i+.5),.022,-.7+s*(j+.5),s-.02,.012,s-.02)}};
  const celldoor=(face,u,open)=>{const at=(du,y,a,b,d,c,rz=0)=>{if(face==='n')S('box',c,u+du,y,-.84,a,b,d,0,0,rz);else S('box',c,(face==='e'?1:-1)*.84,y,u+du,d,b,a,rz,0,0)};
    at(0,.42,.46,.05,.07,IRON);for(const e of[-.23,.23])at(e,.22,.05,.44,.07,IRON);if(!open){for(let k=-.18;k<=.19;k+=.072)at(k,.21,.018,.4,.02,0x52525c);for(const y of[.1,.3])at(0,y,.42,.022,.026,0x52525c)}at(.14,.2,.05,.07,.045,open?0xb08030:0x7a4a2a)};
  const filth=(n,c=[0x5a4a2a,0x6a5a3a,0x3a3420])=>scatter(n,(x,z)=>S('ball',pick(c),x,.02,z,R(.04,.11),.012,R(.03,.08)),.02,0);
  const puddle=(n,c=0x4a6a50)=>scatter(n,(x,z)=>W('disc',c,x,.022,z,R(.16,.34),.006,R(.12,.26)),.02,0);
  const straw=n=>{for(let i=0;i<n;i++)S('box',pick([STRAW,0xa88838,0x7a6428]),R(-.7,.7),.024,R(-.7,.7),.008,.005,R(.05,.13),0,R(0,3),0)};
  const skeleton=(x,z)=>{const B=0xe0d8c0;S('ball',B,x,.3,z+.05,.085,.08,.085);for(const e of[-.018,.018])S('box',0x100c0c,x+e,.305,z+.092,.018,.018,.006);S('cyl',B,x,.19,z+.02,.022,.15,.022,.25,0,0);for(const y of[.15,.19,.23])S('ring',B,x,y,z+.025,.09,.06,.4,H,0,0);
    for(const e of[-1,1]){S('cyl',B,x+e*.075,.15,z+.04,.018,.15,.018,0,0,e*.35);S('cyl',B,x+e*.06,.045,z+.14,.022,.2,.022,H,0,e*-.2);S('ball',B,x+e*.085,.035,z+.24,.035,.025,.05)}S('ball',B,x,.09,z+.04,.09,.05,.06)};

  /* ---------- ruins ---------- */
  const broken=(x,z,h=.22,w=.3,ry=0,c=0x8a827a)=>{const u=Math.cos(ry),v=-Math.sin(ry);for(let i=0;i<4;i++){const e=(i-1.5)*w/4,hh=h*R(.35,1);S('box',pick([c,c-0x0a0a0a,c+0x0a0806]),x+u*e,hh/2,z+v*e,w/4-.005,hh,.08,0,ry,0)}for(let i=0;i<5;i++)S('box',pick([c,c-0x101010]),x+R(-w,w)*.6,.025,z+R(-.1,.1),R(.04,.09),.04,R(.04,.08),R(-.4,.4),R(0,3),0)};
  const ruins=(n=3,m=.32)=>scatter(n,(x,z)=>broken(x,z,R(.14,.3)*(z>.3?.6:1),R(.2,.34),pick([0,H])),m,.42);
  const footprints=(n=10)=>paws(n,0x4a3a2c,1);
  const cracks=n=>{for(let i=0;i<n;i++){let x=R(-.7,.7),z=R(-.7,.7),a=R(0,6.3);for(let k=0;k<4;k++){a+=R(-.8,.8);S('box',0x1c1814,x,.031,z,.07,.003,.01,0,-a,0);x+=Math.cos(a)*.06;z+=Math.sin(a)*.06}}};
  const holes=n=>{for(let i=0;i<n;i++){const d=exits[i%exits.length]||'n',[x,z]=DIR[d],t=R(.15,.75);const u=x*t+R(-.09,.09),v=z*t+R(-.09,.09);S('ring',0x6a5a48,u,.03,v,.14,.12,.6,H,0,0);S('disc',0x14100c,u,.031,v,.11,.005,.09)}};
  const gate=(x,z,c)=>{S('disc',DSTONE,x,.03,z,.5,.06,.22);S('ring',0x6a6478,x,.3,z,.46,.46,2.2);for(let i=0;i<8;i++){const a=i*PI/4;Gl('ball',c,x+Math.cos(a)*.2,.3+Math.sin(a)*.2,z+.04,.035,.035,.03)}
    for(let i=0;i<26;i++){const a=i*.7,d=i*.0062;Gl('ball',pick([0x40a0ff,0xc060ff,0x40ffc0,0xff60c0,0xffe060]),x+Math.cos(a)*d,.3+Math.sin(a)*d,z,.05,.05,.02)}flames.push([x,TOP+.3,z+.1,c])};
  const bunks=(rows=[-.6,-.3,0,.3])=>{for(const z of rows){bed(-.66,z,pick([0x5a6a8a,0x8a3a34,0x5a7a50]),.34,.18);S('box',WOOD,-.66,.07,z+.15,.16,.14,.09);S('ball',GOLD,-.6,.09,z+.2,.022,.022,.022)}};
  const altar=(c,things)=>{S('box',DSTONE,0,.03,-.62,.66,.06,.3);S('box',c,0,.13,-.66,.5,.14,.2);S('box',c,0,.215,-.66,.56,.03,.24);things()};
  const idol=(x,z,body,glow,opt={})=>{S('box',DSTONE,x,.05,z,.18,.1,.18);S('taper',body,x,.22,z,.15,.24,.12);S('ball',body,x,.39,z,.09,.1,.09);if(opt.horns)for(const e of[-.04,.04])S('cone',body,x+e,.46,z,.028,.09,.028,0,0,-e*10);if(opt.halo)Gl('ball',glow,x,.47,z,.1,.012,.1);for(const e of[-.016,.016])Gl('ball',glow,x+e,.395,z+.044,.014,.012,.012)};


  const GTRUNK=0x6c6862, MOSS=0x46602c, BARK=0x4a3220, SILK=0xe8ecf0, ORC=0x6a5a48;
  const trail=(w=.3,c=0x7a6040)=>road(c,w);
  const trunk=(x,z,s=.2,c=GTRUNK,h=1.0)=>{const hh=h*(z>.4?.42:1);S('taper',c,x,hh/2,z,s,hh,s);for(let i=0;i<4;i++){const a=i*H+R(0,1);S('cone',c,x+Math.cos(a)*s*.5,.05,z+Math.sin(a)*s*.5,s*.3,s*.9,s*.3,Math.sin(a)*1.25,0,-Math.cos(a)*1.25)}
    if(z<=.4)for(let i=0;i<4;i++)S('ball',pick([0x1e3420,0x244028,0x1a2c1c]),x+R(-.14,.14),hh+R(-.04,.07),z+R(-.14,.1),R(.2,.32),R(.1,.16),R(.2,.32))};
  const giants=(n,c=GTRUNK)=>scatter(n,(x,z)=>trunk(x,z,R(.14,.24),c,R(.8,1.15)),.3,.34);
  const gloom=()=>{fog('#101c18',.22,3,.45);for(let i=0;i<3;i++){const p=free(.2,.2);if(p)eyes(p[0],R(.1,.28),p[1],pick([0xd8e860,0xff6040]))}};
  const lightWood=(n=11)=>{scatter(n,(x,z)=>{const h=R(.45,.75)*(z>.35?.55:1);S('cyl',0xb8b0a0,x,h*.3,z,.035,h*.6,.035);for(let i=0;i<3;i++)S('ball',pick([0x5a9a44,0x70aa4c,0x86b858]),x+R(-.07,.07),h*R(.6,.85),z+R(-.07,.07),h*.28,h*.22,h*.28)},.27,.34);weeds(16);for(let i=0;i<9;i++){const p=free(.2,.1);if(p)flower(p[0],p[1],pick([0xf0e070,0xffffff,0xc890e0]))}};
  const dense=(n=13)=>{scatter(n,(x,z)=>{const h=R(.55,.95)*(z>.35?.5:1);R()<.5?pine(x,z,h,0x1e4228):oak(x,z,h*.85,0x2a4c26)},.27,.34);weeds(8);fog('#1a3020',.14,2,.5)};
  const deep=(n=6,o={})=>{trail(o.w??.28,0x564430);giants(n);scatter(10,(x,z)=>S('ball',pick([MOSS,0x3a4a24,0x5a4a30]),x,.018,z,R(.07,.15),.016,R(.07,.15)),.16,.1);gloom()};
  const toad=(x,z,s=1,cap=0xb83020)=>{S('cyl',0xe8e0c8,x,.05*s,z,.04*s,.1*s,.04*s);S('dome',cap,x,.09*s,z,.14*s,.09*s,.14*s);for(let i=0;i<5;i++)S('ball',WHITE,x+R(-.04,.04)*s,.128*s,z+R(-.04,.04)*s,.018*s,.012*s,.018*s)};
  const rabbit=(x,z)=>{S('ball',0xd8d0c8,x,.05,z,.1,.08,.08);S('ball',0xd8d0c8,x+.055,.095,z,.055,.055,.05);for(const e of[-.014,.014])S('ball',0xe8b8b0,x+.05,.145,z+e,.018,.065,.012);S('ball',WHITE,x-.055,.055,z,.035,.035,.035)};
  const beast=(x,z,c,s=1,ey=0xffc020)=>{S('ball',c,x,.15*s,z,.24*s,.12*s,.11*s);for(const a of[-.07,.07])for(const b of[-.032,.032])S('cyl',c,x+a*s,.055*s,z+b*s,.024*s,.11*s,.024*s);S('ball',c,x+.14*s,.22*s,z,.1*s,.085*s,.085*s);S('cone',c,x+.2*s,.205*s,z,.045*s,.08*s,.04*s,0,0,-H);for(const e of[-.025,.025]){S('cone',c,x+.13*s,.275*s,z+e*s,.025*s,.05*s,.025*s);Gl('ball',ey,x+.185*s,.235*s,z+e*.8*s,.012,.012,.012)}S('cone',c,x-.15*s,.17*s,z,.045*s,.15*s,.045*s,0,0,1.9)};
  const spider=(x,y,z,s=1,c=0x14101a)=>{S('ball',c,x,y,z,.14*s,.1*s,.13*s);S('ball',c,x+.09*s,y,z,.07*s,.06*s,.07*s);for(let i=0;i<8;i++){const e=i<4?1:-1,k=(i%4)-1.5;S('cyl',c,x+k*.05*s,y+.02*s,z+e*.09*s,.012*s,.13*s,.012*s,e*1.0,0,k*.35);S('cyl',c,x+k*.075*s,y-.035*s,z+e*.165*s,.01*s,.11*s,.01*s,e*-.25,0,k*.2)}for(const e of[-.018,.018])Gl('ball',0xff2030,x+.125*s,y+.012*s,z+e*s,.014,.014,.014);S('ball',0xa82020,x-.03*s,y+.048*s,z,.04*s,.01*s,.03*s)};
  const web=(x,y,z,r=.4,rx=0,ry=0)=>{const cy=Math.cos(ry),sy=Math.sin(ry),P=(u,v)=>rx?[x+u,y,z+v]:[x+u*cy,y+v,z-u*sy];
    for(let i=0;i<6;i++){const a=i*PI/6,[px,py,pz]=P(0,0);rx?S('box',SILK,px,py,pz,r*2,.004,.006,0,-a,0):S('box',SILK,px,py,pz,r*2,.006,.004,0,ry,a)}
    for(const k of[.3,.55,.8,1])for(let i=0;i<12;i++){const a=(i+.5)*PI/6,[px,py,pz]=P(Math.cos(a)*r*k,Math.sin(a)*r*k),l=r*k*.53;rx?S('box',SILK,px,py,pz,l,.004,.005,0,-(a+H),0):S('box',SILK,px,py,pz,l,.005,.004,0,ry,a+H)}};
  const cocoon=(x,y,z,s=1,open=false)=>{S('ball',0xd8dce0,x,y,z,.09*s,.18*s,.09*s);if(open)S('box',0x1a1618,x,y+.01,z+.045*s,.025*s,.11*s,.008);for(const e of[-.03,.03])S('ring',SILK,x,y+e*s,z,.095*s,.095*s,.3,H,0,0)};
  const bones=(n=12)=>scatter(n,(x,z)=>{const a=R(0,3);S('cyl',0xe0d8c0,x,.025,z,.018,R(.08,.14),.018,0,a,H);if(R()<.3){S('ball',0xe0d8c0,x+.06,.045,z+.04,.065,.06,.07);for(const e of[-.015,.015])S('box',0x100c0c,x+.06+e,.05,z+.073,.012,.014,.005)}},.04,.08);
  const rockWall=(c=ROCK,h=.5)=>{for(const d of['n','s','e','w']){const side=d==='e'||d==='w',sg=d==='n'||d==='w'?-1:1;for(let u=-.85;u<=.86;u+=.17){if(has(d)&&Math.abs(u)<.28)continue;const hh=(d==='s'?.14:h)*R(.7,1.25);S('ball',pick([c,c-0x0c0c0c,c+0x0a0a0a]),side?sg*.9:u,hh*.35,side?u:sg*.9,R(.2,.32),hh,R(.2,.3),R(-.3,.3),R(0,3),0)}}};
  const caveFloor=(c=0x4a423a)=>{S('box',c,0,.008,0,1.82,.012,1.82)};
  const sticks=(x,z,n=3)=>{for(let i=0;i<n;i++)S('cyl',0x7a7670,x+R(-.05,.05),.025+i*.02,z+R(-.05,.05),.035,R(.28,.4),.035,0,R(0,3),H)};
  const river=(dark=false,n=true)=>{const c=dark?0x14303c:0x2a6e90;water(0,n?.15:0,1.84,n?1.5:1.84,c);for(let i=0;i<14;i++)W('box',dark?0x3a6070:0x9ad0e8,R(-.8,.8),.03,R(-.4,.8),R(.08,.2),.003,.012);
    if(n){S('box',dark?0x3a3020:0x6a7a3a,0,.04,-.76,1.84,.07,.3);road(0x000000,0);S('box',0x8a7050,0,.082,-.74,.34,.012,.3)}
    for(const d of exits)if(d==='e'||d==='w'){const s=d==='e'?1:-1;for(const t of[.3,.55,.8])S('cone',0xc8e8f8,s*t,.034,.12,.06,.1,.012,0,0,-s*H)}};
  const raft=(x=0,z=.15)=>{for(let i=0;i<6;i++)S('cyl',pick([WOOD,0x8a6036]),x,.055,z-.15+i*.06,.055,.4,.055,0,0,H);for(const e of[-.13,.13])S('box',DWOOD,x+e,.085,z,.025,.014,.38)};
  const logWalls=(h=.46)=>{for(const d of['n','s','e','w']){const side=d==='e'||d==='w',sg=d==='n'||d==='w'?-1:1,hh=d==='s'?.14:h;for(let y=.035;y<hh;y+=.065){const seg=(a,b)=>{const m=(a+b)/2,l=b-a;side?S('cyl',pick([WOOD,0x6a4226]),sg*.87,y,m,.07,l,.07,H,0,0):S('cyl',pick([WOOD,0x6a4226]),m,y,sg*.87,.07,l,.07,0,0,H)};if(has(d)){seg(-.9,-.22);seg(.22,.9)}else seg(-.9,.9)}}};
  const toadstoolPatch=(x,z)=>{toad(x,z,1.4);toad(x+.12,z+.06,.8);toad(x-.09,z+.09,.6,0xc87028)};
  const mush=(x,z)=>{toad(x,z,.6,0xc8a878);toad(x+.07,z+.03,.45,0xc8a878)};
  const branch=(x,z)=>{S('cyl',0x7a7670,x,.035,z,.055,.5,.055,0,R(0,3),H);S('cyl',0x7a7670,x+.06,.06,z+.04,.02,.18,.02,.9,0,.6)};
  const tower=(x,z,r=.2,h=.8)=>{S('cyl',0xe8e6e0,x,h/2,z,r*2,h,r*2);for(let y=.12;y<h;y+=.14)S('ring',0xc8c4bc,x,y,z,r*2.04,r*2.04,.25,H,0,0);S('cone',0x5a4a8a,x,h+.14,z,r*2.6,.32,r*2.6);Gl('box',0xc080ff,x,h*.7,z+r,.06,.1,.008);S('box',0x9a6a2c,x,.12,z+r,.14,.24,.014);for(const y of[.06,.18])S('box',0xc89040,x,y,z+r+.009,.14,.014,.006)};
  const moss=n=>scatter(n,(x,z)=>S('ball',pick([MOSS,0x567a30]),x,.018,z,R(.08,.18),.018,R(.08,.18)),.05,.05);


  /* ---------- the Killing Fields ---------- */
  if(zone==='fields'||r.region==='Beyond: The Killing Fields'){
    const d=r.desc.toLowerCase(), m=(r.mobs||[]).join(' ').toLowerCase(), said=w=>d.includes(w);
    const soil=()=>{S('box',0x2a2420,0,.006,0,1.82,.008,1.82);road(0x4a3a2c,.2);scatter(34,(x,z)=>S('cone',pick([0x3a2c1c,0x5a4628,0x221c18]),x,.04,z,.014,R(.05,.12),.014,R(-.6,.6),0,R(-.6,.6)),.12,.06)};
    const sword=(x,z)=>{S('box',0xb8bcc4,x,.07,z,.018,.14,.008,R(-.5,.5),R(0,3),R(-.5,.5));S('box',0x6a4a20,x,.13,z,.07,.014,.014,0,R(0,3),0)};
    const bone=(x,z)=>{const a=R(0,3);S('cyl',0xd8d0b8,x,.025,z,.016,R(.08,.13),.016,0,a,H);for(const e of[-.055,.055])S('ball',0xd8d0b8,x+Math.cos(a)*e,.025,z-Math.sin(a)*e,.028,.024,.028)};
    const redflower=(x,z)=>{flower(x,z,0xd01828);S('ball',0x8a0a14,x+.02,.035,z+.01,.014,.02,.014)};
    const grave=(x,z)=>{S('ball',0x4a3826,x,.01,z,.18,.07,.3);S('box',WOOD,x,.13,z-.16,.025,.2,.025);S('box',WOOD,x,.17,z-.16,.1,.025,.025)};
    const helmet=(x,z)=>{S('dome',0x8a8e98,x,.02,z,.11,.09,.11);S('box',IRON,x,.04,z+.05,.075,.014,.012);S('cone',0xa82820,x,.11,z,.03,.07,.03)};
    const boot=(x,z)=>{S('box',0x4a2a18,x,.05,z,.05,.1,.06);S('box',0x4a2a18,x+.03,.02,z,.11,.04,.06)};
    const wreck=(x,z)=>{S('box',WOOD,x,.09,z,.3,.05,.18,0,.3,.25);S('ring',DWOOD,x-.16,.08,z+.1,.16,.16,1.2);S('ring',DWOOD,x+.18,.012,z+.14,.16,.16,1.2,H,0,0)};
    const catapult=(x,z)=>{for(const e of[-.09,.09]){S('box',DWOOD,x,.05,z+e,.34,.05,.04);S('box',WOOD,x-.02,.16,z+e,.035,.22,.035)}S('cyl',WOOD,x+.05,.25,z,.035,.46,.035,0,0,.9);S('dome',IRON,x-.14,.35,z,.1,.05,.1);for(const a of[-.13,.13])for(const e of[-.12,.12])S('ring',DWOOD,x+a,.05,z+e,.1,.1,1.4)};
    const wisp=()=>{for(let i=0;i<5;i++)Gl('ball',0xc0e0ff,-.3+i*.14,.45+Math.sin(i)*.07,-.4,.05-i*.006,.035-i*.004,.04);fog('#8890a0',.16,2,.3)};
    // castle outline on the far side the description points to
    const castle=(x,z,black)=>{const c=black?0x26222c:0xe8e4dc,cap=black?0x6a1020:0x8a9ab8;S('box',c,x,.1,z,.3,.2,.1);for(const e of[-.17,0,.17]){const h=e?.32:.42;S('cyl',c,x+e,h/2,z,.09,h,.09);S('cone',cap,x+e,h+.06,z,.13,.13,.13)}S('box',0x100808,x,.06,z+.052,.07,.11,.006)};
    const moat=s=>{water(s*.82,0,.2,1.8,0x1c3c58);S('box',0x6a4a28,s*.82,.045,0,.24,.02,.3)};
    const treeline=z=>{for(let x=-.82;x<=.83;x+=.23){const h=z<0?R(.4,.62):R(.2,.3);R()<.5?pine(x,z,h):oak(x,z,h)}};
    // chess-like armies that the survey saw here
    const horseman=(x,z,white)=>{const c=white?0xe8e4dc:0x1a161c;horse(x,z,c,1.1);person(x,z,white?0xd0d4dc:0x2a262e,{s:.8,skin:c,sword:true});S('cone',white?0x3a6ad0:0xa81828,x,.5,z,.05,.1,.05)};
    const golem=(x,z,white)=>{const c=white?0xd8d4cc:0x2a262c;S('box',c,x,.2,z,.19,.2,.13);S('box',c,x,.36,z,.11,.1,.1);for(const e of[-.14,.14])S('box',c,x+e,.18,z,.07,.24,.08);for(const e of[-.055,.055])S('box',c,x+e,.05,z,.07,.11,.08);for(const e of[-.025,.025])Gl('ball',white?0x60c0ff:0xff3020,x+e,.37,z+.055,.022,.016,.01)};
    const bishop=(x,z,white)=>{const c=white?0xf0ece0:0x221c28;person(x,z,c,{s:1});S('cone',c,x,.41,z,.09,.18,.09);S('box',GOLD,x,.42,z+.045,.012,.07,.006);S('cyl',GOLD,x+.11,.24,z,.012,.48,.012);S('ring',GOLD,x+.11,.5,z,.07,.07,.8)};
    const peasant=(x,z,white)=>{person(x,z,white?0xc8c0a8:0x3a302c,{s:.85,hat:white?0xe8e0c8:0x181214,spear:true})};
    const spots=[[-.42,-.36],[.42,-.36],[-.42,.38],[.42,.38],[0,-.5]];let k=0;
    const army=()=>{for(const s of r.mobs||[]){const t=s.toLowerCase(),w=t.includes('white'),[x,z]=spots[k++%5];
      if(t.includes('knight'))horseman(x,z,w);else if(t.includes('golem'))golem(x,z,w);else if(t.includes('bishop'))bishop(x,z,w);else if(t.includes('peasant'))peasant(x,z,w);else if(t.includes('ant')){rat(x,z,0x2a1c14,1.6)}}};
    if(r.id.startsWith('field_')){
      soil();army();
      const west=/(moat[^.]*(to the west|castle to the west))|to the west (a moat|is a bridge)/.test(d), east=/moat[^.]*to the east|to the east (is a bridge)|across a moat|moat to the east/.test(d);
      if(west){moat(-1);castle(-.66,-.66,true)} if(east){moat(1);castle(.66,-.66,false)}
      if(said('southwest'))castle(-.6,.72,true); if(said('southeast'))castle(.6,.72,false);
      if(said('forest to the north'))treeline(-.82); if(/forest[^.]*south|south[^.]*forest|travel[^.]*south|trees block travel to the south/.test(d))treeline(.82); if(said('line of trees to the west'))for(let z=-.8;z<.81;z+=.23)pine(-.84,z,R(.3,.5));
      if(said('red flowers'))scatter(16,redflower,.1,.08);
      if(said('broken spear'))scatter(7,sword,.14,.1); if(said('bones'))scatter(8,bone,.12,.1);
      if(said('helmet'))helmet(.28,.24); if(said('grave'))grave(-.6,-.55); if(said('corpse')){const p=free(.22,.25)||[.6,.6];S('ball',0x5a4a44,p[0],.04,p[1],.24,.07,.1);S('ball',0x8a8270,p[0]+.14,.045,p[1],.07,.06,.07);bird(p[0],.17,p[1],0x141018)}
      if(said('foot of')||said('leg of')||said('arm of'))boot(-.24,.3); if(said('head that')||said('decapitated')){S('cyl',WOOD,.3,.16,-.28,.016,.34,.016,0,0,.2);helmet(.27,.3)}
      if(said('catapult'))catapult(-.45,.45); if(said('cart')&&!said('catapult'))wreck(.5,.5); if(said('rats'))rat(.3,.35,0x4a4450,1);
      if(said('vultures')){bird(-.2,.5,.1,0x2a2018);bird(.3,.62,-.1,0x2a2018)} if(said('wailing'))wisp();
    } else if(r.id.startsWith('path_')){const n=+r.id.split('@')[0].split('_')[1];
      if(n===1){trail(.3);dense(11);giants(2)} else {deep(n>5?8:6,{w:n>5?.3:.2});if(n===5){eyes(-.55,.3,-.5,0xd8e860);eyes(.5,.4,-.55,0xd8e860)}}
    } else if(r.id.startsWith('wmoat')){water(0,0,1.84,1.84,0x1c3c58);for(let i=0;i<9;i++)S('box',pick([WOOD,0x8a6036]),-.8+i*.2,.07,0,.19,.035,.56);for(const z of[-.26,.26])for(const x of[-.7,0,.7]){post(x,z,.2)}S('box',IRON,0,.17,-.26,1.5,.012,.012);castle(.7,-.6,false);army()}
    else if(r.id.startsWith('bforest')||r.id.startsWith('forest_')){const c=r.id.startsWith('b')?0x1e2420:0xd8d4c8,leaf=r.id.startsWith('b')?[0x1c2c24,0x26342a]:[0x8ab86a,0xa8cc84];trail(.26,0x5a4a34);
      scatter(14,(x,z)=>{const h=R(.45,.8)*(z>.35?.55:1);S('cyl',c,x,h*.3,z,.05,h*.6,.05);for(let i=0;i<3;i++)S('ball',pick(leaf),x+R(-.08,.08),h*R(.6,.85),z+R(-.08,.08),h*.32,h*.24,h*.32)},.26,.34);bird(.2,.6,-.2,0x304050);army()}
    else{trail(.3,0x564430);dense(12);gloom()}
    return;
  }
  /* ---------- the Ogre Tunnels and Tandor Marsh ---------- */
  if(zone==='ogre1'||r.region==='Beyond: The Ogre Tunnels'){
    const d=r.desc.toLowerCase(), m=(r.mobs||[]).join(' ').toLowerCase(), said=w=>d.includes(w), n=+id.split('_')[1];
    const frog=(x,z)=>{const c=0x4a8a2a;S('ball',c,x,.06,z,.17,.1,.14);S('ball',c,x,.11,z+.06,.11,.07,.08);for(const e of[-.035,.035]){S('ball',0xe8e040,x+e,.155,z+.07,.04,.04,.04);S('ball',0x101008,x+e,.158,z+.09,.015,.015,.012);S('ball',c,x+e*2.5,.028,z-.03,.08,.035,.11)}};
    const ant=(x,z)=>{for(let i=0;i<3;i++)S('ball',0x2a1810,x+i*.07,.06,z,.08,.06,.07);for(let i=0;i<6;i++)S('cyl',0x1a100a,x+.02+(i%3)*.05,.03,z+(i<3?.055:-.055),.008,.08,.008,i<3?-.8:.8,0,0)};
    const pede=(x,z)=>{for(let i=0;i<11;i++){const u=x+i*.04-.2,v=z+Math.sin(i*.8)*.05;S('ball',0x8a3a18,u,.04,v,.055,.045,.06);for(const e of[-.05,.05])S('box',0x5a2410,u,.02,v+e,.01,.008,.045)}for(const e of[-.02,.02])Gl('ball',0xff4010,x+.24,.06,z+Math.sin(9)*.05+e,.014,.014,.014)};
    const ogre=(x,z)=>{person(x,z,0x7a5a34,{s:1.6,skin:0x8a9a5a});S('ball',0x8a9a5a,x+.09,.47,z,.1,.11,.1);S('ball',0x181418,x+.09,.51,z,.1,.06,.1);S('cyl',DWOOD,x-.17,.24,z,.05,.32,.05,0,0,.4)};
    const creatures=()=>{const spots=[[-.42,-.34],[.42,.36],[.42,-.36],[-.42,.38]];let k=0;for(const s of r.mobs||[]){const t=s.toLowerCase(),[x,z]=spots[k++%4];if(t.includes('frog')){frog(x,z);if(s.startsWith('[x2]'))frog(x+.2,z+.08)}else if(t.includes('ant'))ant(x,z);else if(t.includes('centipede'))pede(x,z);else if(t.includes('ogre'))ogre(x,z)}};
    const reed=(x,z)=>{for(let k=0;k<5;k++){const u=x+R(-.05,.05),v=z+R(-.05,.05),h=R(.12,.24);S('cyl',0x7a8a3a,u,h/2,v,.009,h,.009,R(-.2,.2),0,R(-.2,.2));if(k<2)S('cyl',0x6a4424,u,h,v,.022,.06,.022)}};
    const pool=(x,z,s)=>W('disc',0x3a5a48,x,.024,z,s,.006,s*R(.6,.9));
    const marsh=(o={})=>{S('box',0x4a4a2c,0,.006,0,1.82,.008,1.82);road(0x6a5c38,.22);scatter(o.pools??10,(x,z)=>pool(x,z,R(.14,.34)),.2,.2);scatter(o.reeds??9,reed,.18,.2);scatter(24,(x,z)=>S('ball',pick([0x5a6a30,0x46542a,0x6a6434]),x,.016,z,R(.06,.15),.02,R(.06,.15)),.12,.08);fog('#b8c8b8',o.mist??.2,4,.14)};
    const treewall=dir=>{for(let u=-.8;u<=.81;u+=.23){const x=dir==='e'?.84:dir==='w'?-.84:u,z=dir==='s'?.84:dir==='n'?-.84:u;dir==='s'?pine(x,z,.26,0x244a2c):trunk(x,z,.12,0x4a4438,R(.5,.75))}};
    const flies=()=>{for(let i=0;i<34;i++)S('ball',0x141410,R(-.5,.5),R(.2,.5),R(-.5,.5),.012,.01,.012)};
    const hole=(x,z,s=.42)=>{S('ring',0x6a5434,x,.035,z,s,s,1.6,H,0,0);S('disc',0x040302,x,.03,z,s*.82,.008,s*.82)};
    const fungus=(k=34)=>{for(let i=0;i<k;i++){const side=R()<.5,sg=R()<.5?-1:1,u=R(-.86,.86);if(Math.abs(u)<.28&&has(side?(sg>0?'e':'w'):(sg>0?'s':'n')))continue;Gl('ball',pick([0x50ff90,0x30d070,0x90ffb0]),side?sg*.79:u,R(.03,sg>0&&!side?.1:.3),side?u:sg*.79,R(.03,.07),R(.015,.04),R(.03,.07))}};
    const tunnel=(o={})=>{caveFloor(o.floor??0x4a3c30);road(o.path??0x6a5844,.34);rockWall(o.rock??0x5a4c40,.46);if(o.glow!==0){fungus(o.glow??34);flames.push([0,TOP+.3,0,0x40d080])}
      if(has('u')){stairs(.45,-.45,true,0x8a7a68)} if(has('d')){stairs(-.45,.2,false,0x6a5a4a)}};
    const torch=(x,z)=>{S('cyl',DWOOD,x,.2,z,.025,.26,.025);Gl('cone',0xffa030,x,.38,z,.07,.14,.07);flames.push([x,TOP+.4,z,0xff8020])};
    if(id.startsWith('marsh')){
      marsh({pools:said('water logged')||said('pools of water')?20:10,reeds:said('reeds')?22:8,mist:said('mist')?.32:.18});
      if(said('impassable')||said('quagmire')||said('large pool')){const dir=['n','w','s','e'].find(k=>!has(k))||'w',[x,z]=DIR[dir];water(x*.82,z*.82,x?.3:1.6,z?.3:1.6,0x2a4434)}
      if(said('rocks')||said('boulders'))stones(22,.07,.18);
      if(said('insects')&&!said('giant insects'))flies();
      if(/forest[^.]*(to the east|proceeding east|blocks your passage east)|east[^.]*wall of trees/.test(d))treewall('e'); if(/south from here lies haon|forest meets|forest[^.]*south/.test(d))treewall('s'); if(said('cut off'))treewall('n');
      if(said('great opening'))hole(.1,-.55); if(said('great hole')){hole(.5,-.1)} if(said('gaping hole'))hole(0,.55);
      if(n===14){hole(0,0,.7);stairs(0,-.05,false,0x8a7a68)} if(said('evil'))spirit(-.5,-.55,0xc0e8c0,{s:.7});
      creatures();
    } else if(id==='tunnel_15'){tunnel({glow:14});for(const e of[-1,1]){S('box',IRON,-.82,.26,e*.16,.07,.52,.28);S('ball',0x8a9a5a,-.77,.34,e*.16,.04,.16,.17);for(const k of[-.035,.035])Gl('ball',0xff4020,-.745,.37,e*.16+k,.014,.014,.022);S('box',0xe8e0c8,-.75,.29,e*.16,.012,.016,.08);S('cyl',DSTONE,-.82,.3,e*.34,.1,.6,.1)}torch(-.62,-.5)}
    else if(id==='tunnel_21'){tunnel({glow:0});for(const x of[-.6,.6])torch(x,-.66);S('box',0x040303,0,.03,.3,1.0,.01,.7);for(const x of[-.5,-.25,0,.25,.5]){post(x,-.07,.14)}S('box',WOOD,0,.14,-.07,1.06,.025,.025);for(let i=0;i<6;i++)S('ball',0x503828,R(-.4,.4),.05,R(.15,.55),.06,.08,.05)}
    else if(id==='tunnel_27'){tunnel({glow:30});for(let i=0;i<80;i++)Gl('ball',pick([0x40d070,0x70ffa0,0x208850]),R(.05,.7),.02+R(0,.05),R(-.6,.6),R(.06,.15),.03,R(.06,.15));for(const z of[-.5,-.25,.25,.5])post(-.02,z,.14)}
    else if(id==='tunnel_6'){tunnel({glow:0,rock:0x38343c,floor:0x2a2830});fog('#080810',.3,3,.3)}
    else if(id==='tunnel_20'){tunnel({glow:0});torch(.74,-.3);fog('#a05018',.18,2,.3)}
    else if(id.startsWith('tunnel')){
      const dim=/dimly|hardly|doesn't grow|very thinly|dull glow|cold|darkness/.test(d), bright=/bright|densely|extra-thick|thickest|fungus grows very|unrelenting|magical/.test(d);
      tunnel({glow:bright?90:dim?12:34,floor:said('wet')?0x2c3430:undefined,path:said('slick')||said('flat and even')?0x8a7a6a:undefined});
      if(said('beads')||said('wet and slippy'))puddle(5,0x4a7a78); if(said('cry')||said('cries'))wisp_(); if(said('town'))Gl('box',0xffb050,-.85,.14,0,.01,.18,.2); if(said('squelch'))for(let i=0;i<40;i++)Gl('ball',0x30c060,R(-.6,.6),.022,R(-.6,.6),.07,.012,.07);
      if(said('cavernous')||said('cavern is quite tall'))for(const [x,z] of[[-.6,-.55],[.62,.45]])S('cone',0x8a7a68,x,.28,z,.18,.56,.18);
      creatures();
    } else if(id==='pit_1'){caveFloor(0xc0a070);rockWall(0xb89060,.6);for(let x=-.4;x<=.41;x+=.1)S('cyl',IRON,x,.3,-.6,.025,.6,.025);for(const y of[.1,.5])S('box',IRON,0,y,-.6,.86,.03,.03);for(const x of[-.3,.05,.32])person(x,-.76,pick([0x4a5a3a,0x6a5a4a,0x5a4a5a]),{s:.7});torch(-.7,-.4)}
    else if(id.startsWith('farm')){caveFloor(0x1e3a28);rockWall(0x4a4438,.4);fungus(20);for(let i=0;i<90;i++){const x=R(-.75,.75),z=R(-.75,.75);if(id!=='farm_1'&&x<0)continue;Gl('ball',pick([0x40d070,0x70ffa0,0x208850]),x,.025+R(0,.04),z,R(.07,.16),.035,R(.07,.16))}if(id!=='farm_1'){S('box',0x6a5a48,-.42,.14,0,.5,.06,1.7);for(const z of[-.6,0,.6])S('box',0x5a4c3c,-.42,.06,z,.14,.12,.14)}flames.push([0,TOP+.3,0,0x40d080])}
    else if(id==='haon_link'){marsh({pools:8,reeds:16,mist:.3});treewall('e');treewall('w')}
    else{deep(8)}
    function wisp_(){for(let i=0;i<4;i++)Gl('ball',0xa0b0c0,-.3+i*.18,.36+Math.sin(i*2)*.08,-.45,.04,.025,.02)}
    return;
  }
  /* ---------- Elfdom: forest paths, the river, and the tree village ---------- */
  if(zone==='elfdom'||r.region==='Beyond: Elfdom'){
    const d=r.desc.toLowerCase(), said=w=>d.includes(w);
    const leaf=[0x2e6a34,0x3e8040,0x5a9a48];
    const elf=(x,z,c=0x3a7a4a,o={})=>person(x,z,c,{s:o.s||.95,skin:0xf0d0a8,hair:o.hair||0xe8d070,spear:o.spear,sword:o.sword,belt:GOLD});
    const fly=(x,z,c)=>bird(x,R(.22,.4),z,c);
    const ant=(x,z)=>{for(let i=0;i<3;i++)S('ball',0x2a1810,x+i*.07,.06,z,.08,.06,.07);for(let i=0;i<6;i++)S('cyl',0x1a100a,x+.02+(i%3)*.05,.03,z+(i<3?.055:-.055),.008,.08,.008,i<3?-.8:.8,0,0)};
    const unicorn=(x,z)=>{horse(x,z,0xf4f0f8,1.15);S('cone',GOLD,x+.19,.42,z,.028,.14,.028,0,0,-.5)};
    const dragon=(x,z)=>{const c=0xb8c4d8;S('ball',c,x,.15,z,.44,.22,.24);S('cyl',c,x+.22,.28,z,.09,.3,.09,0,0,-.7);S('ball',c,x+.34,.4,z,.16,.11,.11);for(const e of[-.035,.035]){S('cone',0xe8e8f0,x+.3,.48,z+e,.025,.1,.025,0,0,.5);Gl('ball',0x60d0ff,x+.4,.42,z+e,.022,.018,.018)}for(const e of[-1,1])S('cone',0x8a98b8,x-.02,.32,z+e*.2,.3,.34,.03,e*.9,0,0);S('cone',c,x-.32,.08,z,.1,.36,.1,0,0,1.55)};
    const creatures=()=>{const sp=[[-.45,-.32],[.45,.34],[.45,-.34],[-.45,.36],[.62,0]];let k=0;for(const s of r.mobs||[]){const m=s.toLowerCase(),[x,z]=sp[k++%5];
      if(m.startsWith('water:')){k--;continue}
      if(m.includes('wolf'))beast(x,z,0x1a1a20,1.2,0xff4020);else if(m.includes('bear'))beast(x,z,0x5a3a20,1.7,0x201008);else if(m.includes('fox'))beast(x,z,0xc86020,.8);
      else if(m.includes('deer')){beast(x,z,0xa87848,1,0x201008);for(const e of[-.03,.03])S('cyl',0xd8c8a0,x+.14,.36,z+e,.012,.12,.012,e*8,0,-.3)}
      else if(m.includes('unicorn'))unicorn(x,z);else if(m.includes('dragon'))dragon(x-.1,z);else if(m.includes('rabbit'))rabbit(x,z);else if(m.includes('butterfly')){for(const e of[-.03,.03])Gl('ball',0xc0e8ff,x+e,.3,z,.045,.03,.012)}
      else if(m.includes('ant'))ant(x,z);else if(m.includes('moss'))moss(8);else if(m.includes('king,')){}else if(m.includes('royal guard')){elf(-.42,-.45,0x8a2030,{spear:true});elf(.42,-.45,0x8a2030,{spear:true})}
      else if(m.includes('seneschal'))elf(.28,-.55,0x4a3a7a,{hair:0xc8c8c8});else if(m.includes('guard'))elf(x,z,0x2a5a7a,{spear:true});else if(m.includes('priest'))elf(x,z,0xe8e4d8);else elf(x,z,pick([0x3a7a4a,0x7a6a3a,0x6a3a5a,0x3a5a7a]))}};
    const woods=(n,o={})=>{S('box',o.ground??0x3a4a2a,0,.006,0,1.82,.008,1.82);trail(o.w??.26,o.path??0x7a6040);scatter(n,(x,z)=>{const h=R(o.h0??.4,o.h1??.7)*(z>.35?.5:1);R()<(o.pines??.4)?pine(x,z,h,0x244e2e):oak(x,z,h,pick(leaf))},.26,.3);weeds(10)};
    const banks=()=>{for(const k of['n','s','e','w'])if(!has(k)){const [x,z]=DIR[k];for(let i=0;i<8;i++){const u=R(-.8,.8);R()<.6?rock(x?x*.93:u,z?z*.93:u,R(.07,.15),0x6a6458):bush(x?x*.92:u,z?z*.92:u,.1)}}};
    const platform=(o={})=>{for(const [x,z] of[[-.78,-.78],[.78,-.78],[-.78,.78],[.78,.78]])S('cyl',0x6a5038,x,.02,z,.16,.3,.16);floorBoards(o.a??0x9a7448,o.b??0x8a643c);
      for(let i=0;i<o.leaves??10;i++){const side=R()<.5,sg=R()<.5?-1:1,u=R(-.85,.85);if(Math.abs(u)<.3)continue;S('ball',pick(leaf),side?sg*.93:u,R(.05,.2),side?u:sg*.93,R(.16,.28),R(.12,.2),R(.16,.28))}};
    const rope=()=>{const ns=has('n')||has('s'),ew=has('e')||has('w');const span=(x)=>{for(let i=0;i<15;i++){const u=-.84+i*.12,y=.06-.035*Math.cos(u*1.7),old=/rot|awful|worse|sway/.test(d)&&i%5===2;if(old)continue;x?S('box',i%2?WOOD:0x8a6036,u,y,0,.1,.022,.42):S('box',i%2?WOOD:0x8a6036,0,y,u,.42,.022,.1);for(const e of[-.23,.23]){if(i%3===0)x?post(u,e,.2):post(e,u,.2);x?S('cyl',STRAW,u,.19,e,.012,.125,.012,0,0,H):S('cyl',STRAW,e,.19,u,.012,.125,.012,H,0,0)}}};if(ew||!ns)span(true);if(ns)span(false)};
    const home=(o={})=>{platform({leaves:12});walls(o.c??0xc8a878,.4,0x6a4a28,.3)};
    const hallwalls=c=>{walls(c,.52,DSTONE)};
    const n=id;
    if(n.startsWith('jem_')){caveFloor(0x6a5038);rockWall(0x7a6a58,.44);const fire=(x,z)=>{S('box',DSTONE,x,.12,z,.34,.24,.14);S('box',0x100804,x,.07,z+.072,.18,.13,.005);Gl('cone',0xff8020,x,.07,z+.08,.1,.11,.04);flames.push([x,TOP+.2,z+.15,0xff7020])};
      if(n==='jem_1'){carpet(0x6a3a2a,.3);fire(-.5,-.66);table(.35,.3,.4,.28,.07);for(const [x,z] of[[.1,.5],[.65,.45],[.55,.05]])S('ball',pick([0x8a3a34,0x3a5a7a,0x7a7a3a]),x,.05,z,.2,.1,.2);stairs(.5,-.5,true,0x8a8278)}
      else if(n==='jem_2'){S('box',0x7a2a3a,0,.02,0,1.3,.012,1.3);bed(-.4,-.3,0x8a2a4a,.34,.5);fire(.45,-.66)}
      else if(n==='jem_3'){bed(-.45,-.35,0x3a5a7a,.26,.42);bed(.45,-.35,0x7a6a3a,.26,.42);fire(0,-.7)}
      else if(n==='jem_4'){for(const x of[-.55,0,.55])shelf(x,-.72,.46,[0x60c0ff,0xff60a0,0x80ff80,0xffd060],true);table(-.35,.3,.45,.3);table(.4,.35,.4,.3);for(let i=0;i<9;i++)Gl('ball',pick([0x60ff90,0xff70c0,0x60d0ff]),R(-.55,.55),.14,R(.22,.42),.03,.05,.03)}
      else{for(const x of[-.55,.0,.55]){for(let i=0;i<4;i++)for(let j=0;j<3;j++)S('cyl',pick([0x4a1020,0x103a1c]),x-.14+i*.09,.07+j*.08,-.66,.05,.14,.05,H,0,0);S('box',DWOOD,x,.15,-.74,.42,.32,.03)}for(let i=0;i<5;i++)S('box',PAPER,-.6,.02+i*.025,.45,.14,.022,.19,0,R(-.3,.3),0);barrel(.55,.4);stairs(.55,-.1,true,0x8a8278)}
      creatures()}
    else if(n==='waterfall'||n==='riv1'){water(0,0,1.84,1.84,0x1c5a80);for(let i=0;i<9;i++)S('box',0x8ac8e0,-.55+i*.14,.3,-.82,.11,.62,.04);for(let i=0;i<60;i++)Gl('ball',0xe8f8ff,R(-.65,.65),R(.02,.16),R(-.75,-.5),.06,.04,.06);for(const x of[-.78,.78])rockWall(0x5a564e,.5),rock(x,-.7,.3);fog('#c8e8f0',.28,4,.2);creatures()}
    else if(/^(calmriv|riv2|riv3|riv4|ri_be|nat_pool|mountriv|darkriver)/.test(n)){const cave=n==='mountriv', dark=cave||n.startsWith('darkriver'), wild=/^(riv2|riv3|ri_be)/.test(n);
      water(0,0,1.84,1.84,dark?0x10283c:n==='nat_pool'?0x2a7898:0x1c5c80);if(cave){rockWall(0x3a3640,.66);for(let i=0;i<14;i++)S('cone',0x4a4650,R(-.7,.7),R(.5,.62),R(-.8,-.6),.07,R(.14,.26),.07,PI,0,0);fog('#101018',.3,3,.3)}else banks();
      if(wild){for(let i=0;i<50;i++)Gl('ball',0xd8f0f8,R(-.65,.65),.035,R(-.65,.65),R(.04,.12),.012,.02);for(let i=0;i<5;i++)rock(R(-.5,.5),R(-.5,.5),R(.08,.14),0x4a4a48);for(let i=0;i<3;i++)S('cyl',DWOOD,R(-.5,.5),.04,R(-.5,.5),.04,R(.2,.34),.04,H,0,R(0,3))}
      if(said('moonberry'))for(let i=0;i<5;i++){const x=R(-.45,.45),z=R(-.45,.45);bush(x,z,.09);S('ball',0xe8e8ff,x,.13,z,.035,.035,.035)}
      if(said('trout'))for(let i=0;i<7;i++){const x=R(-.6,.6),z=R(-.6,.6);S('ball',0x8a9aa8,x,.035,z,.1,.02,.035,0,R(0,3),0)}
      if(said('bridge')&&n==='calmriv2'){for(let i=0;i<13;i++)S('box',0x6a5a38,-.78+i*.13,.55,0,.1,.022,.3);for(const x of[-.84,.84])S('cyl',DWOOD,x,.28,0,.07,.56,.07)}
      if(n==='nat_pool'){for(let i=0;i<6;i++)S('box',0x8ac8e0,-.3+i*.12,.2,-.84,.1,.42,.04);for(let i=0;i<24;i++)Gl('ball',0xe8f8ff,R(-.4,.4),.05,R(-.76,-.55),.06,.04,.06)}
      if(said('cave is in the northern')){rock(-.45,-.7,.34,0x5a564e);S('disc',0x050403,-.45,.14,-.55,.24,.01,.24,H,0,0);for(let i=0;i<4;i++)S('cyl',DWOOD,-.45+R(-.1,.1),.14,-.52,.02,.3,.02,0,0,R(-1,1))}
      raft(.0,.1);creatures()}
    else if(n==='wood_br'){water(0,0,1.84,1.84,0x1c5c80);for(let i=0;i<15;i++)S('box',pick([WOOD,0x7a5a30]),-.84+i*.12,.12,0,.11,.035,.52);for(const z of[-.26,.26]){for(const x of[-.8,-.27,.27,.8])post(x,z,.32);S('box',WOOD,0,.3,z,1.68,.025,.025)}for(let i=0;i<14;i++)S('ball',MOSS,R(-.8,.8),.14,R(-.22,.22),.09,.012,.07);banks()}
    else if(n.startsWith('br_ov')){S('box',0x141820,0,.004,0,1.82,.006,1.82);for(const x of[-.7,.7])for(let z=-.6;z<.7;z+=.6){S('cone',0x6a6a74,x+R(-.1,.1),.22,z,.44,R(.34,.56),.44);S('cone',0xf0f4f8,x,.4,z,.1,.09,.1)}rope();creatures()}
    else if(/^br\d|^bridge$/.test(n)){S('box',0x243820,0,.004,0,1.82,.006,1.82);for(const [x,z] of[[-.62,-.6],[.62,-.6],[-.62,.6],[.62,.6]])if(!(z>0&&!said('clearing')&&R()<.3))oak(x,z,z>0?.22:.4,pick(leaf));rope();if(said('flowers'))scatter(40,(x,z)=>flower(x,z,pick([0xff5050,0xffd040,0x8060ff,0x50a0ff,0xff80c0])),.3,.3);creatures()}
    else if(n==='in_tree'){S('cyl',0x7a5a38,0,.02,0,1.8,.03,1.8);for(let i=0;i<26;i++){const a=i/26*PI*2,x=Math.cos(a)*.84,z=Math.sin(a)*.84;S('box',i%2?0x5a3c24:0x4a3020,x,z>.4?.07:.3,z,.22,z>.4?.14:.6,.1,0,-a+H,0)}sign(-.4,-.55);stairs(0,.0,false,0x8a6a40);creatures()}
    else if(n==='gu_room'){caveFloor(0x5a4a38);rockWall(0x6a5a48,.46);S('disc',WOOD,0,.11,0,.52,.035,.52);S('cyl',DWOOD,0,.055,0,.1,.11,.1);for(let i=0;i<5;i++){const a=i*1.26;stool(Math.cos(a)*.42,Math.sin(a)*.42)}for(const x of[-.6,.6])lantern(x,.34,-.7,0xffa030);flames.push([0,TOP+.45,0,0xff8020]);creatures()}
    else if(n==='under_tree'){caveFloor(0x5a4430);rockWall(0x5a4a34,.4);for(let i=0;i<14;i++)S('cyl',0x4a3020,R(-.8,.8),.25,R(-.82,-.62),R(.04,.09),R(.4,.62),.06,R(-.3,.3),0,R(-.7,.7));sign(-.72,.2);stairs(0,-.35,true,0x8a6a40);table(.6,-.2,.26,.26);lantern(.7,.36,-.6,0xffa030);creatures()}
    else if(n==='passage'||n==='lad_ro'){caveFloor(0x4a4038);road(0x6a5a48,.36);for(const z of[-.68,.68])for(let i=0;i<9;i++)S('box',0x6a6258,-.8+i*.2,z>0?.08:.24,z,.19,z>0?.16:.48,.16);for(const x of[-.55,.55])lantern(x,.34,-.56,0xffa030);
      if(n==='lad_ro'){S('box',0x8a847a,-.3,.34,-.6,.24,.24,.06);for(const e of[-.05,.05]){Gl('ball',0xff6020,-.3+e,.38,-.565,.03,.03,.01);S('cone',0x8a847a,-.3+e*2.4,.5,-.6,.06,.12,.04,0,0,-e*8)}stairs(-.55,.05,true,0x8a6a40)}else fog('#181410',.25,3,.2);creatures()}
    else if(n==='ent_elf'){woods(12);S('disc',0x6a5438,.4,.02,.4,.34,.02,.34);S('disc',0x040302,.4,.033,.4,.26,.006,.26);for(const e of[-.06,.06])S('box',WOOD,.4+e,.07,.4,.018,.14,.018);creatures()}
    else if(n.startsWith('foot_pt')){woods(n==='foot_pt3'?22:n==='foot_pt2'?9:13,{h1:n==='foot_pt3'?.95:.7});if(n==='foot_pt3'){moss(26);for(let i=0;i<7;i++){const p=free(.2,.2);if(p)toad(p[0],p[1],R(.7,1.3))}}if(n==='foot_pt1'){water(.78,0,.24,1.8,0x1c5c80)}if(n==='foot_pt2'){water(-.84,0,.14,1.8,0x1c5c80)}if(n==='foot_pt4'){S('cyl',0x6a4a30,0,.3,-.74,.3,.6,.3);for(let i=0;i<7;i++)S('ball',pick(leaf),R(-.3,.3),R(.6,.85),R(-.8,-.55),.36,.26,.3)}creatures()}
    else if(n==='pt_d_fo'){woods(16,{pines:.7,h1:.8});trunk(-.55,.05,.36,0x6a4a30,1.1);for(let i=0;i<5;i++)S('ball',pick(leaf),-.55+R(-.2,.2),R(.9,1.15),R(-.15,.2),.36,.24,.34);fog('#203020',.2,3,.25)}
    else if(n==='op_spot'||n.startsWith('meadow')){S('box',0x5a8a3a,0,.006,0,1.82,.008,1.82);road(0x8a7a50,.2);grass(70);scatter(60,(x,z)=>flower(x,z,pick([0xff5050,0xffd040,0x8060ff,0xffffff,0xff80c0])),.16,.14);if(said('forest is to the south'))for(let x=-.8;x<.81;x+=.27)oak(x,.84,.24,pick(leaf));creatures();for(let i=0;i<4;i++)for(const e of[-.02,.02])S('ball',pick([0xffe040,0xff80c0,0x60c0ff]),R(-.6,.6),R(.18,.34),R(-.6,.6),.035,.006,.03)}
    else if(n==='fireplac'){woods(24,{pines:.6});S('ring',ROCK,.0,.03,-.45,.26,.26,1.6,H,0,0);for(let i=0;i<3;i++)S('cyl',0x1c1410,0,.04,-.45,.03,.2,.03,H,0,i*1.05);Gl('ball',0xc85020,0,.04,-.45,.05,.02,.05);scatter(50,(x,z)=>S('ball',pick([0x8a5a20,0xa87028,0x6a4418]),x,.018,z,.05,.008,.035),.1,.1)}
    else if(n==='tree_lad'){woods(14,{pines:.7});trunk(0,-.5,.34,0x6a4a30,1.15);for(let i=0;i<6;i++)S('cone',0x1e4a2e,R(-.15,.15),.8+i*.09,-.5,.7-i*.09,.24,.7-i*.09);for(const e of[-.07,.07])S('cyl',STRAW,e,.42,-.29,.012,.84,.012);for(let y=.08;y<.8;y+=.1)S('box',WOOD,0,y,-.29,.15,.018,.018)}
    else if(n==='fr_tree'){woods(5);S('taper',0xe8e4d0,0,.42,-.45,.4,.84,.4);for(let i=0;i<9;i++)S('ball',pick([0xf0ecd8,0xd8e0c0]),R(-.45,.45),R(.82,1.1),R(-.7,-.25),.4,.28,.36);for(let i=0;i<9;i++)bush(R(-.8,-.35),R(.0,.8),.11);scatter(40,(x,z)=>S('ball',pick([0x8a7a30,0x6a5a20]),x,.018,z,.05,.008,.035),.14,.12);creatures()}
    else if(n==='cave'){caveFloor(0x3a2c22);rockWall(0x5a4438,.56);for(let i=0;i<20;i++){const x=R(-.65,.65),z=R(-.65,.65),a=R(0,3);S('cyl',0xd8d0b8,x,.025,z,.018,R(.08,.14),.018,0,a,H)}for(let i=0;i<4;i++)S('ball',0xd8d0b8,R(-.6,.6),.04,R(-.6,.6),.08,.07,.08);for(let i=0;i<4;i++)S('box',0x1c140e,-.4+i*.06,.28,-.72,.018,.22,.012,0,0,.5);fog('#a06040',.16,2,.2);creatures()}
    else if(n.startsWith('closet')){S('box',0x6a4a30,0,.006,0,1.82,.008,1.82);walls(0x5a3a24,.56,DWOOD,.3);S('box',IRON,0,.42,-.35,1.3,.018,.018);for(let i=0;i<9;i++)S('cone',pick([0x8a2a4a,0x3a6a8a,0x6a8a3a,0xc8b060,0x5a3a7a]),-.6+i*.15,.25,-.35,.14,.34,.09);if(n==='closet_in_druid')for(let i=0;i<9;i++)S('box',PAPER,R(-.5,.5),.02,R(.05,.6),.14,.004,.1,0,R(0,3),0)}
    else if(n==='tres_ro'){floorBoards(0x7a5a38,0x6a4a2c);walls(0xc8b898,.54,MAHOG);S('ring',GOLD,0,.025,0,.9,.9,.3,H,0,0);for(let i=0;i<5;i++){const a=i*PI*2/5;S('box',GOLD,Math.cos(a+PI/5)*.1,.022,Math.sin(a+PI/5)*.1,.7,.004,.02,0,-(a*2),0)}painting('n',-.4,'land');painting('n',.4,'war');painting('e',0,'port');painting('w',0,'land');for(const x of[-.75,.75])for(const z of[-.75,.75]){S('ball',0xe8d8b8,x,.46,z,.09,.09,.09);for(const e of[-.07,.07])S('cone',0xffffff,x+e,.46,z,.05,.12,.02,0,0,e*14)}chest(.3,-.35,0x6a4420);chest(-.3,-.35,0x6a4420);for(let i=0;i<26;i++)S('disc',GOLD,R(-.55,.55),.03,R(-.55,-.15),.04,.012,.04)}
    else if(n==='druid_ro'){home({c:0x9a8a68});bed(-.45,-.35,0x5a6a3a);table(.4,-.4,.34,.22);for(let i=0;i<4;i++)S('box',PAPER,.4+R(-.1,.1),.125,-.4+R(-.06,.06),.09,.004,.07,0,R(0,3),0);pot(.55,.4,.3);for(let i=0;i<9;i++)S('ball',pick([0x6a4a20,0x5a6020,0x7a3018]),R(-.5,.5),.035,R(.1,.6),.06,.05,.06);creatures()}
    else if(n==='out_dru'){platform({leaves:46});S('box',DWOOD,0,.22,.82,.34,.44,.06);S('ball',GOLD,.09,.22,.86,.035,.035,.035);for(let i=0;i<14;i++)S('ball',pick(leaf),R(-.8,.8),R(.3,.5),R(-.85,-.7),.26,.18,.2)}
    else if(n.startsWith('up_tr')||n==='hall_way'||n==='elfguard'||n==='guard_shack'){
      if(n==='up_tr1'){platform({leaves:26});for(const [x,z] of[[-.6,-.6],[.6,-.6]])post(x,z,.34);stairs(.45,.45,false,0x8a6a40)}
      else if(n==='up_tr2'){home();painting('n',-.45,'port');painting('n',.45,'port');painting('e',-.45,'port');S('disc',WOOD,-.35,.11,-.35,.36,.03,.36);S('cyl',DWOOD,-.35,.055,-.35,.08,.11,.08);for(const [x,z] of[[-.62,-.35],[-.35,-.62],[-.1,-.3]])stool(x,z);S('box',DWOOD,.72,.2,.4,.12,.4,.34)}
      else if(n==='up_tr3'){platform({leaves:8,a:0x8a847a,b:0x7a746a});walls(0x6a5a40,.46,DWOOD,.3);for(const x of[-.7,-.45,.45,.7])S('box',0x0c0804,x,.28,-.83,.04,.12,.05);for(const x of[-.3,.3])S('box',IRON,x,.28,-.8,.05,.56,.1);S('box',IRON,0,.55,-.8,.66,.05,.1);rack(.3,.55,.4)}
      else if(n==='up_tr4'){home();banner('n',-.35);banner('n',.35);table(0,-.45,.34,.2);carpet(0x6a2a2a,.3)}
      else if(n==='up_tr5'){home({c:0xd8c8a0});carpet(RED,.36);S('box',0x2a4a7a,.35,.021,.35,.5,.006,.5);shelf(.5,-.65,.4);pot(-.55,.5,.3)}
      else if(n==='hall_way'){floorBoards();walls(0xd8ccb0,.52,MAHOG);carpet(RED,.36);painting('n',-.45,'war');painting('n',.45,'war');for(const x of[-.7,.7])lantern(x,.36,-.72,0xffa030);flames.push([0,TOP+.45,0,0xff9030])}
      else if(n==='elfguard'){home({c:0xb89a6a});bed(-.55,-.4,0x3a5a7a);bed(-.2,-.4,0x3a5a7a);table(.45,-.4,.34,.24);S('dome',GOLD,.62,.34,-.78,.14,.14,.14,PI,0,0);panel('n',.3,.34,.4,.14,PAPER,P=>{for(let i=0;i<6;i++)P(0x201818,i)})}
      else{platform({leaves:14});walls(0x9a7a50,.42,DWOOD,.34);for(const x of[-.55,.55])S('box',0x8ac8e8,x,.24,-.85,.2,.14,.02);stool(0,0);rack(-.4,-.5,.36)}
      creatures()}
    else if(n==='elf_hall'){tiles(0xd8d0c0,0xc8beac);walls(0xc8b890,.58,MAHOG);carpet(0xa82030,.46);for(const d2 of exits){const [x,z]=DIR[d2];S('box',0xf0ece0,x/2,.026,z/2,x?.92:.12,.006,x?.12:.92)}S('box',0x7a3a2a,-.84,.32,0,.03,.4,.9);for(let i=0;i<6;i++)S('box',pick([GOLD,0x3a6a4a,0x2a4a7a]),-.82,R(.24,.42),-.36+i*.14,.01,.12,.08);for(const x of[-.55,.55]){S('box',0xa8d8f8,x,.34,-.85,.26,.44,.02);S('box',DWOOD,x,.34,-.83,.02,.46,.01)}creatures()}
    else if(n==='kitchen'){tiles(0x9a8a78,0x8a7a68);walls(0xc8b898,.5);forge(-.55,-.65);counter(.15,-.68,.7);table(-.15,.15,.6,.34,.12);for(let i=0;i<10;i++)S('ball',pick([0xc83828,0xe8a030,0x5a9a38,0x8a4a28,0xf0e0b0]),R(-.4,.1),.165,R(.02,.28),.075,.055,.075);for(let i=0;i<5;i++)S('disc',WHITE,.42+i*.001,.2+i*.012,-.68,.12,.008,.12);barrel(.65,.35);sack(.45,.55);creatures()}
    else if(n==='elf_throne'){floorBoards(0x8a5c34,0x7a4c2a);walls(0x8a5c34,.64,MAHOG);carpet(0xa82030,.32);for(let i=0;i<3;i++)S('box',0x8a847a,0,.025+i*.04,-.55-i*.07,.8-i*.14,.04,.34);throne(0,-.66,0);elf(0,-.6,0x2a6a3a);S('ring',GOLD,0,.4,-.6,.08,.08,1,H,0,0);banner('n',-.55,0x2a6a4a,GOLD);banner('n',.55,0x8a2a3a,GOLD);painting('e',-.3,'war');painting('w',-.3,'land');for(const x of[-.7,.7]){lantern(x,.34,.2,0xffc050);flames.push([x*.8,TOP+.4,.1,0xffb040])}creatures()}
    else if(n==='damnroom'){tiles(0x3a3844,0x322f3a);walls(0x2a2832,.54,DSTONE);for(const face of['n','w','e'])for(let i=0;i<9;i++){const u=-.66+i*.165,c=i%2?0xffd030:0xff3020,y=R(.2,.42);face==='n'?Gl('box',c,u,y,-.82,.05,.07,.008):Gl('box',c,face==='w'?-.82:.82,y,u,.008,.07,.05)}fog('#202830',.28,4,.16)}
    else if(n==='temple'){tiles(0xe8e4da,0xd8d2c4);walls(0xe0dcd0,.56,0x9a9690);for(const x of[-.42,.42])for(const z of[-.42,.42]){S('cyl',0x8a8a94,x,.3,z,.12,.6,.12);S('box',0x9a9aa4,x,.62,z,.18,.05,.18)}S('box',0xf4f0e0,-.66,.09,0,.16,.18,.4);lantern(-.66,.24,0,0xffe0a0);for(let i=0;i<7;i++)Gl('box',pick([0xff5050,0x50a0ff,0xffd040,0x60e080]),-.55+i*.18,.38,-.84,.1,.2,.008);creatures()}
    else if(n==='house4'){platform({leaves:6,a:0x6a5a40,b:0x4a3c2a});for(let i=0;i<14;i++)if(R()<.7)S('box',pick([0x6a5a40,0x4a3c2a]),-.8+i*.12,R(.12,.22),-.82,.1,R(.24,.44),.04,0,0,R(-.12,.12));for(let i=0;i<4;i++)S('box',pick([0x6a5a50,0x8a7a60]),-.82,.22,-.4+i*.24,.02,R(.2,.34),.17);puddle(3,0x4a5a50);bed(.45,-.35,0x6a5a40);creatures()}
    else if(n==='house6'){platform({leaves:0,a:0x2a2420,b:0x1a1612});for(let i=0;i<12;i++)S('box',0x141010,-.8+i*.145,R(.06,.2),-.82,.11,R(.12,.42),.05);for(let i=0;i<7;i++)S('box',pick([0x141010,0x2a1c14]),R(-.55,.55),.05,R(-.55,.55),R(.3,.55),.04,.07,0,R(0,3),R(-.15,.15));scatter(30,(x,z)=>S('ball',0x5a5458,x,.02,z,.07,.015,.06),.1,.1);fog('#3a3430',.25,3,.2);creatures()}
    else if(n.startsWith('house')){home({c:n==='house1'?0xf0d890:n==='house2'?0xe8dcc0:0xc0a878});
      if(n==='house1'){for(const x of[-.5,.5]){S('box',0xa8d8f8,x,.24,-.85,.22,.18,.02);for(const e of[-.13,.13])S('box',pick([0xd83860,0x3890d8]),x+e,.24,-.82,.07,.24,.03)}bed(-.55,-.4,0xd86090);table(0,0,.3,.24);stool(0,.24);table(.6,0,.22,.5);for(let i=0;i<6;i++)S('cyl',pick([0xff5080,0x50c0ff,0xffd040,0x70e070]),.6,.15,-.2+i*.08,.045,.06,.045)}
      else if(n==='house2'){bed(-.55,-.45,0x8a2a3a);bed(-.22,-.45,0x2a4a8a);bed(.55,-.45,0x2a6a4a);carpet(0x8a2a3a,.36);table(.45,.4,.4,.28);painting('n',.1,'port')}
      else if(n==='house3'){bed(-.55,-.45,0x6a5a3a);table(0,0,.3,.24);stool(0,.24);rack(.45,-.66,.44);anvil(.55,.4)}
      else{bed(-.55,-.45,0x3a6a8a);bed(-.55,.1,0x8a6a3a);S('disc',WOOD,.2,.11,0,.38,.03,.38);S('cyl',DWOOD,.2,.055,0,.08,.11,.08);for(let i=0;i<12;i++)S('box',pick([0xff4040,0x40a0ff,0xffd040,0x60d060]),R(-.3,.7),.035,R(.25,.7),.05,.05,.05,0,R(0,3),0)}
      creatures()}
    else if(n==='grave_st'){woods(14);S('ball',0x4a3826,-.45,.01,-.45,.24,.08,.38);S('box',WOOD,-.45,.14,-.68,.03,.24,.03);S('box',WOOD,-.45,.19,-.68,.13,.03,.03);for(let i=0;i<16;i++)flower(-.45+R(-.24,.24),-.45+R(-.28,.3),pick([0xff5050,0xffd040,0xffffff]));Gl('taper',0xfff0b0,-.45,.5,-.5,.28,.9,.28);creatures()}
    else if(n==='holy_rock'){S('box',0x4a6a34,0,.006,0,1.82,.008,1.82);for(let i=0;i<12;i++){const a=i*PI/6;if(Math.abs(a-H)<.3)continue;oak(Math.cos(a)*.72,Math.sin(a)*.72,Math.sin(a)>.4?.24:.55,pick(leaf))}rock(0,-.05,.28,0xc83028);Gl('ball',0xff6050,0,.16,-.05,.36,.26,.36);unicorn(-.35,.1);flames.push([0,TOP+.35,0,0xff5040])}
    else if(n==='uni_home'){woods(12,{pines:0});water(.4,-.4,.42,.34,0x3a88a8);for(let i=0;i<8;i++)rock(.4+Math.cos(i*.8)*.27,-.4+Math.sin(i*.8)*.23,.07);for(const [x,z] of[[-.6,-.6],[-.4,.6],[.62,.5]]){S('cyl',0xe8e4da,x,.2,z,.05,.4,.05);S('ball',0x8ab850,x,.46,z,.24,.2,.22)}scatter(26,(x,z)=>flower(x,z,pick([0xffffff,0xc070ff,0xffd040])),.18,.14);creatures()}
    else if(n.startsWith('peace')||n==='hill'){S('box',0x5a8a44,0,.006,0,1.82,.008,1.82);road(0x8a7a50,.22);if(n==='hill'){S('dome',0x6a9a48,-.35,.0,-.35,.9,.34,.9);for(let x=-.7;x<.8;x+=.4){S('cone',0x6a6a74,x,.2,-.82,.34,.4,.22);S('cone',0xf0f4f8,x,.37,-.82,.08,.08,.06)}water(.3,.45,1.1,.14,0x2a78a0)}else{for(const x of[-.72,.72])for(const z of[-.72,.72]){S('cone',0x7a7a80,x,.2,z,.4,z>0?.24:.42,.4)}grass(36);scatter(30,(x,z)=>flower(x,z,pick([0xff5050,0xffd040,0x8060ff,0xffffff])),.18,.14);if(n==='peace1'){S('cyl',DWOOD,-.2,.14,-.82,.04,.28,.04);S('cyl',DWOOD,.2,.14,-.82,.04,.28,.04);S('box',STRAW,0,.24,-.82,.42,.015,.015)}}creatures()}
    else if(n==='riv_bank'||n.startsWith('riv_ba')){const west=n==='riv_ba1'||n==='riv_ba3';woods(n==='riv_ba3'?14:8,{ground:n==='riv_ba2'?0x4a3c28:0x4a5a30});water(west?-.76:.76,0,.3,1.82,0x1c5c80);if(n==='riv_ba2'){puddle(9,0x5a4a30);scatter(60,(x,z)=>rock(x,z,.025,0x9a9488),.14,.1)}if(n==='riv_ba3'){water(-.45,.5,.5,.5,0x1c5c80);water(-.5,-.55,.4,.4,0x1c5c80)}if(n==='riv_bank')raft(.5,.45);if(said('waterfall'))for(let i=0;i<14;i++)Gl('ball',0xe8f8ff,west?R(-.85,-.65):R(.65,.85),R(.03,.14),R(.66,.86),.07,.05,.07);creatures()}
    else if(n==='dragons_rest'){S('box',0x5a8a3a,0,.006,0,1.82,.008,1.82);road(0x8a7a50,.18);grass(40);scatter(40,(x,z)=>flower(x,z,pick([0xffd040,0xff4040])),.18,.14);water(.82,0,.18,1.82,0x1c5c80);for(let z=-.7;z<.8;z+=.35)oak(-.82,z,.34,pick(leaf));creatures()}
    else if(n.startsWith('light')){woods(n==='light1'?20:14,{h0:.5,h1:n==='light1'?.95:.75,ground:0x446032});if(said('mushroom'))for(let i=0;i<8;i++){const p=free(.2,.2);if(p)toad(p[0],p[1],R(.6,1),i%2?0xe8c030:0xc83020)}if(said('moss'))moss(30);if(said('mist')){fog('#c8d8c8',.22,4,.2);rabbit(.4,.4)}if(said('golden')||said('sunlight'))for(let i=0;i<3;i++)Gl('taper',0xfff0a0,R(-.5,.5),.45,R(-.5,.3),.16,.8,.16);if(said('whitethorn'))for(let i=0;i<14;i++){const p=free(.22,.24);if(p){bush(p[0],p[1],.1);S('ball',0xffffff,p[0],.14,p[1],.03,.03,.03)}}if(said('water'))water(.84,0,.12,1.8,0x1c5c80);creatures()}
    else if(n.startsWith('rn_')){deep(7);creatures()}
    else{woods(14);creatures()}
    return;
  }
  /* ---------- Halfling Town (Tassel Grove) ---------- */
  if(zone==='halfzon'||r.region==='Beyond: Halfling Town'){
    const d=r.desc.toLowerCase(), said=w=>d.includes(w), n=id;
    const half=(x,z,c,o={})=>person(x,z,c,{s:o.s||.72,skin:0xf0c8a0,hair:o.hair||0x7a4a20,spear:o.spear,sword:o.sword,hat:o.hat});
    const cow=(x,z,bull)=>{const c=bull?0x6a3a20:0xf0ece4;horse(x,z,c,.95);if(!bull)for(let i=0;i<5;i++)S('ball',0x1a1614,x+R(-.11,.11),.21+R(-.02,.04),z+R(-.06,.06),.07,.06,.05);for(const e of[-.035,.035])S('cone',0xe8e0c8,x+.19,.38,z+e,.022,.07,.022,e*14,0,0);if(bull)for(const e of[-.02,.02])Gl('ball',0xff2010,x+.23,.32,z+e,.015,.015,.015)};
    const ant=(x,z)=>{for(let i=0;i<3;i++)S('ball',0x2a1810,x+i*.07,.06,z,.08,.06,.07)};
    const creatures=()=>{const sp=[[-.45,-.3],[.45,.36],[.45,-.34],[-.45,.38],[.62,.02]];let k=0;for(const s of r.mobs||[]){const m=s.toLowerCase(),[x,z]=sp[k%5];
      if(m.startsWith('water:')||/rack|cabinet|press|board|fountain|trough|hay has|stone h|grapes/.test(m))continue;k++;
      if(m.includes('cow is'))cow(x,z);else if(m.includes('bull '))cow(x,z,true);else if(m.includes('ant '))ant(x,z);else if(m.includes('mouse'))rat(x,z,0x6a6058,1.5);
      else if(m.includes('guard')){half(x,z,0x3a4a8a,{spear:true,hat:0x9aa0a8});if(s.startsWith('[x2]'))half(x+.16,z+.1,0x3a4a8a,{spear:true,hat:0x9aa0a8})}
      else if(m.includes('mayor spink is'))half(x,z,0x7a2a6a);else if(m.includes('knight'))person(x,z,0x8a9098,{s:.9,sword:true});else if(m.includes('arabian'))person(x,z,0xe8e0c8,{s:.9,hat:0xc83028});
      else half(x,z,pick([0x6a8a3a,0x8a5a2a,0x3a6a7a,0x8a3a34,0x7a6a9a]))}};
    const green=(c=0x5a8a3a)=>{S('box',c,0,.006,0,1.82,.008,1.82)};
    const fence=k=>{const [a,b]=DIR[k];for(let u=-.82;u<=.83;u+=.205)post(a?a*.94:u,b?b*.94:u,.14);for(const y of[.06,.12])S('box',WOOD,a*.94,y,b*.94,a?.02:1.68,.018,a?1.68:.02)};
    const hillhome=(x,z,s=.5)=>{S('dome',0x5a8a3a,x,0,z,s,s*.62,s*.8);S('disc',0x8a4a20,x,s*.13,z+s*.37,s*.28,.02,s*.28,H,0,0);S('disc',0xc8a040,x,s*.13,z+s*.385,s*.04,.02,s*.04,H,0,0);S('cyl',DSTONE,x+s*.18,s*.34,z-s*.1,.05,.14,.05)};
    const burrow=(o={})=>{floorBoards(o.a??0x9a7448,o.b??0x8a643c);walls(o.c??0x8a6440,o.h??.4,0x5a3a20,.3)};
    const glow=()=>{for(const x of[-.66,.66]){Gl('ball',0x90e8ff,x,.34,-.78,.07,.07,.07);flames.push([x*.8,TOP+.35,-.55,0x70c8ff])}};
    const fire=(x,z)=>{S('box',DSTONE,x,.12,z,.34,.24,.14);S('box',0x100804,x,.07,z+.072,.18,.13,.005);Gl('cone',0xff8020,x,.07,z+.08,.1,.11,.04);flames.push([x,TOP+.2,z+.15,0xff7020])};
    const statue=(x,z)=>{S('box',DSTONE,x,.07,z,.26,.14,.26);person(x,z,0x9a968e,{s:.001});S('taper',0xa8a49a,x,.29,z,.14,.3,.12);S('ball',0xa8a49a,x,.5,z,.1,.11,.1);S('cyl',0xa8a49a,x+.1,.34,z,.025,.26,.025,0,0,-.6)};
    const grapes=(x,z)=>{S('box',0x6a4a28,x,.09,z,.02,.18,.02);for(let i=0;i<4;i++)S('ball',pick([0x3e7a30,0x4a8a38]),x+R(-.05,.05),R(.12,.2),z+R(-.05,.05),.1,.09,.1);for(let i=0;i<3;i++)S('ball',0x5a2a6a,x+R(-.05,.05),R(.08,.13),z+.05,.035,.045,.035)};
    const inn=()=>{floorBoards(0x9a6a3c,0x8a5c34);walls(0xd8c8a0,.46,DWOOD,.28)};
    const nearfire=()=>{const dir=(d.match(/fire to the (\w+)/)||[])[1];const v={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0],ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[-1,1]};const k=dir&&dir.replace('north','n').replace('south','s').replace('east','e').replace('west','w');if(v[k]){const [a,b]=v[k];for(let i=0;i<14;i++)Gl('ball',pick([0xff6018,0xffa030]),a*.8+(a?R(-.06,.06):R(-.4,.4)),.03+R(0,.05),b*.8+(b?R(-.06,.06):R(-.4,.4)),.07,.05,.07);flames.push([a*.7,TOP+.3,b*.7,0xff7020])}};
    if(n==='firepit'){caveFloor(0x1c140e);for(let i=0;i<150;i++)Gl('ball',pick([0xff4010,0xff8020,0xffc040,0x801808]),R(-.75,.75),.025,R(-.75,.75),R(.04,.12),.035,R(.04,.12));for(let i=0;i<9;i++)Gl('cone',pick([0xff7018,0xffc040]),R(-.55,.55),.13,R(-.55,.55),.09,R(.14,.3),.09);for(let i=0;i<20;i++){const a=i*PI/10;rock(Math.cos(a)*.86,Math.sin(a)*.86,.12)}flames.push([0,TOP+.35,0,0xff6010]);creatures()}
    else if(/_pit$/.test(n)){green(0x6a7a44);paved(.05,.42);scatter(18,(x,z)=>rock(x,z,.04,0x9a948a),.24,.1);nearfire();if(said('dark path leads out'))for(const z of[-.6,.6])pine(.78,z,z>0?.26:.5);creatures()}
    else if(n.startsWith('tender')){burrow();bed(-.4,-.35,0x8a3a24,.3,.46);table(.42,-.35,.26,.2);lantern(.42,.14,-.35,0xffa030);S('box',0x8ac8e8,.83,.24,0,.02,.16,.3);creatures()}
    else if(n.startsWith('pasture_ent')){green();paved(.2,.34);fence('s');fence('e');fence('w');for(const x of[-.3,.3])post(x,.9,.3);cow(-.45,-.45);cow(.5,.45);grass(12);creatures()}
    else if(n.startsWith('pasture_')){green(0x7a9a48);scatter(60,(x,z)=>S('ball',pick([0x8a9a4a,0x9a8a58]),x,.014,z,.08,.012,.08),.1,.05);for(const k of['n','s','e','w'])if(!has(k))fence(k);
      if(n==='pasture_4'){S('box',DWOOD,.4,.07,-.4,.5,.12,.18);water(.4,-.4,.46,.14,0x2a78a0);S('box',0x2a78a0,.4,.132,-.4,.44,.004,.13)}creatures()}
    else if(n.startsWith('barn')){floorBoards(0x7a5a38,0x6a4a2c);walls(0x8a3028,.56,0xe8e0d0,.3);straw(90);for(const x of[-.55,.2]){S('box',WOOD,x,.12,-.45,.04,.24,.5);}
      if(n==='barn_2'){for(const [x,z] of[[-.55,-.55],[-.3,-.55],[-.42,-.4],[.45,-.55],[.6,-.3]])hay(x,z);S('box',STRAW,-.42,.18,-.52,.22,.12,.14)}else if(n==='barn_1'){cow(.45,-.5);hay(-.6,.5)}else{filth(20)}creatures()}
    else if(n.startsWith('farm')){burrow({a:0x8a6a44,b:0x7a5a38});
      if(n==='farm_1'){fire(-.55,-.66);table(.4,-.4,.3,.22);stool(.4,-.16);stool(-.5,.4)}
      else if(n==='farm_dining'){table(0,0,.6,.34,.12);for(const x of[-.22,0,.22])for(const z of[-.28,.28])stool(x,z)}
      else if(n==='farm_kitchen'){forge(-.5,-.66);counter(.3,-.68,.6);for(let i=0;i<7;i++)S('cone',pick([0x5a7a30,0x8a6a28]),-.1+i*.11,.4,-.76,.06,.12,.06,PI,0,0);pot(.55,.45,.24);barrel(-.6,.4)}
      else if(n==='farm_room'){bed(-.15,-.4,0x7a3a5a,.36,.48);chest(.45,-.55)}
      else{bed(-.45,-.4,0x5a6a7a);bed(.45,-.4,0x5a6a7a)}creatures()}
    else if(n.startsWith('burrow')){burrow({c:0x6a4a2c,h:.36});if(n==='burrow1'){S('ring',ROCK,0,.03,0,.28,.28,1.6,H,0,0);Gl('cone',0xff8020,0,.07,0,.1,.12,.1);flames.push([0,TOP+.25,0,0xff7020]);S('box',0x8a5a3a,0,.025,-.62,.5,.03,.22);for(const x of[-.45,.45])painting('n',x,'land',.2)}else{filth(60,[0x5a4a2a,0x6a6a5a,0x3a3420,0x7a3a2a]);fog('#6a7a30',.2,3,.18)}creatures()}
    else if(n==='cell'){caveFloor(0x4a4438);walls(0x6a645a,.46,DSTONE);for(const x of[-.55,.55]){S('box',WOOD,x,.1,-.6,.4,.035,.16);for(const e of[-.16,.16])S('box',DWOOD,x+e,.05,-.6,.03,.09,.12)}for(let x=-.3;x<=.31;x+=.085)S('cyl',IRON,x,.23,-.86,.022,.46,.022);straw(30);filth(16)}
    else if(n.startsWith('sheriff')){burrow({c:0x7a6a58});if(n==='sheriff_dorm'){for(const x of[-.55,-.18,.18,.55]){bed(x,-.5,0x3a4a6a,.2,.34);S('box',DWOOD,x,.24,-.5,.22,.025,.36)}}else if(n==='sheriff_hall'){celldoor('s',0,false);filth(24);for(const x of[-.55,.55])lantern(x,.3,-.7)}else{table(0,-.35,.46,.28,.13);stool(0,-.6);S('box',PAPER,.08,.15,-.35,.12,.004,.09);board(-.45);rack(.5,-.66,.34)}creatures()}
    else if(n.startsWith('rm_')){inn();bed(-.45,-.35,n==='rm_2'||n==='rm_5'?0x3a5a7a:0x8a3a34,.26,.44);rack(.45,-.66,.34);table(.45,.3,.2,.2);lantern(.45,.15,.3,0xffb040);creatures()}
    else if(/^hall_/.test(n)){inn();carpet(0x7a2a24,.3);for(const x of[-.55,.55])lantern(x,.34,-.74,0xffb040);if(n==='hall_three'){panel('n',0,.3,.5,.18,PAPER,P=>{for(let i=0;i<10;i++)P(0x302018,i)})}if((r.mobs||[]).some(m=>/stone/.test(m)))Gl('ball',0x90e8ff,.4,.05,.45,.07,.06,.07);creatures()}
    else if(n==='inn'){inn();carpet(RED,.34);sign(-.45,-.55);for(const x of[-.6,.6])lantern(x,.36,-.74,0xffb040);creatures()}
    else if(n==='re_area'){inn();counter(0,-.5,.8);for(const x of[-.55,.55])painting('n',x,'land');painting('e',0,'port');painting('w',0,'land');S('box',0x7a2a24,0,.02,.25,.8,.008,.6);creatures()}
    else if(n==='tavern'){inn();counter(-.15,-.45,.9);for(const x of[-.45,-.15,.15])stool(x,-.25);for(const [x,z] of[[.45,.3],[-.45,.35]]){S('disc',WOOD,x,.12,z,.3,.03,.3);S('cyl',DWOOD,x,.06,z,.06,.12,.06);for(const e of[-.2,.2]){stool(x+e,z)}S('cyl',0xc89040,x,.17,z,.05,.07,.05)}barrel(.55,-.65);barrel(.7,-.65,.8);board(-.45);lantern(0,.5,0,0xffb040);flames.push([0,TOP+.5,0,0xffa040]);creatures()}
    else if(n.startsWith('keeper')){burrow();bed(-.4,-.35,0x6a5a3a,.3,.44);chest(.4,-.5);barrel(.55,.3);creatures()}
    else if(n==='court_yard'){green(0x8a8470);paved(.04,.5);S('disc',0x9a968e,0,.05,0,.66,.1,.66);water(0,0,.5,.5,0x2a88b0);S('cyl',0xa8a49a,0,.2,0,.09,.36,.09);S('disc',0x9a968e,0,.34,0,.24,.04,.24);for(let i=0;i<30;i++){const a=i*.6,q=.06+(i%5)*.035;Gl('ball',0xd8f4ff,Math.cos(a)*q,.42-q*q*6,Math.sin(a)*q,.022,.028,.022)}creatures()}
    else if(n==='center_walk'){green();paved(.02,.42);statue(0,0);for(const x of[-.62,.62])for(const z of[-.62,.62])flowers(x,z,.3,pick([0xff5080,0xffd040,0x8070ff]));creatures()}
    else if(n==='e_walk'||n==='w_walk'){green();paved(.0,.46);for(const x of[-.55,.55]){flowers(x,-.55,.34,0xff7040);flowers(x,.55,.34,0xffd040)}if(n==='w_walk'){S('dome',0x4a7a34,-.82,0,0,.5,.6,1.2);S('disc',0x8a4a20,-.56,.18,0,.36,.04,.36,0,0,H);S('ball',GOLD,-.53,.18,.07,.03,.03,.03)}creatures()}
    else if(/_yard$/.test(n)){green(0x5a9a40);grass(14);road(0x8a7a50,.14);for(let i=0;i<3;i++){const p=free(.25,.2);if(p)flowers(p[0],p[1],.24,pick([0xff5080,0xffd040,0x8070ff,0xffffff]))}if(said('north you see vin'))for(let x=-.75;x<.8;x+=.25)grapes(x,-.82);if(said('south you see vin'))for(let x=-.75;x<.8;x+=.25)grapes(x,.82);if(said('lots of')&&!said('vin')){bush(-.65,-.65,.13);bush(.65,.65,.13)}creatures()}
    else if(n.startsWith('vin_entrance')){green(0x6a8a3a);paved(.2,.3);for(const x of[-.75,-.55,-.35,.35,.55,.75])for(let z=-.75;z<-.1;z+=.2)grapes(x,z);for(const x of[-.24,.24])post(x,-.3,.38);S('box',WOOD,0,.38,-.3,.56,.05,.05)}
    else if(/^vin_\d/.test(n)){green(0x6a7a3a);road(0x8a6a40,.24);for(let x=-.76;x<=.77;x+=.19)for(let z=-.76;z<=.77;z+=.19)if(Math.abs(x)>.2&&Math.abs(z)>.2&&!(n==='vin_5'&&x<0&&z<0))grapes(x,z);if(n==='vin_5')hillhome(-.48,-.5,.5);creatures()}
    else if(n==='vintners'){burrow({c:0x6a4a2c});for(let i=0;i<4;i++)for(let j=0;j<3;j++)S('cyl',pick([0x4a1030,0x2a3a1c]),-.6+i*.09,.08+j*.08,-.66,.05,.13,.05,H,0,0);S('cyl',WOOD,.4,.13,-.4,.3,.26,.3);S('cyl',IRON,.4,.34,-.4,.04,.2,.04);S('box',IRON,.4,.43,-.4,.24,.025,.025);barrel(.6,.35);barrel(-.55,.4);creatures()}
    else if(n==='sie_way'||n.startsWith('yon_')||n==='diakavat_road'){green(0x6a8a44);paved(.04,.46);if(n==='diakavat_road'){for(const k of['e','w'])fence(k)}else if(n==='yon_1'){hillhome(-.6,-.55,.44);hillhome(.6,-.55,.44);hillhome(-.62,.5,.34)}else{hillhome(.6,-.55,.42);if(n==='yon_2'){S('cyl',0x6a4a28,-.62,.1,-.55,.3,.2,.3);S('disc',0x9a7a4a,-.62,.21,-.55,.32,.02,.32)}}grass(10);creatures()}
    else if(n==='trader'){burrow();S('cyl',0x6a4a28,0,.09,-.3,.6,.18,.6);S('disc',0xb89058,0,.185,-.3,.62,.02,.62);for(let i=0;i<14;i++)S('box',pick([0xc83838,0x3878c8,GOLD,0x58a848,0xe8e0c8]),R(-.2,.2),.22,R(-.5,-.1),.055,.05,.055,0,R(0,3),0);sack(.55,.3);crate(-.55,.35);creatures()}
    else if(n==='healer'){burrow({c:0xc8b890});bed(-.45,-.35,0xe8e4da,.26,.42);shelf(.4,-.68,.46,[0x80ff90,0xff8080,0x80c0ff,0xffffff],true);for(let i=0;i<14;i++)S('box',pick([WHITE,0xc83030,0xc8d0d8]),R(-.5,.6),.025,R(.1,.65),R(.04,.12),.02,.03,0,R(0,3),0);creatures()}
    else if(n==='library'){burrow({c:0x6a4a2c,h:.5});for(const x of[-.6,-.2,.2,.6])shelf(x,-.72,.38,[0xa83828,0x286848,0x284888,0xc8a040]);for(const z of[-.3,.15,.6])S('box',DWOOD,-.8,.2,z,.1,.4,.36);table(.2,.2,.44,.28);S('box',PAPER,.2,.125,.2,.18,.012,.12);S('box',0x6a2a3a,.45,.021,.45,.5,.006,.4);creatures()}
    else if(n.startsWith('mill')){if(n==='mill_1'){green();paved(.2,.34);S('taper',0xd8d0c0,0,.36,-.55,.52,.72,.44);S('cone',ROOF,0,.82,-.55,.46,.26,.42);S('box',0x4a2a18,0,.12,-.33,.16,.24,.02);for(let i=0;i<3;i++){const a=i*PI*2/3+.3;S('box',WOOD,Math.cos(a)*.25,.6+Math.sin(a)*.25,-.27,.5,.04,.02,0,0,a);S('box',PAPER,Math.cos(a)*.32,.6+Math.sin(a)*.32,-.26,.32,.11,.008,0,0,a)}}
      else{floorBoards(0x9a7a50,0x8a6a42);walls(0xc8bca0,.44);S('cyl',DWOOD,0,.45,0,.1,.9,.1);if(n==='mill_2'){S('disc',0x9a968e,0,.07,0,.66,.12,.66);S('disc',0xb0aca2,0,.18,0,.54,.08,.54);stairs(.55,-.45,true,WOOD);for(const [x,z] of[[-.6,-.55],[-.45,-.65],[-.65,.4]])sack(x,z)}else{for(const [x,y,s,c] of[[0,.42,.5,WOOD],[.24,.34,.26,DWOOD]])S('ring',c,x,y,0,s,s,1.4,n==='mill_4'?0:H,0,0);stairs(-.5,.2,false,WOOD);if(n==='mill_3')stairs(.5,-.45,true,WOOD);else{S('box',WOOD,.4,.5,0,.7,.07,.07);for(let i=0;i<12;i++){const a=i*PI/6;S('box',WOOD,Math.cos(a)*.25,.42,Math.sin(a)*.25,.06,.05,.04,0,-a,0)}}sack(.55,.5)}}creatures()}
    else if(n.startsWith('wind_')){green(0x6a9a44);paved(.1,.4);grass(20);if(n!=='wind_1'){const h=n==='wind_3'?.6:.42;S('taper',0xd8d0c0,.72,h/2,-.6,.22,h,.2);for(let i=0;i<4;i++){const a=i*H+.4;S('box',PAPER,.72+Math.cos(a)*.14,h+Math.sin(a)*.14,-.48,.28,.05,.008,0,0,a)}}creatures()}
    else if(n==='mayor_entrance'||n==='portrait_room'||n.endsWith('_post')||n==='intersection'||n==='t_pass'){tiles(0x9a8468,0x8a745a);walls(0x7a5a3c,.46,MAHOG);carpet(n.endsWith('_post')||n==='intersection'||n==='t_pass'?0x4a3a6a:0x8a2a34,.3);glow();
      if(n==='mayor_entrance')for(const x of[-.45,.45]){for(const e of[-.14,.14])post(x+e,-.66,.44);S('ring',WOOD,x,.42,-.66,.32,.32,1.4)}if(n==='portrait_room'){painting('n',0,'port',.42,.32)}if(n.endsWith('_post')){rack(.45,-.66,.34);for(const x of[-.3,.3]){post(x,-.82,.5)}S('box',WOOD,0,.5,-.82,.7,.05,.06)}creatures()}
    else if(n==='dining_room'){burrow({c:0x7a5a3c});table(0,0,.7,.34,.12);for(const x of[-.26,0,.26])for(const z of[-.28,.28])stool(x,z);for(const x of[-.2,.2])S('disc',WHITE,x,.14,0,.12,.008,.12);glow();creatures()}
    else if(n==='kitchen'){tiles(0x9a8a78,0x8a7a68);walls(0x7a5a3c,.44,MAHOG);forge(-.5,-.66);counter(.25,-.68,.6);S('box',WOOD,.83,.34,-.2,.08,.2,.3);table(0,.15,.4,.28,.12);for(let i=0;i<7;i++)S('ball',pick([0xc83828,0xe8a030,0x5a9a38]),R(-.14,.14),.16,R(.05,.25),.07,.05,.07);creatures()}
    else if(n==='mayor_office'){burrow({c:0x6a4a30,h:.46});carpet(0x2a4a3a,.4);table(0,-.4,.6,.3,.14);throne(0,-.7,0);for(const x of[-.55,.55])shelf(x,-.7,.34);S('box',PAPER,.12,.16,-.4,.14,.004,.1);glow();creatures()}
    else if(n==='tree_hall'){green(0x4a6a30);trail(.34);for(let x=-.78;x<.8;x+=.26){trunk(x,-.62,.11,0x5a3c24,.62);trunk(x,.66,.08,0x5a3c24,.6);S('ball',0x2e6a34,x,.66,-.45,.3,.16,.4)}}
    else if(n==='small_valley'){green(0x567a34);trail(.28);for(let i=0;i<16;i++){const a=i*PI/8,x=Math.cos(a)*.76,z=Math.sin(a)*.76;if((has('s')&&z>.6&&Math.abs(x)<.35)||(has('w')&&x<-.6&&Math.abs(z)<.35))continue;pine(x,z,z>.35?.28:.6,0x2a5a30)}grass(16);creatures()}
    else if(n==='sailor_burrow'){floorBoards(0x8a6a44,0x7a5a38);for(let i=0;i<28;i++){const a=i*PI/14,x=Math.cos(a)*.84,z=Math.sin(a)*.84;S('cyl',pick([0x6a4a28,0x8a6436]),x,z>.4?.06:.22,z,.04,z>.4?.12:.46,.04,0,0,R(-.2,.2))}for(const y of[.14,.3])S('ring',STRAW,0,y,0,1.68,1.68,.06,H,0,0);S('ring',WOOD,0,.3,-.78,.28,.28,1.2);for(let i=0;i<8;i++)S('box',WOOD,0,.3,-.77,.36,.018,.018,0,0,i*PI/8);bed(-.45,-.3,0x2a4a7a);barrel(.5,-.45);chest(.4,.35);creatures()}
    else if(n.startsWith('rn_')){green();trail();S('dome',0x6a9a48,0,0,0,1.3,.34,1.3);for(let i=0;i<10;i++){const a=i*.63;pine(Math.cos(a)*.8,Math.sin(a)*.8,.22)}creatures()}
    else{green();paved(.1,.4);grass(20);creatures()}
    return;
  }
  /* ---------- the Forest Moats ---------- */
  if(zone==='forest'||r.region==='Beyond: The Forest Moats'){
    const d=r.desc.toLowerCase(), said=w=>d.includes(w), black=/^b/.test(id), n=+(id.match(/\d+$/)||[0])[0];
    const bark=black?0x221c1a:0xd8d4c6, leaf=black?[0x14241c,0x1e3024,0x102018]:[0x8ab86a,0xa8cc84,0x74a458], soil=black?0x2a2a20:0x56683a;
    const tree=(x,z,h)=>{h*=z>.35?.55:1;S('cyl',bark,x,h*.32,z,.055,h*.64,.055,R(-.05,.05),0,R(-.05,.05));if(!black)for(let y=.1;y<h*.6;y+=.11)S('box',0x2a2824,x+R(-.01,.01),y,z+.028,.035,.012,.004);for(let i=0;i<3;i++)S('ball',pick(leaf),x+R(-.09,.09),h*R(.62,.9),z+R(-.09,.09),h*.34,h*.26,h*.34)};
    const wolf=(x,z)=>beast(x,z,black?0x141418:0x5a5a60,1,0xff3020);
    const monster=(x,z)=>{beast(x,z,0x6a4a7a,1.55,0x80ff40);for(let i=0;i<5;i++)S('cone',0xd8c8a0,x-.1+i*.05,.34,z,.028,.09,.028)};
    const kenku=(x,z)=>{person(x,z,0x3a2c4a,{s:.8,skin:0x1a1a20});S('cone',0xe8a830,x,.29,z+.06,.035,.09,.035,H,0,0);for(const e of[-1,1])S('cone',0x18141c,x+e*.09,.17,z,.05,.18,.02,0,0,e*.6)};
    const kirre=(x,z)=>{beast(x,z,0xc89028,1.35,0x40ff60);for(let i=0;i<4;i++)S('box',0x2a1c10,x-.09+i*.055,.29,z,.014,.04,.15);S('cyl',0xc89028,x-.22,.24,z,.022,.2,.022,0,0,.9)};
    const croc=(x,z)=>{const c=0x3a5a2a;S('ball',c,x,.045,z,.34,.07,.11);S('box',c,x+.22,.05,z,.18,.035,.07);S('cone',c,x-.24,.04,z,.06,.22,.06,0,0,H);for(const e of[-.025,.025]){S('ball',c,x+.14,.09,z+e,.035,.035,.035);Gl('ball',0xffd020,x+.155,.1,z+e,.014,.014,.014)}for(let i=0;i<6;i++)S('cone',0x2a4420,x-.1+i*.04,.095,z,.025,.04,.025)};
    const leech=(x,z)=>{for(let i=0;i<6;i++)S('ball',0x2a1418,x+i*.035,.033,z+Math.sin(i)*.03,.05,.025,.035)};
    const creatures=()=>{const sp=[[-.45,-.36],[.45,.36],[.45,-.36],[-.45,.36]];let k=0;for(const s of r.mobs||[]){const m=s.toLowerCase(),[x,z]=sp[k%4];
      const f=m.includes('wolf')?wolf:m.includes('monster')?monster:m.includes('kenku')?kenku:m.includes('kirre')?kirre:m.includes('crocodile')?croc:m.includes('leech')?leech:null;
      if(f){k++;f(x,z);if(s.startsWith('[x2]'))f(x+(x>0?-.2:.2),z+.12);continue}
      if(m.includes('knight')){horse(x,z,0x1a161c,1.1);person(x,z,0x2a262e,{s:.8,sword:true});k++}else if(m.includes('golem')){const c=m.includes('white')?0xd8d4cc:0x2a262c;S('box',c,x,.18,z,.18,.24,.12);S('box',c,x,.36,z,.1,.1,.1);k++}else if(m.includes('bishop')){person(x,z,0xf0ece0,{s:1});S('cone',0xf0ece0,x,.41,z,.09,.18,.09);k++}else if(m.includes('peasant')){person(x,z,0x3a302c,{s:.85,spear:true});k++}
      else if(m.includes('gift')){S('box',0xc82830,x,.07,z,.13,.13,.13);S('box',GOLD,x,.07,z,.135,.135,.025);S('box',GOLD,x,.07,z,.025,.135,.135);k++}}};
    const castlewall=side=>{const a=side*.84,c=black?0x2c2832:0xd8d4cc;S('box',c,a,.24,0,.14,.48,1.82);for(let z=-.78;z<.8;z+=.22)S('box',c,a,.53,z,.14,.09,.11);for(const z of[-.5,.5]){S('cyl',IRON,a-side*.06,.6,z,.1,.12,.1);S('box',0x1a1210,a-side*.075,.28,z,.02,.14,.05)}};
    if(id.startsWith('wmoat')||id.startsWith('bmoat')){
      const br=(r.name||"").toLowerCase().includes('bridge');
      water(0,0,1.84,1.84,black?0x3a101c:0x5a1c24);
      if(said('castle'))castlewall(black?-1:1);
      if(br){for(let i=0;i<13;i++)S('box',pick([WOOD,0x7a5a30]),-.78+i*.13,.1,0,.12,.035,.6);for(const z of[-.3,.3]){for(const x of[-.7,0,.7])post(x,z,.26);S('box',IRON,0,.24,z,1.5,.012,.012)}for(const z of[-.26,.26])S('cyl',IRON,black?-.55:.55,.38,z,.012,.6,.012,0,0,black?-.9:.9)}
      else{if(said('mold'))for(let i=0;i<30;i++){const s=R()<.5?-1:1;S('ball',pick([MOSS,0x3a5a28]),R()<.5?s*.88:R(-.88,.88),.03,R()<.5?R(-.88,.88):s*.88,.07,.02,.07)}
        for(let i=0;i<16;i++)Gl('ball',0xa03038,R(-.6,.6),.033,R(-.6,.6),R(.06,.16),.006,.015);for(let i=0;i<9;i++)S('cyl',0x6a7a3a,(R()<.5?-1:1)*R(.66,.86),.07,R(-.85,.85),.012,R(.1,.18),.012);raft(.05,.12)}
      creatures()}
    else if(id==='wcastle_wall'||id==='bcastle_wall'){tiles(black?0x4a4650:0xc8c4ba,black?0x3e3a44:0xb8b4aa);const c=black?0x2c2832:0xd8d4cc,s=black?-1:1;for(const z of[-.66,.66]){S('cyl',c,-s*.35,.34,z,.36,.68,.36);S('cone',black?0x6a1020:0x6a88b8,-s*.35,.82,z,.46,.3,.46);S('box',0x2a1a10,-s*.35,.14,z-Math.sign(z)*.18,.13,.26,.02)}S('box',c,-s*.82,.3,0,.14,.6,1.0);for(let i=0;i<7;i++)S('box',WOOD,s*(.45+i*.07),.035,0,.06,.03,.46);creatures()}
    else if(id.includes('passage')){tiles(0x4a4650,0x3e3a44);walls(black?0x2c2832:0x8a867e,.6,DSTONE);S('box',0x101018,0,.012,0,1.2,.004,.4);rat(.4,.4,0x4a4450,1.1);lantern(-.66,.34,-.74,0xff8030);fog('#181820',.2,3,.25)}
    else if(id.startsWith('forest')||id.startsWith('bforest')){
      S('box',soil,0,.006,0,1.82,.008,1.82);trail(said('faint path')?.16:.26,black?0x4a4030:0x8a7450);
      const thick=said('very thick')||said('very closely');scatter(thick?22:14,(x,z)=>tree(x,z,R(.45,.85)),.24,.24);
      for(const [k,w] of[['n','north'],['s','south'],['e','east'],['w','west']]){const [x,z]=DIR[k];
        if(new RegExp(w+' is (blocked|where the moat)|which is where the moat|'+w+' is the moat|moat to the '+w).test(d)&&new RegExp('moat to the '+w+'|except '+w+' which is where').test(d))water(x*.82,z*.82,x?.24:1.82,z?.24:1.82,black?0x3a101c:0x5a1c24);
        if(new RegExp('the '+w+' is blocked').test(d))for(let i=0;i<9;i++){const u=-.8+i*.2;tree(x?x*.82:u,z?z*.82:u,R(.5,.75))}}
      const fk=(d.match(/killing fields to the (\w+)/)||[])[1];if(fk){const [x,z]=DIR[fk[0]];S('box',0x2a2420,x*.7,.012,z*.7,x?.42:1.82,.01,z?.42:1.82);for(let i=0;i<14;i++){const u=R(-.85,.85),v=R(.55,.86);S('cyl',0xd8d0b8,x?x*v:u,.025,z?z*v:u,.015,.1,.015,0,R(0,3),H)}}
      if(said('leaves'))scatter(50,(x,z)=>S('ball',pick([0x8a6a28,0x6a5420,0x9a4a18]),x,.018,z,.055,.008,.035),.1,.1);
      if(said('moss'))moss(26); if(said('birch'))for(let i=0;i<4;i++){const p=free(.25,.26);if(p)trunk(p[0],p[1],.07,0xe8e4d8,.7)}
      if(said('wildlife'))for(let i=0;i<6;i++){const p=free(.3,.3);if(p)eyes(p[0],R(.1,.45),p[1],0xffe060)}
      if(said('rustling')){bush(-.6,-.6,.16,black?0x1a3020:0x5a8a40);eyes(-.6,.16,-.5,0x80ff60)}
      if((r.items||[]).some(i=>/chest/.test(i))||(r.mobs||[]).some(m=>/chest/.test(m))){trunk(.55,-.55,.16,0x181210,.8);chest(.55,-.34,0x4a5a2a)}
      if(black)fog('#101418',.18,3,.3);creatures()}
    else{deep(8);creatures()}
    return;
  }
  /* ---------- Moochan Tandor: the ogre city, slave pit and fungus farm ---------- */
  if(zone==='ogre'||r.region==='Beyond: Ogre Lands'){
    const d=r.desc.toLowerCase(), said=w=>d.includes(w), t=(r.name||'').toLowerCase(), m=(r.mobs||[]).join(' ; ').toLowerCase(), n=+(id.match(/\d+$/)||[0])[0];
    const ogre=(x,z,c=0x7a5a34,s=1.45)=>{person(x,z,c,{s,skin:0x8a9a5a});S('cyl',DWOOD,x-.15,.2*s/1.4,z,.04,.26,.04,0,0,.45)};
    const slave=(x,z,k)=>{const s=k==='dwarf'?.62:k==='elf'?.82:.78;person(x,z,0x5a5248,{s,skin:k==='elf'?0xf0d8b8:0xc89878,hair:k==='elf'?0xe0c870:0x4a3018});if(k==='dwarf')S('ball',0x8a4a20,x,.17,z+.045,.07,.07,.05);S('ring',IRON,x+.02,.035,z+.06,.07,.07,1.4,H,0,0);S('box',IRON,x+.09,.018,z+.1,.1,.012,.012,0,.5,0)};
    const creatures=()=>{const sp=[[-.46,-.3],[.46,.38],[.46,-.34],[-.46,.38],[.66,.02],[-.66,.04]];let k=0;const nx=()=>sp[k++%6];
      for(const s of r.mobs||[]){const a=s.toLowerCase(),two=/^\[x[24]\]/.test(s);
        if(a.includes('dwarf slave')||a.includes('elf slave')||a.includes('human slave')){const w=a.includes('dwarf')?'dwarf':a.includes('elf')?'elf':'human',[x,z]=nx();slave(x,z,w);if(two){const [u,v]=nx();slave(u,v,w)}}
        else if(a.includes('lathalus')){const [x,z]=nx();person(x,z,0x3a6a4a,{s:.85,skin:0xf0d8b8,hair:0xe0c870})}
        else if(a.includes('eldritch')){const [x,z]=nx();person(x,z,0x201028,{s:1,skin:0x4a4458,hair:0xe8e8f0,sword:true});for(const e of[-.025,.025])Gl('ball',0xff2040,x+e,.31,z+.05,.012,.012,.012)}
        else if(a.includes('ant ')){const [x,z]=nx();for(let i=0;i<3;i++)S('ball',0x2a1810,x+i*.07,.06,z,.08,.06,.07)}
        else if(a.includes('gift')){const [x,z]=nx();S('box',0xc82830,x,.07,z,.13,.13,.13);S('box',GOLD,x,.07,z,.135,.135,.025)}
        else if(a.includes('child')){const [x,z]=nx();ogre(x,z,0xc86888,.85)}
        else if(a.includes('vilan')){const [x,z]=nx();ogre(x,z,0x4a4a58,1.2)}
        else if(a.includes('bloated')){ogre(0,-.5,0x6a3a5a,1.7);S('ball',0x8a9a5a,0,.26,-.44,.26,.2,.2)}
        else if(a.includes('ogre')&&!a.includes('fountain')){const c=a.includes('citizen')?pick([0x7a5a34,0x6a4a5a,0x5a6a4a]):a.includes('black')?0x141418:0x4a3a2a;const [x,z]=nx();ogre(x,z,c);if(two){const [u,v]=nx();ogre(u,v,c,1.3)}}}};
    const cave=(o={})=>{caveFloor(o.floor??0x4a3c30);rockWall(o.rock??0x5a4c40,o.h??.46);if(has('u'))stairs(.45,-.45,true,0x8a7a68);if(has('d'))stairs(-.45,.2,false,0x6a5a4a)};
    const glow=(x,z)=>{Gl('ball',0x80ff90,x,.34,z,.07,.07,.07);S('box',IRON,x,.28,z,.02,.08,.02);flames.push([x*.8,TOP+.35,z*.8,0x50e080])};
    const fungus=k=>{for(let i=0;i<k;i++){const side=R()<.5,sg=R()<.5?-1:1,u=R(-.86,.86);if(Math.abs(u)<.28&&has(side?(sg>0?'e':'w'):(sg>0?'s':'n')))continue;Gl('ball',pick([0x50ff90,0x30d070,0x90ffb0]),side?sg*.79:u,R(.04,.24),side?u:sg*.79,R(.03,.07),R(.015,.04),R(.03,.07))}};
    const torch=(x,z)=>{S('cyl',DWOOD,x,.2,z,.025,.26,.025);Gl('cone',0xffa030,x,.38,z,.07,.14,.07);flames.push([x,TOP+.4,z,0xff8020])};
    const bones=k=>scatter(k,(x,z)=>{S('cyl',0xd8d0b8,x,.025,z,.016,R(.07,.12),.016,0,R(0,3),H)},.12,.1);
    const rubbish=k=>{filth(k,[0x5a4a2a,0x6a6a5a,0x3a3420,0x6a3a20])};
    const crystal=()=>{caveFloor(0x14121c);road(0x2a2438,.5);rockWall(0x0e0c16,.56);for(let i=0;i<26;i++){const s=R()<.5?-1:1,a=R()<.5;const u=R(-.82,.82);if(Math.abs(u)<.3&&has(a?(s>0?'e':'w'):(s>0?'s':'n')))continue;Gl('cone',pick([0x8060ff,0xc080ff,0x60a0ff]),a?s*.76:u,R(.06,.2),a?u:s*.76,.035,R(.1,.22),.035)}flames.push([0,TOP+.35,0,0x7050ff])};
    const table2=(x,z,w=.4)=>table(x,z,w,.28,.14,0x6a4a28);
    if(id.startsWith('city')){
      if(t.includes('black crystal')||said('black crystal tunnel')){crystal();if(n===15){S('cyl',0x8a847a,.6,.2,.6,.02,.4,.02)}creatures();return}
      if(t.startsWith('inside the gates')){cave();paved(.3,.46);for(const z of[-.3,.3]){S('box',IRON,.84,.26,z,.07,.52,.3);S('ball',0x8a9a5a,.79,.34,z,.04,.15,.16)}rubbish(30);creatures()}
      else if(n===2){cave();S('box',0x6a5a40,-.45,.05,-.55,.5,.08,.24);table2(.45,-.5,.34);bones(10);torch(.66,-.6);creatures()}
      else if(t.includes('mooch square')&&!t.includes('tunnel')){caveFloor(0x4a4238);paved(.55,.9,[0x6a645a,0x5a544c,0x7a746a]);for(const x of[-.74,.74])glow(x,-.74);
        if(n===18){S('disc',0x6a645a,0,.07,0,.66,.12,.66);W('disc',0x181008,0,.14,0,.54,.008,.54);S('cyl',0x6a645a,0,.26,0,.12,.34,.12);S('ball',0x181008,0,.46,0,.16,.12,.16);for(let i=0;i<10;i++){const a=i*.63;S('cyl',0x181008,Math.cos(a)*.1,.28,Math.sin(a)*.1,.022,.28,.022)}}
        if(n===3||n===24){S('box',DSTONE,-.5,.05,.55,.26,.1,.22)}if(said('warmer')||said('temperature'))Gl('box',0xffb050,.86,.16,0,.01,.2,.24);creatures()}
      else if(n===8){cave({h:.56});for(let i=0;i<60;i++){const a=R(0,6.28),q=Math.sqrt(R())*.42;Gl('ball',pick([0x50c070,0x90ffb0,0x308850]),Math.cos(a)*q,(.42-q)*.6+.02,Math.sin(a)*q,.14,.1,.14)}for(const [x,z] of[[-.15,.1],[.2,-.05],[.0,-.2]])S('ball',0x8a9a5a,x,.26,z,.11,.13,.11);flames.push([0,TOP+.5,0,0x60ff90]);creatures()}
      else if(n===9){cave();for(let i=0;i<60;i++){const x=R(-.6,.6),z=R(-.7,-.1);Gl('ball',pick([0x40a060,0xa84838,0xd8d0b8]),x,.04+R(0,.12)*(1-Math.abs(x)),z,R(.07,.14),.07,R(.07,.14))}bones(18);creatures()}
      else if(n===6||n===7){cave();road(0x6a5844,.4);fungus(n===7?110:80);if(n===7)fog('#7a9a50',.22,3,.2);flames.push([0,TOP+.3,0,0x60ff90]);creatures()}
      else if(n===11){cave();scatter(130,(x,z)=>S('ball',pick([0x5a4a2a,0x6a6a5a,0x3a3420,0x7a3a2a,0xd8d0b8]),x,R(.02,.09),z,R(.07,.2),R(.04,.12),R(.07,.2)),.06,.03);fog('#7a8a30',.25,4,.2);for(let i=0;i<14;i++)S('ball',0x141410,R(-.5,.5),R(.25,.5),R(-.5,.5),.012,.01,.012)}
      else if(n===10||n===31||n===32){cave({h:.4});S('box',0x6a5a40,-.45,.05,-.45,.46,.08,.26);if(n===32)for(const x of[-.5,0,.5])glow(x,-.74);else glow(.6,-.7);if(n===10){rubbish(26);bones(16)}else{table2(.4,-.45);stool(.4,-.18);if(n===31){for(let i=0;i<5;i++)S('disc',0x2a2420,.1+i*.09,.02,.2+(i%2)*.09,.08,.006,.11);S('box',0x2a2420,-.7,.02,.55,.22,.006,.14)}}creatures()}
      else if(n===22){cave();carpet(0x8a2a5a,.4);bed(-.45,-.4,0xc83878,.34,.5);for(let i=0;i<26;i++)S(pick(['box','ball','cone']),pick([0xff4040,0x40a0ff,0xffd040,0x60d060,0xc060ff]),R(-.65,.7),.04,R(-.1,.7),.06,.06,.06,R(-.5,.5),R(0,3),R(-.5,.5));for(let i=0;i<5;i++){const x=-.1+i*.18;S('box',DSTONE,x,.04,-.7,.1,.08,.1);S('taper',pick([0xd8d0c0,0x9a968e,GOLD]),x,.16,-.7,.07,.16,.06);S('ball',0xd8d0c0,x,.27,-.7,.06,.06,.06)}creatures()}
      else if(n===27){cave();floorBoards(0x9a7448,0x8a643c);counter(.1,-.55,.7);anvil(-.5,-.2);forge(-.55,-.66);rack(.5,-.68,.36);chest(.55,.45);table2(.45,.0,.3);glow(-.1,-.74);creatures()}
      else if(n===35){cave();torch(-.66,-.66);torch(.66,-.66);bed(-.45,-.3,0x3a3040,.2,.4);rack(.4,-.66,.3);creatures()}
      else if(n===37){crystal();for(const x of[-.3,.3])torch(x,-.7);S('box',0x2a1810,0,.28,-.84,.38,.56,.05);S('ball',GOLD,.1,.27,-.8,.035,.035,.035);creatures()}
      else if(n===38){floorBoards(0x4a2c1c,0x3e2416);walls(0x241c28,.56,MAHOG);carpet(0x3a1048,.44);table(0,-.4,.6,.3,.14,0x2a1408);throne(0,-.68,0);for(const x of[-.55,.55])shelf(x,-.72,.36,[0x6a1028,0x281848,0x102838,0x483010]);S('box',PAPER,.1,.16,-.4,.14,.004,.1);Gl('ball',0xa040ff,-.18,.21,-.4,.06,.06,.06);flames.push([0,TOP+.4,-.2,0x9030ff]);fog('#180828',.2,3,.2);creatures()}
      else if(n===39){floorBoards(0x5a3a28,0x4a2e20);walls(0x2e2436,.52,MAHOG);bed(-.3,-.4,0x4a1060,.34,.52);chest(.45,-.6,0x2a1408);S('box',0x3a1048,.15,.022,.3,.7,.006,.5);lantern(.55,.2,.2,0xc080ff);creatures()}
      else{cave();paved(.5,.5,[0x6a645a,0x5a544c,0x7a746a]);for(const x of[-.66,.66])glow(x,-.72);
        if(said('door to the')){const k=(d.match(/door to the (\w+)/)||[])[1];if(k&&DIR[k[0]]){const [x,z]=DIR[k[0]];S('box',0x5a3a20,x*.93,.22,z*.93,x?.05:.34,.44,z?.05:.34)}}
        if(n===21){Gl('box',0xff8030,-.86,.18,0,.01,.26,.3);S('cyl',DWOOD,-.7,.2,-.4,.03,.4,.03)}if(said('crystal'))for(let i=0;i<5;i++)Gl('cone',0x8060ff,-.7,R(.08,.16),R(.3,.75),.04,R(.12,.22),.04);creatures()}}
    else if(id.startsWith('pit')){const sand={floor:0xb89868,rock:0xa88458};
      const bars=side=>{const [x,z]=DIR[side];for(let u=-.36;u<=.37;u+=.09)S('cyl',IRON,x?x*.86:u,.25,z?z*.86:u,.024,.5,.024);for(const y of[.08,.44])S('box',IRON,x*.86,y,z*.86,x?.03:.78,.03,z?.03:.78)};
      if(n===1){cave({...sand,h:.64});bars('e');torch(-.66,-.66);torch(.66,-.66);creatures()}
      else if(t.includes('cell')){cave({...sand,h:.4});for(const k of['n','s','e','w'])if(has(k))bars(k);straw(said('empty save')?14:40);if(said('excrement')||said('rubbish'))filth(30);if(said('smeared'))scatter(9,(x,z)=>S('disc',0x6a1810,x,.022,z,.13,.004,.09),.1,.05);if(said('no light'))fog('#000004',.34,3,.3);else torch(.66,-.66);creatures()}
      else if(n===14){cave(sand);table2(0,-.3,.55);for(const x of[-.3,.3])stool(x,-.3);barrel(.65,-.6);barrel(.5,-.68,.8);rack(-.45,-.68,.4);bed(-.6,.3,0x5a3a20,.24,.4);bones(10);torch(.68,.3);creatures()}
      else if(n===21){cave({floor:0x6a5038,rock:0x6a5040});S('box',DWOOD,-.3,.12,-.3,.62,.05,.24);for(const x of[-.66,.06])S('ring',WOOD,x,.14,-.3,.2,.2,1.4,0,H,0);for(const x of[.45,.7])post(x,-.55,.46);S('box',DWOOD,.575,.46,-.55,.34,.04,.04);for(const x of[.52,.62])S('cyl',IRON,x,.34,-.55,.012,.24,.012);forge(-.6,-.68);scatter(12,(x,z)=>S('disc',0x6a0c0c,x,.022,z,R(.08,.18),.004,R(.06,.14)),.08,0);slave(-.3,-.3,'elf');torch(.68,.3);creatures()}
      else{cave(sand);road(0x8a7050,.4);if(said('elf quarter'))torch(-.66,-.66);torch(.66,-.66);if(n===11){for(let i=0;i<22;i++)rock(R(-.6,.6),R(-.82,-.6),R(.06,.14),0xc8a870)}if(n===5)Gl('box',0xffa040,.88,.14,0,.01,.22,.18);creatures()}}
    else if(id.startsWith('farm_ledge')){const north=n>=8||n===1;caveFloor(0x14281c);const north2=n>=7;
      const z0=north2?-.45:.45;S('box',0x6a5a48,0,.2,z0,has('e')||has('w')?1.82:.6,.06,.5);for(let x=-.7;x<.8;x+=.35)S('box',0x5a4c3c,x,.09,z0,.16,.18,.4);S('box',0x4a3c30,0,north2?.26:.13,north2?-.84:.84,1.82,north2?.56:.28,.14);
      for(let i=0;i<22;i++){rock(R(-.82,.82),z0+(north2?.24:-.24),R(.05,.09),0x4a3c30);S('ball',pick([0x7a6a56,0x5a4c3c]),R(-.82,.82),.235,z0+R(-.18,.18),R(.04,.1),.02,R(.04,.08))}
      if(n===1||n===7){S('box',0x6a5a48,0,.2,0,.5,.06,1.3);for(const z of[-.4,.4])S('box',0x5a4c3c,0,.09,z,.16,.18,.16)}
      for(let i=0;i<120;i++){const x=R(-.86,.86),z=(north2?1:-1)*R(-.1,.86);Gl('ball',pick([0x40d070,0x70ffa0,0x208850]),x,.025+R(0,.03),z,R(.07,.16),.03,R(.07,.16))}
      if(said('figures')||said('movement'))for(let i=0;i<3;i++)slave(R(-.6,.6),(north2?1:-1)*R(.2,.6),pick(['elf','dwarf','human']));
      for(const s of r.mobs||[])if(/ant /i.test(s))for(let i=0;i<3;i++)S('ball',0x2a1810,-.3+i*.08,.29,z0,.09,.07,.08);flames.push([0,TOP+.3,0,0x40d080])}
    else if(id.startsWith('farm')){caveFloor(0x1e3a28);for(const [k,w] of[['n','north'],['s','south'],['e','east'],['w','west']]){const [x,z]=DIR[k];if(!has(k)&&!(n===1&&k==='w'))for(let i=0;i<7;i++){const u=-.78+i*.26;rock(x?x*.92:u,z?z*.92:u,R(.14,.22),0x4a4438)}}
      const thick=said('above your knee')||said('even thicker')||said('great clumps');for(let i=0;i<(thick?170:110);i++){const x=R(-.8,.8),z=R(-.8,.8);if(n===15&&Math.abs(x)<.45&&Math.abs(z+.4)<.35)continue;Gl('ball',pick([0x40d070,0x70ffa0,0x208850]),x,.025+R(0,thick?.09:.04),z,R(.06,.15),thick?.06:.03,R(.06,.15))}
      if(n===15){S('box',0x6a5a48,0,.04,-.55,.8,.06,.5);throne(0,-.66,0);table2(.5,-.4,.26)}creatures();flames.push([0,TOP+.3,0,0x40d080])}
    else{cave();creatures()}
    return;
  }
  /* ---------- the White and Black Castles ---------- */
  if(zone==='wcastle'||zone==='blcastle'){
    const W_=zone==='wcastle', d=r.desc.toLowerCase(), said=w=>d.includes(w), t=(r.name||'').toLowerCase(), k=id.replace(/^[wb]_?/,'');
    const stone=W_?0xdcd8cc:0x34303c, stone2=W_?0xc8c4b8:0x282430, cob=W_?[0xe4e0d4,0xd0ccc0,0xf0ecE0]:[0x1c1820,0x26222c,0x141018];
    const rug=W_?RED:0xeeeef2, cloth=W_?0xe8e4dc:0x201c28, accent=W_?0x8a1c28:0xd8d8e4, roof=W_?0x6a88b8:0x6a1020, wood=W_?MAHOG:0x3a1a18;
    const rooftop=(x,z,h=.6)=>{S('cyl',stone,x,h/2,z,.34,h,.34);S('cone',roof,x,h+.14,z,.44,.3,.44);S('box',0x180c08,x,h*.3,z+.17,.07,.14,.01)};
    const people=()=>{const sp=[[-.42,.3],[.42,.34],[.44,-.3],[-.44,-.34],[0,.5]];let i=0;for(const s of r.mobs||[]){const a=s.toLowerCase(),two=/^\[x[24]\]/.test(s);for(let j=0;j<(two?2:1);j++){const [x,z]=sp[i++%5];
      if(a.includes('mare'))horse(x,z,W_?0xece8e0:0x1c181c,1.1);else if(a.includes('guard'))person(x,z,cloth,{s:.9,spear:true,helm:true,hat:IRON});else if(a.includes('queen'))continue;else if(a.includes('king'))continue;else if(a.includes('princess'))continue;
      else if(a.includes('gaunt')){S('ball',0x101014,x,.22,z,.14,.2,.1);S('ball',0x101014,x,.37,z,.09,.09,.09);for(const e of[-1,1])S('cone',0x18141c,x+e*.14,.27,z,.06,.24,.02,0,0,e*1.2);S('ring',IRON,x,.04,z+.1,.1,.1,1.4,H,0,0)}
      else if(a.includes('fountain'))continue;
      else person(x,z,pick([0x8a3a5a,0x3a5a8a,0x5a7a3a,0x7a5a3a,0x5a3a7a]),{s:a.includes('boy')?.65:.85,hair:pick([0x4a3018,0xd8b060,0x201410])})}}};
    const torches=()=>{for(const x of[-.7,.7]){S('box',IRON,x,.3,-.8,.03,.1,.05);Gl('cone',0xffa030,x,.4,-.77,.06,.12,.06);flames.push([x*.85,TOP+.4,-.6,0xff8a30])}};
    const room=(h=.54,floor)=>{if(floor==='tile')tiles(W_?0xe8e4d8:0x34303a,W_?0xd4d0c4:0x24202a);else if(floor==='stone')tiles(W_?0x9a968a:0x3a3640,W_?0x8a867a:0x302c36);else floorBoards(W_?0x8a5a34:0x4a2c1c,W_?0x7a4a28:0x3e2416);walls(stone,h,W_?0xb8b4a8:0x1c1822);if(has('u'))stairs(.45,-.45,true,wood);if(has('d'))stairs(-.45,.25,false,wood)};
    const cobbles=()=>{paved(.04,.95,cob)};
    const window_=(face,u)=>panel(face,u,.32,.14,.2,0x88c0f0,P=>{P(IRON,0,0,.012,.2);P(IRON,0,0,.14,.012)});
    const merlons=side=>{const [x,z]=DIR[side];for(let u=-.8;u<=.81;u+=.2)if(!(has(side)&&Math.abs(u)<.3))S('box',stone,x?x*.86:u,.14,z?z*.86:u,x?.12:.12,.28,z?.12:.12);if(!has(side))S('box',stone2,x*.86,.06,z*.86,x?.14:1.82,.12,z?.14:1.82)};
    const barsIn=()=>{for(const side of exits){const [x,z]=DIR[side]||[0,0];if(!x&&!z)continue;for(let u=-.36;u<=.37;u+=.09)S('cyl',IRON,x?x*.86:u,.23,z?z*.86:u,.022,.46,.022);for(const y of[.06,.42])S('box',IRON,x*.86,y,z*.86,x?.03:.78,.03,z?.03:.78)}};
    if(id.includes('casket_room')){floorBoards(0x6a3a24,0x5a301c);walls(stone,.56,0xb8b4a8);carpet(RED,.5);S('box',RED,0,.022,-.1,1.0,.006,1.0);
      for(const x of[-.6,-.2,.2,.6]){panel('n',x,.3,.24,.42,0x8a0c1c,P=>{for(const u of[-.07,0,.07])P(0x6a0812,u,0,.02,.4)})}
      S('box',DSTONE,0,.06,-.3,.34,.12,.66);S('box',0xf0e0d8,0,.14,-.3,.2,.05,.52);person(0,-.3,0xf0d8e8,{s:.01});S('box',0xe8a8c8,0,.18,-.24,.11,.05,.34);S('ball',0xf0d0b8,0,.2,-.48,.09,.08,.09);S('ball',0xe8c870,0,.2,-.52,.11,.06,.08);
      for(const x of[-1,1])for(const z of[-.66,-.3,.06])S('box',0x90d8ff,x*.15,.2,z,.012,.13,.012);S('box',0x90d8ff,0,.27,-.3,.31,.012,.74);
      for(const x of[-.45,.45])for(const z of[-.6,0]){S('cyl',0xf0e8d0,x,.12,z,.04,.24,.04);Gl('cone',0xffd070,x,.28,z,.03,.07,.03);flames.push([x,TOP+.3,z,0xffb060])}
      for(let i=0;i<14;i++)S('ball',pick([0xc01828,0xf0f0f0]),R(-.35,.35),.035,R(.05,.4),.04,.02,.04);return}
    if(k.startsWith('castle_wall')||k==='castle_wall'){cobbles();const s=W_?1:-1;for(const z of[-.66,.66])rooftop(-s*.35,z,.68);S('box',stone,-s*.84,.3,0,.14,.6,1.0);for(let i=0;i<7;i++)S('box',WOOD,s*(.45+i*.07),.035,0,.06,.03,.46);people();return}
    if(k==='castle_1'){cobbles();
      if(said('rose bush')){bush(0,0,.3,0x1c3a24);for(let i=0;i<22;i++)S('ball',0x101014,R(-.22,.22),R(.1,.3),R(-.22,.22),.06,.05,.06)}
      else{S('box',0x4a3420,0,.02,-.62,1.2,.04,.34);for(let i=0;i<60;i++)flower(R(-.56,.56),R(-.76,-.48),pick([0xe83a5a,0xf0c030,0x6a7ae8,0xf0f0f0,0xc050c0]))}
      for(const x of[-.7,.7])for(const z of[.6,-.2])banner(x<0?'w':'e',z,cloth,accent);people();return}
    if(/^(wall\d|tower_)/.test(k)){tiles(stone2,stone);S('ring',stone,0,.24,0,1.9,1.9,1.2,H,0,0);stairs(.4,-.42,true,stone);if(has('d'))stairs(-.42,.2,false,stone2);S('box',0x08060c,-.8,.3,-.2,.02,.07,.09);lantern(-.55,.34,-.55,0xffa040);fog('#141018',.16,3,.25);people();return}
    if(k.startsWith('top')){tiles(stone2,stone);const tower=t==='tower';
      for(const side of['n','s','e','w'])merlons(side);
      if(tower){rooftop(-.52,-.52,.42);if(has('d'))stairs(.45,.3,false,stone2);window_('n',.45)}else{if(said('large')){S('box',IRON,.45,.14,-.5,.26,.2,.26);S('disc',0x101014,.45,.25,-.5,.22,.02,.22);for(let i=0;i<4;i++)rock(-.55+i*.09,-.55,.08,0x6a665a)}S('cyl',DWOOD,-.6,.35,.55,.02,.7,.02);S('box',accent,-.49,.62,.55,.2,.13,.01)}people();return}
    if(k.startsWith('in')&&/^in\d/.test(k)){tiles(stone2,stone2);walls(stone,.5,stone2,.3);for(const u of[-.55,.55]){S('box',0x88c0f0,u,.3,-.82,.04,.1,.02);S('box',0x88c0f0,-.82,.3,u,.02,.1,.04)}lantern(.66,.34,-.66,0xff9040);if(has('u'))stairs(.45,-.45,true,stone);if(has('d'))stairs(-.45,.2,false,stone2);fog('#100c14',.2,3,.25);people();return}
    if(k==='castle_ent'){room(.56,'tile');carpet(rug,.3);for(const x of[-.55,.55]){S('box',stone2,x,.2,.35,.24,.4,.24);S('box',stone,x,.42,.35,.28,.05,.28);person(x,.6,cloth,{s:.9,spear:true,hat:IRON})}for(const x of[-.6,.6]){S('box',wood,x,.28,-.8,.28,.54,.04);for(const y of[.14,.4])S('box',IRON,x,y,-.77,.28,.03,.02)}torches();return}
    if(k==='foyer'){room(.56);carpet(rug,.4);const s=W_?-1:1;person(s*.62,-.45,0x9aa0a8,{s:1.05,skin:0x9aa0a8,hat:IRON,spear:true});S('box',DSTONE,s*.62,.02,-.45,.2,.04,.2);for(const y of[.2,.3])S('box',IRON,s*.82,y,0,.05,.03,.3);torches();banner('n',-.4,cloth,accent);banner('n',.4,cloth,accent);people();return}
    if(k.startsWith('recieve')){room();carpet(rug,.3);for(const x of[-.55,.55]){S('box',accent,x,.08,0,.2,.1,.2);S('box',wood,x+Math.sign(x)*.1,.2,0,.04,.26,.2)}table(0,-.5,.34,.24,.16,wood);S('ball',GOLD,0,.22,-.5,.08,.08,.08);painting('n',-.45,'land');painting('n',.45,'port');chandelier(0,0,.7);people();return}
    if(k.startsWith('sitting')){room();carpet(rug,.3);S('box',DSTONE,0,.14,-.78,.5,.28,.14);S('box',0x100808,0,.11,-.7,.3,.2,.02);for(let i=0;i<5;i++)Gl('cone',pick([0xff8020,0xffc040]),-.1+i*.05,.09,-.69,.045,R(.08,.15),.03);flames.push([0,TOP+.2,-.6,0xff7020]);
      for(const x of[-.3,.3]){S('box',accent,x,.08,0,.24,.1,.24);S('box',accent,x+Math.sign(x)*.12,.2,0,.05,.22,.24)}stool(.55,-.45);stool(-.6,.4);people();return}
    if(k==='hall_1'){room();carpet(rug,.42);person(-.62,-.5,0x9aa0a8,{s:1,skin:0x9aa0a8,hat:IRON,spear:true});banner('n',.4,cloth,accent);torches();people();return}
    if(k.startsWith('hall_')){room(.5);carpet(rug,.34);torches();if(said('window'))window_(said('window at the west')?'w':'e',0);if(said('hanging on the wall'))painting('n',.3,'war');people();return}
    if(k.startsWith('stair_')){room(.56,k==='stair_2'?'stone':undefined);if(k==='stair_1'){stairs(0,-.2,false,wood);carpet(rug,.3);chandelier(0,.3,.72);for(const x of[-.3,.3])for(const z of[-.5,-.2,.1])post(x,z,.2)}else{torches();fog('#140c10',.18,3,.25)}people();return}
    if(k.startsWith('water_cl')){room(.5,'tile');for(const x of[-.35,.35]){S('box',wood,x,.1,-.62,.36,.2,.3);S('ring',accent,x,.215,-.6,.22,.2,1.2,H,0,0);S('box',accent,x,.3,-.77,.24,.18,.03)}table(.6,.1,.2,.2,.18,wood);S('disc',0x88c0f0,.6,.2,.1,.15,.02,.15);people();return}
    if(k==='royal_ch'){room();carpet(rug,.3);bed(0,-.25,W_?RED:0xf0f0f4,.54,.74);for(const x of[-.3,.3])for(const z of[-.64,.14])S('cyl',wood,x,.3,z,.03,.6,.03);S('box',accent,0,.6,-.25,.66,.03,.84);for(const x of[-.3,.3])S('box',accent,x,.38,-.64,.09,.42,.03);chest(0,.34,wood);chandelier(.55,.3,.7);people();return}
    if(k==='guest_ch'){room();bed(-.4,-.35,cloth,.36,.54);for(const x of[-.59,-.21])for(const z of[-.63,-.07])S('cyl',wood,x,.25,z,.025,.5,.025);S('box',0x8a6a40,.3,.022,.1,.52,.006,.4);S('box',DSTONE,.45,.14,-.76,.4,.28,.14);Gl('cone',0xff9030,.45,.11,-.68,.12,.14,.04);flames.push([.45,TOP+.2,-.6,0xff7020]);stool(.18,.08);stool(.42,.14);painting('n',-.4,'land');painting('w',.3,'port');people();return}
    if(k==='ball_room'){room(.6,'tile');for(const x of[-.62,-.22,.22,.62])panel('n',x,.32,.22,.48,W_?0x8a0c1c:0x30303a,P=>{for(const u of[-.06,.06])P(W_?0x6a0812:0x202028,u,0,.02,.46)});for(const z of[-.3,.3])for(const x of[-.78,.78]){Gl('cone',0xffa030,x,.42,z,.05,.1,.05);flames.push([x,TOP+.4,z,0xff9040])}chandelier(0,0,.78);people();return}
    if(k==='port_room'){room();carpet(rug,.28);for(const u of[-.62,-.31,0,.31,.62]){painting('n',u,'port',.2,.34)}for(const u of[-.4,0,.4]){painting('w',u,'port',.2,.34);painting('e',u,'port',.2,.34)}people();return}
    if(k==='kitchen'){room(.54,'stone');forge(-.5,-.66);table(.1,0,.7,.32,.18,WOOD);for(let i=0;i<9;i++)S(pick(['ball','cyl','box']),pick([0xc8a060,0x8a3a2a,0x6a8a3a,0xe8d8a0]),-.2+i*.075,.22,R(-.1,.1),.07,.06,.07);S('box',IRON,.2,.55,-.6,.8,.02,.02);for(let i=0;i<6;i++){S('cyl',IRON,-.15+i*.14,.48,-.6,.006,.13,.006);S('ball',pick([0xb87840,IRON]),-.15+i*.14,.39,-.6,.1,.07,.1)}for(let i=0;i<7;i++)S('box',WOOD,.3+i*.07,.3,-.83,.025,.2,.015);barrel(.68,.4);sack(.55,.55);S('ball',0x8a3a2a,-.55,.1,-.45,.14,.14,.14);people();return}
    if(k==='throne'){room(.6,'tile');carpet(rug,.4);for(let i=0;i<3;i++)S('box',stone2,0,.02+i*.035,-.55-i*.04,1.0-i*.12,.035,.5-i*.08);
      for(const x of[-.26,.26]){S('box',GOLD,x,.16,-.62,.24,.08,.22);S('box',GOLD,x,.36,-.72,.24,.4,.04);S('box',accent,x,.205,-.6,.2,.02,.18);S('ball',GOLD,x,.58,-.72,.07,.07,.07);person(x,-.6,x<0?(W_?0xf0ece0:0x201828):accent,{s:.9,hat:GOLD})}
      for(const x of[-.68,.68])banner('n',x,cloth,accent,.34,.42);chandelier(0,.15,.8);torches();return}
    if(k==='gr_hall'){room(.6,'tile');carpet(rug,.4);for(const x of[-.55,.55])for(let z=-.45;z<=.5;z+=.24){S('box',wood,x,.07,z,.42,.05,.1);S('box',wood,x,.14,z+.05,.42,.1,.025)}for(const u of[-.5,0,.5])banner('n',u,accent,cloth,.34,.42);painting('w',0,'war',.6,.32);painting('e',0,'war',.6,.32);torches();return}
    if(k.startsWith('path_')){S('box',W_?0x54763a:0x34482c,0,.006,0,1.82,.008,1.82);grass(8);road(W_?0xf0ece0:0x17141a,.46);const tr=(x,z)=>{S('taper',DWOOD,x,.2,z,.07,.4,.07);S('ball',W_?0x5a9a48:0x1c3a2c,x,.5,z,.34,.3,.34)};
      if(t.includes('fountain')){S('disc',stone,0,.07,0,.9,.12,.9);water(0,0,.6,.6,0x4aa0e0);S('cyl',stone,0,.22,0,.1,.3,.1);S('ball',W_?0xf8f8f8:0x18141c,0,.43,0,.16,.1,.1);for(const e of[-1,1])S('box',W_?0xf8f8f8:0x18141c,e*.11,.45,0,.14,.02,.08,0,0,e*.45);for(let i=0;i<4;i++){const a=i*H+PI/4;S('box',stone2,Math.cos(a)*.6,.06,Math.sin(a)*.6,.24,.1,.12,0,-a+H,0)}}
      else if(t.includes('garden')){for(const x of[-.55,.55])for(const z of[-.55,.55])flowers(x,z,.46,pick([0xe83a5a,0xf0c030,0x8a6ae8,0xf0f0f0]),16)}
      else{if(said('willow')){for(const [x,z] of[[-.55,-.55],[.55,.55],[.55,-.55]]){S('taper',DWOOD,x,.22,z,.08,.44,.08);for(let i=0;i<14;i++){const a=i*.45;S('cone',W_?0x8ab85a:0x2a4a34,x+Math.cos(a)*.17,.36,z+Math.sin(a)*.17,.07,.32,.07,PI,0,0)}S('ball',W_?0x7aa84a:0x22402c,x,.52,z,.36,.18,.36)}}else{tr(-.6,-.55);tr(.6,.55);if(said('trees'))tr(.6,-.6)}
        if(said('torches'))for(const x of[-.34,.34]){post(x,-.34,.3);Gl('cone',0xffa030,x,.36,-.34,.05,.1,.05);flames.push([x,TOP+.4,-.34,0xff9040])}
        if(said('planted'))flowers(-.55,.55,.4,0xe86a9a,14)}people();return}
    if(k==='ent_square'){cobbles();house(.55,-.45,.5,0x9a6a40,roof);post(-.55,-.5,.3);people();return}
    if(k==='out_stable'||k==='out_stable2'){cobbles();const [x,z]=k==='out_stable'?[0,.62]:[.62,0];S('box',0x8a5a34,x,.16,z,x?.4:1.2,.32,z?.34:1.1);S('box',roof,x,.36,z,x?.48:1.3,.08,z?.42:1.2);S('box',0x180c08,x-(x?.21:0),.12,z-(z?.18:0),x?.01:.3,.24,z?.01:.3);if(said('hay'))for(let i=0;i<9;i++)hay(-.35+R(-.2,.2),-.4+R(-.2,.2));people();return}
    if(k.startsWith('stable_')||k.startsWith('stall_')||k==='tack_room'||k==='hay_loft'){floorBoards(0x8a6a40,0x7a5a34);walls(0x8a5a34,.46,DWOOD);if(has('u'))stairs(.5,-.45,true);if(has('d'))stairs(-.45,.25,false);
      if(k==='stable_3'){bed(-.4,-.4,0x6a5a40);S('box',IRON,.5,.12,-.6,.2,.24,.2);Gl('box',0xff8030,.5,.12,-.49,.1,.08,.01);stool(.2,-.3)}
      else if(k.startsWith('stall_')){straw(60);S('box',WOOD,-.3,.07,-.66,.6,.12,.18);water(-.3,-.66,.52,.1,0x4aa0e0)}
      else if(k==='tack_room'){for(let i=0;i<5;i++){const x=-.62+i*.31;S('box',DWOOD,x,.3,-.82,.03,.03,.1);S('ball',0x6a3a18,x,.27,-.76,.18,.09,.16);S('ring',0x3a2010,x,.16,-.8,.09,.12,1,0,0,0)}for(let i=0;i<4;i++)S('ball',0x5a3214,-.62,.08+i*.055,.1,.2,.07,.16);barrel(.6,.4)}
      else if(k==='hay_loft'){for(let i=0;i<34;i++){const x=R(-.68,.68),z=R(-.7,.5);if(Math.abs(x)<.25&&Math.abs(z)<.25)continue;hay(x,z)}rat(.3,.4,0x6a5a40,.8)}
      else{for(const x of[-.66,-.66,.66])hay(x+R(-.04,.04),R(-.65,.65));straw(24);lantern(.6,.34,-.7)}people();return}
    if(k.startsWith('square_')){cobbles();const [a,b]=[k.includes('e',7)?1:-1,k.includes('n',7)?-1:1];house(a*.5,b*.5,.44,stone,roof);barrel(-a*.6,b*.55,.8);crate(-a*.42,b*.62);if(k==='square_sw'){S('cyl',stone2,.35,.09,-.35,.26,.18,.26);water(.35,-.35,.18,.18,0x2a70b0)}people();return}
    if(k==='stores'){room();for(const x of[-.5,0,.5])shelf(x,-.74,.44,[0xe8e0d0,0x8a5a3a,0x6a8ab8,0xc8c8d0]);for(let i=0;i<5;i++)S('box',pick([0xe8e0d0,accent,0x6a8ab8]),-.65,.05+i*.035,.2,.24,.03,.3);for(let i=0;i<4;i++)S('disc',0xe0e4ec,.6,.02+i*.02,.1,.16,.012,.16);crate(.6,.5);crate(.35,.6);people();return}
    if(k.startsWith('bunk')){room(.6);for(const x of[-.58,.58])for(const z of[-.5,.1]){for(let i=0;i<4;i++){S('box',wood,x,.06+i*.14,z,.26,.035,.46);S('box',cloth,x,.09+i*.14,z,.23,.03,.42)}for(const e of[-.21,.21])S('cyl',wood,x,.3,z+e,.022,.6,.022)}for(const x of[-.2,0,.2])chest(x,-.7,wood);people();return}
    if(k==='food'){room(.6,'stone');for(const x of[-.55,0,.55])shelf(x,-.74,.48,[0xc8a060,0xa84830,0x8a8a50,0xd8c090]);for(let i=0;i<6;i++)sack(-.66+R(-.06,.06),-.1+i*.13);for(let i=0;i<5;i++)crate(.62,-.2+i*.17);barrel(.3,.6);people();return}
    if(k==='armor'){room(.54,'stone');for(const [x,z] of[[-.6,-.5],[-.2,-.6],[.2,-.6],[.6,-.5]]){post(x,z,.2);S('box',0xa8b0bc,x,.24,z,.16,.2,.09);S('ball',0xa8b0bc,x,.39,z,.09,.1,.09);S('box',accent,x,.24,z+.047,.04,.16,.005)}rack(-.6,.3,.4);counter(.45,.2,.5);people();return}
    if(k==='blacksmith'){room(.52,'stone');forge(-.45,-.64);anvil(-.1,-.2);rack(.5,-.7,.4);barrel(-.7,.05);water(-.7,.05,.1,.1);filth(24,[0x181414,0x2a2420]);horse(.45,.35,0x5a3a20,.95);people();return}
    if(k==='bot_stair'||k.startsWith('bottom_')){room(.5,'stone');if(!has('u'))stairs(.45,-.45,true,stone);torches();fog('#0c100c',.22,3,.25);if(said('damp'))puddle(3);people();return}
    if(k.startsWith('bas_hall')){room(.46,'stone');torches();for(let i=0;i<2;i++)rat(R(-.6,.6),R(.3,.7));fog('#0c0c10',.22,3,.25);people();return}
    if(k.startsWith('cell_')){tiles(0x4a463c,0x3e3a32);walls(stone2,.44,DSTONE);barsIn();straw(34);filth(20);rat(.5,.4);rat(-.6,.55,0x5a5048,.8);for(let i=0;i<9;i++)S('box',0x9a968a,-.5+i*.045,.3,-.82,.008,.08,.01);for(const x of[-.3,.3]){S('ring',IRON,x+.2,.24,-.8,.08,.1,1.4,0,0,0)}fog('#000004',.3,3,.3);people();return}
    if(k.startsWith('passage_')){tiles(stone2,stone2);walls(stone,.58,DSTONE,.34);S('box',0x0c0a12,0,.012,0,.5,.004,1.6);rat(.3,.4);if(k==='passage_2'||k==='passage_4')lantern(-.55,.34,-.6,0xff8030);fog('#08080c',.3,3,.25);people();return}
    room();people();return;
  }
  const S_={};
  /* ---------- the Toy Maker's ---------- */
  {
  const T=n=>n+'@toy';
  const lawn=(c=0x6a9a40)=>{road(0x8a7a50,.22);for(let i=0;i<34;i++){const p=free(.14,.08);if(p)tuft(p[0],p[1],pick([0x7ab048,0x8ac050,c]),.8)}};
  const rim=()=>{for(const [x,z] of[[-.74,-.74],[-.45,-.8],[.45,-.8],[.74,-.74]])oak(x,z,R(.45,.6),pick([0x3e7a34,0x4a8a3a]))};
  const stream=()=>water(0,.76,1.84,.32,0x2a7ab0);
  const bloom=(cols,n)=>{for(let i=0;i<n;i++){const p=free(.15,.1);if(p)flower(p[0],p[1],pick(cols))}};
  const dirt=()=>{caveFloor(0x6a4e34);rockWall(0x7a5a3a,.34);for(let i=0;i<14;i++)S('cyl',0x8a6a44,R(-.85,.85),R(.2,.32),-.86+R(0,.08),.012,R(.1,.22),.012,R(-.5,.5),0,R(-.5,.5));paws(6,0x3a2a1c,1.2)};
  const mouse=(x,z,s=1)=>{rat(x,z,0x9a8a80,1.6*s);for(const e of[-.03,.03])S('ball',0xe0a8a0,x+e,.11*s,z,.045*s,.05*s,.012)};
  const giant=(c=0xb89060)=>{floorBoards(c,c-0x0c0a08);walls(0xe0d4b8,.66,DWOOD)};
  const legs=(x,z,w,d,h,col=DWOOD)=>{for(const a of[-1,1])for(const b of[-1,1])S('box',col,x+a*w/2,h/2,z+b*d/2,.08,h,.08)};
  const bigTable=(x,z,w,d,h)=>{legs(x,z,w-.1,d-.1,h);S('box',WOOD,x,h+.03,z,w,.06,d)};
  const toyBlock=(x,z,c,s=.14)=>{S('box',c,x,s/2,z,s,s,s,0,R(-.5,.5),0);S('box',WHITE,x,s+.004,z,s*.5,.008,s*.14)};
  const doll=(x,z,c,hat)=>person(x,z,c,{s:.75,skin:0xf4d8c0,hat,hair:0xd07030});
  const soldier=(x,z)=>person(x,z,0x2850a0,{s:.7,hat:0x202028,spear:true,belt:WHITE});
  const mario=(x,z)=>{doll(x,z,0x9a3a8a);S('box',DWOOD,x,.34,z,.18,.015,.02);for(const e of[-.08,.08])S('cyl',0xd0d0d0,x+e,.26,z,.004,.17,.004)};
  const jester=(x,z)=>{doll(x,z,0xd03050,0x30a050);Gl('ball',0xffd040,x+.05,.27,z,.025,.025,.025)};
  const puppet=(x,z)=>{S('cone',pick([0xd08030,0x3080d0]),x,.07,z,.13,.14,.13);S('ball',0xf4d8c0,x,.18,z,.1,.1,.1);for(const e of[-.09,.09])S('ball',0xf4d8c0,x+e,.12,z,.045,.045,.045)};
  const mime=(x,z)=>person(x,z,0x181418,{s:.75,skin:0xf4f4f4,hat:0x101010,belt:WHITE});
  const bunny=(x,z)=>{for(let i=0;i<6;i++)S('ball',pick([0x9a9690,0x8a8680]),x+R(-.04,.04),.06+R(0,.05),z+R(-.04,.04),.1,.09,.1);for(const e of[-.03,.03]){S('ball',0x8a8680,x+e,.18,z,.028,.1,.02);Gl('ball',0xff2010,x+e,.1,z+.07,.02,.02,.02)}};
  const shelfPlank=(o={})=>{S('box',0x20181a,0,.004,0,1.82,.006,1.82);const c=o.plaster?0xd8d0c0:o.polish?0xc08040:o.old?0x6a5844:0x9a6e40;
    road(c,.62);S('box',c-0x181818,0,.02,0,.66,.008,.66);for(const d of exits){const [x,z]=DIR[d];for(const e of[-.33,.33])S('box',c-0x282828,x/2+(z?e:0),.03,z/2+(x?e:0),x?.9:.035,.03,z?.9:.035)}
    for(let i=0;i<30;i++)S('ball',0xb8b0a8,R(-.25,.25),.028,R(-.25,.25),.018,.003,.018)};
  const window_=(shade=false)=>{panel('e',0,.34,.7,.44,0x80b0e0,P=>{P(0x50a060,0,-.14,.66,.14);P(0x4a80c0,0,-.11,.3,.07,.016);P(WHITE,.02,.02,.14,.1,.02);P(WHITE,.09,.09,.05,.08,.02);P(GOLD,.11,.16,.012,.08,.022,-.3);for(const u of[-.24,0,.24])P(0x282830,u,0,.012,.44,.024);P(0x282830,0,.07,.7,.012,.024)});if(shade)fog('#3a2040',.3,2,.3)};
  const pipe=(o={})=>{S('box',0x120c0c,0,.004,0,1.82,.006,1.82);const c=o.c||0x9a5038,w=.5;road(c,w);S('box',c,0,.012,0,w,.012,w);
    for(const d of exits){const [x,z]=DIR[d];for(const e of[-w/2,w/2])S('cyl',c-0x181008,x/2+(z?e:0),.09,z/2+(x?e:0),.1,.9,.1,z?H:0,0,x?H:0);for(const t of[.35,.75]){S('ring',0x5a2c20,x*t,.1,z*t,w*1.05,w*.7,.5,0,x?H:0,0)}}
    for(const d of['n','s','e','w'])if(!has(d)){const side=d==='e'||d==='w',sg=d==='n'||d==='w'?-1:1;S('cyl',c-0x181008,side?sg*w/2:0,.09,side?0:sg*w/2,.1,w+.1,.1,side?H:0,0,side?0:H)}
    for(let i=0;i<24;i++)S('ball',0x8a7a70,R(-.2,.2),.022,R(-.2,.2),.02,.004,.02);
    if(has('d')){S('disc',0x050303,-.12,.025,.12,.24,.004,.24);S('ring',0x5a2c20,-.12,.03,.12,.28,.28,.6,H,0,0)}
    if(has('u')){S('cyl',c,.12,.35,-.12,.2,.55,.2);S('ring',0x5a2c20,.12,.63,-.12,.22,.22,.6,H,0,0)}};
  const vent=(face)=>panel(face,0,.2,.34,.24,0x6a6a72,P=>{for(let y=-.09;y<.1;y+=.045)P(0x101014,0,y,.3,.018,.018)});
  const riverRoom=(rapid=0)=>{river(false,false);raft();for(const d of['n','s'])if(!has(d)){const z=d==='n'?-.8:.8;for(let x=-.8;x<=.8;x+=.2)rock(x,z,d==='s'?R(.12,.18):R(.2,.32),0x6a6660)}
    for(let i=0;i<rapid;i++){const x=R(-.75,.75),z=R(-.6,.6);if(Math.hypot(x,z-.15)<.3)continue;rock(x,z,R(.07,.14),0x55524e);W('ball',0xe8f8ff,x,.04,z+.03,.16,.03,.1)}};
  const sprites=(n,c)=>{for(let i=0;i<n;i++){const p=free(.2,.2)||[R(-.5,.5),R(-.5,.5)],y=R(.2,.4);Gl('ball',c,p[0],y,p[1],.04,.06,.04);for(const e of[-.04,.04])Gl('ball',0xffffff,p[0]+e,y+.02,p[1]-.01,.05,.025,.006);flames.push([p[0],TOP+y,p[1],c])}};
  const painted=(g,leaf)=>{S('box',g,0,.008,0,1.82,.012,1.82);road(g-0x101010,.22);for(let i=0;i<26;i++){const p=free(.14,.08);if(p)tuft(p[0],p[1],g,1)}for(const [x,z] of[[-.7,-.7],[.05,-.78],[.7,-.66]]){S('cyl',leaf-0x101010,x,.14,z,.05,.28,.05);S('ball',leaf,x,.38,z,.3,.26,.3)}};
  Object.assign(S_,{
    [T('path1')]:()=>{trail(.26,0x6a5838);dense(14);grass(8)},[T('path2')]:()=>{trail(.26,0x6a5838);dense(10);oak(-.5,.3,.75);oak(.52,-.35,.8);house(.6,.62,.28,0x9a8a6a,0x7a3a2a)},
    [T('yard1')]:()=>{lawn();rim();sticks(-.55,.45,1)},[T('yard2')]:()=>{lawn();rim();for(const x of[-.7,.7])pine(x,-.35,.9);stream()},
    [T('yard3')]:()=>{lawn();rim();for(const [x,z] of[[-.55,-.5],[-.66,-.2],[-.3,-.62]]){bush(x,z,.2,0x4a8a3a);for(let i=0;i<10;i++)S('ball',pick([0xfff0a0,WHITE]),x+R(-.15,.15),R(.08,.2),z+R(-.12,.12),.028,.022,.028)}stream()},
    [T('yard4')]:()=>{lawn();house(0,-.55,.82,0xb8a888,0x6a3a2a,{h:.34});for(const [e,c] of[[-.25,0xd04060],[.25,0x40a0e0]])Gl('box',c,e,.2,-.255,.1,.1,.008);S('cyl',STONE,-.5,.07,.3,.07,.14,.07);S('disc',STONE,-.5,.15,.3,.26,.035,.26);W('disc',0x4aa0d0,-.5,.17,.3,.21,.012,.21);bird(-.44,.2,.3,0x3060a0);bloom([0xf0e070,0xe870a0],10);sign(.5,.35)},
    [T('yard5')]:()=>{lawn();rim();for(let i=0;i<34;i++){const p=free(.16,.1);if(p){const h=R(.15,.3);S('cyl',0x4a7a30,p[0],h/2,p[1],.012,h,.012);S('disc',0xf8c820,p[0],h,p[1],.085,.014,.085);S('ball',0x5a3a18,p[0],h+.012,p[1],.038,.016,.038)}}},
    [T('yard6')]:()=>{lawn();rim();bloom([0xf0e040,0xe03030,0x4060e0,0xa040c0,0xf08020],70);stream()},
    [T('yard7')]:()=>{lawn(0x4a8a3a);rim();for(const [x,z] of[[-.6,.3],[-.4,.4],[.5,.35],[.66,.2],[-.65,-.3]]){bush(x,z,.14,0x4a8a3a);for(let i=0;i<6;i++)S('ball',pick([0xf0a0d0,WHITE]),x+R(-.09,.09),.11,z+R(-.09,.09),.022,.018,.022)}scatter(40,(x,z)=>S('disc',0x6ab050,x,.02,z,.04,.006,.04),.12,.05);stream()},
    [T('yard8')]:()=>{lawn();for(const x of[-.72,-.5,-.28,.28,.5,.72]){S('box',0x5a3a22,x,.02,-.15,.14,.025,1.0);for(let z=-.6;z<.35;z+=.15)S('ball',pick([0x4a8a34,0x6a9a3a,0x3a7a44]),x,.06,z,.09,.08,.09)}stream();rim()},
    [T('exit2')]:()=>S_[T('yard8')](),[T('exit3')]:()=>S_[T('yard8')](),
    [T('yard9')]:()=>{lawn();rim();for(let i=0;i<26;i++){const p=free(.15,.1);if(p){S('cyl',0x6a9a40,p[0],.06,p[1],.008,.12,.008);S('ball',R()<.5?WHITE:0xf0d820,p[0],.13,p[1],.06,.055,.06)}}for(let i=0;i<30;i++)S('ball',WHITE,R(-.8,.8),R(.2,.6),R(-.8,.6),.012,.012,.012);rock(.4,.45,.08,0x6a6a72);stream()},
    [T('mouse1')]:()=>{dirt()},[T('mouse2')]:()=>{dirt();for(let i=0;i<30;i++)Gl('ball',0x60ffa0,R(-.86,.86),R(.03,.22),R()<.5?-.8:R(-.8,.8)<0?-.82:-.76,.03,.02,.03);moss(12);paws(8,0x2a1a10,2.2)},
    [T('mouse3')]:()=>{dirt();for(let i=0;i<60;i++)S('box',pick([PAPER,WHITE,0xd8c8a0,0xc04040]),-.45+R(-.28,.28),.025+R(0,.03),.1+R(-.4,.4),.1,.006,.018,R(-.3,.3),R(0,3),0);S('ring',0xd8c8a0,.5,.04,-.4,.3,.3,1,H,0,0)},
    [T('mouse4')]:()=>{caveFloor(0x6a5a4a);for(const e of[-.6,.6])for(let z=-.8;z<=.8;z+=.16)for(let y=.04;y<.3;y+=.08)S('box',pick([STONE,0x8a847c,DSTONE]),e+R(-.02,.02),y,z,.14,.07,.14);stairs(0,-.1,true,0x8a7a6a);Gl('disc',0xfff0c0,.0,.66,-.4,.34,.008,.34);flames.push([0,TOP+.6,-.3,0xffe8b0])},
    [T('enter1')]:()=>{S('box',0x3a2c1c,0,.008,0,1.82,.012,1.82);for(let i=0;i<5;i++)S('ring',0x6a4e34-i*0x0c0a06,0,.04+i*.012,0,1.5-i*.27,1.5-i*.27,.8,H,0,0);S('disc',0x050302,0,.03,0,.4,.006,.4);person(.05,0,0x5a6a9a,{s:.6})},
    [T('house1')]:()=>{giant(0xa8845c);for(const y of[.36,.6])S('box',WOOD,0,y,-.76,1.7,.035,.2);for(let i=0;i<9;i++){const x=-.7+i*.17;S('cyl',pick([0xd05030,0xe0a040,0x60a050,0x4080c0]),x,.46,-.76,.13,.16,.13);S('ball',pick([0xc08040,0xf0d080]),x,.68,-.76,.13,.12,.12)}S('ball',0xe8dcc0,-.55,.2,-.1,.42,.42,.34);S('cone',0xe8dcc0,-.55,.43,-.1,.18,.12,.16);S('box',RED,-.55,.22,.075,.18,.1,.008)},
    [T('house2')]:()=>{tiles(0xc8b090,0xa89478,4);walls(0xe0d4b8,.66);S('box',IRON,-.7,.22,-.45,.34,.44,.4);Gl('box',0xff7020,-.52,.18,-.45,.01,.16,.22);flames.push([-.5,TOP+.2,-.45,0xff7020]);S('box',WOOD,-.7,.16,.15,.34,.32,.4);W('box',0x4aa0d0,-.7,.33,.15,.24,.012,.3);S('cyl',IRON,.6,.12,-.5,.34,.22,.34);bigTable(.45,.25,.5,.4,.4);S('ball',0x8a8680,.2,.05,.35,.13,.09,.1);S('cyl',GOLD,.2,.12,.35,.02,.06,.02);S('ball',0x8a8680,.27,.06,.35,.05,.05,.05)},
    [T('house3')]:()=>{giant();carpet(0x8a2838,.7);for(const x of[-.66,.66])for(const z of[-.66,.66]){S('cyl',DWOOD,x,.34,z,.07,.68,.07);lantern(x,.6,z,0xffc060)}},
    [T('house4')]:()=>{giant();for(const x of[-.55,.55]){legs(x,.2,.24,.24,.3);S('box',0x8a3a34,x,.33,.2,.34,.06,.34);S('box',0x8a3a34,x+(x<0?-.14:.14),.55,.2,.06,.4,.34)}bigTable(0,-.55,.9,.34,.5);painting('n',0,'land',.5,.5);vent('n');mouse(.3,-.55,1.1)},
    [T('house5')]:()=>{giant();legs(-.45,-.25,.5,.9,.4);S('box',DWOOD,-.45,.44,-.25,.66,.08,1.1);S('box',0x3a6a9a,-.45,.52,-.2,.6,.1,.98);S('ball',WHITE,-.45,.6,-.68,.44,.14,.24);legs(.55,.45,.26,.26,.34);S('box',DWOOD,.55,.4,.45,.4,.14,.4);S('box',0x1c120c,.55,.4,.24,.16,.1,.01)},
    [T('house6')]:()=>{giant(0xc0a070);for(let i=0;i<70;i++)S('ball',pick([0xd8b880,0xe8cca0,0xd03030,0x3060d0,0x30a040,0xf0c020]),R(-.8,.8),.022,R(-.8,.8),.03,.006,.03);bigTable(.55,-.1,.4,1.0,.46);toyBlock(.55,-.4,0x3070c0);S('box',0xd03030,.55,.56,-.4,.1,.1,.1);soldier(.55,.62);person(-.45,-.4,0x6a5030,{s:2.1,hair:0xc0c0c0,belt:0x8a3a20});mouse(.0,.55,1.3);S('ball',0xd88030,.02,.09,.55,.24,.16,.18)},
    [T('house7')]:()=>{giant(0x8a6a44);S('cyl',DWOOD,0,.62,-.62,.035,1.6,.035,0,0,H);for(let i=0;i<8;i++){const x=-.7+i*.2;S('taper',pick([0x8a6a4a,0x5a6a4a,0x6a5a7a,0x9a8a6a,0x7a4a3a]),x,.38,-.62,.17,.46,.08);S('ring',IRON,x,.64,-.62,.05,.05,.5)}for(const x of[-.55,.55])S('ball',0x3a2418,x,.06,.3,.2,.12,.32)},
    [T('house8')]:()=>{floorBoards(0x241a18,0x1c1412);walls(0x181210,.5,0x0e0a08);for(let i=0;i<7;i++)for(const e of[-1,1])S('box',0xc0a060,e*.6,.025,-.7+i*.22,.1,.004,.1,0,H/2,0);S('ball',0xb8b0a8,.3,.03,.3,.05,.02,.05)},
    [T('house9')]:()=>{giant(0x9a7448);for(const y of[.16,.34,.52])for(const z of[-.76])S('box',WOOD,0,y,z,1.74,.028,.18);for(const y of[.16,.34])for(const x of[-.76,.76])S('box',WOOD,x,y,-.1,.18,.028,1.0);for(let i=0;i<8;i++){const x=-.7+i*.2;toyBlock(x,-.76,pick([RED,0x3060d0,GOLD,0x30a060]),.09);S('ball',pick([RED,0x3060d0,WHITE]),x,.4,-.76,.09,.09,.09)}puppet(-.45,.1);soldier(.45,.2);stairs(.45,-.3,true)},
    [T('shelf1')]:()=>{shelfPlank();paws(12,0x5a4a3a,.8);puppet(-.1,.1);puppet(.14,-.14)},[T('shelf2')]:()=>{shelfPlank();mario(-.1,.05);mario(.14,-.1)},[T('shelf3')]:()=>{shelfPlank({plaster:true});jester(-.14,.08);jester(.12,.14);mario(.05,-.15)},
    [T('shelf4')]:()=>{shelfPlank();soldier(-.15,.05);soldier(.1,.12);mario(.08,-.16)},[T('shelf5')]:()=>{shelfPlank();mime(-.2,.02);puppet(.2,-.02)},[T('shelf6')]:()=>{shelfPlank({old:true});mario(-.2,0);mario(.22,.04);cracks(5)},
    [T('shelf7')]:()=>{shelfPlank({plaster:true});jester(-.2,0);jester(.2,0)},[T('shelf8')]:()=>{shelfPlank({old:true});soldier(-.24,0);jester(.05,.05);jester(.26,-.03)},
    [T('shelf9')]:()=>{shelfPlank({polish:true});mime(-.14,-.05);mime(.12,.08);rat(.0,.18,0x8a8680,1)},[T('shelf10')]:()=>{shelfPlank({old:true});window_();jester(-.15,.05);mario(.1,-.1);mario(.16,.14)},
    [T('shelf11')]:()=>{shelfPlank({plaster:true});window_(true);soldier(-.1,0);jester(.12,.1)},[T('shelf12')]:()=>{shelfPlank({polish:true});soldier(-.2,-.05);soldier(0,.08);soldier(.2,-.05);Gl('box',0xfff0d0,0,.033,0,.3,.002,.04)},
    [T('heating1')]:()=>{pipe();vent('w')},[T('heating2')]:()=>pipe(),[T('heating3')]:()=>pipe(),
    [T('heating4')]:()=>{pipe();for(let i=0;i<22;i++)S('cyl',pick([0x7a5a34,0x5a7a30]),R(-.7,.7),R(.18,.4),R(-.2,.2),.012,R(.2,.4),.012,R(-.5,.5),0,R(-.5,.5));bunny(.2,0)},
    [T('heating5')]:()=>{pipe();vent('n');S('box',0xd8c080,0,.03,.5,.2,.004,.2)},[T('heating6')]:()=>{pipe();scatter(30,(x,z)=>S('ball',0xa89c90,x,.022,z*.25,.06,.014,.06),.0,0)},[T('heating7')]:()=>{pipe();bunny(-.2,-.05);bunny(.22,.1)},
    [T('heating8')]:()=>{pipe();Gl('box',0xfff0c0,0,.02,.82,.34,.004,.12)},[T('heating9')]:()=>{pipe();vent('w')},[T('heating10')]:()=>{pipe();for(let i=0;i<26;i++)S('ball',0xc0b4a8,R(-.5,.7),R(.05,.4),R(-.2,.2),.012,.012,.012)},
    [T('heating11')]:()=>{pipe();bunny(.1,.05)},[T('heating12')]:()=>{pipe({c:0x8a4430});S('ring',0x5a2c20,0,.05,0,.56,.56,1.2,H,0,0)},[T('heating13')]:()=>{pipe({c:0x7a3c2c});Gl('disc',0x802810,-.12,.029,.12,.18,.003,.18);bunny(.15,-.1)},
    [T('heating14')]:()=>pipe(),[T('heating15')]:()=>{pipe();vent('w')},[T('heating16')]:()=>{pipe();bunny(-.2,0);bunny(.2,.04);fog('#a09488',.2,2,.15)},[T('heating17')]:()=>pipe({c:0x8a5440}),[T('heating18')]:()=>pipe(),
    [T('heating19')]:()=>{pipe();vent('n');S('disc',0x050302,0,.2,-.83,.17,.01,.17,H,0,0);bunny(-.22,.0);bunny(0,.15);bunny(.22,0)},
    [T('furnace')]:()=>{caveFloor(0x2a2422);rockWall(0x3a302c,.6);scatter(40,(x,z)=>S('ball',pick([0x6a6460,0x8a847e,0x3a3432]),x,.025,z,R(.06,.16),.028,R(.06,.16)),.02,0);S('cyl',0x9a5038,0,.62,-.3,.34,.5,.34);S('box',IRON,0,.16,.84,.5,.3,.05);for(let i=0;i<6;i++)Gl('ball',0xc04010,R(-.5,.5),.03,R(-.5,.5),.04,.02,.04)},
    [T('basement1')]:()=>{tiles(0x7a7268,0x6a6258,3);walls(0x8a7a68,.6,DSTONE);for(let z=-.6;z<.5;z+=.2){S('cyl',pick([RED,0x3060d0,GOLD,0x30a050,WHITE]),-.72,.1,z,.15,.2,.15);S('disc',0xc0c4c8,-.72,.205,z,.155,.012,.155)}weaponsWall();S('box',IRON,.55,.22,-.66,.44,.44,.34);Gl('box',0xff6010,.55,.16,-.485,.2,.1,.01)},
    [T('basement2')]:()=>{caveFloor(0x6a5440);rockWall(0x9a9080,.55);S('disc',0x050302,0,.1,.82,.26,.02,.26,H,0,0);scatter(16,(x,z)=>{R()<.5?toyBlock(x,z,pick([RED,0x3060d0,GOLD]),.06):S('ball',pick([0xf4d8c0,0x3060d0,WHITE]),x,.03,z,.06,.06,.06)},.1,.3);mario(-.25,-.2)},
    [T('exit1')]:()=>{dirt();Gl('disc',0xfff4c0,0,.13,.8,.14,.01,.14,H,0,0);flames.push([0,TOP+.15,.7,0xfff0b0])},
    [T('attic1')]:()=>{giant(0x7a5c40);for(const [x,z,w,h] of[[-.55,-.55,.42,.3],[.5,-.6,.36,.44],[.6,.35,.34,.22]]){S('box',0xd8d4c8,x,h/2,z,w,h,w*.8);S('ball',0xd8d4c8,x,h,z,w*1.05,h*.4,w*.85)}puppet(-.35,.3);puppet(-.1,.4);puppet(.12,.25);for(let i=0;i<8;i++)toyBlock(R(-.6,.3),R(-.1,.5),pick([RED,0x3060d0,GOLD]),.06);fog('#a8988a',.14,2,.4)},
    [T('attic2')]:()=>{giant(0x6a5038);S('box',0x7a3a4a,-.58,.14,-.1,.3,.28,.8);S('box',0x7a3a4a,-.72,.3,-.1,.1,.34,.8);bigTable(.15,-.6,.66,.3,.32);chest(.62,.3,0x8a5a2a);mime(-.1,.15);mime(.15,.3);mime(.3,0)},
    [T('river1')]:()=>{riverRoom(0);for(const x of[-.75,-.55])trunk(x,-.72,.14,0x4a3a2a,.5);for(const x of[-.7,-.5])bush(x,-.7,.2,0x2e5a26)},[T('river2')]:()=>riverRoom(2),[T('river3')]:()=>riverRoom(5),[T('river4')]:()=>riverRoom(12),
    [T('river5')]:()=>{riverRoom(18);fog('#e0f4ff',.3,3,.1)},[T('river6')]:()=>{riverRoom(0);for(const x of[-.6,.6])bush(x,-.66,.16,0x8a3a9a)},
    [T('sprite1')]:()=>{lawn(0x50b840);for(let i=0;i<30;i++){const p=free(.14,.08);if(p)S('box',0xe02838,p[0],.05,p[1],.006,.09,.012,R(-.3,.3),R(0,3),R(-.3,.3))}water(-.68,.1,.46,.5,0x2a7ab0);for(const x of[-.5,.5])oak(x,-.72,.5,0x4060c0);sprites(1,0xffd0ff)},
    [T('sprite2')]:()=>{painted(0x3060c0,0x4080e0);sprites(3,0x80c0ff)},[T('sprite3')]:()=>{painted(0x5a8a3a,0xc02830);scatter(18,(x,z)=>S('ball',0xd02030,x,.02,z,R(.08,.2),.012,R(.08,.2)),.02,0)},
    [T('sprite4')]:()=>{painted(0xd87020,0xf09030);sprites(2,0xffc040)},
    'rn_6017@haon_dor':()=>{trail();dense(12);sign(.3,-.4)},'lightriver@haon_dor':()=>{river(false);raft();for(const x of[-.7,.66])oak(x,-.74,.5,0x70aa4c)},
  });
  }

  /* ---------- the Hall of Heroes ---------- */
  {
  const hall=(c=0xf0ece0)=>{floorBoards(0x8a5c34,0x7a4e28);walls(c,.56,MAHOG)};
  const lamps=()=>{for(const x of[-.66,.66])for(const z of[-.55,.45])lantern(x,.5,z,0xffa040)};
  const sam=(x,z,c)=>person(x,z,c||pick([0x2a3a6a,0x6a2a2a,0x2a5a3a]),{belt:WHITE,sword:true});
  Object.assign(S_,{
    'clan_guard@clan_bus':()=>{hall();carpet(RED,.36);lamps();for(const x of[-.55,.55])for(const z of[-.6,-.3,.45]){S('box',DSTONE,x,.05,z,.16,.1,.16);person(x,z,STONE,{skin:STONE,hair:DSTONE,spear:true,s:1.15})}},
    'clan_enter@clan_bus':()=>{hall();lamps();board(.45);S('cyl',STONE,0,.06,0,.34,.12,.34);W('disc',0x4aa8d8,0,.125,0,.27,.012,.27);S('cyl',STONE,0,.18,0,.06,.2,.06);Gl('ball',0xa0e0ff,0,.3,0,.07,.05,.07);for(const [x,z] of[[-.45,-.35],[-.5,.3],[.5,.25]])sam(x,z);for(let i=0;i<5;i++)S('ball',0x3a8a3a,-.45+R(-.06,.06),.5,-.84,.07,.04,.03);S('ball',WHITE,-.45,.46,-.83,.02,.02,.02)},
    'clan_fount@clan_bus':()=>{hall();weaponsWall();rack(-.72,.1,.6,'w');rack(.72,.1,.6,'e');mats(4);sam(-.25,.0);sam(.25,.0);S('ring',0x6a6478,.0,.3,-.5,.4,.4,1.6);Gl('disc',0xa060ff,0,.3,-.5,.32,.012,.32,H,0,0);flames.push([0,TOP+.3,-.45,0xa060ff])},
    'busshop@clan_bus':()=>{hall();lamps();counter(0,-.45,.8);shelf(0,-.76,.9);person(0,-.62,0x6a2028,{belt:GOLD,sword:true,hair:0x101010});sam(-.45,.2);person(.45,.25,0x5a3a7a,{hat:0x3a2a5a});armor(.66,-.55)},
    'htown@clan_bus':()=>{tiles(WHITE,0xe0dcd4);walls(GOLD,.56,0xb08020);S('box',0x0c0a10,0,.34,-.2,.16,.68,.16);gold(-.55,-.5,26,.2);gold(.55,-.45,26,.2);for(const [x,z] of[[-.62,.1],[.62,.15],[-.4,-.66]])sack(x,z,0xd8b040);chest(.35,.35);lamps()},
    'clan_secret@clan_bus':()=>{floorBoards(0x6a4428,0x5c3a22);walls(0x3a2a24,.54,MAHOG);for(const [x,z] of[[-.45,-.25],[0,-.4],[.45,-.25],[-.25,.3],[.3,.3]]){S('box',0xc8b060,x,.022,z,.26,.012,.2);person(x,z,pick([0x2a2a3a,WHITE,0x3a2a2a]),{s:.8})}for(const [x,z] of[[-.72,-.72],[.72,-.72],[-.72,.6],[.72,.6]]){S('cyl',PAPER,x,.06,z,.03,.12,.03);Gl('cone',0xffc050,x,.14,z,.03,.06,.03);flames.push([x,TOP+.16,z,0xffb040])}banner('n',-.4,0x701818,GOLD);banner('n',.4,0x183860,GOLD);fog('#b0a098',.16,3,.2)},
    'rn_6006@haon_dor':()=>{trail();dense(12)},
  });
  }









  /* ---------- Warntz ---------- */
  if(zone==='warntz'){
    const d=r.desc.toLowerCase(), said=w=>d.includes(w), n=+(id.match(/\d+$/)||[0])[0], mobs=r.mobs||[];
    const bare=['n','s','e','w'].filter(k=>!has(k));
    // run f along every side that has no way through; along is -0.8..0.8, south is kept low
    const sides=(f,step=.27,which=bare)=>{for(const k of which){const [x,z]=DIR[k];for(let u=-.74;u<=.75;u+=step)f(x?x*.84:u,z?z*.84:u,k)}};
    const owlbear=(x,z,cub,fem)=>{const s=cub?.62:fem?1.05:1.15,c=fem?0x7a5232:0x6a4428;S('ball',c,x,.14*s,z,.22*s,.24*s,.18*s);S('ball',0x9a7448,x,.12*s,z+.07*s,.13*s,.16*s,.06*s);
      S('ball',c,x,.31*s,z+.02*s,.17*s,.15*s,.14*s);for(const e of[-1,1]){S('ball',0xd8c090,x+e*.04*s,.32*s,z+.085*s,.07*s,.07*s,.02*s);Gl('ball',0xffc020,x+e*.04*s,.32*s,z+.098*s,.03*s,.03*s,.012*s);S('box',0x100a06,x+e*.04*s,.32*s,z+.106*s,.011*s,.013*s,.005);
        S('cone',c,x+e*.065*s,.4*s,z,.035*s,.08*s,.035*s,0,0,-e*.45);S('cyl',c,x+e*.11*s,.13*s,z+.02*s,.055*s,.18*s,.055*s,0,0,e*.35);S('ball',c,x+e*.075*s,.03*s,z+.05*s,.08*s,.05*s,.1*s);for(let i=-1;i<=1;i++)S('cone',0xe0d8c0,x+e*.14*s+i*.012,.04*s,z+.04*s,.008,.03,.008,PI,0,0)}
      S('cone',0xe0a030,x,.29*s,z+.115*s,.03*s,.06*s,.03*s,PI*.8,0,0)};
    const griffon=(x,z,male,sc=1)=>{const s=sc*(male?1.08:.95),body=male?0xb08a48:0xc0a068;rock(x,z,.22*s,0x8a847c);const y=.14*s;
      S('ball',body,x,y+.1*s,z,.3*s,.15*s,.13*s);for(const a of[-.09,.08])for(const b of[-.045,.045])S('cyl',body,x+a*s,y+.02*s,z+b*s,.032*s,.14*s,.032*s);
      S('ball',WHITE,x+.13*s,y+.2*s,z,.11*s,.12*s,.1*s);S('ball',male?WHITE:0xd8c8a8,x+.17*s,y+.27*s,z,.095*s,.085*s,.085*s);S('cone',0xe0a830,x+.24*s,y+.255*s,z,.035*s,.075*s,.035*s,0,0,-H-.3);for(const b of[-.04,.04])S('ball',0x141008,x+.19*s,y+.29*s,z+b*s,.016,.016,.008);
      for(const e of[-1,1]){S('box',male?0x6a4a28:0x8a6a40,x-.02*s,y+.23*s,z+e*.13*s,.14*s,.012,.2*s,e*-.55,0,.15);for(let i=0;i<4;i++)S('box',male?0x3a2a18:0x6a4a28,x-.09*s+i*.045*s,y+(.28-i*.004)*s,z+e*.23*s,.035*s,.01,.12*s,e*-.6,0,.1)}
      for(let i=0;i<5;i++)S('ball',body,x-(.15+i*.035)*s,y+(.1+i*i*.007)*s,z,.04*s,.035*s,.035*s);S('ball',0x4a3418,x-.31*s,y+.23*s,z,.06*s,.05*s,.05*s)};
    const storm=(x,z,y=.45)=>{for(let i=0;i<9;i++)S('ball',pick([0x4a4a5a,0x3a3a48,0x62627a]),x+R(-.14,.14),y+R(-.05,.07),z+R(-.09,.09),R(.12,.2),R(.08,.13),R(.1,.17));
      for(const e of[-.07,.08]){Gl('box',0xffe860,x+e,y-.12,z,.018,.13,.012,0,0,.5);Gl('box',0xffe860,x+e+.015,y-.22,z,.014,.11,.012,0,0,-.45)}fog('#8890c0',.14,1,.4);flames.push([x,TOP+y,z,0xb0b8ff])};
    const oldman=(x,z,robe)=>{person(x,z,robe,{s:.92,hair:0xe8e8e0});S('ball',0xe8e8e0,x,.215,z+.03,.055,.08,.035);S('cyl',DWOOD,x+.11,.14,z+.02,.016,.28,.016,0,0,-.1);S('ball',0x5a4a30,x-.08,.12,z-.04,.09,.1,.07)};
    const inhabit=()=>{const sp=[[-.4,.28],[.42,.3],[.4,-.34],[-.42,-.32],[.02,-.46],[0,.46]];let i=0;
      for(const s of mobs){const a=s.toLowerCase(),k=+((s.match(/^\[x(\d+)\]/)||[0,1])[1]);for(let j=0;j<k;j++){const [x,z]=sp[i++%6];
        if(a.includes('owl bear'))owlbear(x,z,a.includes('immature'),!a.includes('looking for his'));
        else if(a.includes('griffon'))griffon(x*.9,z*.9,/\bmale/.test(a)&&!a.includes('female'),.95);
        else if(a.includes('storm cloud'))storm(x*.8,z*.8,.36+j*.1);
        else if(a.includes('walker'))oldman(x,z,0x5a6a3a);else if(a.includes('larry'))oldman(x,z,0x6a4a5a);
        else if(a.includes('grave digger')){person(x,z,0x3a342c,{s:.95,hat:0x2a2420});S('cyl',WOOD,x+.12,.17,z,.016,.34,.016,0,0,.25);S('box',0x8a8e94,x+.165,.02,z,.06,.08,.02,0,0,.25);for(const e of[-.14,.1]){S('dome',0x4a3420,x+e,.01,z+.16,.2,.07,.13);S('box',0x8a847a,x+e,.07,z+.08,.06,.1,.02)}}
        else if(a.includes('thief')){person(x,z,0x26301e,{s:.92,hat:0x1c2416});S('box',0x14180e,x,.265,z+.04,.06,.025,.006);S('box',0xd0d4d8,x-.09,.12,z+.05,.012,.09,.008,0,0,-.9);sack(x+.12,z+.04,0x6a5a3a)}
        else owlbear(x,z,true,true)}}
      for(const s of r.items||[])if(/owl bear/i.test(s))owlbear(-.2,.52,true,true)};
    /* --- the forest --- */
    const bigTrees=(h=.95,c)=>sides((x,z,k)=>{trunk(x+R(-.05,.05),z+R(-.05,.05),R(.13,.2),c??pick([0x4a4038,0x3e342c,0x54483c]),R(.8,1.1)*h);if(k!=='s'&&R()<.6)pine(x*1.02,z*1.02,R(.35,.6),0x183822)},.23);
    const floorF=(c=0x2c3a1e)=>{S('box',c,0,.006,0,1.82,.01,1.82);for(let i=0;i<34;i++)S('ball',pick([0x3a4a22,0x4a3a22,0x26341a,0x5a4a2a]),R(-.85,.85),.013,R(-.85,.85),R(.06,.16),.012,R(.06,.16))};
    const scars=(x,z)=>{for(let i=0;i<3;i++)S('box',0xc8a878,x+i*.022-.02,R(.18,.34),z+.1,.008,.13,.006,0,0,.35)};
    const bonesF=k=>bones(k);
    const fish=(x,y,z)=>{S('ball',0xc8d8e0,x,y,z,.09,.035,.03);S('cone',0xc8d8e0,x-.06,y,z,.035,.04,.01,0,0,-H)};
    const sign_=(k,c)=>{const [x,z]=DIR[k];Gl('box',c,x*.89,.2,z*.89,x?.01:.34,.3,z?.01:.34);flames.push([x*.7,TOP+.3,z*.7,c])};
    if(id.startsWith('for')&&n>=28){
      S('box',0x5a6a32,0,.006,0,1.82,.01,1.82);trail(.3,0x7a6a48);
      const hillsN=has('n')?bare.filter(k=>k!=='n'):bare;
      sides((x,z,k)=>{if(k==='n'||k==='w'){const h=R(.3,.5);S('dome',pick([0x7a7260,0x6a6450,0x858070]),x*1.03,0,z*1.03,.36,h,.3,0,R(0,3),0);rock(x*.9,z*.9,R(.07,.12))}else bush(x,z,R(.08,.14),0x4a6a30)},.3,hillsN);
      stones(n===28?34:14,.03,.09);grass(n===30?34:16);scatter(n===28?7:4,(x,z)=>bush(x,z,R(.07,.13),pick([0x4a6a30,0x5a7234])),.22,.3);
      if(n===31){for(const x of[-.66,-.2,.3,.72]){S('cone',0x6a6670,x,.3,-.93,.5,.62,.2);S('cone',WHITE,x,.53,-.93,.17,.2,.09)}trail(.28,0x8a7050)}
      if(n!==30&&n!==31)for(const x of[-.55,.6])oak(x,x>0?.45:-.5,.34,0x4a7034);
      inhabit();return}
    if(id.startsWith('for')){
      const dark=said('darkest')||said('heart of the forest')||said('use your light')||said('rather dark')||said('middle of the forest');
      floorF(dark?0x1c2816:0x2c3a1e);trail(.24,0x4a3c26);
      if(n===26){S('box',0x8a7250,0,.02,0,1.82,.006,1.82);cracks(9);for(let i=0;i<60;i++)S('ball',pick([0x9a8260,0x7a6444]),R(-.8,.8),.024,R(-.8,.8),R(.02,.06),.008,R(.02,.06));
        for(let i=0;i<46;i++)S('ball',pick([0x162a18,0x1c341e]),R(-.9,.9),R(.82,.98),R(-.95,-.5),R(.18,.3),R(.08,.13),R(.18,.3))}
      bigTrees(dark?1.05:.92);
      if(n===10){for(let i=0;i<9;i++){const p=free(.25,.34);if(p){S('cyl',0x6a5a48,p[0],.09,p[1],.03,.18,.03);S('cone',pick([0x3a7050,0x4a8058]),p[0],.33,p[1],.15,p[1]>.3?.3:.46,.15)}}}
      else if(n!==26){const k=n===17?3:n===13?4:6;scatter(k,(x,z)=>{const h=R(.45,.8)*(z>.3?.45:1);R()<.5?pine(x,z,h,dark?0x122a18:0x1e4228):trunk(x,z,R(.08,.13),0x4a4038,h)},.25,.36);moss(9);weeds(n===17?16:7)}
      if(n===2){for(const x of[-.66,.66]){trunk(x,-.45,.17,0x54483c,.9);scars(x,-.45)}fog('#5a2020',.1,2,.15)}
      if(n===3){bonesF(20);for(const [x,z] of[[-.42,.3],[.4,-.28]]){S('ball',0x8a7a68,x,.04,z,.2,.07,.12);for(let i=0;i<4;i++)S('ring',0xe0d8c0,x-.06+i*.04,.06,z,.1,.09,.5,0,H,0)}}
      if(n===4)for(let i=0;i<4;i++)eyes(i<2?-.78:.78,R(.14,.34),R(-.7,.5),pick([0xffc020,0xff3018]));
      if(n===6){water(.12,0,.22,1.84,0x3a8ab0);for(let i=0;i<14;i++)rock(.12+(i%2?.16:-.16),R(-.8,.8),R(.035,.07));for(let i=0;i<26;i++)S('box',0x8a9a40,R(-.6,-.12),.022,R(-.55,.55),.07,.006,.02,0,R(0,3),0)}
      if(n===7){trunk(0,-.62,.22,0x3e342c,.9);bonesF(5)}
      if(n===8){fog('#7a9030',.3,3,.14);for(let i=0;i<8;i++)S('ball',0x4a5020,-.72+R(-.08,.1),.03,R(-.5,.5),R(.08,.16),.05,R(.08,.16));bonesF(9);for(let i=0;i<12;i++)S('ball',0x101008,R(-.8,-.55),R(.12,.34),R(-.3,.3),.012,.01,.012)}
      if(n===9){fog('#04080a',.42,3,.34);for(let i=0;i<4;i++)eyes(R(-.75,.75),R(.15,.4),R(-.78,-.55),0xff5020)}
      if(n===11){moss(20);for(let i=0;i<30;i++)S('ball',0x6a9a44,R(-.4,.4),.02,R(-.4,.4),.12,.012,.12);S('cyl',0x6a4a30,-.32,.07,-.3,.14,.46,.14,0,.4,H);for(let i=0;i<14;i++)flower(R(-.5,.5),R(-.55,.5),pick([0xf0e060,0xc8a0f0,0xf8f8f8]));flames.push([0,TOP+.5,0,0xd8e0a0])}
      if(n===12){fog('#40606a',.22,4,.22);for(let i=0;i<22;i++)Gl('ball',0x80b0c0,R(-.7,.7),R(.08,.5),R(-.7,.7),.007,.018,.007);for(const [x,z] of[[-.6,-.5],[.62,.3]]){S('ball',0x08080a,x,.14,z,.22,.2,.14);eyes(x,.19,z+.08)}}
      if(n===14||n===15){fog('#02060a',.3,3,.3);if(n===15){for(const [x,z] of[[-.2,-.3],[.3,.25]]){Gl('cyl',0x80906a,x,.4,z,.018,.8,.018,.15,0,.2)}}}
      if(n===16){sign_('e',0xb8a070);trail(.2,0x5a4a30)}
      if(n===21){trunk(-.6,0,.3,0x8a847a,.85);for(let i=0;i<7;i++){const a=i*.9;S('cyl',0x8a847a,-.6+Math.cos(a)*.16,.62+R(-.1,.12),Math.sin(a)*.16,.035,.34,.035,Math.sin(a)*1,0,-Math.cos(a)*1)}for(const e of[-.04,.04])S('ball',0x1a1410,-.6+e,.34,.15,.035,.05,.02);S('ball',0x1a1410,-.6,.24,.15,.06,.03,.02)}
      if(n===23){sign_('e',0xb89860);S('box',0x6a5438,.6,.016,0,.56,.008,.26)}
      if(n===25){sign_('n',0xc8b890);S('box',0x8a7050,0,.016,-.6,.3,.008,.56)}
      if(said('beasts')&&!mobs.length&&n!==11)for(let i=0;i<2;i++)eyes(R(-.7,.7),R(.14,.3),-.76,0xd8e860);
      inhabit();fog('#0c1a10',.16,2,.55);return}
    if(id==='warntz_ent'){floorF(0x4a5a2a);water(0,.5,1.82,.82,0x2a6e90);for(let i=0;i<14;i++)W('box',0x9ad0e8,R(-.8,.8),.032,R(.18,.86),R(.1,.22),.003,.012);
      S('box',0x8a7a54,0,.02,.02,1.82,.008,.22);for(let i=0;i<34;i++)rock(R(-.85,.85),R(.02,.14),R(.025,.055),pick([0x9a948a,0x6a645a]));trail(.3,0x7a6040);for(const x of[-.7,-.46,.46,.72])pine(x,-.66,R(.6,.9),0x16301e);for(const x of[-.62,.6])pine(x,-.34,R(.4,.6),0x1a3a22);
      for(const x of[-.66,-.58,.6,.68])S('cyl',0x6a8a3a,x,.08,.14,.008,.16,.008);fish(.4,.05,.6);fog('#0c1a10',.2,2,.45);return}
    /* --- the store under the forest --- */
    if(id==='store'){caveFloor(0x5a3e28);floorBoards(0x6a4a2e,0x5a3c24);rockWall(0x5a3a22,.62);
      for(const x of[-.7,-.24,.24,.7]){S('cyl',0x6a4a2c,x,.3,-.76,.09,.6,.09);S('disc',0xc8a070,x,.605,-.76,.085,.012,.085)}S('cyl',0x6a4a2c,0,.6,-.76,.085,1.6,.085,0,0,H);
      for(const x of[-.76,.76])for(const z of[-.3,.25]){S('cyl',0x6a4a2c,x,.24,z,.085,.48,.085)}
      S('ring',0x3a2414,.4,.82,.1,.34,.34,1.4,H,0,0);Gl('disc',0x9ab0c8,.4,.815,.1,.22,.006,.22);for(let i=0;i<3;i++)S('box',0x140c06,.3+i*.05,.86,.29,.012,.09,.006,0,0,.5);flames.push([.4,TOP+.7,.1,0xc0d8ff]);
      for(const e of[-.07,.07])S('cyl',WOOD,.4+e,.4,.02,.022,.86,.022,-.18,0,0);for(let i=0;i<8;i++)S('box',WOOD,.4,.05+i*.1,.09-i*.018,.14,.016,.025);
      shelf(-.46,-.62,.56,[0xc04030,0x6a9a4a,0xd8b060,0x8a6a9a]);counter(-.28,-.3,.64);person(-.28,-.48,0x7a5a30,{s:.95,hair:0x4a3018,belt:0x2a1a10});S('box',0xd8d0b0,-.28,.12,-.405,.09,.11,.008);
      lantern(.02,.3,-.66);barrel(-.66,.1);barrel(-.64,.34,.85);crate(.68,.4);crate(.68,.4,.11,.15);sack(.66,-.4);sack(.54,-.55,0xa89060);for(const x of[-.44,-.34])S('disc',GOLD,x,.215,-.3,.04,.008,.04);return}
    /* --- the High Court --- */
    if(id==='justice'){tiles(0xe8e4d8,0xc8c4bc,8);walls(0xd8d4ca,.66,0xb0aca0);
      for(const x of[-.6,.6])for(const z of[-.56,0,.52]){const h=z>.3?.3:.95;S('disc',0xc8c4b8,x,.03,z,.19,.06,.19);S('cyl',0xf0ece0,x,h/2,z,.13,h,.13);for(let a=0;a<6;a++)S('cyl',0xd0ccc0,x+Math.cos(a*1.05)*.064,h/2,z+Math.sin(a*1.05)*.064,.016,h-.06,.016);S('box',GOLD,x,h,z,.2,.04,.2);S('box',0xd8d4c8,x,h+.04,z,.23,.04,.23)}
      for(const u of[-.3,0,.3])panel('n',u,.36,.24,.4,0xd8d0b0,P=>{for(let i=0;i<9;i++)P(0x5a4a20,R(-.01,.01),.16-i*.04,R(.13,.19),.012,.02)});
      for(const u of[-.4,.4])panel('w',u,.34,.26,.36,0xd8d0b0,P=>{for(let i=0;i<8;i++)P(0x5a4a20,R(-.01,.01),.14-i*.04,R(.14,.21),.012,.02)});
      S('box',0xb8b4a8,0,.05,-.56,.8,.1,.4);S('box',MAHOG,0,.2,-.5,.46,.2,.14);S('box',GOLD,0,.31,-.5,.5,.025,.17);S('box',MAHOG,0,.36,-.7,.16,.44,.04);
      S('cyl',GOLD,0,.41,-.5,.014,.18,.014);S('box',GOLD,0,.5,-.5,.22,.014,.014);for(const e of[-.1,.1]){S('cyl',GOLD,e,.46,-.5,.006,.08,.006);S('disc',GOLD,e,.42,-.5,.08,.012,.08)}
      carpet(0x6a1a20,.32);for(const x of[-.3,.3])lantern(x,.6,-.74,0xffe0a0);return}
    /* --- the hills --- */
    const hillMound=(x,z,k,c)=>{const low=k==='s';const h=(low?R(.14,.2):R(.34,.55));S('dome',c??pick([0x7a7260,0x6a6450,0x857c66]),x*1.02,0,z*1.02,.4,h,.34,0,R(0,3),0);if(!low){rock(x*.86,z*.86,R(.07,.12));if(R()<.5)S('ball',0x5a6a38,x,h*.62,z,.1,.03,.08)}};
    const mount=(x,z,k,h0=.85)=>{const low=k==='s',h=low?R(.2,.3):R(h0*.7,h0*1.1);S('cone',pick([0x6a6670,0x5c5862,0x787480]),x*1.02,h/2,z*1.02,.46,h,.4,0,R(0,3),0);if(!low&&h>.6)S('cone',WHITE,x*1.02,h*.87,z*1.02,.13,h*.27,.115);rock(x*.82,z*.82,R(.08,.14),0x6a6670)};
    if(id.startsWith('hill')){
      S('box',n===7?0x4a7a30:0x8a806a,0,.006,0,1.82,.01,1.82);
      if(n===7){S('box',0x5a9038,0,.01,0,1.5,.008,1.2);trail(.28,0x8a7a58);grass(46);for(let i=0;i<60;i++)flower(R(-.75,.75),R(-.6,.6),pick([0xf0c030,0xe85a7a,0xf0f0f0,0x8a7ae8,0xff8040]));
        for(const [x,z] of[[-.5,-.45],[-.3,.5],[.2,-.5]])oak(x,z,z>0?.3:.5,0x4a8a38);for(let i=0;i<6;i++)bird(R(-.6,.6),R(.4,.7),R(-.6,.4),pick([0x3a3a50,0xd8d8e8]));
        sides((x,z,k)=>hillMound(x,z,k,0x6a8a48),.3);S('box',0xf4f2ea,.7,.2,-.45,.28,.4,.4);S('cone',0xd8d4c8,.7,.48,-.45,.4,.16,.52,0,0,0);for(const z of[-.6,-.5,-.4,-.3])S('cyl',0xfafaf4,.545,.19,z,.035,.36,.035);flames.push([0,TOP+.6,0,0xfff0b0])}
      else{trail(.3,0x9a8c6c);sides((x,z,k)=>hillMound(x,z,k),.3);
        stones(n===5?26:n===6?30:18,.04,n===5?.16:.09);if(n===1||n===2||n===4)moss(n===6?0:12);
        if(n===1){mount(-.82,-.3,'w',1);mount(-.82,.2,'w',.9)}
        if(n===3){for(let i=0;i<34;i++)pine(R(-.85,.85),R(.62,.86),R(.09,.18),0x1e4228);for(const x of[-.6,0,.6])mount(x,-.86,'n',.9);S('box',0x9a8c6c,0,.016,-.4,.28,.008,.8)}
        if(n===5){for(const [x,z] of[[-.34,-.4],[.4,.38],[.36,-.36]])rock(x,z,.26,0x6a645a)}
        if(n===6){fog('#4a1418',.24,3,.24);cracks(11);for(let i=0;i<3;i++)S('cyl',0x4a423a,R(-.6,.6),.12,R(-.6,-.3),.025,.24,.025,R(-.4,.4),0,R(-.4,.4))}}
      inhabit();return}
    /* --- the mountains --- */
    if(id.startsWith('mtn')){
      S('box',0x767078,0,.006,0,1.82,.01,1.82);trail(.3,0x948a80);
      if(n===7||n===8||n===9)sides((x,z,k)=>{const h=k==='s'?.18:R(.62,.82);S('box',pick([0x6a6468,0x5a545c,0x78707a]),x*1.03,h/2,z*1.03,.26,h,.18,0,R(-.3,.3),0);S('ball',0x6a6468,x*1.03,h,z*1.03,.22,.12,.16)},.22);
      else if(n!==12)sides((x,z,k)=>mount(x,z,k,n===2?.6:.95),.34);
      stones(n===1?22:12,.035,.1);
      if(n===2||n===12){const k=n===12?['n','s','e']:bare;for(let i=0;i<40;i++){const sd=pick(k),[x,z]=DIR[sd],u=R(-.9,.9);S('ball',pick([0xf4f6fa,0xe0e6f0]),x?x*R(.92,1.1):u,R(-.06,.02),z?z*R(.92,1.1):u,R(.18,.34),R(.07,.11),R(.18,.3))}flames.push([0,TOP+.7,0,0xfff4d0])}
      if(n===12){for(let i=0;i<26;i++)S('ball',WHITE,R(-.7,.7),.016,R(-.7,.7),R(.1,.24),.018,R(.08,.2));sides((x,z)=>rock(x*.92,z*.92,R(.06,.11),0x5a545c),.2,['n','s','e']);S('cyl',DWOOD,.3,.15,-.4,.016,.3,.016);S('box',RED,.36,.27,-.4,.11,.07,.006)}
      if(n===3){rock(0,-.5,.34,0x5a545c);rock(.34,.3,.22,0x6a6468)}
      if(n===9){for(let i=0;i<20;i++){const x=R(-.7,.7),z=R(-.7,.7);S('disc',0x3a363c,x,.022,z,R(.03,.07),.004,R(.03,.06))}for(const [x,z] of[[-.45,.35],[.4,-.4]]){rock(x,z,.2,0x8a8488);for(let i=0;i<3;i++)S('box',0x2a262c,x-.03+i*.03,.13,z+.09,.008,.09,.006,0,0,.4)}}
      if(n===11){fog('#d8e0f0',.12,2,.3);for(let i=0;i<14;i++)S('ball',WHITE,R(-.7,.7),.016,R(-.7,-.2),R(.1,.2),.016,R(.08,.16))}
      if(n===14||n===13)for(let i=0;i<7;i++)grass(1);
      inhabit();return}
    /* --- the paths --- */
    const p=+(id.match(/\d+$/)||[0])[0];
    if(p<=8){floorF(0x34461f);trail(.4,0x7a6040);
      sides((x,z,k)=>{const h=R(.5,.85)*(k==='s'?.3:1);R()<.6?pine(x,z,h,0x1a3a22):oak(x,z,h*.85,0x2a4a26)},.24);scatter(5,(x,z)=>pine(x,z,R(.3,.55)*(z>.3?.6:1),0x20442a),.3,.4);weeds(12);
      if(p===1){for(const e of[-1,1]){S('taper',0x3e342c,e*.32,.38,-.52,.13,.8,.13,0,0,e*.28);S('cyl',0x3e342c,e*.14,.76,-.52,.06,.34,.06,0,0,e*1.15);for(let i=0;i<4;i++)S('ball',0x1a3420,e*R(.02,.3),R(.74,.9),-.52,.24,.13,.2)}fog('#101c14',.24,2,.4)}
      if(p===2){stones(30,.02,.05,.03);for(let i=0;i<40;i++)S('ball',pick([0x8a6a2a,0x5a7a2a,0x9a4a20]),R(-.8,.8),.018,R(-.8,.8),.05,.008,.03,0,R(0,3),0);fog('#0a1008',.18,2,.5)}
      if(p===3){for(const x of[-.55,-.2,.2,.55]){const h=.7;trunk(x,-.62,.15,0x4a3a2c,h);scars(x,-.62)}}
      if(p===6){S('disc',0x6a5a40,.1,.014,.05,1.1,.006,.9);for(let i=0;i<9;i++){const a=i*.7;rock(.42+Math.cos(a)*.13,.34+Math.sin(a)*.13,.055)}S('disc',0x2a2624,.42,.022,.34,.2,.008,.2);for(let i=0;i<5;i++)S('cyl',0x1a1410,.42+R(-.05,.05),.04,.34+R(-.05,.05),.025,.14,.025,0,R(0,3),H);
        for(const [x,z] of[[.55,-.2],[-.45,.45],[.2,-.55],[.62,.62]]){S('taper',0x6a4a2c,x,.05,z,.13,.1,.13);S('disc',0xc8a070,x,.102,z,.11,.008,.11);S('ring',0x8a6a40,x,.108,z,.06,.06,.3,H,0,0)}for(let i=0;i<6;i++)S('cyl',pick([0x6a4a2c,0x7a5a38]),-.6+i%3*.08,.035+(i>2?.06:0),-.45,.065,.3,.065,H,0,0);
        S('ring',0x6a5438,-.45,.03,-.12,.32,.32,1.6,H,0,0);S('disc',0x0c0806,-.45,.02,-.12,.27,.008,.27);for(const e of[-.04,.04])S('cyl',WOOD,-.45+e,.06,-.15,.016,.16,.016,.5,0,0);S('box',WOOD,-.45,.09,-.18,.1,.012,.016)}
      if(p===4||p===7){for(let i=0;i<3;i++)branch(R(-.6,.6),R(-.6,.6))}
      inhabit();return}
    const hillsAt=sd=>sides((x,z,k)=>hillMound(x,z,k),.3,sd);
    if(p<=13){S('box',0x6a6a44,0,.006,0,1.82,.01,1.82);trail(.4,0x8a7454);
      hillsAt(bare.filter(k=>k!=='s'));if(p<13){if(has('s'))for(const x of[-.62,-.36,.4,.66])pine(x,.72,.3,0x1e3a24);else for(let u=-.74;u<=.75;u+=.19)pine(u,.78,R(.2,.34),0x1e3a24)}else hillsAt(['s','e']);
      stones(p===9?10:24,.03,.08);grass(14);
      if(p===9)for(const x of[-.66,-.1,.55]){S('cone',0x6a6670,x,.4,-.94,.5,.82,.2);S('cone',WHITE,x,.7,-.94,.16,.23,.08)}
      if(p===11)paws(20,0x4a3a2c,1);if(p===13){for(const x of[-.55,.6]){S('dome',0x6a6450,x,0,-.62,.62,.66,.46);rock(x*.8,-.4,.13)}}
      inhabit();return}
    if(p<=23){S('box',0x6e6654,0,.006,0,1.82,.01,1.82);trail(.4,0x8a7454);
      const ns=bare;const tall=p>=15;
      sides((x,z,k)=>{if(tall&&(k==='n'||(p===15&&k==='e')))mount(x,z,k,.95);else hillMound(x,z,k)},.3,ns);
      stones(14,.03,.08);grass(10);moss(5);
      if(p===14){S('box',0xd8d0c0,-.8,.14,.45,.16,.28,.26);S('cone',0x8a3a2a,-.8,.35,.45,.26,.14,.36);S('box',0x2a1a10,-.715,.08,.45,.006,.14,.07)}
      if(p===17){fog('#04060c',.34,3,.34);lantern(.14,.22,.16,0xffd080)}
      if(p===18)for(const x of[-.5,.5])S('cone',0x8a8690,x,.14,-.72,.34,.28,.3);
      if(p===21||p===22||p===20)fog('#1c2030',.14,2,.45);
      inhabit();return}
    // the mountain path
    S('box',0x767078,0,.006,0,1.82,.01,1.82);trail(.4,0x948a80);
    if(p===27){sides((x,z,k)=>{S('dome',pick([0x7a7a60,0x6a7048]),x,0,z,.36,R(.14,.3),.3,0,R(0,3),0)},.3);grass(24);for(let i=0;i<5;i++)rock(R(-.6,.6),R(-.7,-.45),R(.06,.1))}
    else{sides((x,z,k)=>mount(x,z,k,1),.34);stones(18,.035,.11)}
    if(p===24){for(const x of[-.5,.1,.6]){S('cone',0x5c5862,x,.48,-.9,.62,.98,.24);S('cone',WHITE,x,.84,-.9,.18,.27,.09)}}
    inhabit();return;
  }

  /* ---------- Neptune, under the mountain lake ---------- */
  if(zone==='faerie'){S('box',0x8a806a,0,.006,0,1.82,.01,.7);trail(.34,0x9a8c6c);for(let u=-.8;u<=.81;u+=.2){const h=R(.45,.8);S('cone',pick([0x6a6670,0x5c5862]),u,h/2,-.7,.34,h,.4,0,R(0,3),0)}
    S('box',0x5a4c40,0,-.1,.4,1.82,.22,.08);water(0,.66,1.82,.46,0x1c5080);for(let i=0;i<14;i++)S('ball',0xf0f4ff,R(-.85,.85),.04,R(.46,.58),.1,.025,.05);return}
  if(zone==='outxiyang'){S('box',0x5a6a3a,0,.006,0,1.82,.01,1.82);water(.35,0,1.12,1.3,0x2a6e90);water(-.58,0,.75,.34,0x2a6e90);for(let i=0;i<16;i++)W('box',0x9ad0e8,R(-.8,.8),.03,R(-.15,.15),R(.08,.18),.003,.012);
    for(const x of[.2,.55,.82]){S('cone',0x6a6670,x,.28,-.82,.4,.56,.24);S('cone',WHITE,x,.48,-.82,.13,.17,.08)}for(const x of[-.7,-.4])for(const z of[-.5,.5])bush(x,z,.12);return}
  if(zone==='neptune'){
    const d=r.desc.toLowerCase(), said=w=>d.includes(w), mobs=r.mobs||[], items=r.items||[], n=+(id.match(/\d+$/)||[0])[0];
    const bare=['n','s','e','w'].filter(k=>!has(k));
    const sides=(f,step=.27,which=bare)=>{for(const k of which){const [x,z]=DIR[k];for(let u=-.74;u<=.75;u+=step)f(x?x*.84:u,z?z*.84:u,k)}};
    const bubbles=(k=14,c=0xc8f0ff)=>{for(let i=0;i<k;i++){const x=R(-.8,.8),z=R(-.8,.8),s=R(.012,.028);Gl('ball',c,x,R(.1,.62),z,s,s,s)}};
    const kelp=(x,z,h=.4,c=0x2a6a3a)=>{for(let i=0;i<7;i++)S('ball',pick([c,c+0x0a1c08]),x+Math.sin(i*1.1)*.035,.04+i*h/7,z,.05,h/5,.02,0,0,Math.sin(i*1.1)*.5)};
    const coral=(x,z,s=.16,c)=>{const col=c??pick([0xe8687a,0xf09040,0xb060c8,0xe8c050]);for(let i=0;i<6;i++){const a=i*1.05,t=R(.2,.8),l=s*R(.6,1.3);S('cyl',col,x+Math.cos(a)*s*.22,l*.4,z+Math.sin(a)*s*.22,s*.12,l,s*.12,Math.sin(a)*t,0,-Math.cos(a)*t);S('ball',col,x+Math.cos(a)*s*(.22+t*.45),l*.82,z+Math.sin(a)*s*(.22+t*.45),s*.2,s*.2,s*.2)}};
    const fish=(x,y,z,c=0xc8d8e0,s=1)=>{const a=R(0,6.3);S('ball',c,x,y,z,.08*s,.035*s,.022*s,0,a,0);S('cone',c,x-Math.cos(a)*.05*s,y,z+Math.sin(a)*.05*s,.035*s,.04*s,.01,0,a,-H)};
    const school=(k,c,s)=>{for(let i=0;i<k;i++)fish(R(-.7,.7),R(.12,.55),R(-.7,.7),c??pick([0xc8d8e0,0x80b0d0,0xe0c060]),s??R(.7,1.1))};
    const sand=(c=0xb8a878,k=30)=>{S('box',c,0,.006,0,1.82,.01,1.82);for(let i=0;i<k;i++)S('ball',pick([c-0x141410,c+0x101008,c-0x28241c]),R(-.85,.85),.012,R(-.85,.85),R(.05,.16),.012,R(.05,.14))};
    const merfolk=(x,z,o={})=>{const s=o.s||1,skin=o.skin??pick([0x90c8b0,0xa8d0c0,0x80b8a8]),tail=o.tail??pick([0x2a8a7a,0x3a70a0,0x6a5aa0,0x2a9a60]);
      S('taper',tail,x,.11*s,z,.07*s,.16*s,.06*s,PI,0,0);for(const e of[-1,1])S('cone',tail,x+e*.045*s,.03*s,z-.01,.045*s,.11*s,.012,0,0,e*1.2);
      S('taper',o.top??skin,x,.245*s,z,.1*s,.13*s,.075*s,PI,0,0);S('ball',skin,x,.35*s,z,.072*s,.08*s,.07*s);S('ball',o.hair??pick([0x1a5a48,0x2a3a5a,0xd8b060]),x,.385*s,z-.01,.085*s,.055*s,.08*s);if(o.long)S('box',o.hair??0x1a5a48,x,.32*s,z-.045*s,.085*s,.13*s,.025);
      for(const e of[-1,1]){S('cyl',skin,x+e*.066*s,.24*s,z+.01,.022*s,.12*s,.022*s,0,0,e*.5);S('box',0x102828,x+e*.018*s,.355*s,z+.035*s,.011,.013,.005)}
      if(o.spear){S('cyl',0x8a7a5a,x+.11*s,.27*s,z,.014,.54*s,.014);S('cone',0xc8ccd4,x+.11*s,.57*s,z,.032,.08,.02)}if(o.armor){S('box',o.armor,x,.26*s,z+.042*s,.09*s,.09*s,.012);S('dome',o.armor,x,.39*s,z,.09*s,.06*s,.09*s)}};
    const homarid=(x,z,o={})=>{const s=o.s||1,c=o.c??(o.war?0x9a3a24:0xb06a38),dead=o.dead,y=dead?.04:.12*s,rz=dead?H:0;
      if(dead){S('ball',c,x,.05,z,.26*s,.08,.14*s);S('ball',c-0x101008,x+.16*s,.04,z,.1*s,.07,.09*s);for(const e of[-1,1]){S('ball',c,x+.1*s,.035,z+e*.13*s,.1*s,.05,.07*s);for(let i=0;i<3;i++)S('cyl',c-0x181008,x-.09*s+i*.07*s,.03,z+e*.09*s,.014,.11*s,.014,H+e*.2,0,0)}return}
      S('ball',c,x,y+.06*s,z,.13*s,.19*s,.12*s);for(let i=0;i<3;i++)S('ball',c-0x101008,x,y-.04*s+i*.01,z-(.05+i*.045)*s,.1*s-i*.015,.07*s,.08*s);S('ball',c,x,y+.19*s,z+.01,.1*s,.09*s,.1*s);
      for(const e of[-1,1]){S('cyl',c,x+e*.03*s,y+.27*s,z+.03*s,.01,.07*s,.01,.3,0,-e*.3);S('ball',0x080404,x+e*.042*s,y+.305*s,z+.045*s,.022,.022,.022);S('cyl',c,x+e*.11*s,y+.09*s,z+.04*s,.035*s,.13*s,.035*s,.5,0,e*.9);
        S('ball',c+0x100804,x+e*.18*s,y+.12*s,z+.1*s,.09*s,.065*s,.11*s);S('cone',c,x+e*.19*s,y+.13*s,z+.175*s,.026*s,.08*s,.026*s,H,0,0);for(let i=0;i<2;i++)S('cyl',c-0x181008,x+e*.07*s,.05*s,z-.03+i*.07,.018*s,.13*s,.018*s,0,0,e*.45)}
      if(o.war){S('cyl',0x6a5a40,x+.2*s,.24*s,z,.013,.46*s,.013);S('cone',0x8a9098,x+.2*s,.49*s,z,.03,.07,.02)}};
    const shark=(x,y,z,a=0)=>{const u=Math.cos(a),v=-Math.sin(a);S('ball',0x7a8a98,x,y,z,.36,.11,.09,0,a,0);S('ball',0xe0e8ec,x,y-.028,z,.3,.055,.075,0,a,0);S('cone',0x6a7a88,x-u*.01,y+.075,z-v*.01,.08,.11,.014,0,a,-.4);
      S('cone',0x6a7a88,x-u*.21,y+.035,z-v*.21,.05,.13,.012,0,a,.6);S('cone',0x6a7a88,x-u*.2,y-.025,z-v*.2,.035,.08,.012,0,a,2.4);for(const e of[-1,1])S('ball',0x08080a,x+u*.13+v*e*.038,y+.012,z+v*.13-u*e*.038,.016,.016,.016);flames.push([x,TOP+y+.1,z,0x80c0ff])};
    const crab=(x,z,s=1)=>{const c=0xc0481c;S('ball',c,x,.11*s,z,.36*s,.14*s,.25*s);for(const e of[-1,1]){S('cyl',c,x+e*.05*s,.2*s,z+.08*s,.016,.08*s,.016);S('ball',0x080404,x+e*.05*s,.245*s,z+.08*s,.028,.028,.028);
      S('ball',c,x+e*.22*s,.15*s,z+.11*s,.14*s,.1*s,.12*s);S('cone',c+0x101008,x+e*.26*s,.17*s,z+.19*s,.035,.1,.035,H,0,0);S('cone',c+0x101008,x+e*.2*s,.14*s,z+.19*s,.03,.08,.03,H,0,0);for(let i=0;i<3;i++)S('cyl',c-0x101004,x+e*.19*s,.07*s,z-.09*s+i*.075*s,.022*s,.17*s,.022*s,0,0,e*.8)}};
    const inhabit=(sp)=>{sp=sp||[[-.42,.3],[.42,.32],[.42,-.3],[-.42,-.3],[.04,.48],[0,-.42],[-.62,.02],[.62,.02]];let i=0;
      for(const s of mobs){const a=s.toLowerCase(),k=Math.min(4,+((s.match(/^\[x(\d+)\]/)||[0,1])[1]));for(let j=0;j<k;j++){const [x,z]=sp[i++%sp.length];
        if(a.includes('markus'))merfolk(x,z,{s:1.15,spear:true,armor:0x6a9aa0,hair:0x1a2a3a});
        else if(a.includes('merman warrior'))merfolk(x,z,{s:1.05,spear:true,armor:0x8a7a50});
        else if(a.includes('brave merman'))merfolk(x,z,{spear:true});
        else if(a.includes('mermaid'))merfolk(x,z,{s:.95,long:true,hair:a.includes('cunning')?0x8a2a48:0xe0c060,top:0xd87898,spear:a.includes('cunning')});
        else if(a.includes('merman'))merfolk(x,z,{});
        else if(a.includes('homarid'))homarid(x,z,{war:a.includes('warrior'),s:.95});
        else if(a.includes('shark'))shark(x*.8,.34+j*.14,z*.8,R(0,6.3));
        else if(a.includes('crab'))crab(x*.7,z*.7,1);
        else if(a.includes('elemental')){for(let q=0;q<9;q++)Gl('ring',pick([0xc8f0ff,0xffffff,0x90d0f0]),x*.5,.12+q*.05,z*.5,.06+q*.028,.06+q*.028,.12,H+R(-.2,.2),R(-.2,.2),0);for(const e of[-.03,.03])Gl('ball',0x2080ff,x*.5+e,.5,z*.5+.1,.025,.018,.015);flames.push([x*.5,TOP+.4,z*.5,0xb0e8ff])}}}
      for(const s of items){const a=s.toLowerCase(),k=Math.min(3,+((s.match(/^\[x(\d+)\]/)||[0,1])[1]));if(!a.includes('corpse'))continue;for(let j=0;j<k;j++)homarid(-.3+j*.32+R(-.06,.06),.52-j*.1,{dead:true,s:.9})}};
    const lamp=(x,z,c=0x80f0d0)=>{S('disc',DSTONE,x,.02,z,.08,.04,.08);Gl('ball',c,x,.075,z,.065,.075,.065);flames.push([x,TOP+.12,z,c])};
    const pyramid=(x,z,h=.22)=>{S('box',0x4a4a58,x,.025,z,.12,.05,.12);Gl('cone',0xfff0a0,x,.05+h/2,z,.13,h,.13,0,H/2,0);flames.push([x,TOP+h,z,0xffe890])};
    /* --- the shore and the lake --- */
    if(id==='path_und'){S('box',0x8a806a,0,.006,0,1.82,.01,1.82);trail(.34,0x9a8a6a);water(0,.52,1.82,.8,0x2a6e90);for(let i=0;i<90;i++)S('ball',pick([0xc8c0b0,0x9a948a,0x6a645a,0xe0d8c8]),R(-.85,.85),.024,R(-.05,.24),R(.03,.075),.025,R(.03,.06));
      for(let i=0;i<12;i++)W('box',0xb8e0f0,R(-.8,.8),.032,R(.2,.85),R(.1,.22),.003,.012);S('box',0x8a7454,0,.026,.3,.3,.006,.4);for(const x of[-.7,.68]){bush(x,-.55,.15);for(let i=0;i<7;i++)S('cyl',0x6a8a3a,x*.8+R(-.1,.1),.09,.2+R(-.03,.05),.008,.18,.008)}
      for(const x of[-.55,-.2,.3,.66]){S('cone',0x6a6670,x,.24,-.84,.38,.48,.22)}inhabit([[.32,.06],[-.4,.1]]);return}
    if(id==='ent_und'){sand(0xa8986c);S('box',0x0c2030,0,.014,.55,1.82,.006,.72);W('box',0x2a6888,0,.2,.2,1.82,.006,1.3);for(let i=0;i<18;i++)W('box',0x9ad0e8,R(-.8,.8),.212,R(-.4,.75),R(.08,.2),.003,.012);
      sides((x,z)=>rock(x,z,R(.1,.18),0x6a6a5a),.3);for(const x of[-.6,.55])kelp(x,.6,.18);school(3);fog('#0a2438',.3,2,.1);return}
    if(id.startsWith('lake2_')){S('box',0x3a2018,0,.006,0,1.82,.01,1.82);for(let i=0;i<46;i++)S('ball',pick([0x4a2a1c,0x2a1812,0x5a3420]),R(-.85,.85),.016,R(-.85,.85),R(.08,.2),.03,R(.08,.18));
      sides((x,z,k)=>{const h=k==='s'?.16:R(.45,.7);S('ball',pick([0x4a2c30,0x3a2428,0x543438]),x*1.03,h*.35,z*1.03,.28,h,.2,0,R(0,3),0)},.21);
      scatter(12,(x,z)=>kelp(x,z,R(.14,.34)*(z>.3?.6:1),pick([0x3a5a2a,0x5a2a30,0x2a5a40])),.22,.3);
      if(has('d')){S('ring',0x6a4a48,0,.03,.42,.42,.42,1.6,H,0,0);Gl('disc',0xffe890,0,.02,.42,.34,.008,.34);flames.push([0,TOP+.1,.42,0xffd870])}
      bubbles(8,0xd89090);fog('#3a0810',.28,3,.26);inhabit();return}
    if(id.startsWith('lake_')){sand(0x7a8468,26);
      sides((x,z,k)=>{S('dome',pick([0xc8b47c,0xb8a470,0xd4c28c]),x*1.03,0,z*1.03,.34,k==='s'?.12:R(.24,.38),.24,0,R(0,3),0)},.22);
      for(let i=0;i<9;i++)W('box',0xbce8f4,R(-.7,.7),R(.7,.78),R(-.82,-.35),R(.16,.34),.006,R(.02,.05),0,R(-.4,.4),0);
      scatter(5,(x,z)=>kelp(x,z,R(.12,.28)),.24,.34);school(9);bubbles(12);fog('#04182c',.24,3,.2);
      if(has('d')){S('disc',0x06101c,-.34,.016,.34,.4,.006,.4);S('ring',0x5a6448,-.34,.024,.34,.42,.42,1.2,H,0,0)}if(has('u'))for(let i=0;i<7;i++)Gl('ball',0xc8f0ff,.34,.3+i*.08,-.34,.02+i*.003,.02+i*.003,.02);inhabit();return}
    /* --- the underwater caves --- */
    if(id.startsWith('cave')){const big=id==='cave_3';caveFloor(0x2a3438);rockWall(id==='cave_6'?0x2a2448:0x34444c,big?.76:.54);
      for(let i=0;i<26;i++)S('ball',pick([0x34444a,0x44545a,0x222c32]),R(-.82,.82),.016,R(-.82,.82),R(.06,.18),.025,R(.06,.16));bubbles(8);
      const rust=(x,z)=>{S('dome',0x8a4a24,x,.02,z,.11,.09,.11);S('box',0x7a3c1c,x+.1,.03,z+.05,.13,.035,.09,R(-.3,.3),R(0,3),0);S('box',0x9a6a40,x-.06,.02,z+.1,.012,.012,.17,0,R(0,3),0)};
      if(id==='cave_enter'){Gl('disc',0x6ab0d8,0,.86,-.35,.5,.006,.4);Gl('taper',0x1c4860,0,.62,-.35,.26,.44,.26,PI,0,0);flames.push([0,TOP+.7,-.35,0x70b8e8]);fog('#000810',.36,3,.22)}
      else if(id==='cave_1'){bones(16);for(const [x,z] of[[-.45,-.3],[.42,.36],[.5,-.45]])rust(x,z);fog('#000810',.3,2,.24)}
      else if(id==='cave_2'){bones(24);for(const [x,z] of[[-.56,-.5],[.56,-.48],[-.5,.5],[.54,.46]])rust(x,z);fog('#020608',.24,2,.3);inhabit([[0,-.2],[.4,.22],[-.42,.16],[-.14,.46],[.34,-.56],[-.34,-.56]])}
      else if(id==='cave_nest'){for(let i=0;i<70;i++){const a=R(0,6.3),q=R(.18,.46);S('ball',pick([0x8a7a58,0x6a5a40,0xa89870]),Math.cos(a)*q,.03+R(0,.06),Math.sin(a)*q,.14,.03,.035,R(-.3,.3),-a+H,R(-.3,.3))}for(let i=0;i<24;i++)S('dome',pick([0xf0ecd8,0xd8d0b8,0xc8e0d0]),R(-.3,.3),.04,R(-.3,.3),R(.05,.1),R(.03,.07),R(.05,.1),R(-1,1),R(0,3),R(-1,1))}
      else if(big){for(let i=0;i<20;i++){const x=R(-.8,.8),z=R(-.84,-.5),h=R(.1,.3);S('cone',0x3e5058,x,.86-h/2,z,.09,h,.09,PI,0,0)}Gl('dome',0x9ad8f0,0,.8,-.2,.62,.16,.46);for(let i=0;i<8;i++)Gl('ball',0xd8f4ff,R(-.2,.2),R(.5,.76),R(-.35,-.05),.022,.022,.022);flames.push([0,TOP+.75,-.2,0x90d8f0]);inhabit()}
      else if(id==='cave_air'){water(0,.05,1.1,.9,0x2a6888);for(let i=0;i<10;i++)W('box',0xb8e8f8,R(-.45,.45),.033,R(-.3,.4),R(.08,.18),.003,.012);for(let i=0;i<14;i++)rock(Math.cos(i*.45)*.66,.05+Math.sin(i*.45)*.54,R(.08,.13),0x3a4a50);fog('#d8ecf4',.12,2,.4);inhabit([[-.3,.3],[.34,-.1],[.1,.12]])}
      else if(id==='cave_6'){for(let i=0;i<34;i++){const s=R()<.5?-1:1,a=R()<.5,u=R(-.82,.82);if(Math.abs(u)<.3&&has(a?(s>0?'e':'w'):(s>0?'s':'n')))continue;Gl('cone',pick([0x80f0ff,0xc0a0ff,0x80ffc0]),a?s*.74:u,R(.08,.28),a?u:s*.74,.045,R(.1,.26),.045,R(-.4,.4),0,R(-.4,.4))}
        S('box',0x2a2448,-0,.3,-.82,.36,.6,.1);S('ring',0xc8b0ff,0,.4,-.76,.2,.2,.9);Gl('ball',0xfff8d0,0,.4,-.75,.15,.15,.1);for(let i=0;i<12;i++){const a=i*.524;Gl('box',0xd8e8ff,Math.cos(a)*.14,.4+Math.sin(a)*.14,-.75,.1,.008,.006,0,0,a)}flames.push([0,TOP+.4,-.6,0xfff0c0])}
      else{stones(12,.05,.1);inhabit()}return}
    /* --- the mines --- */
    if(id.startsWith('mine_')){caveFloor(0x3a3834);road(0x54504a,.42);rockWall(0x4e4a46,.56);
      if(n<=4){const k=n===4?2:5;for(let i=0;i<k;i++){const x=(i%2?.66:-.66),z=-.66+i*.3;lamp(x,n===4?-.6+i*.3:z,0xa0f0d8)}}
      if(n===1){for(const x of[-.62,.62])post(x,-.6,.62);S('box',DWOOD,0,.63,-.6,1.36,.07,.09)}
      const ore=(x,y,z)=>{for(let i=0;i<4;i++)Gl('ball',pick([0xc8e0ff,0xfff0c0,0x90c8f0]),x+R(-.08,.08),y+R(-.05,.05),z,.022,.016,.014)};
      if(n>=2){for(let u=-.66;u<=.67;u+=.22){if(!(has('n')&&Math.abs(u)<.28))ore(u,R(.14,.38),-.76)}}
      for(let i=0;i<10;i++){const p=free(.25,.4);if(p)rock(p[0],p[1],R(.05,.09),0x5a5650)}
      if(n===2||n===3){S('cyl',WOOD,.45,.09,.42,.018,.3,.018,0,.5,H-.2);S('cone',0x9aa0a8,.6,.1,.34,.04,.14,.04,0,.5,-H);S('box',WOOD,-.46,.07,.42,.22,.12,.15);for(let i=0;i<8;i++)rock(-.46+R(-.07,.07),.42+R(-.04,.04),.06,0x8a9aa8)}
      if(n===4||n===5)fog('#000004',n===5?.34:.22,3,.3);if(n===6){for(let i=0;i<8;i++)rock(R(-.5,.5),R(-.7,-.45),R(.14,.24),0x4e4a46);fog('#000004',.3,2,.3)}inhabit();return}
    /* --- the Black Tower --- */
    const BLACK=0x121016,BLACK2=0x201c26;
    const blackWall=(h=.6,which=bare)=>{for(const k of which){const [x,z]=DIR[k],hh=k==='s'?.14:h;S('box',BLACK,x*.88,hh/2,z*.88,x?.1:1.86,hh,z?.1:1.86);if(k!=='s')for(let u=-.6;u<=.61;u+=.4)S('box',BLACK2,x?x*.825:u,hh*.55,z?z*.825:u,x?.006:.012,hh*.8,z?.006:.012)}
      for(const k of exits.filter(k=>k!=='u')){const [x,z]=DIR[k],hh=k==='s'?.14:h;for(const e of[-.6,.6])S('box',BLACK,x?x*.88:e,hh/2,z?z*.88:e,x?.1:.62,hh,z?.1:.62)}};
    if(id==='entrance_mage'||id==='courtyard'||id==='north_mage'||id==='south_mage'){tiles(0x2a2630,0x221e28,7);
      if(id==='entrance_mage'){road(0x3a3642,.5);for(const z of[-.36,.36]){S('box',BLACK,.62,.3,z,.14,.6,.14);S('cone',BLACK2,.62,.67,z,.16,.14,.16)}for(const z of[-.22,-.11,0,.11,.22])S('cyl',0x08070a,.62,.21,z,.022,.42,.022);for(const y of[.1,.36])S('box',0x08070a,.62,y,0,.03,.03,.5);
        S('cyl',BLACK,.82,.62,-.6,.3,1.24,.3);S('cone',0x08070a,.82,1.38,-.6,.4,.3,.4);Gl('box',0x9030d0,.66,.8,-.6,.006,.09,.05);blackWall(.3,['n']);fog('#1a1024',.16,2,.5)}
      else if(id==='courtyard'){S('disc',0x2a2630,0,.05,0,.52,.09,.52);W('disc',0x8a0a10,0,.1,0,.42,.008,.42);for(let i=0;i<12;i++){const a=i*.524;S('cyl',0xe0d8c0,Math.cos(a)*.23,.13,Math.sin(a)*.23,.022,.11,.022);S('ball',0xe0d8c0,Math.cos(a)*.23,.19,Math.sin(a)*.23,.045,.045,.045)}
        for(const y of[.16,.24,.32,.4]){S('ball',0xe0d8c0,0,y,0,.07,.07,.07)}for(const e of[-1,1])S('cyl',0xe0d8c0,e*.08,.36,0,.018,.18,.018,0,0,-e*.9);S('ball',0xe8e0c8,0,.48,0,.1,.09,.1);for(const e of[-.022,.022])S('ball',0x100404,e,.485,.05,.022,.022,.01);for(let i=0;i<12;i++)S('ball',0xa00c14,R(-.14,.14),R(.11,.34),R(-.14,.14),.012,.03,.012);
        for(const x of[-.6,.6]){S('cyl',BLACK,x,.5,-.66,.34,1,.34);S('cone',0x08070a,x,1.12,-.66,.44,.28,.44)}flames.push([0,TOP+.3,0,0xc02030])}
      else{const k=id==='north_mage'?'n':'s';blackWall(.74);if(id==='north_mage'){for(let i=0;i<60;i++){const x=R(-.7,.7);S('ball',pick([0x1e4a26,0x163a1e,0x2a5a2c]),x,R(.02,.34)*R(.3,1),-.8+R(0,.04),R(.05,.12),R(.04,.09),.03)}for(let i=0;i<30;i++)S('ball',0x1e4a26,R(-.6,.6),.022,R(-.76,-.4),R(.05,.12),.012,R(.05,.1))}
        else{for(let i=0;i<9;i++){const x=-.48+i*.12;Gl('box',0x6a2aa0,x,.07+(i%3)*.014,.825,.012,.05,.006);Gl('box',0x6a2aa0,x+.02,.06,.825,.035,.009,.006)}S('ring',0x6a2aa0,0,.03,.5,.34,.34,.3,H,0,0);flames.push([0,TOP+.2,.6,0x8030c0])}}
      return}
    if(id==='tower_mage'){tiles(0x1c1822,0x141118,6);blackWall(.68,['n','s','e','w'].filter(k=>!has(k)));S('box',0x2a2430,.815,.26,0,.03,.52,.34);S('ring',0xb040e0,.79,.34,0,.19,.19,.8,0,H,0);for(let i=0;i<6;i++){const a=i*1.047;Gl('box',0xd050ff,.787,.34+Math.sin(a)*.06,Math.cos(a)*.06,.006,.012,.11,a,0,0)}flames.push([.6,TOP+.35,0,0xa030d0]);
      for(const z of[-.45,.45]){S('box',0x3a3640,-.1,.06,z,.5,.12,.22);S('box',0x2a2630,-.1,.135,z,.54,.035,.25);S('ball',0x4a4650,-.28,.17,z,.08,.05,.08)}for(const x of[-.66,.4]){S('cyl',0x8a8478,x,.12,-.72,.03,.24,.03);Gl('cone',0x80ff90,x,.28,-.72,.03,.06,.03);flames.push([x,TOP+.3,-.7,0x40c060])}fog('#140a1c',.24,3,.16);return}
    /* --- the castle --- */
    const STN=0x6a9a98,STN2=0x4a7a7c;
    const hall=(h=.52)=>{tiles(0x88a8a0,0x78988f,6);walls(STN,h,STN2);if(has('u'))stairs(.45,-.45,true,0x8aaaa0);if(has('d'))stairs(-.45,.25,false,0x6a8a84)};
    const flag=(face,u,c=0x1a4a8a)=>panel(face,u,.32,.15,.32,c,P=>{P(GOLD,0,.02,.012,.16);P(GOLD,0,.09,.09,.012);for(const e of[-.038,.038])P(GOLD,e,.11,.012,.05)});
    const glows=()=>{for(const x of[-.7,.7])lamp(x,-.72,0x90e8ff)};
    if(id.startsWith('castle_dun')||id.startsWith('dun_')||id==='guard_room'){
      tiles(0x3a4a4c,0x2e3c40,6);walls(0x2a3c42,.54,0x1c2a30);for(const x of[-.72,.72]){Gl('ball',0x508880,x,.36,-.8,.045,.055,.045);flames.push([x*.8,TOP+.3,-.6,0x408078])}
      puddle(3,0x244848);
      if(id==='castle_dun'){stairs(-.3,.1,false,0x5a7a78);for(let i=0;i<4;i++)S('ball',0xe0d8c0,.5+R(-.1,.1),.03,.4+R(-.1,.1),.05,.04,.05)}
      if(id.startsWith('dun_'))for(const k of bare){const [x,z]=DIR[k];for(let u=-.3;u<=.31;u+=.09)S('cyl',IRON,x?x*.82:u,.2,z?z*.82:u,.02,.4,.02)}
      if(id==='guard_room'){S('box',0x6a7478,0,.1,-.2,.5,.06,.32);for(const x of[-.18,.18])S('box',0x4a5458,x,.04,-.2,.08,.08,.22);for(const x of[-.42,.42])rock(x,-.2,.15,0x5a6468);for(let i=0;i<3;i++)S('box',0xd0c8a8,-.1+i*.08,.135,-.2+R(-.05,.05),.05,.006,.07,0,R(0,1),0);S('ring',IRON,.14,.14,-.14,.07,.07,1.4,H,0,0);rack(.45,-.68,.34)}
      fog('#061418',.24,2,.3);inhabit();return}
    if(id.startsWith('cell')){tiles(0x34423c,0x2a3632,5);walls(0x26363a,.5,0x182428);for(let i=0;i<10;i++)S('ball',0x2a4a3a,R(-.7,.7),.02,R(-.7,.7),R(.08,.18),.014,R(.08,.16));
      const k=exits[0];if(k){const [x,z]=DIR[k];for(let u=-.24;u<=.25;u+=.08)S('cyl',IRON,x?x*.85:u,.21,z?z*.85:u,.022,.42,.022);for(const y of[.05,.4])S('box',IRON,x*.85,y,z*.85,x?.03:.52,.03,z?.03:.52)}
      S('box',0x4a5a54,-.3,.05,-.4,.5,.07,.22);for(let i=0;i<5;i++)S('ring',IRON,.45,.34-i*.055,-.79,.055,.055,1.2,0,i%2?H/1.6:0,0);bones(5);fog('#08201c',.34,4,.18);return}
    if(id.startsWith('castle')||id==='mc_int'){
      if(id==='castle_ent'){tiles(0x88a8a0,0x78988f,6);road(0x5a8a88,.44);for(const x of[-.62,.62]){S('box',STN,x,.36,-.5,.34,.72,.34);for(const a of[-.12,0,.12])S('box',STN2,x+a,.76,-.35,.07,.09,.06);S('cone',0x2a6a8a,x,.92,-.55,.34,.3,.3);for(const y of[.14,.34,.54])Gl('ball',0xfff0a0,x,y,-.32,.045,.045,.03)}
        S('box',STN,0,.56,-.55,.92,.16,.2);for(const e of[-.24,.24])S('box',STN2,e,.24,-.55,.08,.48,.22);for(let x=-.36;x<=.37;x+=.12)Gl('ball',0xfff0a0,x,.57,-.43,.035,.035,.025);flag('w',.3);flag('e',.3);flames.push([0,TOP+.6,-.3,0xfff0b0]);inhabit([[-.42,.2],[.42,.2],[-.4,.55]]);return}
      if(id.startsWith('castle_tower')||id==='castle_east_up'){
        if(id==='castle_tower_d'){floorBoards(0x6a7a70,0x5a6a62);walls(STN,.5,STN2);S('box',0xd8687a,-.35,.05,-.35,.5,.07,.34);for(let i=0;i<14;i++)coral(-.35+R(-.26,.26),-.35+R(-.18,.18),.05,0xe88890);S('ball',0xe8e0d0,-.55,.11,-.35,.14,.06,.2);
          for(let i=0;i<22;i++){const x=R(-.7,.7),z=R(-.6,.7);if(R()<.5)S('dome',pick([0xf0e0c8,0xe8b8a0,0xc8d8e0]),x,.02,z,.09,.05,.08,R(-1,1),R(0,3),R(-1,1));else S('box',pick([0x8a8e94,0x8a6a40,0x4a6a6a]),x,.024,z,.13,.018,.03,0,R(0,3),0)}table(.45,-.5,.3,.22,.12,0x6a7a78);shelf(.1,-.74,.42,[0xf0d0c0,0xc0e0e0,0xe8c890]);return}
        if(id==='castle_tower_3'){hall(.6);table(-.3,-.45,.46,.26,.14,0x4a5a60);for(let i=0;i<4;i++){const x=-.48+i*.12,c=pick([0x60ff90,0xff60c0,0x60c0ff,0xffd050]);Gl('ball',c,x,.19,-.45,.06,.07,.06);S('cyl',0xc8d8e0,x,.25,-.45,.018,.06,.018);flames.push([x,TOP+.25,-.45,c])}
          shelf(.4,-.72,.5,[0x60ff90,0xff60c0,0x60c0ff],true);S('disc',0x4a3a5a,.25,.05,.2,.26,.08,.26);Gl('ball',0xc890ff,.25,.24,.2,.17,.17,.17);S('ring',GOLD,.25,.1,.2,.2,.2,.8,H,0,0);flames.push([.25,TOP+.3,.2,0xa060ff]);for(let i=0;i<4;i++)scroll(R(-.6,0),R(.3,.65),R(0,3));return}
        hall(.66);for(let i=0;i<13;i++){const a=i*.42-1.2,y=.03+i*.045;S('box',i%2?0x8aaaa0:0x7a9a90,Math.sin(a)*.4,y,Math.cos(a)*.4-.1,.28,.05,.12,0,a+H,0)}S('cyl',STN2,0,.34,-.1,.12,.68,.12);
        if(id==='castle_east_up'){flag('n',-.5);flag('n',.5);flag('w',0,0x8a2a4a);inhabit([[.5,.45],[-.5,.45]])}
        if(id==='castle_tower_1'){S('box',0x5a4430,0,.26,-.83,.34,.52,.05);for(const y of[.1,.42])S('box',IRON,0,y,-.8,.36,.035,.012);for(let i=0;i<9;i++)S('box',0x1c120a,R(-.13,.13),R(.1,.44),-.795,.012,R(.05,.13),.008,0,0,R(-1,1));for(let i=0;i<7;i++)S('box',0x6a5440,R(-.2,.2),.02,R(-.68,-.55),.09,.012,.02,0,R(0,3),0);inhabit([[.5,.45],[-.5,.45]])}
        if(id==='castle_tower_2'){S('box',0x1c2a3a,0,.34,-.83,.46,.68,.07);S('ring',GOLD,0,.68,-.82,.44,.3,.6);for(const y of[.14,.34,.54])S('box',GOLD,0,y,-.785,.46,.03,.012);S('ball',GOLD,.14,.3,-.78,.05,.05,.04);Gl('ring',0x80e0ff,0,.4,-.775,.16,.16,.5);flames.push([0,TOP+.4,-.6,0x70d0ff]);glows()}return}
      hall(.56);
      if(id==='mc_int'){carpet(0x1a4a8a,.34);glows();flag('n',-.52);flag('n',.52);inhabit()}
      else if(id==='castle_throne'){carpet(0x6a1a6a,.4);S('box',0x8aaaa0,0,.05,-.56,.8,.1,.4);
        for(let i=0;i<9;i++){const a=(i-4)*.3;S('box',i%2?0xf4c0c8:0xf0d8d0,Math.sin(a)*.17,.12+Math.cos(a)*.2,-.74,.085,.42,.04,0,0,-a)}S('ball',0xf0d8d0,0,.14,-.58,.38,.08,.26);S('ball',0xe8a0b0,0,.18,-.58,.24,.05,.16);Gl('ball',0xfff8ff,0,.56,-.71,.07,.07,.05);
        for(const x of[-.52,.52]){S('dome',0xd8c8e0,x,.12,-.5,.22,.2,.08,-.3,0,0);S('ball',0xd8c8e0,x,.11,-.42,.2,.06,.17);for(const e of[-.06,.06])S('cyl',STN2,x+e,.05,-.42,.028,.1,.028)}
        for(const u of[-.3,0,.3]){panel('w',u,.34,.2,.22,0x3a5a6a,P=>{for(let i=0;i<5;i++)P(pick([0xf0d8c8,0xe8b0b8,0xd8e8e8]),R(-.06,.06),R(-.07,.07),.05,.045,.025,R(-1,1))})}for(const u of[-.3,.3])panel('e',u,.34,.22,.28,0x2a4a54,P=>{P(0xd8dce0,0,0,.014,.24,.022,.6);P(0xd8dce0,0,0,.014,.24,.022,-.6);P(GOLD,0,-.07,.09,.014,.024)});
        for(let i=0;i<24;i++)Gl('ball',pick([0xc890ff,0x90e0ff,0xffffff]),R(-.6,.6),R(.15,.75),R(-.6,.4),.012,.012,.012);flames.push([0,TOP+.5,-.3,0xc090ff])}
      else if(id==='castle_w_hall'){carpet(0x1a4a8a,.3);for(const x of[-.55,0,.55])flag('n',x);glows();inhabit()}
      else if(id==='castle_banq'){for(const z of[-.45,.02,.48]){table(-.08,z,1.0,.19,.13,0x6a5a48);for(const x of[-.45,-.15,.15,.34]){S('dome',0xf0e0d0,x,.155,z,.08,.03,.08);S('cyl',0xc8d8e0,x+.08,.17,z,.022,.045,.022)}for(const x of[-.4,0,.3])stool(x,z+.16,0x4a5a60)}for(const u of[-.55,0,.55])flag('n',u,pick([0x1a4a8a,0x8a2a4a,0x1a6a5a]));panel('w',0,.34,.4,.22,0x4a6a70,P=>{for(let i=0;i<9;i++)P(pick([0xf0d8c8,0xe8b0b8,0xd8e8e8]),-.16+i*.04,R(-.05,.05),.04,.045,.025)})}
      else if(id==='castle_e_hall'){carpet(0x1a4a8a,.3);flag('n',-.55);flag('n',.55);glows();inhabit()}
      else if(id==='castle_library'){for(const x of[-.55,0,.55])shelf(x,-.72,.46,[0x6a2a2a,0x2a4a6a,0x4a6a3a,0x8a6a30,0x4a2a5a]);for(const x of[-.4,.4]){table(x,.02,.36,.3,.12,0x5a6a68);pyramid(x,.02-.04,.1);S('box',0xf0e8d0,x+.08,.14,.08,.1,.012,.08,0,R(-.4,.4),0);stool(x,.3)}for(let i=0;i<7;i++)S('box',pick([0x6a2a2a,0x2a4a6a,0x4a6a3a]),.62,.02+i*.026,.5,.11,.024,.085,0,R(-.3,.3),0)}
      else inhabit();return}
    /* --- the guard barracks --- */
    const mil=()=>{tiles(0x7a8a8a,0x6a7a7c,6);walls(0x56747a,.5,0x34505a)};
    const sponge=(x,z,w=.2,l=.4)=>{S('box',0x4a5a58,x,.025,z,w+.03,.05,l+.03);S('box',0xd8b050,x,.075,z,w,.06,l);for(let i=0;i<14;i++)S('ball',0x9a7428,x+R(-.45,.45)*w,.108,z+R(-.45,.45)*l,.022,.008,.022);S('ball',0xe8c878,x,.12,z-l*.34,w*.7,.05,.09)};
    if(id.startsWith('barrack_')){mil();for(const x of[-.55,-.22,.22,.55])sponge(x,has('n')&&Math.abs(x)<.3?.42:-.45,.2,.38);if(!has('n'))glows();inhabit([[0,.2],[-.4,.3],[.4,.3],[0,.55]]);return}
    if(id.startsWith('hall_')){mil();road(0x5a6a6c,.34);for(const k of['n','s'])if(has(k)){const [x,z]=DIR[k];for(const e of[-.24,.24])S('box',0x6a5038,e,k==='s'?.07:.24,z*.87,.07,k==='s'?.14:.48,.07);if(k==='n')S('box',0x6a5038,0,.5,z*.87,.55,.07,.07)}for(const x of[-.7,.7])lamp(x,-.66,0x90e8ff);inhabit();return}
    if(id==='guard_hall'){mil();carpet(0x1a4a6a,.32);const statue=(x,z)=>{S('box',0x5a6468,x,.06,z,.19,.12,.19);merfolkStone(x,z)};
      const merfolkStone=(x,z)=>{const c=0xb8c0bc;S('taper',c,x,.2,z,.08,.17,.07,PI,0,0);for(const e of[-1,1])S('cone',c,x+e*.05,.135,z,.04,.1,.012,0,0,e*1.2);S('taper',c,x,.34,z,.12,.15,.09,PI,0,0);S('ball',c,x,.45,z,.075,.085,.07);S('dome',c,x,.48,z,.09,.07,.09);S('cyl',c,x+.1,.34,z,.016,.46,.016);S('cone',c,x+.1,.6,z,.036,.08,.022);S('disc',c,x-.09,.33,z+.04,.11,.02,.11,H,0,0)};
      for(const x of[-.62,.62])for(const z of[-.6,.55])statue(x,z);flag('n',-.34);flag('n',.34);for(let i=0;i<10;i++)S('box',0x4a5a5c,R(-.5,.5),.022,R(-.5,.5),.09,.003,.008,0,R(0,3),0);return}
    if(id==='mess_hall'){mil();counter(.55,-.45,.5,H);for(let i=0;i<4;i++)S('cyl',0xc8d8e0,.55,.23,-.62+i*.12,.03,.06,.03);for(const [x,z] of[[-.45,-.35],[-.4,.35],[.12,.2]]){table(x,z,.3,.24,.12,0x6a5a40);for(const e of[-.22,.22])stool(x+e,z);S('cyl',0xe8c890,x,.16,z,.035,.06,.035)}flag('n',-.5,0x1a4a8a);flag('n',0,0x8a2a4a);flag('w',0,0x1a6a5a);inhabit([[.3,-.3],[-.1,.5],[.5,.3]]);return}
    if(id==='kitchen'){mil();for(const [x,z] of[[-.2,-.42],[-.2,.12],[.38,-.1]]){table(x,z,.44,.24,.13,0x6a5a48);for(let i=0;i<8;i++)S('ball',pick([0xa82828,0xd8a0a0,0xc8d8e0,0x8a9a60]),x+R(-.18,.18),.155,z+R(-.09,.09),R(.025,.06),.018,R(.02,.045));fish(x+.08,.175,z,0xb8c8d0,1.3);S('box',0xd0d4d8,x-.12,.158,z+.04,.11,.008,.035,0,R(0,3),0)}
      for(const [x,z] of[[-.64,.5],[.62,.45],[.62,-.6],[-.66,-.55]]){S('taper',0x9a7a44,x,.08,z,.2,.16,.2,PI,0,0);S('ring',0x6a5028,x,.16,z,.2,.2,.6,H,0,0);for(let i=0;i<5;i++)fish(x+R(-.05,.05),.17+R(0,.03),z+R(-.05,.05),undefined,1.1)}filth(20,[0x8a2a2a,0xc8d8e0,0x6a7a50]);inhabit([[.1,.45],[-.55,-.1]]);return}
    if(id==='armory'){mil();rack(-.3,-.66,.5);for(let i=0;i<4;i++){const x=.25+i*.13;S('cyl',0x8a7a5a,x,.24,-.76,.014,.48,.014);S('cone',0xc8ccd4,x,.52,-.76,.032,.09,.02)}S('box',WOOD,.45,.12,-.74,.55,.03,.07);for(const z of[-.2,.2,.5]){S('box',DWOOD,-.76,.1,z,.06,.2,.18)}S('cyl',0x8a7a5a,.3,.025,.45,.014,.45,.014,0,.6,H);return}
    if(id==='train_room'){mil();for(const x of[-.5,0,.5]){post(x,-.45,.2);S('taper',0xc8b078,x,.29,-.45,.15,.2,.1,PI,0,0);S('ball',0xc8b078,x,.43,-.45,.09,.09,.09);S('cyl',WOOD,x,.31,-.45,.02,.3,.02,0,0,H);S('ring',RED,x,.29,-.385,.08,.08,.8)}
      for(const x of[-.62,.62]){S('disc',0xe8e0c8,x,.26,.1,.26,.04,.26,0,0,H);for(const [s,c] of[[.19,RED],[.12,WHITE],[.05,RED]])S('disc',c,x+(x<0?.022+(.2-s)*.04:-.022-(.2-s)*.04),.26,.1,s,.006,s,0,0,H);post(x,.1,.16)}S('box',0x5a6a6c,0,.022,.3,.9,.006,.55);rack(.5,.55,.3);inhabit();return}
    if(id==='capt_room'){mil();carpet(0x6a1a28,.4);S('box',0x6a7478,0,.12,-.3,.56,.05,.3);for(const x of[-.2,.2])S('box',0x4a5458,x,.05,-.3,.1,.1,.24);scroll(-.12,-.3,.3);S('box',0xf0e8d0,.1,.15,-.3,.14,.006,.11);stool(0,-.52,0x4a5a60);
      flag('n',0,0x1a4a8a);armor(-.6,-.64,0x2a6a6a);armor(.6,-.64,0x2a6a6a);for(const u of[-.25,.25])panel('e',u,.34,.18,.3,0x2a4a54,P=>{P(0xd8dce0,0,0,.014,.26,.022,.5);P(0x8a7a5a,0,-.09,.05,.02,.024)});chandelier(0,0,.72);inhabit([[.4,.3],[-.4,.3]]);return}
    /* --- the village --- */
    sand(0x9a947c,18);
    const street=()=>{paved(.1,.52,[0x8a9a94,0x7a8a86,0x96a8a0])};
    const mhouse=(x,z,w=.4,c=0x8a9a90)=>{S('box',c,x,.14,z,w,.28,w*.8);S('dome',0x6a7a74,x,.27,z,w*1.1,w*.55,w*.9);S('disc',0x14201e,x,.11,z+w*.4+.006,w*.3,.008,w*.3,H,0,0);S('box',0x14201e,x,.055,z+w*.4+.006,w*.3,.11,.006);Gl('ball',0xfff0a0,x+w*.32,.2,z+w*.42,.04,.04,.02);coral(x-w*.6,z+w*.3,.09)};
    const lining=(k,f)=>sides(f,.34,k);
    if(id==='merfolk_enter'){street();for(const [x,z] of[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]])pyramid(x,z,z>0?.16:.26);
      for(const x of[-.66,.66]){S('box',0x6a9a98,x,.3,-.76,.34,.6,.2);S('cone',0x2a6a8a,x,.73,-.76,.34,.3,.24);for(const y of[.2,.42])Gl('ball',0xfff0a0,x,y,-.64,.045,.045,.02)}S('box',0x6a9a98,0,.6,-.82,1.0,.1,.1);
      rock(.62,.62,.26,0x7a7a72);for(let i=0;i<6;i++)S('box',0x2a2a28,.55+i%3*.06,.11+((i/3)|0)*.045,.73,.035,.008,.006,0,0,R(-.6,.6));for(let i=0;i<3;i++)merfolk([-.62,-.15,.6][i],[.5,.6,0][i],{s:.85,long:i===1});school(4);bubbles(10);return}
    if(id.startsWith('house_')){floorBoards(0x7a8a80,0x6a7a72);walls(0x8a9a90,.46,0x56706a);const nb=id==='house_3'?3:2;for(let i=0;i<nb;i++)sponge(-.5+i*.34,has('n')?.35:-.42,.2,.36);
      if(id==='house_2'){for(const u of[-.45,-.15,.15,.45])panel('s'===exits[0]?'n':'e',u,.34,.12,.34,0x3a4a48,P=>{P(0x8a7a5a,0,-.01,.014,.28,.022,.2);P(0xc8ccd4,-.03,.14,.035,.06,.024,.2)});for(const [x,z] of[[.6,.1],[-.64,.15],[.45,.55]])coral(x,z,.2)}
      else if(id==='house_3'){Gl('ball',0xfff4b0,0,.84,0,.24,.09,.24);S('ring',0x6a7a74,0,.84,0,.28,.28,.6,H,0,0);flames.push([0,TOP+.8,0,0xfff0b0])}
      else{table(.45,.0,.28,.24,.11,0x6a5a48);chest(-.6,.4,0x4a6a60);coral(.6,.5,.14);lamp(-.66,-.66,0xfff0a0)}inhabit();return}
    if(id.startsWith('road')){street();
      const lamps=()=>{for(const [x,z] of[[-.66,-.34],[.66,-.34],[-.66,.34],[.66,.34]])lamp(x,z,id==='road_2'?0xffd890:0x90f0d8)};
      if(id==='roadw_3'){rockWall(0x6a7068,.62);lamps();inhabit();return}
      lamps();bubbles(8);
      if(id==='road_1'){S('box',0x8a9a90,0,.1,-.66,.5,.2,.2);mhouse(-.56,-.66,.3);mhouse(.56,-.66,.3,0x7a8a80);S('box',0x6a5038,-.56,.36,-.48,.14,.1,.014);S('ball',0xa8683a,-.56,.355,-.468,.06,.075,.014);
        for(const x of[-.5,.5]){table(x,.58,.34,.18,.1,0x6a5a48);for(let i=0;i<6;i++)S('ball',pick([0xf0d8c8,0xe8687a,0x80c8d8,0xe0b040]),x+R(-.13,.13),.135,.58+R(-.05,.05),.035,.028,.035)}S('cyl',BLACK,.93,.45,-.3,.16,.9,.16);S('cone',BLACK,.93,1,-.3,.22,.2,.22)}
      else if(id==='road_2'){mhouse(-.45,-.66,.38);S('box',0x6a5038,-.45,.46,-.5,.16,.1,.014);fish(-.45,.46,-.485,0xc8e0f0,1.4);S('box',BLACK,.45,.3,.72,.36,.6,.22);S('dome',BLACK,.45,.6,.72,.36,.16,.22);school(3)}
      else if(id==='road_3'){mhouse(-.45,-.66,.4);mhouse(-.45,.68,.34);S('box',0x6a5038,-.45,.48,-.48,.15,.12,.014);S('taper',0x9aa0a8,-.45,.48,-.468,.1,.09,.014,PI,0,0);S('box',0x6a5038,-.18,.34,.62,.14,.14,.014);S('cyl',0x8a7a5a,-.18,.34,.635,.01,.15,.006,0,0,.7);S('cone',0xc8ccd4,-.228,.4,.635,.03,.05,.01,0,0,.7);
        S('cyl',BLACK,.84,.5,-.56,.24,1,.24);S('cone',BLACK,.84,1.1,-.56,.32,.22,.32);for(let i=0;i<4;i++)Gl('ball',0xffa040,-.35+R(-.1,.1),.2+R(0,.15),-.48,.014,.014,.014)}
      else{mhouse(-.5,-.64,.34);mhouse(.5,-.64,.34,0x7a8a80);if(id==='roadw_1'){mhouse(-.5,.68,.3);mhouse(.5,.68,.3)}coral(.62,.6,.13);coral(-.66,.55,.12)}
      inhabit();return}
    if(id!=='sanctuary')walls(0x8a9a90,.5,0x56706a);
    if(id==='drink'){for(const [x,z] of[[-.45,-.1],[-.3,.45],[.35,.3]]){S('ball',0x6a7a72,x,.07,z,.3,.14,.24);for(let i=0;i<2;i++)S('dome',0xf0d8c8,x-.05+i*.1,.14,z,.07,.04,.07)}counter(.25,-.4,.7);
      for(const y of[.24,.36]){S('box',WOOD,.2,y,-.82,1.1,.018,.07);for(let u=-.28;u<=.7;u+=.11){const c=pick([0xf0d8c8,0xe8a0b0,0x80c8d8,0xe0c060,0xb090e0]);S('dome',c,u,y+.01,-.81,.08,.07,.05);S('cyl',c,u,y+.075,-.81,.014,.03,.014)}}merfolk(.25,-.58,{s:.95});lamp(-.66,-.66,0xfff0a0)}
    else if(id==='bank'){S('box',BLACK,0,.28,-.66,.66,.56,.24);S('box',BLACK2,0,.24,-.535,.36,.44,.012);S('ring',GOLD,0,.26,-.525,.2,.2,.9);for(let i=0;i<4;i++){const a=i*.785;S('box',GOLD,0,.26,-.52,.2,.012,.008,0,0,a)}counter(0,-.2,.6);merfolk(.0,-.38,{s:.9,top:0x2a4a6a});for(const x of[-.18,.16])for(let i=0;i<4;i++)S('disc',GOLD,x,.21+i*.01,-.2,.055,.008,.055);for(const [x,z] of[[-.64,.4],[.64,.45],[-.66,-.4],[.66,-.3]])coral(x,z,.2)}
    else if(id==='sanctuary'){tiles(0x2e2a34,0x2a2630,4);blackWall(.56,bare);table(0,-.2,.46,.3,.14,0x8a6438);for(const [x,z] of[[-.36,-.2],[.36,-.2],[0,-.52]]){stool(x,z,0x8a6438);S('box',0x8a6438,x*1.18,.14,z<-.4?-.6:z,z<-.4?.1:.02,.14,z<-.4?.02:.1)}lantern(0,.3,-.2,0xffc070);for(const x of[-.6,.6])lantern(x,.36,-.68,0xffd090);fog('#f0d8b0',.07,1,.3)}
    else if(id==='fish_store'){S('box',0x7a7a72,0,.1,-.25,.66,.08,.28);for(const x of[-.24,.24])S('box',0x5a5a52,x,.04,-.25,.1,.08,.2);for(let i=0;i<4;i++)fish(-.22+i*.15,.165,-.25,undefined,1.4);merfolk(0,-.52,{s:.95,top:0x8a6a3a});
      for(const [x,z] of[[-.6,-.6],[.6,-.6],[-.62,.1],[.62,.15],[-.55,.55],[.55,.55]]){S('taper',0x9a7a44,x,.08,z,.2,.16,.2,PI,0,0);S('ring',0x6a5028,x,.16,z,.2,.2,.6,H,0,0);for(let i=0;i<6;i++)if(R()<.8)fish(x+R(-.05,.05),.17+R(0,.035),z+R(-.05,.05),undefined,1.1);else S('ball',0xe8687a,x,.18,z,.05,.035,.05)}}
    else if(id==='armorer'){counter(0,-.3,.6);merfolk(0,-.52,{s:.95});for(const x of[-.6,.6]){post(x,-.6,.18);S('taper',x<0?0xe8b8a0:0x8a9a90,x,.27,-.6,.17,.2,.1,PI,0,0);S('dome',x<0?0xf0e0d0:0x7a8a80,x,.38,-.6,.12,.11,.12);for(let i=0;i<9;i++)S('dome',x<0?0xf0d0c0:0xa8b8b0,x-.05+(i%3)*.05,.22+((i/3)|0)*.05,-.545,.045,.02,.045,H,0,0)}
      for(const u of[-.3,0,.3])panel('w',u,.3,.2,.22,0x5a706a,P=>{P(pick([0xf0d8c8,0xe8687a,0xb8c8c0]),0,0,.14,.16,.03);P(0x8a7a5a,0,0,.02,.18,.034)});coral(.62,.4,.18,0xe8687a);for(let i=0;i<6;i++)S('dome',0xf0e0d0,R(-.5,.5),.215,-.3,.07,.035,.06)}
    else if(id==='weapons'){counter(0,.2,.7);for(let i=0;i<8;i++){const x=-.3+i*.085;S('cyl',0x8a7a5a,x,.33,.2,.012,.3,.012,.45,0,0);S('cone',i%3?0xc8ccd4:0x9aa0a8,x,.47,.13,i%3?.028:.045,.08,.014,-2.7,0,0)}
      forge(-.5,-.62);anvil(-.2,-.3);anvil(.4,-.35);merfolk(-.2,-.5,{s:.95});merfolk(.4,-.55,{s:.95});for(const x of[-.2,.4])S('box',0x6a5038,x+.09,.27,-.38,.05,.04,.08,.4,0,0);rack(.35,-.72,.46);for(let i=0;i<6;i++)Gl('ball',0xffc040,.4+R(-.08,.08),.23+R(0,.1),-.33+R(-.06,.06),.012,.012,.012)}
    else{coral(.5,-.5,.2);lamp(-.66,-.66)}
    inhabit();return;
  }

  /* ---------- Midgaard ---------- */
  const MIDG_BEYOND='bag_room@academy beech1@mhouses bifrost_bridge@asgaard chestnut1@mhouses ent_tower@sorcerer entrance@arena entrance@clericguild entrance@fightersguild entrance@mageguild entrance@thievesguild entrance_hall@kingc mon_yard@paladin_guild n_incline@etznab out_egate@ratswarf out_ngate@moor out_wgate@cypress plot1@mhouses plot2@mhouses plot3@mhouses plot4@mhouses river1@torsbay river@cypress rn_003@midwalls rn_004@midwalls rn_005@midwalls rn_006@midwalls rn_009@midwalls rn_010@midwalls rn_011@midwalls rn_014@midwalls rn_015@midwalls rn_016@midwalls rn_019@midwalls sewerexit2@midsewers sewerexit@midsewers underbridge@midsewers'.split(' ');
  if(zone==='midgaard'||MIDG_BEYOND.includes(r.id)){
    const n=+(id.match(/\d+$/)||[0])[0], mobs=r.mobs||[], lo=id;
    const bare=['n','s','e','w'].filter(k=>!has(k));
    const sides=(f,step=.27,which=bare)=>{for(const k of which){const [x,z]=DIR[k];for(let u=-.74;u<=.75;u+=step)f(x?x*.84:u,z?z*.84:u,k)}};
    /* --- creatures and folk --- */
    const dog=(x,z)=>{S('ball',0x9a6a3a,x,.1,z,.19,.1,.09);for(const a of[-.06,.06])for(const b of[-.03,.03])S('cyl',0x7a5030,x+a,.035,z+b,.022,.07,.022);S('ball',0x9a6a3a,x+.11,.16,z,.08,.075,.07);for(const e of[-.025,.025])S('cone',0x5a3818,x+.1,.21,z+e,.025,.05,.02);S('cyl',0x7a5030,x-.11,.15,z,.016,.11,.016,0,0,.8)};
    const cat=(x,z)=>{S('ball',0xc08850,x,.04,z,.08,.06,.06);S('ball',0xc08850,x+.045,.085,z,.045,.045,.04);for(const e of[-.012,.012])S('cone',0xc08850,x+.045,.118,z+e,.015,.028,.012);S('cyl',0xc08850,x-.05,.08,z,.01,.09,.01,0,0,.5)};
    const duck=(x,z,c=0x8a6a40,y=.02)=>{S('ball',c,x,y+.035,z,.1,.06,.07);S('ball',c===WHITE?WHITE:0x2a6a3a,x+.045,y+.085,z,.045,.045,.042);S('cone',0xe0a020,x+.075,y+.08,z,.018,.035,.018,0,0,-H);S('cone',c,x-.055,y+.05,z,.03,.04,.03,0,0,1.2)};
    const swan=(x,z)=>{duck(x,z,WHITE);S('cyl',WHITE,x+.05,.12,z,.018,.1,.018,0,0,-.3);S('ball',WHITE,x+.07,.175,z,.04,.035,.032);S('cone',0xe07020,x+.1,.17,z,.015,.035,.015,0,0,-H)};
    const ant=(x,z)=>{for(const [dx,s] of[[-.08,.1],[0,.065],[.07,.075]])S('ball',0x3a1810,x+dx,.07,z,s,s*.75,s*.75);for(let i=0;i<6;i++){const e=i<3?1:-1,k=(i%3)-1;S('cyl',0x1a0c08,x+k*.04,.045,z+e*.06,.009,.1,.009,e*.9,0,k*.4)}for(const e of[-.02,.02])S('cyl',0x1a0c08,x+.11,.11,z+e,.005,.07,.005,0,0,-.9)};
    const raven=(x,z)=>{S('ball',0x14141a,x,.06,z,.07,.055,.05);S('ball',0x14141a,x+.04,.1,z,.04,.04,.038);S('cone',0x4a4a50,x+.07,.098,z,.014,.035,.014,0,0,-H);S('cone',0x14141a,x-.05,.06,z,.03,.06,.012,0,0,1.5);for(const e of[-.012,.012])S('cyl',0x2a2a2a,x+e,.02,z,.005,.04,.005)};
    const reindeer=(x,z)=>{horse(x,z,0x8a6040,.85);for(const e of[-1,1]){S('cyl',0xd8c8a0,x+.17,.39,z+e*.035,.012,.12,.012,e*.5,0,0);S('cyl',0xd8c8a0,x+.2,.42,z+e*.06,.008,.07,.008,e*.2,0,-.8)}S('ball',0xd02020,x+.24,.3,z,.022,.022,.022)};
    const guard=(x,z)=>person(x,z,0x6a2028,{s:.9,spear:true,hat:0x8a8e98,belt:GOLD});
    const COL=[0x5a6a8a,0x8a3a34,0x4a7a50,0x7a5a8a,0xa07830,0x3a5a6a,0x6a4a30];
    const folk=(x,z,a)=>{
      if(/fido/.test(a))return dog(x,z); if(/kitten/.test(a))return cat(x,z); if(/reindeer/.test(a))return reindeer(x,z);
      if(/duckling/.test(a))return duck(x,z,0xe8d050); if(/swan is/.test(a))return swan(x,z); if(/duck/.test(a))return duck(x,z);
      if(/worker ant/.test(a))return ant(x,z); if(/raven/.test(a))return raven(x,z); if(/sparrow/.test(a)){raven(x,z);return}
      if(/temple guard is lying/.test(a)){S('ball',0xd8d0c0,x,.05,z,.24,.07,.11);S('ball',0xe8c098,x+.15,.055,z,.07,.07,.07);return}
      if(/cityguard|gate guard|wall guard|captain of the guard|lieutenant/.test(a))return guard(x,z);
      if(/assassin|warrior of darkness|dark, armor/.test(a)){person(x,z,0x14121a,{s:.95,hat:0x14121a,sword:true});eyes(x,.27,z+.045,0xff3020);return}
      if(/beggar/.test(a)){person(x,z,0x5a4a34,{s:.72,hair:0x8a8478});S('disc',0x9a8a60,x,.012,z+.09,.07,.02,.07);return}
      if(/dwarf|gnome|half elf/.test(a))return person(x,z,pick(COL),{s:.68,hair:0xa85020,belt:DWOOD});
      if(/mayor/.test(a))return person(x,z,0x7a2040,{s:1,hair:0xc8c8c8,belt:GOLD});
      if(/priestess|brother|sexton|sage|librarian|mage|disciple|randall|arjuna/.test(a))return person(x,z,pick([0x6a5a3a,0x3a4a7a,0x7a3a6a,0xd8d0c0]),{hair:0x9a9488,belt:0x4a3a2a});
      person(x,z,pick(COL),{s:R(.85,1),hair:pick([0x181418,0x5a3818,0xa87838])})};
    const inhabit=(sp=[[-.34,.3],[.36,.34],[.38,-.28],[-.38,-.26],[.08,.52],[-.08,-.44],[-.6,.06],[.6,.02]])=>{let i=0;
      for(const s of mobs){const a=s.toLowerCase(),k=Math.min(4,+((s.match(/^\[x(\d+)\]/)||[0,1])[1]));for(let j=0;j<k&&i<sp.length;j++){const [x,z]=sp[i++];folk(x,z,a)}}};
    /* --- shared fixtures --- */
    const lamp=(x,z,c=0xffd890)=>{S('cyl',IRON,x,.17,z,.022,.34,.022);S('box',IRON,x,.35,z,.07,.012,.07);Gl('ball',c,x,.385,z,.055,.065,.055);S('cone',IRON,x,.43,z,.09,.04,.09);flames.push([x,TOP+.4,z,c])};
    const bench=(x,z,c=WHITE)=>{S('box',c,x,.08,z,.3,.018,.1);S('box',c,x,.16,z-.05,.3,.08,.014);for(const e of[-.13,.13])S('box',DSTONE,x+e,.04,z,.02,.08,.09)};
    const manhole=(x,z)=>{S('disc',0x2a2a30,x,.026,z,.22,.008,.22);S('ring',IRON,x,.03,z,.22,.22,.8,H,0,0);for(const e of[-.05,0,.05])S('box',0x14141a,x+e,.032,z,.012,.004,.14)};
    const hedge=(k,c=0x2e5a2a)=>sides((x,z)=>{S('box',c,x,.09,z,x>.8||x<-.8?.13:.27,.18,x>.8||x<-.8?.27:.13);for(let i=0;i<4;i++)S('ball',pick([c,c+0x0c180c,0x3a6a30]),x+R(-.1,.1),R(.14,.21),z+R(-.1,.1),.09,.06,.09)},.27,k);
    const merlon=k=>{const [x,z]=DIR[k],low=k==='s';const h=low?.14:.46;for(let u=-.82;u<=.83;u+=.205){S('box',pick([0x8a8690,0x807c86,0x928e98]),x?x*.97:u,h/2,z?z*.97:u,x?.12:.2,h,z?.12:.2);if(!low)S('box',0x9a96a0,x?x*.97:u,h+.04,z?z*.97:u,x?.12:.09,.08,z?.12:.09)}};
    const chestnut=(x,z,h=.58)=>{oak(x,z,h,0x4a7a2e);for(let i=0;i<4;i++)S('ball',0x8a4a20,x+R(-.1,.1),R(.015,.025),z+R(-.1,.1),.028,.022,.028)};
    const beech=(x,z,h=.62)=>{S('cyl',0xc0b8a8,x,h*.3,z,.04,h*.6,.04);for(let i=0;i<5;i++)S('ball',pick([0x5a9a3a,0x6aaa48,0x4a8a34]),x+R(-.08,.08),h*R(.6,.95),z+R(-.08,.08),h*.3,h*.24,h*.3)};
    const hs=(k,u,w=.44,c,roof)=>{const [x,z]=DIR[k];const low=k==='s';house(x?x*.86:u,z?z*.86:u,w,c??pick([0xd8ccb0,0xc8b898,0xe0d8c8,0xb89878]),roof??pick([0x6a3a30,0x3a4656,0x5a4a3a]),{h:low?.13:R(.3,.4)})};
    const built=(c,roofs)=>{for(const k of bare){hs(k,-.45,.5,c);hs(k,.45,.5,c)}};
    const shopfront=(k,sign,c=0xd8ccb0)=>{const [x,z]=DIR[k];hs(k,has(k)?-.6:0,has(k)?.38:.72,c);const u=has(k)?-.6:0;const px=x?x*.66:u+.14,pz=z?z*.66:u+.14;post(px,pz,.34);S('box',DWOOD,px,.33,pz,.16,.1,.02);sign&&sign(px,.33,pz+.016)};
    const cobbles=(w=.56,cols)=>paved(.03,w,cols);
    const signDot=c=>(x,y,z)=>Gl('ball',c,x,y,z,.06,.06,.01);
    /* ---------- the walls, gates and bridges ---------- */
    const stoneRoom=()=>{tiles(0x7a7680,0x6e6a74,5);walls(0x8a8690,.62,0x5a565e,.3)};
    const gatehouse=axis=>{stoneRoom();
      for(const s of axis==='ew'?['e','w']:['n','s']){const [x,z]=DIR[s];const hh=s==='s'?.14:.56;for(let u=-.24;u<=.25;u+=.08){S('box',IRON,x?x*.95:u,hh/2+(s==='s'?0:.16),z?z*.95:u,.018,hh*.5,.018)}for(const e of[-.34,.34])S('box',DWOOD,x?x*.9:e*1.1,hh/2,z?z*.9:e*1.1,x?.04:.17,hh,z?.04:.17)}
      for(const a of[-.6,.6])for(const k of bare){const [x,z]=DIR[k];if(k!=='s')S('box',0x141018,x?x*.855:a,.3,z?z*.855:a,x?.01:.035,.2,z?.01:.035)}
      for(const a of[-.3,.3])for(const b of[-.3,.3]){S('disc',0x0c0a10,a,.018,b,.09,.006,.09);S('ring',DSTONE,a,.02,b,.11,.11,.7,H,0,0)}
      for(const [x,z] of[[-.7,-.7],[.7,-.7]])flame(x,.3,z)};
    const flame=(x,y,z)=>{S('cyl',DWOOD,x,y-.05,z,.02,.1,.02);Gl('cone',0xffa030,x,y+.04,z,.055,.1,.055);flames.push([x,TOP+y+.05,z,0xffa040])};
    const moatBridge=(axis,dry,trash)=>{const v=axis==='ns';S('box',dry?0x4a3c2c:0x1c2c34,0,.004,0,1.82,.008,1.82);
      if(!dry){S('box',0x2a3a2e,0,.009,0,1.82,.004,1.82);W('box',0x3a5a48,0,.02,0,1.82,.006,1.82)}
      for(let i=0;i<14;i++)S('box',pick([0x6a5a48,0x8a8070,0x4a3a2a]),(R()<.5?-1:1)*R(.34,.85)*(v?1:0)+(v?0:R(-.85,.85)),.028,(R()<.5?-1:1)*R(.34,.85)*(v?0:1)+(v?R(-.85,.85):0),trash?R(.04,.11):.04,.016,.05,0,R(0,3),0);
      for(let u=-.85;u<=.86;u+=.115)S('box',pick([0x8a6434,0x7a5428,0x93703c]),v?0:u,.06,v?u:0,v?.5:.105,.035,v?.105:.5);
      for(const e of[-.28,.28])for(let u=-.84;u<=.85;u+=.14){S('ring',IRON,v?e:u,.16+Math.abs(u)*.14*((v?u<0:u<0)?1:.3),v?u:e,.07,.07,1.6,0,v?H:0,(Math.round(u*7)%2)*H)}
      for(const e of[-.28,.28])for(const u of[-.82,.82]){S('box',DSTONE,v?e:u,.13,v?u:e,.09,.22,.09)}};
    const wallRoad=()=>{road(0x7a6a50,.5);cobbles(.46);
      const corner=['wall_rd3','wall_rd6','wall_rd11','wall_rd14'].includes(id);
      let side=['n','s','e','w'].filter(k=>!has(k));
      const outer={1:'w',2:'w',15:'w',16:'w',4:'s',5:'s',7:'e',8:'e',9:'e',10:'e',12:'n',13:'n'}[n];
      if(corner){for(const k of side)merlon(k)}else if(outer&&!has(outer))merlon(outer);
      for(const k of side.filter(k=>corner?false:k!==outer)){hs(k,-.45,.46);hs(k,.45,.46)}
      if(corner){const t={wall_rd3:[-.66,.62],wall_rd6:[.66,.62],wall_rd11:[.66,-.66],wall_rd14:[-.66,-.66]}[id],low=t[1]>0;const h=low?.3:.95;
        S('cyl',0x8a8690,t[0],h/2,t[1],.42,h,.42);for(let a=0;a<8;a++)S('box',0x9a96a0,t[0]+Math.cos(a*.785)*.18,h+.035,t[1]+Math.sin(a*.785)*.18,.07,.07,.07);if(!low)S('cone',ROOF,t[0],h+.2,t[1],.48,.3,.48);
        S('box',0x3a2010,t[0],.11,t[1]+(low?-.212:.212),.14,.22,.02);for(const e of[.06,.16])S('box',IRON,t[0],e,t[1]+(low?-.226:.226),.14,.014,.006)}};
    /* ---------- the water ---------- */
    const RIVER=0x2a6e94;
    const ripples=(z0,z1,k=16)=>{for(let i=0;i<k;i++)W('box',0x9ad0e8,R(-.8,.8),.035,R(z0,z1),R(.08,.2),.003,.012)};
    const waterfront=south=>{ // south bank of the river when `south`, else north bank
      S('box',0x8a847a,0,.004,0,1.82,.008,1.82);const wz=south?-.66:.66;water(0,wz,1.82,.5,RIVER);ripples(wz-.2,wz+.2,11);
      for(let u=-.84;u<=.85;u+=.14)if(Math.abs(u)>.2||!has(south?'n':'s'))S('box',pick([0x8a8478,0x7a7468]),u,.035,south?-.4:.4,.13,.06,.07);
      for(let i=0;i<70;i++){const x=R(-.85,.85),z=south?R(-.32,.34):R(-.34,.32);S('ball',pick([0x9a948a,0x8a847c,0xaaa498,0x78726a]),x,.014,z,R(.07,.11),.02,R(.06,.1))}};
    /* ---------- indoors ---------- */
    const shopRoom=(wc=0xe8e4dc,floor=()=>floorBoards())=>{floor();walls(wc,.54,DWOOD,.26)};
    const sawdust=()=>{floorBoards(0x8a7050,0x7a6044);for(let i=0;i<90;i++)S('box',pick([0xd8b878,0xc8a060,0xe8cc90]),R(-.8,.8),.018,R(-.8,.8),R(.015,.04),.006,.014,0,R(0,3),0)};
    const cobweb=()=>{web(-.7,.5,-.82,.24);web(.72,.46,-.82,.2)};
    const hearth=(x,z,face='n')=>{S('box',DSTONE,x,.14,z,.34,.28,.16);S('box',0x100804,x,.09,z+.085,.2,.16,.008);Gl('cone',0xff8020,x,.08,z+.1,.11,.13,.03);Gl('cone',0xffc040,x+.03,.07,z+.11,.06,.09,.02);S('box',DSTONE,x,.45,z-.03,.18,.36,.1);flames.push([x,TOP+.2,z+.2,0xff7020])};
    const casks=(x,z,k=3)=>{for(let i=0;i<k;i++)barrel(x+i*.16,z,.9)};
    const cage=(x,y,z,s=1)=>{S('box',0x6a5a48,x,y,z,.18*s,.014,.14*s);S('box',0x6a5a48,x,y+.15*s,z,.18*s,.014,.14*s);for(let a=-2;a<=2;a++){S('box',IRON,x+a*.042*s,y+.075*s,z+.065*s,.006,.15*s,.006);S('box',IRON,x+a*.042*s,y+.075*s,z-.065*s,.006,.15*s,.006)}};
    const window_=(face,u,y=.3,c=0xc8e4f8,bars=false)=>panel(face,u,y,.24,.26,c,P=>{P(DWOOD,0,0,.016,.26,.02);P(DWOOD,0,0,.24,.016,.02);if(bars)for(const e of[-.08,-.03,.03,.08])P(IRON,e,0,.012,.28,.03)});
    const mosaic=(face,u,y=.36)=>{panel(face,u,y,.24,.4,0x2a2438,P=>{for(let i=0;i<4;i++)for(let j=0;j<7;j++)P(pick([0xd03040,0x3060d0,0x30a060,0xe0c030,0x8040b0,0x30b0c0]),-.08+i*.053,-.16+j*.054,.046,.048,.022)});flames.push([face==='n'?u:(face==='w'?-.6:.6),TOP+y,face==='n'?-.6:u,0xc0a8ff])};
    const pew=(x,z)=>{S('box',DWOOD,x,.07,z,.42,.022,.09);S('box',DWOOD,x,.13,z+.045,.42,.11,.016);for(const e of[-.2,.2])S('box',0x3a2414,x+e,.06,z+.01,.022,.14,.11)};
    const pillar=(x,z,h=.8,c=0xf0ece0)=>{const hh=z>.4?h*.3:h;S('disc',0xc8c4b8,x,.03,z,.17,.06,.17);S('cyl',c,x,hh/2,z,.11,hh,.11);S('disc',0xc8c4b8,x,hh,z,.16,.05,.16)};
    const plaques=()=>{for(let i=0;i<6;i++){const x=(i%2?.26:-.26),z=-.5+Math.floor(i/2)*.45;S('box',0x8a7a6a,x,.018,z,.18,.008,.3);for(let j=0;j<3;j++)S('box',0x4a3a30,x,.024,z-.08+j*.05,.11,.003,.012);S('ball',0x6a5a4a,x,.03,z+.09,.05,.015,.07)}};
    const candle=(x,y,z,h=.13)=>{S('cyl',0xf4ecd4,x,y+h/2,z,.032,h,.032);Gl('cone',0xffc850,x,y+h+.03,z,.028,.06,.028);flames.push([x,TOP+y+h+.04,z,0xffc860])};
    const odin=(x,z)=>{S('box',DSTONE,x,.07,z,.26,.14,.22);S('taper',0xa8a49a,x,.33,z,.18,.38,.14);S('ball',0xa8a49a,x,.57,z,.11,.12,.11);S('ball',0xd8d4c8,x,.51,z+.055,.08,.11,.04);S('cone',0x8a867e,x,.66,z,.19,.09,.19);S('box',0x141418,x+.028,.58,z+.056,.03,.016,.006);S('cyl',0x8a7a5a,x+.14,.42,z,.016,.7,.016);S('cone',GOLD,x+.14,.8,z,.04,.1,.025);for(const e of[-1,1])raven(x+e*.19,z+.03)};
    const bed4=(x,z)=>{bed(x,z,0x8a1a24,.4,.5);for(const a of[-.19,.19])for(const b of[-.23,.23])S('cyl',DWOOD,x+a,.2,z+b,.025,.4,.025);S('box',0x6a1420,x,.42,z,.44,.03,.54);for(const a of[-.19,.19])S('box',0x7a1828,x+a,.27,z-.22,.07,.26,.03)};
    const shields=(k=4)=>{for(let i=0;i<k;i++){const u=-.55+i*1.1/(k-1);panel('n',u,.34,.16,.2,pick([0x8a2a24,0x2a4a7a,0x6a6e78]),P=>{P(GOLD,0,0,.04,.16,.022);P(GOLD,0,.02,.12,.035,.022);P(0xc8ccd4,0,-.08,.06,.06,.02,.785)})}};
    const stairwell=(up,down,stone=true)=>{const c=stone?0x8a8690:WOOD;S('cyl',DSTONE,0,.36,0,.09,.72,.09);const k=18;for(let i=0;i<k;i++){const a=i*.42,y=.03+i*.033;if(Math.sin(a)<.55||y<.2)S('box',i%2?c:c+0x0a0a0a,Math.cos(a)*.22,y,Math.sin(a)*.22,.34,.035,.14,0,-a,0)}};
    const tower=(top=false)=>{tiles(0x6e6a72,0x64606a,5);walls(0x8a8690,.6,0x5a565e,.26)};
    const belfry=()=>{floorBoards(0x8a6a44,0x7a5a38);for(const x of[-.82,.82])for(const z of[-.82,.82]){const h=z>0?.2:.95;S('box',0x8a8690,x,h/2,z,.14,h,.14)}
      S('box',DWOOD,0,.93,-.82,1.78,.08,.1);for(const x of[-.82,.82])S('box',DWOOD,x,.93,-.45,.1,.08,.8);
      for(let i=0;i<28;i++){const x=R(-1.02,1.02),z=R(-1.05,-.98);S('box',pick([0x8a5a40,0x9a7a5a,0x5a6a7a,0xb89a70]),x,-.02,z,R(.05,.1),R(.04,.12),.06)}
      stairs(.5,.3,false,STONE)};
    /* ---------- parks ---------- */
    const lawn=(c=0x5a8a38)=>{S('box',c,0,.005,0,1.82,.01,1.82);for(let i=0;i<30;i++)S('ball',pick([0x66983e,0x4e7e30,0x72a046]),R(-.85,.85),.011,R(-.85,.85),R(.08,.2),.008,R(.08,.2))};
    const gravel=(w=.36)=>{road(0xb8a888,w);for(let i=0;i<70;i++){const d=exits[i%Math.max(1,exits.length)]||'n',[x,z]=DIR[d],t=R(0,1),o=R(-w/2+.04,w/2-.04);S('ball',pick([0xc8bca0,0xa89878,0xd8ccb0]),x*t+(z?o:0),.022,z*t+(x?o:0),.03,.012,.028)}};
    const parkTrees=(k=6)=>{scatter(k,(x,z)=>{const h=R(.4,.62)*(z>.35?.6:1);R()<.6?oak(x,z,h,0x4a8a34):beech(x,z,h)},.3,.38);grass(16);for(let i=0;i<8;i++){const p=free(.24,.2);if(p)flower(p[0],p[1],pick([WHITE,0xf0d040,0xe870a0,0x8a9af0]))}};
    /* ===== neighbouring zones ===== */
    if(zone!=='midgaard'){
      const z_=zone;
      if(z_==='midwalls'){tiles(0x6e6a74,0x625e68,4);walls(0x8a8690,.6,0x5a565e,.3);for(const k of bare)if(k!=='s'){const [x,z]=DIR[k];for(const a of[-.4,0,.4])S('box',0x141018,x?x*.855:a,.3,z?z*.855:a,x?.01:.035,.2,z?.01:.035)}rack(-.45,-.74);flame(.66,.3,-.7);barrel(.62,.55);return}
      if(z_==='midsewers'){caveFloor(0x3a3830);rockWall(0x4a4a44,.5);water(0,0,.6,1.82,0x4a6a3a);puddle(5);filth(16);for(let i=0;i<3;i++){const p=free(.2,.3);if(p)rat(p[0],p[1])}fog('#607040',.18,3,.16);return}
      if(z_==='mhouses'){if(id.startsWith('plot')){S('box',0x6a5a3a,0,.005,0,1.82,.01,1.82);grass(20);for(const x of[-.5,.5])for(const z of[-.5,.4]){post(x,z,.14);}for(const z of[-.5,.4])S('box',0xf0e8d0,0,.12,z,1,.006,.006);S('box',WOOD,.1,.23,0,.26,.16,.02);post(.1,0,.2)}
        else{road(0x7a6a50,.5);cobbles(.46);for(const k of bare){hs(k,-.45,.48);hs(k,.45,.48)}(id.startsWith('beech')?beech:chestnut)(-.66,-.62,.5);(id.startsWith('beech')?beech:chestnut)(.66,.6,.3);lamp(.62,-.6)}return}
      if(z_==='moor'){S('box',0x4a4a30,0,.005,0,1.82,.01,1.82);trail();for(let i=0;i<40;i++){const p=free(.2,.2);if(p)tuft(p[0],p[1],pick([0x7a7040,0x8a6a7a,0x5a5a34]),1.4)}stones(8);fog('#c0c8c0',.3,4,.14);return}
      if(z_==='cypress'){S('box',0x2a3a22,0,.005,0,1.82,.01,1.82);if(id==='river'){water(0,0,1.82,.8,RIVER);ripples(-.35,.35);for(const z of[-.66,.66])for(const x of[-.6,-.1,.5])pine(x,z,z>0?.4:.85,0x2a4a2c)}else{trail(.34,0x6a5438);scatter(9,(x,z)=>pine(x,z,R(.6,1)*(z>.35?.5:1),0x23462c),.28,.34);weeds(10)}fog('#2a4030',.18,2,.35);return}
      if(z_==='ratswarf'){S('box',0x7a6a48,0,.005,0,1.82,.01,1.82);trail(.5,0x8a7450);for(const x of[-.66,.66])for(const z of[-.6,.55]){tuft(x,z,0x9a9a4a,2)}post(-.55,-.4,.36);S('box',WOOD,-.45,.33,-.4,.26,.07,.02);S('box',GOLD,-.45,.33,-.388,.18,.012,.004);grass(26);stones(8);return}
      if(z_==='etznab'){S('box',0x6a6040,0,.005,0,1.82,.01,1.82);trail(.32,0x8a7450);for(const x of[-.7,.7])for(const z of[-.6,.2]){S('dome',0x7a7260,x,0,z,.44,R(.2,.4),.36)}grass(20);stones(10);return}
      if(z_==='torsbay'){S('box',0x6a7a50,0,.005,0,1.82,.01,1.82);water(0,0,1.82,.9,0x2a7a9a);ripples(-.4,.4,22);reedsT();raft(.0,0);return}
      if(z_==='asgaard'){rainbowDeck(true);for(let i=0;i<10;i++)Gl('ball',0xfff0b0,R(-.8,.8),R(.2,.8),R(-.8,.8),.012,.012,.012);for(const x of[-.55,.55]){S('cyl',GOLD,x,.34,-.6,.1,.68,.1);S('ball',GOLD,x,.72,-.6,.14,.14,.14)}S('arch',GOLD,0,.62,-.6,1.1,.8,.6);return}
      if(z_==='sorcerer'){tiles(0x3a3048,0x322840,5);walls(0x4a4258,.6,0x2a2438,.3);stairs(.45,-.45,true,DSTONE);for(const x of[-.6,.6]){S('cyl',IRON,x,.14,-.62,.04,.28,.04);Gl('ball',0xa060ff,x,.32,-.62,.09,.09,.09);flames.push([x,TOP+.36,-.62,0xa060ff])}return}
      if(z_==='arena'){S('box',0xc8ac70,0,.005,0,1.82,.01,1.82);for(const k of bare){const [x,z]=DIR[k];const h=k==='s'?.14:.5;for(let u=-.6;u<=.61;u+=.4){S('box',0xb8a888,x?x*.92:u,h/2,z?z*.92:u,x?.1:.14,h,z?.1:.14);if(k!=='s')S('arch',0xc8b898,x?x*.92:u+.2,h*.66,z?z*.92:u+.2,.26,.26,.8,0,x?H:0,0)}}for(let i=0;i<20;i++)S('disc',0x7a2a20,R(-.6,.6),.015,R(-.6,.6),R(.02,.06),.004,R(.02,.05));sword_(-.3,.2);sword_(.35,-.25);return}
      if(z_==='academy'){floorBoards(0x6a5a44,0x5a4a38);walls(0x7a7260,.46);filth(46,[0x6a5a3a,0x8a7a5a,0x4a3a2a,0x9a3a2a]);for(let i=0;i<4;i++){const p=free(.2,.25);if(p)sack(p[0],p[1],0x6a6a4a)}for(let i=0;i<2;i++){const p=free(.2,.2);if(p)rat(p[0],p[1])}return}
      if(z_==='kingc'){tiles(0xd8d0c0,0x9a2a30,6);walls(0xd0c8b8,.7,GOLD,.3);carpet(RED,.34);for(const x of[-.58,.58])for(const z of[-.55,.2])pillar(x,z,.85);chandelier(0,0,.7);return}
      if(z_==='paladin_guild'){lawn(0x5a7a3a);gravel(.34);for(const x of[-.66,.66])for(const z of[-.6,.55])bush(x,z,.14);walls(0xb8b0a0,.42,DSTONE,.3);flag_(-.45,0x3060a0);flag_(.45,WHITE);return}
      const G={clericguild:[0xe0dcd0,()=>{tiles(0xe8e4d8,0xc8c4bc,6);walls(0xd8d4ca,.56,0xb0aca0,.26);odin(-.55,-.6);for(const z of[-.1,.3])pew(.52,z);candle(.6,.0,-.62,.2)}],
        fightersguild:[0,()=>{floorBoards(0x7a5030,0x6a4428);walls(0xb8a080,.5);weaponsWall();rack(-.5,.3);table(.45,.2,.34,.22);barrel(.66,-.5)}],
        mageguild:[0,()=>{tiles(0x4a4a78,0x40406a,6);walls(0x6a6a98,.6,0x3a3a68);S('ring',0x90d0ff,0,.022,0,.6,.6,.15,H,0,0);shelf(-.5,-.76,.5);for(const x of[-.55,.55])candle(x,0,.3,.2)}],
        thievesguild:[0,()=>{floorBoards(0x5a3c24,0x4a301c);walls(0x6a5a44,.46);counter(0,-.45,.8);casks(-.66,-.66,3);for(const [x,z] of[[-.45,.2],[.45,.25]]){table(x,z,.26,.26);stool(x-.2,z);stool(x+.2,z)}person(0,-.62,0x26301e,{s:.92,hat:0x1c2416});flame(.66,.3,-.7)}]}[z_];
      if(G){G[1]();return}
      trail();weeds(10);return}
    /* ===== Midgaard itself ===== */
    if(/^wall_rd/.test(id)){wallRoad();if(['wall_rd2','wall_rd11'].includes(id))manhole(.28,.28);
      if([9,16].includes(n)){const z=n===9?.66:-.66;} inhabit();return}
    if(/^in_.gate$/.test(id)){const g=id[3];road(0x7a6a50,.6);cobbles(.56);const [gx,gz]=DIR[g];
      for(const e of[-.52,.52]){const x=gx?gx*.82:e,z=gz?gz*.82:e,h=z>.5?.3:.82;S('cyl',0x8a8690,x,h/2,z,.34,h,.34);for(let a=0;a<6;a++)S('box',0x9a96a0,x+Math.cos(a*1.05)*.14,h+.035,z+Math.sin(a*1.05)*.14,.07,.07,.07);if(z<=.5)S('cone',ROOF,x,h+.18,z,.4,.24,.4)}
      const low=g==='s';S('box',0x7a7680,gx*.82,low?.16:.56,gz*.82,gx?.14:.72,.08,gz?.14:.72);if(!low)for(let u=-.28;u<=.29;u+=.14)S('box',0x9a96a0,gx*.82+(gz?u:0),.64,gz*.82+(gx?u:0),.06,.08,.06);
      for(const e of[-.27,.27])S('box',DWOOD,gx*.82+(gz?e:0),low?.07:.25,gz*.82+(gx?e:0),gx?.2:.035,low?.14:.5,gz?.2:.035);
      for(const k of bare){merlon(k)}inhabit();return}
    if(['rn_002','rn_008','rn_012','rn_017'].includes(id)){gatehouse(has('n')||has('s')?'ns':'ew');inhabit();return}
    if(id==='rn_001'){moatBridge('ew',true,false);inhabit();return}
    if(id==='rn_007'){moatBridge('ns',false,true);inhabit();return}
    if(id==='rn_013'){moatBridge('ew',false,false);fog('#304020',.2,3,.05);inhabit();person(-.4,.12,0x6a4a7a,{s:.95});table(-.55,.14,.18,.14,.08);for(let i=0;i<8;i++)Gl('ball',pick([GOLD,0x60c0ff,0xff5080]),-.55+R(-.07,.07),.1,.14+R(-.05,.05),.02,.02,.02);return}
    if(id==='rn_018'){moatBridge('ns',false,false);for(let u=-.8;u<=.81;u+=.2)S('box',IRON,0,.082,u,.52,.008,.03);return}
    /* --- the river --- */
    if(/^[ns]_prom/.test(id)){const south=id[0]==='s';waterfront(south);
      if(south){if([1,3,4,6].includes(n)){hedge(['s']);} else for(const x of[-.55,.55])hs('s',x,.5);
        if(n===2||n===5)bench(has('w')?.45:-.45,.2);lamp(n%2?.62:-.62,.3);
        for(const x of[-.5,.1,.56]){S('box',0x6a5038,x,.035,-.85,.3,.05,.05)}}
      else{if(n===1||n===3)for(const x of[-.54,.54])hs('n',x,.5,0xc8b898);else if(n===2){hs('n',-.58,.44);hs('n',.58,.44)}
        lamp(n%2?-.62:.62,-.28)}
      inhabit();return}
    if(/^wharf/.test(id)){waterfront(false);for(let i=0;i<22;i++)rock(R(-.85,.85),R(.34,.46),R(.05,.1),pick([0x8a8478,0x6a665c]));
      if(n===1){hs('n',0,.6,0x8a7a64);S('box',0x2a4a6a,0,.36,-.58,.16,.1,.02);raft(-.45,.66)}
      if(n===2){hs('n',0,.72,0x7a6a54);for(const x of[-.14,.14])S('box',0x8a6a44,x,.2,-.55,.12,.02,.01,0,0,.4);crate(-.6,-.2);crate(.62,-.24)}
      if(n===3){hs('n',0,.6,0xb8c0b0);S('ball',0xc8d8e0,0,.37,-.56,.16,.06,.02);S('cone',0xc8d8e0,-.11,.37,-.56,.06,.08,.02,0,0,-H);casks(.45,-.3,2)}
      barrel(-.66,.22);crate(.66,.24,.13);inhabit();return}
    if(id==='boat_bridge'){water(0,0,1.82,1.82,RIVER);ripples(-.8,.8,30);
      for(let u=-.85;u<=.86;u+=.115)S('box',pick([0x8a6434,0x7a5428]),0,.09,u,.52,.03,.105);
      for(const u of[-.6,0,.6]){S('ball',0x5a3a22,0,.04,u,.95,.11,.24);}for(const e of[-.26,.26])for(const u of[-.82,-.42,0,.42,.82])post(e,u,.2);
      for(const e of[-.26,.26])S('box',0xc8a870,e,.19,0,.012,.012,1.66);return}
    if(id==='river1'){water(0,0,1.82,1.82,RIVER);ripples(-.8,.8,34);for(let u=-.85;u<=.86;u+=.13)S('box',0x7a5428,u,.14,-.78,.12,.03,.28);for(const x of[-.7,-.2,.3,.75])post(x,-.66,.2);raft(.05,.2);for(const x of[-.78,.78])for(const z of[.6,.8])reed_(x,z);return}
    if(/_bridge$/.test(id)&&id!=='boat_bridge'){water(0,0,1.82,1.82,RIVER);ripples(-.8,.8,26);
      for(let u=-.84;u<=.85;u+=.14)for(const o of[-.21,-.07,.07,.21])S('box',pick([0x9a948a,0x8a847c,0xa8a296]),o,.16,u,.13,.06,.13);
      for(const u of[-.62,0,.62])S('box',0x7a7680,0,.07,u,.6,.13,.16);S('arch',0x6a666e,0,.01,-.31,.46,.3,1,0,H,0);S('arch',0x6a666e,0,.01,.31,.46,.3,1,0,H,0);
      for(const e of[-.31,.31]){S('box',0x8a8690,e,.24,0,.06,.11,1.7);S('box',0xa8a4ae,e,.31,0,.09,.03,1.72)}
      const wx=id==='west_bridge'?-.85:id==='east_bridge'?.85:0;
      if(wx){for(let u=-.8;u<=.81;u+=.2)S('box',0x8a8690,wx,u*u<.1?.5:.26,u,.14,u*u<.1?.16:.52,.2);S('arch',0x6a666e,wx,.1,0,.4,.4,1,0,H,0)}
      if(id==='royal_bridge'){for(const e of[-.31,.31])for(const u of[-.8,.8])lamp(e,u);stairs(.6,.45,false,STONE);person(.62,.62,0x14121a,{s:.7,hat:0x14121a})}
      for(const s of mobs){const a=s.toLowerCase();if(/janitor/.test(a))person(.1,.4,0x6a6a4a,{s:.9}),S('cyl',WOOD,.22,.34,.4,.014,.3,.014,0,0,.35);if(/raven/.test(a))raven(-.31,.1)}return}
    if(id==='warehouse'){floorBoards(0x6a5438,0x5a4630);walls(0x7a6a54,.6,DWOOD,.24);for(const u of[-.45,.45]){panel('n',u,.42,.3,.16,0x2a2418,P=>{for(const d of[-.05,0,.05])P(0x8a6a44,0,d,.32,.03,.03,R(-.15,.15))});Gl('box',0xf8e8b0,u,.42,-.83,.2,.008,.004);mist.push([u,TOP+.2,-.45,.5,'#d8c890',.12,u>0?1:2])}
      crate(-.62,-.6,.2);crate(-.4,-.64,.14);crate(-.62,-.6,.14,.2);crate(.6,.45,.18);barrel(.64,-.55);sack(-.6,.4,0x8a7a58);cobweb();filth(14,[0x8a8478,0x7a7468]);return}
    /* --- the Cathedral and its square --- */
    if(/^cth_square/.test(id)){S('box',0x9a948a,0,.004,0,1.82,.008,1.82);for(let i=0;i<8;i++)for(let j=0;j<8;j++)S('box',(i+j)%2?0xa8a298:0x969088,-.8+i*.229,.012,-.8+j*.229,.21,.008,.21);
      const wall={1:['n'],2:['n','w'],3:['w'],4:['s','w'],5:['s'],6:['s','e'],7:['e'],8:['n','e']}[n];
      for(const k of wall){const [x,z]=DIR[k],low=k==='s',h=low?.18:.82;if(!has(k)){S('box',0x9a96a0,x*.97,h/2,z*.97,x?.12:1.82,h,z?.12:1.82);if(!low)for(let u=-.6;u<=.61;u+=.4){S('box',0x2a2438,x*.9+(z?u:0),.42,z*.9+(x?u:0),x?.01:.13,.3,z?.01:.13);for(let c=0;c<5;c++)Gl('box',pick([0xd03040,0x3060d0,0x30a060,0xe0c030,0x8040b0]),x*.89+(z?u+R(-.03,.03):0),.3+c*.055,z*.89+(x?u+R(-.03,.03):0),x?.006:.06,.045,z?.006:.06)}for(const u of[-.82,-.4,0,.4,.82])S('box',0x8a8690,x*.9+(z?u:0),h/2,z*.9+(x?u:0),x?.08:.06,h,z?.08:.06)}
          else{S('arch',0x9a96a0,x*.94,.34,z*.94,.46,.6,1.4,0,x?H:0,0);for(const e of[-.27,.27])S('box',0x9a96a0,x*.94+(z?e:0),h/2,z*.94+(x?e:0),.12,h,.12)}}
      const twin=(x,z)=>{const h=z>.5?.3:1.05;S('box',0x8a8690,x,h/2,z,.32,h,.32);if(z<=.5){S('cone',ROOF,x,h+.2,z,.42,.42,.42,0,.785,0);S('box',0x141018,x,h*.7,z+.165,.09,.16,.01)}};
      if(n===1){twin(-.62,-.72);twin(.62,-.72)}if(n===2)twin(-.72,-.72);if(n===4)twin(-.72,.72);if(n===6)twin(.72,.72);if(n===8)twin(.72,-.72);
      if(n===5){twin(-.62,.72);twin(.62,.72);S('ball',GOLD,.62,.34,.55,.14,.14,.14)}
      if(n===1){S('box',0x8a8690,0,.62,-.9,.8,.2,.1);mosaic('n',0,.62)}
      if(n===2){for(const e of[-.3,.3])S('box',0x7a3a2a,.88,.3,e,.1,.6,.14);for(let u=-.2;u<=.21;u+=.07)S('box',IRON,0+u,.03,.9,.016,.06,.016)}
      if(n===3||n===7){const k=n===3?'e':'w';const [x]=DIR[k];for(const e of[-.3,.3]){const h=.5;S('box',0x7a6a5a,x*.95,h/2,e,.12,h,.12);S('ball',n===3?0x8060ff:GOLD,x*.95,h+.06,e,.09,.09,.09)}}
      lamp(n%2?.56:-.56,n>4?.5:-.4);inhabit();if(n===1&&!mobs.length)person(.3,.3,0x6a5a3a);return}
    if(id==='cth_road'){road(0x8a847a,.5);cobbles(.46);for(const x of[-.62,.62])for(const z of[-.55,.15])beech(x,z,.5);hs('s',-.6,.36);lamp(-.4,.55);lamp(.4,-.4);inhabit();return}
    if(id==='cth_entrance'){tiles(0xb8604a,0xa85440,6);walls(0xf4f2ec,.74,0xc8c4b8,.34);
      for(const x of[-.34,.34]){S('box',0x9a6a30,x*1.25,.3,-.86,.14,.6,.05,0,x>0?-.7:.7,0);for(const y of[.1,.3,.5])S('box',GOLD,x*1.25,y,-.82,.1,.02,.02)}
      for(const x of[-.62,.62])for(const z of[-.5,.35])pillar(x,z,.66,0xf4f2ec);inhabit();return}
    if(id==='cth_nave'){tiles(0xb8604a,0xa85440,7);walls(0xf4f2ec,.8,0xc8c4b8,.3);
      for(const x of[-.66,.66])for(const z of[-.6,0,.55])pillar(x,z,.86);
      for(const x of[-.34,.34])for(const z of[-.32,-.06,.2,.46]){pew(x,z)}
      for(const u of[-.45,.45])panel('n',u,.34,.2,.3,0xd8d4c8,P=>{for(let i=0;i<6;i++)P(0x5a4a30,0,.1-i*.04,.13,.012,.02)});
      for(let i=0;i<46;i++)S('box',pick([0xd03040,0x3060d0,0x30a060,0xe0c030,0x8040b0,0x30b0c0]),R(-.7,.7),R(.97,1.02),R(-.95,-.82),.08,.06,.03);
      odin(0,-.7);S('box',0xf0ece0,0,.1,-.5,.34,.06,.14);for(let i=0;i<12;i++)S('cone',0x1e4a28,R(-.17,.17),.15,-.5+R(-.04,.04),.05,.08,.05);candle(-.18,.1,-.5,.1);candle(.18,.1,-.5,.1);
      for(const s of mobs){const a=s.toLowerCase();if(/sigrun/.test(a))person(.14,-.44,0xf0ecd8,{hair:0xe0c060,belt:GOLD});else if(/stephen/.test(a))person(-.1,.3,0x6a5a3a)}return}
    if(/^cth_[we]_aisle$/.test(id)){tiles(0xb8604a,0xa85440,6);walls(0xf4f2ec,.66,0xc8c4b8,.3);const inner=id[4]==='w'?.48:-.48;
      for(const z of[-.5,-.2,.1,.4])pew(inner,z);plaques();stairs(-inner*1.05,.52,true,STONE);mosaic(id[4]==='w'?'w':'e',-.3);
      for(const s of mobs){const a=s.toLowerCase();if(/corpse/.test(a))folk(-.1,.62,a);else if(/janitor/.test(a))person(.05,.1,0x6a6a4a);else folk(-inner*.5,-.45+R(0,.3),a)}return}
    if(id==='cth_altar'){tiles(0xb8604a,0xa85440,6);walls(0xf4f2ec,.76,0xc8c4b8,.28);carpet(RED,.3);
      odin(0,-.74);S('box',GOLD,0,.12,-.45,.56,.2,.24);S('box',RED,0,.228,-.45,.6,.016,.28);for(let i=0;i<9;i++)S('ball',0xf8d870,-.24+i*.06,.12,-.325,.028,.06,.012);
      for(const x of[-.22,.22]){candle(x,.236,-.45,.2)}S('box',0x3a2010,.855,.2,.45,.03,.4,.24);for(const y of[.08,.32])S('box',IRON,.83,y,.45,.012,.02,.24);
      panel('w',.3,.32,.34,.24,0x6a4a2a,P=>{for(let i=0;i<8;i++)P(pick([PAPER,WHITE]),-.11+(i%4)*.074,i<4?.045:-.05,.055,.065,.022,R(-.15,.15))});
      for(const x of[-.6,.6])pillar(x,-.6,.8);return}
    if(id==='cth_sanctum'){floorBoards(0x8a2028,0x7a1a24);S('box',0x9a2430,0,.016,0,1.78,.006,1.78);walls(0xf4f2ec,.82,0xc8c4b8,.28);
      for(const u of[-.52,0,.52])mosaic('n',u,.48);
      for(let i=0;i<3;i++){const a=i*2.09+.5;S('cyl',GOLD,Math.cos(a)*.11,.11,-.2+Math.sin(a)*.11,.025,.24,.025,Math.sin(a)*-.3,0,Math.cos(a)*.3)}
      S('dome',GOLD,0,.29,-.2,.38,.17,.38,PI,0,0);S('ring',0xf8d870,0,.29,-.2,.38,.38,.6,H,0,0);Gl('cone',0xffa030,0,.35,-.2,.08,.15,.08);Gl('cone',0xffe080,0,.33,-.2,.045,.09,.045);flames.push([0,TOP+.45,-.2,0xffb040]);
      panel('e',-.3,.32,.36,.24,0x6a4a2a,P=>{for(let i=0;i<8;i++)P(pick([PAPER,WHITE]),-.12+(i%4)*.08,i<4?.045:-.05,.055,.065,.022,R(-.15,.15))});
      for(let i=0;i<20;i++)Gl('ball',pick([0xff6080,0x60a0ff,0x80ffb0,0xffe060]),R(-.6,.6),R(.2,.8),R(-.7,.3),.01,.01,.01);return}
    if(id==='mdonate'){tiles(0xd8d4c8,0xc8c4b8,5);walls(0xf4f2ec,.6,0xc8c4b8,.28);gold(0,-.3,30,.22);chest(-.45,-.62);sack(.45,-.55);for(const x of[-.66,.66])candle(x,0,-.66,.24);
      Gl('cone',0xfff8d0,0,.62,-.3,.3,.7,.3);flames.push([0,TOP+.7,-.3,0xfff0b0]);return}
    if(id==='crypt'){tiles(0x5a5458,0x524c50,5);walls(0x6a646a,.34,0x4a444a,.3);
      for(const x of[-.55,.55])for(const z of[-.45,.3]){const h=z>0?.3:.55;S('cyl',0x7a747a,x,h/2,z,.15,h,.15);S('disc',0x8a848a,x,h,z,.2,.05,.2);if(z<0){S('arch',0x6a646a,x,h,z+.37,.74,.3,.8,0,H,0)}}
      for(let i=0;i<14;i++)rock(R(-.8,.8),R(.45,.8),R(.03,.08),0x6a646a);S('box',0x8a827a,0,.09,-.6,.5,.18,.24);S('box',0x9a928a,0,.2,-.6,.54,.04,.28,0,.08,0);skeleton_();cobweb();fog('#8a8478',.14,2,.1);return}
    if(/^cth_(ne|nw|se|sw|n|s)_?stairs|^cth_._stairs|^cth_.._stairs/.test(id)){tower();stairwell();for(const [x,z] of[[-.72,-.72],[.72,-.72]])flame(x,.34,z);
      if(id==='cth_n_stairs1')S('box',0x3a2010,-.855,.2,.4,.03,.4,.24);inhabit([[.55,.5],[-.55,.55]]);return}
    if(/_tower$/.test(id)&&id.startsWith('cth')){belfry();
      if(id==='cth_n_tower'){for(const x of[-.5,.5])S('box',DWOOD,x,.5,-.35,.08,1,.08);S('box',DWOOD,0,1,-.35,1.14,.1,.12);S('dome',0xc89838,0,.55,-.35,.56,.42,.56);S('ring',GOLD,0,.56,-.35,.58,.58,1,H,0,0);S('ball',IRON,0,.55,-.35,.09,.12,.09);S('cyl',0xc8a870,.3,.45,-.2,.016,.9,.016)}
      else{for(const x of[-.45,-.15,.15,.45]){S('cyl',0x8a7a50,x,.62,-.6,.012,.2,.012);S('dome',pick([0xc89838,0xb0882c]),x,.42,-.6,.2,.16+x*.04,.2);S('ball',IRON,x,.42,-.6,.04,.05,.04)}S('box',DWOOD,0,.73,-.6,1.2,.05,.06);for(const x of[-.62,.62])S('box',DWOOD,x,.37,-.6,.06,.74,.06)
        S('ring',IRON,-.5,.2,-.15,.24,.24,1.4,0,.5,0);S('ring',IRON,-.36,.14,-.1,.16,.16,1.4,0,.5,0)}
      if(mobs.some(s=>/quasimodo/i.test(s))){person(.45,-.05,0x6a5a3a,{s:.75,hair:0x8a5a20});S('ball',0x6a5a3a,.41,.16,-.09,.12,.11,.11)}
      if(id==='cth_se_tower'){guard(-.4,.3);person(.55,-.45,0x14121a,{s:.95,sword:true});eyes(.55,.26,-.4,0xff3020)}return}
    /* --- School of Magic --- */
    if(/^mag_/.test(id)){
      if(id==='mag_yard'){S('box',0x6a6670,0,.004,0,1.82,.008,1.82);for(let i=0;i<8;i++)for(let j=0;j<8;j++)S('box',(i+j)%2?0x747078:0x66626c,-.8+i*.229,.012,-.8+j*.229,.21,.008,.21);
        for(const k of bare){const [x,z]=DIR[k],h=k==='s'?.16:.6;S('box',0x4a4652,x*.97,h/2,z*.97,x?.12:1.82,h,z?.12:1.82);if(k!=='s')for(const u of[-.5,0,.5])Gl('box',0x90a0ff,x*.905+(z?u:0),.34,z*.905+(x?u:0),x?.006:.1,.14,z?.006:.1)}
        for(const z of[-.5,.5]){const h=z>0?.34:1.0;S('cyl',0x54505c,.72,h/2,z,.28,h,.28);S('cone',0x3a2a5a,.72,h+.18,z,.36,.36,.36)}
        for(let i=0;i<4;i++)S('box',0x8a8690,.42+i*.07,.02+i*.02,0,.075,.04+i*.04,.5);lamp(-.5,-.55,0x9090ff);lamp(-.5,.55,0x9090ff);inhabit([[-.3,.3]]);return}
      if(id==='mag_hall'){tiles(0x55506a,0x4c4760,6);walls(0x7a7690,.66,0x4a4660,.28);stairs(.56,-.56,true,STONE);panel('e',.4,.36,.3,.26,0xa8742c,P=>{for(let i=0;i<6;i++)P(0x5a3a10,R(-.01,.01),.09-i*.036,R(.16,.24),.012,.02)});
        for(const x of[-.55,.55])for(const z of[-.45,.4])pillar(x,z,.7,0xb8b4c8);banner('n',-.3,0x3a1a5a,GOLD,.36);banner('n',.3,0x1a3a5a,GOLD,.36);inhabit();return}
      if(id==='mag_lecture'){floorBoards(0x7a5a38,0x6a4c30);walls(0x9a96a8,.54,DWOOD,.26);panel('e',-.2,.3,.68,.32,0x1a2a22,P=>{for(let i=0;i<9;i++)P(0xd8e8d8,R(-.2,.2),R(-.11,.11),R(.05,.18),.01,.02,R(-.4,.4))});
        for(const x of[-.55,-.2,.15])for(const z of[-.45,-.05,.38]){table(x,z,.19,.24,.11,DWOOD);stool(x-.15,z)}for(const x of[-.5,0,.5])S('box',0xbcd8f0,x,.08,.9,.2,.09,.02);person(.55,-.2,0x3a2a6a,{hair:0xd8d8d8,hat:0x2a1a50});inhabit();return}
      if(id==='mag_dormitory'){floorBoards(0x6a4c30,0x5c4028);walls(0x8a86a0,.34,DWOOD,.24);for(const x of[-.62,-.32,-.02])for(const z of[-.56,0,.52]){bed(x,z,pick([0x4a4a7a,0x6a3a5a,0x3a5a6a]),.2,.34,R(-.1,.1));if(R()<.7)S('ball',0xd8d0c0,x+R(-.05,.05),.12,z+.08,.13,.04,.16)}
        stairs(.6,-.56,false,STONE);for(let i=0;i<8;i++)S('box',pick([PAPER,0x6a3a2a,0x3a4a6a]),R(.15,.7),.02,R(-.1,.65),.08,.01,.1,0,R(0,3),0);person(.45,.25,0x5a2a6a,{s:.95,hair:0x4a3018});return}
      if(id==='mag_refectory'){floorBoards(0x7a5a38,0x6c4e30);walls(0x9a96a8,.5,DWOOD,.26);for(const x of[-.45,.45]){table(x,0,.24,1.2,.12,WOOD);for(const z of[-.45,-.15,.15,.45]){stool(x-.21,z);if(R()<.55)stool(x+.21,z);else{S('disc',WOOD,x+.24,.05,z,.09,.03,.09,0,0,1.4);S('cyl',DWOOD,x+.29,.04,z,.03,.07,.03,0,0,1.4)}if(R()<.6)S('disc',0xc8b890,x+R(-.06,.06),.138,z,.07,.012,.07);if(R()<.4)barrel(x+R(-.05,.05),z+.1,.3)}}inhabit();return}
      if(/stair/.test(id)){tower();stairwell();flame(-.72,.34,-.72);flame(.72,.34,-.72);if(n===2){Gl('disc',0xc0a0ff,0,.75,0,.4,.01,.4);flames.push([0,TOP+.75,0,0xb090ff])}inhabit([[.55,.5],[-.55,.55]]);return}
      if(/_tower$/.test(id)){S('disc',0x4a4454,0,.006,0,1.84,.012,1.84);for(let i=0;i<20;i++){const a=i*PI/10,x=Math.cos(a)*.88,z=Math.sin(a)*.88,d=a<PI/2?'e':'';if(!(has(x>.8?'e':x<-.8?'w':z>.8?'s':z<-.8?'n':'x')))S('box',0x6a6478,x,z>.4?.07:.3,z,.29,z>.4?.14:.6,.07,0,-a+H,0)}
        for(const x of[-.55,0,.55])shelf(x,-.7,.46,[0x6a3a2a,0x3a4a6a,0x4a6a3a,0x7a5a2a]);table(-.45,-.15,.5,.3,.14,DWOOD);for(let i=0;i<6;i++){const x=-.45+R(-.2,.2),z=-.15+R(-.1,.1);S('cyl',pick([0x60c0ff,0x80ff80,0xff60a0]),x,.2,z,.035,.08,.035);S('ball',0x9ab0c0,x,.25,z,.03,.03,.03)}
        if(id==='mag_n_tower'){S('ring',0xd03040,.2,.022,.25,.66,.66,.15,H,0,0);for(let i=0;i<5;i++){const a=i*4*PI/5-H,b=(i+1)*4*PI/5-H,x1=.2+Math.cos(a)*.3,z1=.25+Math.sin(a)*.3,x2=.2+Math.cos(b)*.3,z2=.25+Math.sin(b)*.3;S('box',0xd03040,(x1+x2)/2,.022,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),.006,.018,0,-Math.atan2(z2-z1,x2-x1),0)}for(let i=0;i<5;i++){const a=i*4*PI/5-H;candle(.2+Math.cos(a)*.34,.0,.25+Math.sin(a)*.34,.07)}}
        else{const P=[[.2,-.1],[-.14,.5],[.54,.5]];for(let i=0;i<3;i++){const [x1,z1]=P[i],[x2,z2]=P[(i+1)%3];S('box',0x40c0ff,(x1+x2)/2,.022,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),.006,.022,0,-Math.atan2(z2-z1,x2-x1),0);candle(x1,0,z1,.08)}S('ring',0x40c0ff,.2,.022,.3,.3,.3,.15,H,0,0)}
        stairs(.62,-.35,false,STONE);inhabit();return}}
    /* --- the Grubby Inn --- */
    if(id==='grub_inn'){floorBoards(0x5a3e28,0x4e3622);walls(0x6a5a44,.5,DWOOD,.26);counter(-.2,.5,.8);for(const [x,z] of[[-.5,-.45],[.3,-.5],[.45,.05],[-.45,0]]){table(x,z,.26,.26,.1,DWOOD);stool(x-.2,z);stool(x+.2,z);S('cyl',0x9a8a60,x,.14,z,.03,.05,.03)}
      stairs(.62,.45,true,DWOOD);S('box',0x3a2414,.4,.2,.88,.22,.3,.02);banner('n',.6,0x8a7a5a,0x2a1a10,.3,.24);fog('#8a8478',.28,4,.3);person(-.2,.68,0x6a5a3a,{s:.9,hair:0x2a2018});flame(-.72,.34,-.72);return}
    if(id==='grub_smug'){floorBoards(0x5a4430,0x4c3826);walls(0x7a6a54,.48,DWOOD,.26);bed(-.55,-.4,0x6a6a5a,.3,.52);for(const u of[-.2,.3]){panel('n',u,.32,.28,.32,0x6a3a3a,P=>{for(const d of[-.09,-.03,.03,.09])P(0x54282a,d,0,.02,.32,.02)})}stairs(.5,.3,false,DWOOD);filth(10);flame(.7,.3,-.7);return}
    if(id==='grub_corr'){floorBoards(0x5a3824,0x4e3020);walls(0x8a2028,.56,DWOOD,.26);for(let i=0;i<16;i++)S('box',0xc8a888,R(-.8,-.3),R(.2,.5),-.855,R(.04,.1),R(.03,.08),.006,0,0,R(-.5,.5));
      for(const [f,u] of[['n',-.55],['w',.45],['n',.55]])panel(f,u,.22,.22,.42,0x5a3418,P=>{P(GOLD,.06,0,.025,.025,.03);P(PAPER,0,.12,.05,.06,.022)});
      table(.45,-.4,.32,.2,.12,DWOOD);S('box',PAPER,.45,.142,-.4,.09,.01,.07);candle(.56,.134,-.42,.08);panel('n',.3,.44,.26,.14,0x8a6a44,P=>{for(const d of[-.03,.02])P(0x2a1a10,0,d,.18,.014,.02)});stairs(-.5,.45,false,DWOOD);
      person(.42,-.6,0x9a2a5a,{hair:0xc84020,belt:GOLD});return}
    if(/^grub_joy/.test(id)){floorBoards(0x5a3824,0x4e3020);walls(0x9a2028,.56,DWOOD,.26);S('box',0x6a1420,0,.018,.05,1.1,.008,1.0);S('ring',GOLD,0,.024,.05,.7,.7,.1,H,0,0);
      bed4(0,-.2);for(const u of[-.55,.55])panel('n',u,.32,.24,.42,0x6a1a30,P=>{for(const d of[-.08,-.027,.027,.08])P(0x521226,d,0,.022,.42,.022)});
      table(.52,-.05,.14,.14,.11);candle(.52,.122,-.05,.08);
      S('box',DWOOD,-.68,.26,.2,.22,.52,.3);S('box',0x2a1a10,-.565,.26,.2,.008,.46,.004);for(const e of[-.04,.04])S('ball',GOLD,-.56,.28,.2+e,.022,.022,.022);
      if(n===1)person(.34,.45,0xf08ab0,{hair:0xe0c060});else if(n===2){person(.34,.45,0xe8c098,{hair:0x2a1a10});S('box',0x3a1810,.34,.08,.47,.11,.05,.09)}return}
    if(id==='grub_cellar1'){tiles(0x6a5a48,0x605040,4);walls(0x6a5a4a,.5,DWOOD,.26);for(const x of[-.5,.1])for(const y of[.1,.22,.34]){S('box',DWOOD,x,y,-.78,.52,.016,.14);for(let i=0;i<6;i++)if(R()<.6)S('cyl',0x2a4a2a,x-.2+i*.08,y+.035,-.78,.045,.13,.045,H,0,0)}
      for(let i=0;i<12;i++){const p=free(.2,.2);if(p)S('cyl',pick([0x2a5a3a,0x3a6a4a,0x6a4a2a]),p[0],.03,p[1],.045,.13,.045,H,R(0,3),0)}
      for(let z=-.34;z<=.35;z+=.085)S('cyl',IRON,.86,.24,z,.022,.48,.022);for(const y of[.1,.42])S('box',IRON,.86,y,0,.025,.025,.74);cobweb();flame(.7,.34,.66);return}
    if(id==='grub_cellar2'){tiles(0x6a5e50,0x605446,4);walls(0x6a5e52,.5,DWOOD,.26);for(let z=-.4;z<=.41;z+=.085)S('cyl',IRON,-.7,.24,z,.022,.48,.022);for(const y of[.1,.42])S('box',IRON,-.7,y,0,.025,.025,.86);
      for(let i=0;i<14;i++){const x=-.8+i*.12,o=(i%2?.06:-.06);S('disc',0x2e241a,x,.02,o,.06,.004,.035)}for(const [x,z] of[[-.6,-.66],[.62,-.68],[.6,.62]])web(x,.34,z,.32,0,R(-.5,.5));cobweb();for(const [x,z] of[[.3,-.5],[-.3,.55]])spider(x,.04,z,.7);return}
    if(id==='grub_cellar3'){tiles(0x6a5e50,0x605446,4);walls(0x6a5e52,.55,DWOOD,.26);for(const z of[-.45,.15])S('arch',0x5a5048,0,.4,z,1.76,.8,.6);
      S('cyl',WOOD,-.42,.26,-.42,.52,.5,.52,H,.5,0);for(const e of[-.16,.16])S('ring',IRON,-.42+e*.48,.26,-.42+e*.88,.53,.53,1,0,.5,0);S('disc',DWOOD,-.3,.26,-.2,.44,.02,.44,H,0,-.5);S('cyl',GOLD,-.27,.16,-.15,.03,.08,.03,H,.5,0);
      for(const [x,z] of[[.66,-.66],[-.7,.6],[.68,.55]])web(x,.45,z,.36,0,R(-.6,.6));web(0,.62,-.8,.5);barrel(.64,-.4);crate(.62,.3);filth(14,[0x8a8478,0x6a645a]);return}
    if(id==='grub_barrel'){S('disc',0x3a2414,0,.006,0,1.84,.012,1.84);for(let i=0;i<22;i++){const a=i*PI/11,x=Math.cos(a)*.84,z=Math.sin(a)*.84;S('box',i%2?0x7a5030:0x6a4428,x,z>.3?.09:.36,z,.25,z>.3?.18:.72,.08,0,-a+H,0)}
      for(const y of[.14,.56])for(let i=0;i<22;i++){const a=i*PI/11,x=Math.cos(a)*.79,z=Math.sin(a)*.79;if(y<.3||z<.3)S('box',IRON,x,y,z,.23,.045,.02,0,-a+H,0)}puddle(4,0x8a5a20);S('ball',0xffc040,0,.02,0,.2,.01,.14);return}
    if(id==='grub_closet'){floorBoards(0x3a2a1c,0x32241a);walls(0x241a14,.6,0x1a120c,.22);S('cyl',DWOOD,0,.46,-.55,.025,1.3,.025,0,0,H);for(let i=0;i<6;i++){const x=-.55+i*.22,c=pick([0x3a2a3a,0x4a2a2a,0x2a3a3a,0x5a1a2a]);S('cyl',IRON,x,.44,-.55,.008,.06,.008);S('taper',c,x,.26,-.55,.17,.34,.08)}
      for(let i=0;i<4;i++)S('box',0x1a120c,R(-.5,.5),.04,R(-.1,.4),.14,.07,.09,0,R(0,3),0);eyes(.5,.1,.3,0xd8c040);return}
    /* --- the Grunting Boar, cafe --- */
    if(id==='grunting_inn'){floorBoards();walls(0xd8c8a0,.56,DWOOD,.26);for(const z of[-.6,-.1,.4])S('box',DWOOD,0,.78,z,1.82,.05,.07);for(const [x,z] of[[-.4,-.6],[.4,-.1],[-.45,.4]])lantern(x,.66,z,0xffc060);
      hearth(-.45,-.74);for(const [x,z] of[[-.45,-.12],[.4,-.4],[.42,.35],[-.4,.45]]){table(x,z,.28,.28,.11);for(const e of[-.21,.21]){stool(x+e,z)}S('cyl',0x9a6a30,x,.15,z,.035,.06,.035)}stairs(.62,-.58,true,DWOOD);inhabit([[.1,.1],[-.15,-.45]]);return}
    if(id==='reception'){floorBoards();walls(0xd8c8a0,.54,DWOOD,.26);counter(0,-.3,.8);S('box',PAPER,.22,.21,-.3,.11,.008,.08);S('ball',GOLD,-.22,.23,-.3,.05,.04,.05);panel('n',0,.34,.5,.26,DWOOD,P=>{for(let i=0;i<12;i++){P(GOLD,-.19+(i%6)*.076,i<6?.05:-.06,.018,.05,.022)}});
      stairs(-.55,.4,false,DWOOD);chest(.62,.45);painting('w',0,'land',.34);person(0,-.5,0x7a3a5a,{hair:0xa8a8a8});return}
    if(id==='park_cafe'){tiles(0xe0dcd0,0xc8d0c0,6);walls(0xf0ece0,.46,0x8a9a8a,.26);for(const [x,z] of[[-.45,-.4],[.2,-.45],[-.4,.3],[.3,.3]]){S('disc',WHITE,x,.12,z,.24,.014,.24);S('cyl',WHITE,x,.06,z,.02,.12,.02);S('disc',WHITE,x,.008,z,.13,.012,.13);for(const e of[-.18,.18]){S('disc',WHITE,x+e,.07,z,.09,.014,.09);S('ring',WHITE,x+e*1.2,.14,z,.09,.1,.5,0,H,0);S('cyl',WHITE,x+e,.035,z,.012,.07,.012)}S('cyl',0x9a6a40,x+.04,.145,z,.028,.035,.028)}
      counter(.58,-.62,.4);window_('n',-.4);inhabit([[-.62,-.4],[.02,-.45],[.55,-.45]]);return}
    /* --- shops --- */
    if(id==='leather_shop'){shopRoom(0xc8b898);for(const x of[-.55,.55]){for(const y of[.2,.38])S('box',WOOD,x,y,-.8,.5,.018,.11);for(let i=0;i<4;i++)S('ball',pick([0x8a5a30,0xa87848,0x6a4020]),x-.17+i*.11,i%2?.25:.43,-.8,.1,.07,.08)}
      hearth(0,-.74);S('ball',IRON,0,.12,-.6,.15,.11,.13);S('disc',0xb8c8d0,0,.165,-.6,.11,.006,.1);S('box',WOOD,0,.48,-.79,.3,.09,.02);table(0,-.05,.66,.36,.13,0x8a6a40);S('box',0x9a6a34,0,.152,-.05,.42,.008,.24,0,.2,0);for(const x of[-.66,.66]){S('box',DWOOD,x,.2,.2,.02,.4,.34);S('box',0xb08050,x+(x<0?.02:-.02),.23,.2,.012,.28,.26)}
      person(.3,.3,0x6a4a30,{hair:0xa85020});guard(-.45,.45);return}
    if(id==='butcher_shop'){sawdust();walls(0xc8b8a8,.54,DWOOD,.26);counter(0,-.2,1.3);S('box',DWOOD,-.35,.23,-.2,.18,.05,.14);S('box',0xc0c4cc,-.3,.27,-.2,.09,.01,.06,0,.4,0);S('box',DWOOD,0,.62,-.6,1.5,.04,.05);
      for(const x of[-.55,-.2,.18,.52]){S('cyl',IRON,x,.57,-.6,.008,.1,.008);S('ball',0xa84038,x,.4,-.6,.13,.24,.09);S('ball',0xe8c8b8,x,.42,-.55,.05,.14,.02)}person(0,-.42,0xe0d8d0,{belt:0x8a2020});inhabit([[.45,.35]]);return}
    if(id==='fish_shop'){sawdust();walls(0xa8b8b0,.54,DWOOD,.26);for(const [x,z] of[[-.66,-.55],[-.66,-.15],[-.66,.25],[.66,-.55],[.66,-.15]]){barrel(x,z,1.15);for(let i=0;i<3;i++)S('ball',0xc8d8e0,x+R(-.04,.04),.23,z+R(-.04,.04),.08,.025,.03,0,R(0,3),0)}
      for(let i=-4;i<=4;i++){S('box',0x8a7a58,i*.11,.58,-.55,.006,.006,.5);S('box',0x8a7a58,0,.58,-.55+i*.06,.9,.006,.006)}for(let i=0;i<5;i++)S('ball',0xd0e0e8,R(-.35,.35),.56,-.55+R(-.15,.15),.1,.03,.035,0,R(0,3),0);S('box',WOOD,0,.3,-.84,.4,.12,.02);counter(0,-.3,.6);person(0,-.5,0x3a6a8a,{s:.85,hair:0xa87838});inhabit([[.4,.35],[-.35,.4]]);return}
    if(id==='baker_shop'){shopRoom(0xf2eee4,()=>floorBoards(0xb08a58,0xa07c4c));for(const x of[-.5,.5]){S('dome',0xa85a40,x,0,.72,.46,.3,.3);S('box',0x140804,x,.08,.57,.16,.1,.02);Gl('cone',0xff8020,x,.07,.56,.09,.08,.02);flames.push([x,TOP+.2,.45,0xff8030])}
      table(0,-.05,.62,.34,.13,WOOD);S('box',PAPER,.18,.155,-.05,.09,.012,.07);for(const x of[-.55,-.18,.18,.55]){S('taper',0x9a7a44,x,.06,-.66,.24,.12,.2,PI,0,0);for(let i=0;i<5;i++)S('ball',pick([0xd89848,0xc07830,0xe8b868]),x+R(-.07,.07),.13+R(0,.03),-.66+R(-.05,.05),.09,.055,.06,0,R(0,3),0)}
      person(-.14,-.36,0xf0ece4,{hair:0x8a5020});person(.55,.2,0x6a3a24,{s:.68,hair:0xa85020});guard(-.55,.1);return}
    if(id==='greeng_shop'){shopRoom(0xd8d4c0);const C=[0xd03020,0x60a030,0xe0a020,0x8a4aa0,0xc88a50,0xe86820];let i=0;for(const [x,z] of[[-.6,-.66],[-.2,-.66],[.2,-.66],[.6,-.66],[-.66,-.25],[.66,-.25]]){crate(x,z,.2);const c=C[i++];for(let k=0;k<9;k++)S('ball',c,x+R(-.07,.07),.22+R(0,.03),z+R(-.07,.07),.06,.055,.06)}
      counter(0,.0,.6);S('cyl',IRON,0,.27,0,.015,.13,.015);S('box',GOLD,0,.33,0,.24,.012,.012);for(const e of[-.11,.11])S('disc',GOLD,e,.28,0,.09,.01,.09);person(0,-.2,0x4a7a40);inhabit([[.45,.4]]);return}
    if(id==='magic_shop'){floorBoards(0x5a3a50,0x4e3046);walls(0x6a5a80,.46,DWOOD,.26);for(const x of[-.55,0,.55])shelf(x,-.74,.46,[0x60c0ff,0xff60a0,0x80ff80,0xffd060],true);for(let i=0;i<6;i++){S('cyl',pick([0x6a8a4a,0x8a6a3a]),-.4+i*.16,.66,-.62,.01,.15,.01);S('ball',pick([0x5a8a3a,0x8a7a3a,0x7a3a5a]),-.4+i*.16,.55,-.62,.06,.1,.05)}
      table(0,-.02,.5,.3,.13,DWOOD);Gl('ball',0xa0e0ff,0,.22,-.02,.11,.11,.11);flames.push([0,TOP+.25,-.02,0xa0c0ff]);banner('e',.3,PAPER,0x2a1a40);fog('#a080d0',.18,2,.25);person(.0,-.3,0x6a2a8a,{hair:0xc0c0c0,hat:0x4a1a6a});inhabit([[-.45,.35],[.5,.3]]);return}
    if(id==='wand_shop'){floorBoards(0x6a5038,0x5c4430);walls(0x8a7a6a,.56,DSTONE,.26);for(const x of[-.55,0,.55]){S('box',DWOOD,x,.24,-.8,.48,.46,.08);for(let i=0;i<7;i++)for(let j=0;j<3;j++){S('box',R()<.35?0x2a2018:pick([0x9a7444,0xc8a870,0x4a2e1c]),x-.2+i*.065,.08+j*.15,-.75,.012,.13,.012,0,0,R(-.5,.5));if(R()<.25)Gl('ball',0x80f0ff,x-.2+i*.065,.15+j*.15,-.74,.016,.016,.016)}}
      for(const x of[-.66,.66]){barrel(x,-.2);for(let i=0;i<7;i++)S('cyl',pick([0x6a4a2c,0x9a7444]),x+R(-.04,.04),.3,-.2+R(-.04,.04),.016,.36,.016,R(-.3,.3),0,R(-.3,.3))}
      for(let i=0;i<10;i++){const p=free(.2,.2);if(p)S('cyl',0x2a2018,p[0],.022,p[1],.014,.14,.014,H,R(0,3),0)}for(let i=0;i<8;i++)S('disc',0x2a2420,R(-.8,.8),R(.2,.5),-.855,R(.04,.11),.008,R(.04,.1),H,0,0);
      banner('n',.28,0x6a4a2a,GOLD,.46,.18);person(0,-.4,0x3a2a6a,{hair:0xd8d8d8,hat:0x2a1a50});return}
    if(id==='weapon_shop'){shopRoom(0xb8b0a4,()=>tiles(0x5a5450,0x524c48,5));forge(.4,.62);bellows(.02,.64);anvil(.35,.22);weaponsWall();for(const x of[-.7,.7])S('ball',0x2a2420,x,.3,-.84,.2,.3,.01);banner('w',-.2,0x8a6a44,0x2a1a10,.3,.2);rack(-.5,.15);fog('#8a807a',.14,2,.35);person(.12,.12,0x6a4a30,{hair:0x2a1a10,belt:0x2a1a10});inhabit([[-.2,-.35]]);return}
    if(id==='armour_shop'){shopRoom(0x8a827a,()=>tiles(0x5a5450,0x524c48,5));for(const z of[-.3,.3]){forge(-.66,z);anvil(-.3,z)}armor(.6,-.6);armor(.62,-.15,0x3a4a6a);for(const u of[-.45,0,.45]){panel('n',u,.36,.2,.24,0x8a8e98,P=>{P(0xb8bcc8,0,0,.12,.17,.03);P(GOLD,0,.02,.03,.12,.04)})}
      for(let i=0;i<6;i++){const p=free(.2,.2);if(p)S('dome',0x9aa0aa,p[0],.015,p[1],.11,.07,.11,R(-.6,.6),0,R(-.6,.6))}person(-.14,-.02,0x5a4a30,{belt:0x2a1a10});inhabit([[.3,.35],[.2,-.3]]);return}
    if(id==='bsmith_shop'){shopRoom(0xa89a88,()=>tiles(0x6a5e50,0x605446,4));forge(.68,-.3);anvil(.3,-.2);for(let i=0;i<14;i++){const a=R(0,6.3);S('box',0x8a8e94,.3+Math.cos(a)*.03*R(0,1),.207,-.2+Math.sin(a)*.02,.008,.004,.008)}barrel(.66,.2);S('disc',0x2a5a7a,.66,.19,.2,.1,.006,.1);
      for(let i=0;i<9;i++){const x=-.5+i*.11;S('ring',0x6a6a72,x,.34,-.84,.08,.09,.8)}table(-.5,-.2,.34,.24,.12);S('box',IRON,-.5,.145,-.2,.16,.03,.03);person(.12,.02,0x5a4030,{hair:0xd8d8d8,belt:0x2a1a10});guard(-.45,.35);return}
    if(id==='ironmon_shop'){shopRoom(0xf2f0ea);for(const x of[-.56,0,.56]){for(const y of[.14,.3,.46]){S('box',WOOD,x,y,-.8,.52,.018,.12);for(let i=0;i<5;i++){const c=pick([0x8a8e94,0x5a5a62,0xa86838]),u=x-.2+i*.1,k=R()*3|0;if(k===0)S('cyl',c,u,y+.05,-.8,.05,.08,.05);else if(k===1)S('ring',c,u,y+.05,-.8,.08,.08,1);else S('box',c,u,y+.04,-.8,.07,.06,.05)}}}
      for(const x of[-.7,.7]){for(let i=0;i<3;i++){S('cyl',WOOD,x+i*.03,.22,-.3+i*.12,.016,.44,.016);S('box',IRON,x+i*.03,.45,-.3+i*.12,.09,.05,.02)}}counter(0,-.1,.6);banner('w',.3,0x8a6a44,0x201818,.3,.2);person(0,-.3,0x5a6a7a);inhabit([[.45,.35],[-.4,.3]]);return}
    if(id==='carp_shop'){shopRoom(0xf4f0e4,()=>floorBoards(0xb8905c,0xa87f4e));for(let i=0;i<120;i++)S('box',pick([0xe8cc90,0xd8b878]),R(-.8,.8),.018,R(-.8,.8),R(.015,.045),.008,.012,0,R(0,3),0);
      for(const x of[-.5,.5]){for(const y of[.2,.38]){S('box',WOOD,x,y,-.8,.52,.018,.11);for(let i=0;i<4;i++){S('box',0x9aa0a8,x-.18+i*.12,y+.05,-.8,.08,.03,.008,0,0,R(-.4,.4));S('cyl',DWOOD,x-.21+i*.12,y+.05,-.79,.02,.07,.02,0,0,R(.6,1.2))}}}
      table(-.1,.0,.6,.26,.14);S('box',0xd8b070,-.1,.17,.0,.62,.028,.11);S('box',0x6a4a2c,.05,.2,.0,.09,.035,.05);bed(.6,.3,0xd8b070,.24,.42);for(let i=0;i<4;i++)S('box',pick([0xc8a060,0xd8b070]),-.6,.03+i*.035,.45,.5,.03,.09,0,.1*i,0);
      person(-.1,-.24,0x7a5a30,{belt:DWOOD});inhabit([[.35,-.35],[-.5,-.25],[.2,.45]]);return}
    if(id==='tailor_shop'){shopRoom(0xe0d8c8);const C=[0xc02840,0x2860c0,0x28a060,0xd8a020,0x8028a0,0xe86020,0xe870a0];for(const x of[-.55,0,.55])for(const y of[.13,.27,.41]){S('box',WOOD,x,y,-.8,.52,.016,.12);for(let i=0;i<5;i++)S('cyl',pick(C),x-.2+i*.1,y+.05,-.79,.075,.12,.075,H,0,0)}
      table(0,.0,.8,.5,.13,0x8a6434);S('box',pick(C),.0,.152,.0,.46,.008,.26,0,.15,0);S('box',PAPER,-.25,.158,.12,.14,.006,.1);banner('e',.2,PAPER,0x201818,.3,.2);person(.4,-.34,0x3a4a6a,{hair:0x8a8a8a});inhabit([[-.5,.38],[.5,.4]]);return}
    if(id==='pet_shop'){shopRoom(0xd8c8a8);for(const x of[-.6,-.3,0,.3,.6]){cage(x,.01,-.74);cage(x+.03,.19,-.76,.85)}for(const [x,z] of[[-.45,-.3],[.45,-.35],[0,-.15]]){S('cyl',IRON,x,.78,z,.008,.2,.008);cage(x,.52,z,.8);bird(x,.58,z,pick([0xf0d030,0x30a060,0xd04030,0x3080d0]))}
      cage(-.66,.01,.1,1.2);dog(-.66,.34);cat(.6,.1);cage(.66,.01,-.15,1.2);rabbit(.62,.36);for(let i=0;i<4;i++)straw(8);person(-.2,-.45,0x4a6a4a);person(.25,-.4,0x8a6a30,{s:.75});guard(.0,.45);return}
    if(id==='jewel_shop'){shopRoom(0x3a3050,()=>floorBoards(0x6a3a2a,0x5c3022));carpet(0x2a1a4a,.3);counter(0,-.15,.8);S('box',0x141018,0,.212,-.15,.6,.008,.15);for(let i=0;i<14;i++)Gl('ball',pick([0xff4060,0x40a0ff,0x40f0a0,0xffe060,WHITE]),-.26+i*.04,.228,-.15+R(-.04,.04),.022,.022,.022);
      for(const [f,u] of[['n',-.55],['n',.55],['w',0],['e',0]]){const x=f==='n'?u:(f==='w'?-.8:.8),z=f==='n'?-.8:u;S('cyl',GOLD,x,.34,z,.015,.08,.015);Gl('ball',0xffd070,x,.4,z,.055,.07,.055);flames.push([x,TOP+.44,z,0xffc060])}
      S('box',GOLD,.3,.24,-.11,.09,.05,.006);person(0,-.38,0x6a1a4a,{hair:0xe0c060,belt:GOLD});guard(.55,.35);return}
    if(id==='boat_shop'){shopRoom(0xb89868,()=>floorBoards(0x8a6c48,0x7a5e3c));for(const u of[-.4,.4]){S('ring',0xd8d0c0,u,.34,-.84,.22,.22,2.2);for(let i=0;i<4;i++)S('box',0xc02020,u+Math.cos(i*H+.78)*.1,.34+Math.sin(i*H+.78)*.1,-.83,.05,.05,.03)}
      for(const x of[-.66,.66]){for(let i=0;i<2;i++){S('cyl',WOOD,x+i*.06,.3,-.1+i*.14,.018,.6,.018,0,0,x<0?.1:-.1);S('box',WOOD,x+i*.06,.58,-.1+i*.14,.03,.13,.06)}}for(const [x,z] of[[-.55,.4],[.45,.45]]){S('ring',0xc8a870,x,.03,z,.22,.22,1.4,H,0,0);S('ring',0xc8a870,x,.055,z,.16,.16,1.4,H,0,0)}
      counter(0,-.3,.6);S('cyl',IRON,.6,.12,-.6,.03,.24,.03);S('arch',IRON,.6,.03,-.6,.22,.14,2,PI,0,0);barrel(-.62,-.62);banner('n',0,0x8a6a44,0x201818,.44,.14);person(0,-.5,0x2a4a7a,{hair:0xa8a8a8});inhabit([[.35,.2],[-.3,.3]]);return}
    if(id==='tack_shop2'){shopRoom(0xc8a878,sawdust);for(const x of[-.55,-.18,.18,.55]){S('box',DWOOD,x,.4,-.83,.03,.03,.08);saddle(x,.26,-.74);S('ring',0x4a2810,x,.5,-.83,.11,.15,.7)}shelf(-.5,.25,.3,[0x6a3418,0x8a8e94]);barrel(.66,-.3);for(let i=0;i<5;i++)S('cyl',0x6a3418,.66+R(-.04,.04),.3,-.3+R(-.04,.04),.012,.3,.012,R(-.3,.3),0,R(-.3,.3));counter(0,-.2,.6);person(0,-.4,0x6a5030,{hat:0x4a2a10});inhabit([[.45,.35]]);return}
    if(id==='mortician_shop'){floorBoards(0x2a1c1c,0x231818);walls(0x3a2a34,.5,0x1a1014,.26);for(const u of[-.45,.35])panel('n',u,.3,.34,.4,0x4a1428,P=>{for(const d of[-.11,-.04,.04,.11])P(0x341020,d,0,.03,.4,.025)});
      counter(0,-.15,.8);S('cyl',GOLD,.2,.23,-.15,.02,.07,.02);candle(.2,.25,-.15,.07);S('box',PAPER,.33,.22,-.11,.07,.05,.006);for(const [x,ry] of[[-.6,.1],[.62,-.1]]){S('box',0x2a140c,x,.09,.3,.2,.16,.52,0,ry,0);S('box',0x3a1c10,x,.18,.3,.22,.03,.54,0,ry,0);S('box',GOLD,x,.2,.24,.03,.006,.2,0,ry,0);S('box',GOLD,x,.2,.2,.11,.006,.03,0,ry,0)}
      person(0,-.38,0x14121a,{hair:0x3a3a3a,hat:0x14121a});guard(-.3,.4);return}
    if(id==='engraver_shop'||id==='engraver_back'){const back=id==='engraver_back';floorBoards(back?0x4a3424:0x7a5838,back?0x3e2c1e:0x6a4a2c);walls(back?0x6a5a50:0xd0c0a0,.5,DWOOD,.26);
      table(-.1,-.1,.5,.3,.13,0x8a6434);for(let i=0;i<9;i++)S('box',pick([0x8a8e94,GOLD,0x5a3418]),-.1+R(-.2,.2),.155,-.1+R(-.1,.1),R(.02,.09),.012,.015,0,R(0,3),0);lantern(.2,.3,-.1,0xfff0c0);
      for(const x of[-.55,.55]){table(x,-.66,.34,.18,.11);for(let i=0;i<3;i++)S('ball',pick([0x8a5a30,0x6a4020,0xc0c4cc]),x-.1+i*.1,.15,-.66,.07,.05,.06)}
      if(back){for(let i=0;i<16;i++)S('box',pick([0x8a5a30,0x6a4020,0x5a3418]),.62+R(-.14,.14),.02+R(0,.05),.55+R(-.14,.14),R(.08,.14),.012,R(.05,.1),R(-.3,.3),R(0,3),R(-.3,.3));S('box',IRON,.62,.02,.55,.22,.012,.22);banner('n',0,PAPER,0x2a1a10,.3,.24);person(-.1,-.34,0x5a3a20,{hair:0x2a1a10,belt:0x2a1a10})}
      else{panel('n',0,.34,.7,.3,0x8a3a3a,P=>{for(let i=0;i<4;i++){P(0xd8c090,-.24+i*.16,0,.12,.18,.02);P(0x3a2a18,-.24+i*.16,.03,.05,.05,.024);P(0x8a8e94,-.24+i*.16,-.05,.07,.012,.024)}});window_('w',.1,.3);banner('w',-.35,PAPER,0x201818,.3,.2);person(-.1,-.34,0x3a5a7a,{hair:0x8a5a20});person(.45,-.42,0x6a3a24,{s:.68,hair:0xa85020});person(-.55,-.44,0x3a6a3a,{s:.62,hat:0xc03020})}return}
    /* --- civic --- */
    if(id==='postoffice'){floorBoards(0x8a6a48,0x7a5c3c);walls(0xd8d0b8,.46,DWOOD,.26);counter(0,-.15,1.5);window_('e',-.45,.3);window_('e',.3,.3);for(let j=0;j<3;j++)for(let i=0;i<9;i++){S('box',DWOOD,-.64+i*.16,.14+j*.13,-.8,.14,.11,.09);if(R()<.6)S('box',pick([PAPER,WHITE,0xd8c8a0]),-.64+i*.16,.13+j*.13,-.75,.09,.06,.008,0,0,R(-.2,.2))}
      S('box',0x6a6a72,.6,.09,.35,.2,.18,.16);S('box',0x14141a,.6,.185,.35,.16,.008,.02);for(let i=0;i<10;i++)S('box',PAPER,.6+R(-.14,.14),.015,.48+R(-.06,.1),.008,.004,.07,0,R(0,3),0);person(-.15,-.38,0x2a4a8a,{hat:0x2a4a8a});sack(-.62,.3);banner('w',0,PAPER,0x201818,.3,.2);guard(.0,.4);return}
    if(id==='bank'){tiles(0xd8d4c8,0xb8b4a8,6);walls(0xf4f2ec,.66,0xb0aca0,.28);window_('w',-.45,.34,0xc8e4f8,true);window_('w',.45,.34,0xc8e4f8,true);
      for(let z=-.86;z<=.45;z+=.2){S('box',MAHOG,.1,.12,z,.14,.24,.19)}S('box',0x4a100c,.1,.25,-.2,.18,.028,1.34);for(let z=-.8;z<=.4;z+=.09)S('cyl',GOLD,.1,.37,z,.009,.22,.009);S('box',MAHOG,.1,.49,-.2,.05,.03,1.3);
      person(.38,-.3,0x2a3a2a,{hair:0xa8a8a8,belt:GOLD});gold(-.0,-.15,6,.03);chest(.62,-.65);return}
    if(id==='mid_storage'){tiles(0xe8e4da,0xd0ccc4,7);walls(0xc8a860,.6,GOLD,.28);for(const k of['n','w']){for(let j=0;j<5;j++)for(let i=0;i<13;i++){const u=-.72+i*.12;if(!(has(k)&&Math.abs(u)<.3)){S('box',pick([0xb0843c,0xa87c34,0xbc9048]),k==='n'?u:-.84,.08+j*.1,k==='n'?-.84:u,k==='n'?.1:.04,.08,k==='n'?.04:.1);S('ball',0x4a3410,k==='n'?u:-.815,.08+j*.1,k==='n'?-.815:u,.014,.014,.014)}}}
      table(.1,.0,.4,.26,.14,MAHOG);chest(.55,.45,0x5a3a20);gold(.1,.0,6,.06);person(.1,-.22,0x2a3a5a,{hair:0x3a3a3a});ant(-.4,.4);return}
    if(id==='jandump'){floorBoards(0x7a6040,0x6a5236);walls(0x9a8a70,.46,DWOOD,.26);for(const [x,z] of[[-.55,-.5],[.0,-.55],[.55,-.45],[-.55,.1]])table(x,z,.36,.22,.12);
      for(let i=0;i<70;i++){const on=i<26,x=on?pick([-.55,0,.55])+R(-.14,.14):R(-.78,.78),z=on?-.5+R(-.08,.08):R(-.35,.78),y=on?.15:.02,k=R()*6|0;
        if(k===0){S('box',0xc8ccd4,x,y,z,.16,.008,.02,0,R(0,3),0);S('box',GOLD,x,y+.006,z,.02,.01,.05,0,R(0,3),0)}else if(k===1)S('cyl',0x8a6434,x,y,z,.018,.18,.018,H,R(0,3),0);else if(k===2)S('ball',pick([0x6a4020,0x8a5a30]),x,y+.015,z,.11,.04,.08,0,R(0,3),0);else if(k===3)S('ball',0x2a2a34,x,y+.02,z,.09,.06,.09);else if(k===4)S('ball',pick([0xc8d0e0,GOLD]),x,y+.008,z,.04,.012,.04);else S('dome',pick([0xd8c8a0,0xa84030]),x,y-.01,z,.06,.05,.06)}
      S('box',PAPER,.3,.02,.4,.08,.004,.1,0,.6,0);S('disc',0xd0f0ff,.55,.155,-.45,.12,.01,.12);return}
    if(id==='accuse_room'){floorBoards(0x6a4c30,0x5c4028);walls(0xf0ece4,.54,DWOOD,.26);table(0,-.2,.54,.3,.15,0x3a2010);S('box',PAPER,-.1,.175,-.2,.12,.008,.09);S('box',IRON,.62,.13,-.66,.26,.26,.2);S('ring',GOLD,.62,.14,-.55,.09,.09,1);table(-.55,.45,.3,.24);stool(-.7,.45);stool(-.4,.55);
      panel('n',-.35,.32,.5,.28,0x6a4a2a,P=>{for(let i=0;i<6;i++){P(PAPER,-.16+(i%3)*.16,i<3?.065:-.065,.1,.11,.022);P(0x3a2a20,-.16+(i%3)*.16,i<3?.08:-.05,.045,.045,.026)}});for(let z=-.3;z<=.31;z+=.085)S('cyl',IRON,-.855,.24,z,.022,.48,.022);
      person(.1,-.44,0x6a2028,{hat:GOLD,belt:GOLD,sword:true});person(.4,.3,0x14121a,{hat:0xc03020,sword:true});guard(-.3,-.55);guard(.6,.0);guard(.55,.55);return}
    if(id==='jail'){tiles(0x3a383c,0x343236,4);walls(0x4a464e,.6,0x2a2830,.3);for(let z=-.46;z<=.47;z+=.09)S('cyl',IRON,.86,.26,z,.025,.52,.025);for(const y of[.1,.46])S('box',IRON,.86,y,0,.028,.028,.96);straw(34);puddle(3,0x3a4a44);bed(-.6,-.4,0x4a4438,.24,.46);bones(4);person(.0,-.2,0x5a4a34,{hair:0x3a2a18});fog('#404850',.2,2,.15);return}
    if(id==='th_entrance'){tiles(0xc8c4bc,0xb8b4ac,6);walls(0xd8d4ca,.6,0xa8a498,.28);for(const x of[-.55,.55])for(const z of[-.45,.35])pillar(x,z,.66);for(const [f,u] of[['n',0],['e',0],['w',0]]){const x=f==='n'?u:(f==='w'?-.86:.86),z=f==='n'?-.86:u;S('box',MAHOG,x,.66,z,f==='n'?.4:.04,.09,f==='n'?.04:.4)}
      panel('n',-.55,.3,.24,.34,0x8a6434,P=>{for(let i=0;i<7;i++)P(0xd8dce4,0,.12-i*.04,.14,.012,.022)});board(.55);S('box',0xd8c080,-.7,.2,.62,.05,.4,.05);person(-.7,.55,0xd0a040,{spear:true});table(.5,.55,.34,.22,.13,DWOOD);S('box',0x2a2a32,.5,.17,.55,.14,.05,.1);S('box',PAPER,.5,.22,.51,.08,.07,.006);person(.5,.74,0x5a3a6a,{hair:0xc87830});return}
    if(id==='th_council'){floorBoards(0x8a5c34,0x7a5030);walls(0xd8ccb0,.6,DWOOD,.26);carpet(0x2a3a6a,.3);for(let i=0;i<=8;i++){const a=PI*i/8,x=Math.cos(a)*.52,z=-.2+Math.sin(a)*.55;S('box',MAHOG,x,.08,z,.13,.03,.13,0,-a,0);S('box',MAHOG,x*1.13,.17,-.2+Math.sin(a)*.62,.13,.18,.025,0,-a+H,0)}
      table(0,-.35,.84,.2,.13,DWOOD);S('box',MAHOG,.0,.14,.02,.16,.28,.1);S('box',WOOD,0,.29,.0,.2,.025,.14,.4,0,0);panel('n',0,.4,.34,.34,0x2a4a8a,P=>{P(GOLD,0,.02,.2,.2,.022);P(0x8a2020,0,.02,.13,.13,.026);P(GOLD,0,.02,.04,.1,.03);P(WHITE,0,-.13,.24,.04,.022)});
      S('box',MAHOG,0,.26,-.66,.24,.5,.06);S('box',GOLD,0,.52,-.66,.28,.04,.08);person(0,-.55,0x7a2040,{s:1.05,hair:0xc8c8c8,belt:GOLD});for(let i=0;i<3;i++)S('box',0xc8e0ff,.08+i*.04,.34+i*.05,-.5,.025,.006,.006);return}
    if(id==='th_citizen'){floorBoards(0x9a7448,0x8a663c);walls(0xd8d0bc,.6,DWOOD,.28);board(-.3);board(.35,0x7a5a34);table(0,.0,.6,.4,.14);S('box',0x2a5a9a,0,.162,.0,.42,.008,.28);for(let i=0;i<7;i++)S('box',WHITE,R(-.18,.18),.168,R(-.11,.11),R(.05,.14),.003,.008,0,R(0,1.6),0);person(0,-.28,0x6a5030,{hair:0x8a8a8a});for(const x of[-.66,.66])bench(x,.5,WOOD);return}
    if(id==='th_library'){floorBoards(0x7a4c2c,0x6c4024);walls(0xc8b898,.6,DWOOD,.26);for(const x of[-.56,0,.56])shelf(x,-.76,.5,[0x6a2a2a,0x2a3a6a,0x3a5a2a,0x8a6a2a,0x5a3a5a]);counter(0,-.3,1.7);S('box',DWOOD,.55,.14,.3,.3,.04,.2);for(const a of[-.13,.13])S('box',DWOOD,.55+a,.07,.3,.03,.14,.18);S('box',MAHOG,.55,.2,.52,.2,.3,.05);
      S('cyl',DSTONE,-.5,.11,.25,.09,.22,.09);S('box',0x8a1010,-.5,.25,.25,.2,.05,.15,.3,0,0);Gl('ball',0xff3020,-.5,.29,.28,.04,.02,.03);flames.push([-.5,TOP+.35,.25,0xff4030]);person(.55,.14,0x4a4a6a,{hair:0xc0c0c0});S('box',PAPER,.55,.2,.24,.1,.012,.07);return}
    if(id==='guard_yard'){S('box',0x9a948a,0,.004,0,1.82,.008,1.82);for(let i=0;i<9;i++)for(let j=0;j<9;j++)S('ball',pick([0x8a847c,0xaaa498,0x96908a]),-.8+i*.2+R(-.02,.02),.012,-.8+j*.2+R(-.02,.02),.18,.016,.17);walls(0xf4f2ec,.46,0xc8c4b8,.28);
      rack(-.55,.55);for(const x of[-.5,.5]){post(x,-.45,.28);S('ball',STRAW,x,.3,-.45,.1,.13,.09);S('ball',STRAW,x,.42,-.45,.07,.07,.07);S('box',WOOD,x,.3,-.45,.24,.02,.02)}bench(.5,.5,WOOD);person(.3,.3,0x6a2028,{hair:0x3a2018,belt:GOLD});return}
    if(id==='guard_dorm'){tiles(0x6a666e,0x625e66,5);walls(0xf4f2ec,.5,0xc8c4b8,.26);for(const x of[-.7,-.42,-.14,.14,.42,.7]){bed(x,-.6,0x6a2028,.19,.34)}for(const x of[-.7,-.42,.42,.7])bed(x,.55,0x6a2028,.19,.34);table(0,0,.66,.34,.13,WOOD);for(let i=0;i<5;i++)S('cyl',0x9aa0aa,R(-.25,.25),.17,R(-.12,.12),.04,.06,.04);for(const x of[-.2,.2]){stool(x,-.26);stool(x,.26)}
      for(const [x,z] of[[-.7,-.6],[-.14,-.6],[.42,-.6],[.7,-.6]]){S('ball',0x6a2028,x,.13,z+.03,.13,.07,.24);S('ball',0xe8c098,x,.14,z-.11,.065,.06,.065)}guard(-.35,.25);guard(.35,-.2);guard(.45,.25);return}
    if(id==='guard_skill'){floorBoards(0xc09060,0xb08050);walls(0xf4f2ec,.6,0xc8c4b8,.26);for(const k of['n','w','e']){if(has(k))continue;for(const e of[-.6,0,.6]){for(const o of[-.14,.14])S('box',WOOD,k==='n'?e+o:(k==='w'?-.84:.84),.25,k==='n'?-.84:e+o,.03,.5,.03);for(let y=.08;y<.5;y+=.07)S('box',WOOD,k==='n'?e:(k==='w'?-.83:.83),y,k==='n'?-.83:e,k==='n'?.3:.018,.014,k==='n'?.018:.3)}}
      S('box',0x8a3a2a,0,.03,.0,.7,.04,.5);person(.4,-.55,0x3a6a5a,{hair:0x181418,belt:0x2a1a10});person(-.1,.0,0x6a2028,{s:.9});return}
    if(id==='guard_spell'){tiles(0x6a666e,0x625e66,5);walls(0xf4f2ec,.56,0xc8c4b8,.26);panel('n',0,.32,.8,.32,0x141a18,P=>{for(let i=0;i<10;i++)P(0xd8e8d8,R(-.3,.3),R(-.11,.11),R(.05,.18),.01,.02,R(-.4,.4))});table(0,-.5,.42,.2,.14,DWOOD);for(const x of[-.45,0,.45])for(const z of[-.02,.42]){table(x,z,.24,.16,.11);stool(x,z+.17)}person(0,-.68,0x3a3a8a,{hair:0x181418,belt:GOLD});return}
    if(id==='wiz_entrance'){floorBoards(0x6a6258,0x5e574e);walls(0x8a8278,.6,0x5a544c,.28);S('box',0x7a2a28,0,.02,0,.7,.008,1.5);for(let i=0;i<22;i++)S('disc',0x3a3430,R(-.34,.34),.027,R(-.7,.7),R(.03,.09),.003,R(.02,.07));
      for(let i=0;i<150;i++)S('ball',pick([0xa8a49a,0xb8b4aa]),R(-.82,.82),.026,R(-.82,.82),R(.03,.08),.006,R(.03,.07));for(const [x,z] of[[-.62,-.6],[.6,-.5],[-.6,.4],[.62,.5]]){S('box',DWOOD,x,.06,z,.26,.025,.16,R(-.5,.5),R(0,3),R(-.5,.5));for(let i=0;i<3;i++)S('cyl',DWOOD,x+R(-.14,.14),.03,z+R(-.14,.14),.025,.2,.025,H,R(0,3),0)}
      for(const [x,z] of[[-.66,-.7],[.66,-.7],[0,-.82]])web(x,.4,z,.42);web(-.8,.3,0,.34,0,H);banner('n',.45,0x6a5a3a,0x2a2018,.3,.16);fog('#b0a890',.18,3,.12);return}
    /* --- stables --- */
    if(id==='stable2'){floorBoards(0x8a7050,0x7a6044);walls(0xa88860,.5,DWOOD,.28);eaves(0x6a4a2a,.62);straw(60);for(const x of[-.6,.6]){rack(x,-.72);saddle(x,.3,-.72)}hay(-.62,.6);hay(.62,.6);filth(6);
      for(const s of mobs){const a=s.toLowerCase();if(/reindeer/.test(a))reindeer(-.45,.15);else if(/fido/.test(a))dog(.45,.35);else if(/horse seller/.test(a))person(.35,-.3,0x7a4a20,{hat:0x3a2410});else person(-.3,-.35,0x5a6a3a)}return}
    if(id==='stall2'){floorBoards(0x8a7050,0x7a6044);walls(0xa88860,.46,DWOOD,.28);straw(80);for(const x of[-.62,.62])for(const z of[-.58,.45]){S('box',DWOOD,x,.13,z+(z<0?.26:-.26),.46,.26,.03);S('box',DWOOD,x+(x<0?.24:-.24),.13,z,.03,.26,.2);horse(x,z,pick([0x7a4a2a,0x3a2a20,0xc8b090,0x9a9690]),.72)}hay(0,-.66);person(.12,.1,0x8a5a70,{s:.9,hair:0xc8a040});return}
    /* --- main streets and squares --- */
    if(id==='market_sq'){cobbles(1.1);S('box',0x9a948a,0,.006,0,1.82,.006,1.82);for(let i=0;i<120;i++)S('ball',pick([0x9a948a,0x8a847c,0xaaa498]),R(-.85,.85),.014,R(-.85,.85),.1,.014,.09);
      S('taper',DWOOD,-.24,.3,-.2,.22,.6,.22);for(let i=0;i<5;i++){const a=i*1.26;S('cyl',DWOOD,-.24+Math.cos(a)*.14,.6,-.2+Math.sin(a)*.14,.05,.34,.05,Math.sin(a),0,-Math.cos(a))}for(let i=0;i<16;i++)S('ball',pick([0x3e6a30,0x4a7a34,0x57883c]),-.24+R(-.34,.3),R(.68,.96),-.2+R(-.3,.28),R(.24,.36),R(.16,.24),R(.24,.36));
      S('box',DSTONE,.34,.05,-.26,.24,.1,.24);S('taper',0xe0b040,.34,.42,-.26,.14,.66,.14,0,.785,0);S('cone',GOLD,.34,.81,-.26,.09,.13,.09,0,.785,0);lantern(.34,.2,-.11,0x8a9a9a);
      pine(.58,.5,.52,0x1e5a30);for(let i=0;i<14;i++){const a=i*.9;Gl('ball',pick([0xff3030,0xffe040,0x40a0ff]),.58+Math.cos(a)*(.13-i*.007),.16+i*.022,.5+Math.sin(a)*(.13-i*.007),.02,.02,.02)}S('cone',GOLD,.58,.57,.5,.04,.07,.04);
      counter(-.56,.52,.3);for(let i=0;i<4;i++)S('box',PAPER,-.66+i*.07,.21,.52,.055,.008,.09);S('box',0x8a3020,-.56,.36,.52,.38,.025,.22);for(const e of[-.16,.16])post(-.56+e,.52,.36);person(-.56,.7,0x5a6a3a,{hat:0x3a2a18});
      post(-.74,-.5,.4);post(-.74,-.2,.4);S('box',0x8a6a44,-.74,.33,-.35,.03,.22,.36);S('box',0xd8c898,-.72,.33,-.35,.006,.18,.3);for(let i=0;i<9;i++)S('box',pick([0x4a7a34,0x2a6888,0x8a5030]),-.715,R(.26,.4),R(-.48,-.22),.004,R(.02,.05),R(.03,.07));return}
    if(id==='palace_sq'){S('box',0xb06a4a,0,.004,0,1.82,.008,1.82);paved(0,.9,[0xb86a48,0xa85c3c,0xc47650]);hedge(['s']);
      for(const e of[-.46,.46]){S('box',DSTONE,e,.09,.66,.22,.18,.26);S('ball',0x5a9a80,e,.25,.66,.16,.14,.22);S('ball',0x5a9a80,e,.36,.58,.13,.13,.13);S('ring',0x4a8a70,e,.36,.57,.15,.15,.8);for(const f of[-.05,.05])S('cyl',0x5a9a80,e+f,.21,.56,.04,.09,.04)}
      for(let x=-.28;x<=.29;x+=.07)S('cyl',IRON,x,.17,.86,.016,.34,.016);for(const y of[.06,.3])S('box',IRON,0,y,.86,.6,.018,.018);for(const e of[-.32,.32])S('box',DSTONE,e,.2,.86,.08,.4,.08);
      S('disc',0xe8e8e8,-.55,.05,-.55,.36,.1,.36);W('disc',0x6ac0e8,-.55,.1,-.55,.3,.01,.3);S('cyl',0xf0f0f0,-.55,.16,-.55,.05,.16,.05);S('disc',0xf0f0f0,-.55,.24,-.55,.14,.025,.14);for(let i=0;i<8;i++){const a=i*.785;W('ball',0xc8ecff,-.55+Math.cos(a)*.09,.22,-.55+Math.sin(a)*.09,.022,.05,.022)}
      person(.45,-.45,0x6a6a4a);S('cyl',WOOD,.56,.16,-.45,.014,.32,.014,0,0,.3);dog(.5,.2);cat(-.45,.2);return}
    if(/^royal_av/.test(id)){road(0x8a8278,.66);paved(0,.62,[0xb8b0a0,0xa8a092,0xc4bcac]);for(const x of[-.56,.56])for(const z of[-.55,.55]){if(!((x<0&&has('w')||x>0&&has('e'))&&Math.abs(z)<.3))chestnut(x,z,z>0?.38:.6)}
      if(n===1){shopfront('e',signDot(0xff9040),0xc8a878);}lamp(-.42,n%2?-.2:.2);if(n===6){for(const x of[-.7,.7])hedge_(x)}inhabit();return}
    if(/^main_st/.test(id)){road(0x8a7a60,.66);cobbles(.62);
      if(n===1){shopfront('n',(x,y,z)=>{cage(x,y-.04,z,.45)});shopfront('s',signDot(0x8a8e94),0xf0ece0)}
      if(n===2){hs('n',-.62,.36);hs('n',.62,.36);shopfront('s',(x,y,z)=>{S('ring',0xd89848,x,y,z,.1,.08,1.6)},0xf2eee4)}
      if(n===3){hs('n',0,1.2,0xb8b4b0);for(const x of[-.3,-.1,.1,.3])S('cyl',0xe8e4d8,x,.18,-.6,.05,.36,.05);S('box',0xa8a49a,0,.38,-.6,.8,.05,.1);shopfront('s',signDot(0x60c030),0xd8d4c0)}
      if(n===4){S('box',0x9a948a,0,.2,-.82,.9,.4,.2);for(let i=0;i<22;i++)S('box',pick([0x8a847c,0xaaa49a,0x76706a]),R(-.42,.42),R(.03,.37),-.715,R(.07,.14),R(.04,.08),.012);S('box',0x2a1a10,0,.13,-.71,.14,.26,.012);S('box',DWOOD,0,.35,-.7,.3,.07,.02);S('cyl',0x7a7a82,.6,.2,.68,.3,.4,.3);S('box',0x1c120c,.6,.13,.525,.12,.24,.02);for(const y of[.07,.2])S('box',IRON,.6,y,.512,.12,.014,.006)}
      if(n===5){hs('n',-.62,.36);hs('n',.62,.36);hs('s',-.62,.36);hs('s',.62,.36);post(.34,-.36,.36);for(const [y,ry] of[[.33,0],[.28,H]])S('box',WOOD,.34,y,-.36,.24,.05,.02,0,ry,0)}
      if(n===6){shopfront('n',(x,y,z)=>{S('ball',0x8a5a30,x,y,z,.09,.11,.01)},0xc8b898);shopfront('s',(x,y,z)=>{S('ball',0x8a5030,x,y,z,.09,.055,.012);for(const e of[-.04,.04])S('cone',WHITE,x+e,y+.035,z,.018,.04,.008,0,0,-e*12)},0xc8b8a8)}
      lamp(n%2?.64:-.64,.3);inhabit();return}
    if(/^palace_rd/.test(id)){road(0x9a5a40,.52);paved(.01,.48,[0xb86a48,0xa85c3c,0xc47650]);
      const hk={1:['s','w'],2:['w'],3:['n','w'],4:['n'],5:['n','e'],6:['e'],7:['s','e'],8:[]}[n];hedge(hk.filter(k=>!has(k)));
      for(const k of bare.filter(k=>!hk.includes(k))){hs(k,-.45,.46);hs(k,.45,.46)}
      if(n===8){for(const x of[-.66,.66])for(const z of[-.5,.4])beech(x,z,z>0?.3:.46)}
      lamp(n%2?.4:-.4,.4);inhabit();return}
    if(/^park_rd/.test(id)){road(0x7a6a50,.52);cobbles(.48);for(const x of[-.52,.52])for(const z of[-.58,.52]){if(!((x<0&&has('w')||x>0&&has('e'))&&Math.abs(z)<.3))beech(x,z,z>0?.4:.62)}
      if(n===2){shopfront('e',(x,y,z)=>{S('box',GOLD,x,y,z,.1,.04,.006)},0xf0ece0);shopfront('w',(x,y,z)=>{S('box',GOLD,x,y+.02,z,.11,.008,.006);for(const e of[-.045,.045])S('disc',GOLD,x+e,y-.015,z,.04,.006,.04,H,0,0)},0xd8c8e0);S('box',0x3a7a3a,.34,.1,.34,.16,.08,.11);S('ring',IRON,.34,.05,.41,.09,.09,1);S('cyl',0x3a7a3a,.24,.1,.34,.014,.14,.014,0,0,1.1)}
      else for(const k of bare){hs(k,0,.4)}
      inhabit();return}
    if(id==='baker_st1'||id==='baker_st2'){road(0x7a6a50,.52);cobbles(.48);for(const k of bare){hs(k,-.45,.48);hs(k,.45,.48)}
      if(n===1){shopfront('w',signDot(0xa86028),0x6a5a48);for(const z of[.2,.45])Gl('box',0x8a7040,-.66,.18,z,.006,.08,.08);fog('#c08850',.22,3,.2)}lamp(.36,n===1?-.45:.3);inhabit();return}
    if(/^tailor_st/.test(id)){road(0x7a6a50,.52);cobbles(.48);for(const k of bare){hs(k,-.45,.48);hs(k,.45,.48)}
      if(n===1)shopfront('e',(x,y,z)=>{for(const e of[-1,1]){S('box',0xc8ccd4,x,y+.01,z,.11,.012,.006,0,0,e*.6);S('ring',0xc8ccd4,x-.05,y-.03*e,z,.03,.03,.8)}},0xe0d8c8);
      if(n===2)shopfront('e',signDot(0xa060ff),0x8a7aa0);
      if(n===3){shopfront('w',(x,y,z)=>{S('cone',GOLD,x,y,z,.07,.13,.03,0,0,H);S('ring',GOLD,x-.04,y,z,.07,.07,1)},0xd8ccb0);shopfront('e',(x,y,z)=>{S('box',0xc0c4cc,x,y,z,.1,.015,.006,0,0,.6);S('box',DWOOD,x+.04,y+.03,z,.035,.03,.012)},0xc8b898)}
      lamp(.34,.34);inhabit();return}
    if(/^elm_street/.test(id)){road(0x7a6a50,.5);cobbles(.46);for(const k of bare){hs(k,-.5,.42);hs(k,.5,.42)}
      if(n===1){S('taper',0x5a4a38,-.34,.3,-.44,.16,.6,.16);for(let i=0;i<9;i++)S('ball',pick([0x3e6a30,0x4a7a34]),-.34+R(-.22,.22),R(.6,.85),-.44+R(-.18,.18),R(.2,.32),R(.14,.22),R(.2,.32));torii_(-.84,0)}
      else{oak(.6,-.45,.45);lamp(-.4,.4)}inhabit();return}
    if(/^penny_lane/.test(id)){road(0x7a6a50,.5);cobbles(.46);for(const k of bare){hs(k,-.45,.5,0xf0e4d0,0x8a3a30);hs(k,.45,.5,0xd8e0e8,0x3a4656)}
      for(const x of[-.55,.55])flowers(x,-.42,.3,pick([0xe85070,0xf0c030]),8);lamp(.1*(n===1?1:-1),-.4);if(n===2){for(const e of[-.3,.3])S('box',DSTONE,.86,.16,e,.09,.32,.09);for(let z=-.22;z<=.23;z+=.07)S('cyl',IRON,.87,.1,z,.012,.2,.012)}inhabit();return}
    if(/^glad_rd/.test(id)){road(0x8a7a60,.66);cobbles(.62);for(const k of bare){hs(k,-.45,.5,0xc8b090);hs(k,.45,.5,0xc8b090)}for(const x of[-.3,.3]){post(x,-.4,.42);S('box',0x8a2020,x+.07,.36,-.4,.12,.1,.008)}inhabit();return}
    if(/^col_rd/.test(id)){road(0x8a7a60,.5);cobbles(.46);for(const k of bare){hs(k,-.45,.48);hs(k,.45,.48)}
      if(n===2){shopfront('w',signDot(0xf0f0f0),0xf0ece0)}lamp(.34,n%2?-.3:.3);inhabit();return}
    if(/^col_sq/.test(id)){S('box',0xb0a080,0,.004,0,1.82,.008,1.82);for(let i=0;i<260;i++)S('ball',pick([0xc0b090,0xa09070,0xd0c0a0,0x908060]),R(-.88,.88),.012,R(-.88,.88),R(.02,.05),.012,R(.02,.045));
      const arc={1:['s','e'],2:['s'],3:['s','w'],4:['w'],5:['n','w'],6:['n'],7:['n','e'],8:['e']}[n];
      for(const k of arc){const [x,z]=DIR[k],h=k==='s'?.18:.78;for(let u=-.74;u<=.75;u+=.37){const gap=has(k)&&Math.abs(u)<.3;if(!gap){S('box',pick([0xc8b898,0xbcac8c]),x*.95+(z?u:0),h/2,z*.95+(x?u:0),x?.13:.11,h,z?.13:.11)}
          if(k!=='s'){S('arch',0xc8b898,x*.95+(z?u+.185:0),.28,z*.95+(x?u+.185:0),.28,.28,1,0,x?H:0,0);S('arch',0xbcac8c,x*.95+(z?u+.185:0),.58,z*.95+(x?u+.185:0),.28,.22,1,0,x?H:0,0)}}
        if(k!=='s'){for(const y of[.44,.78])S('box',0xd0c0a0,x*.95,y,z*.95,x?.14:1.82,.05,z?.14:1.82)}}
      const shop={1:['w',0x8a8e98],3:['e',0x8a2020],4:['e',0xa8b0c0],5:['e',0x5a5a62],7:['w',0x14121a],8:['w',0xc8a050]}[n];
      if(shop&&!arc.includes(shop[0])){shopfront(shop[0],signDot(shop[1]),n===7?0x5a4a54:0xc8b090)}
      if(n===2){for(const x of[-.55,.55]){post(x,-.55,.42);S('box',0x8a2020,x+.07,.36,-.55,.12,.1,.008)}}
      if(n===6){for(const x of[-.55,.55])lion(x,-.56,0xb8a888)}
      inhabit();return}
    /* --- the park and the rainbow --- */
    if(id==='park_circle'){lawn(0x4a7a30);gravel(.24);S('disc',0x66a838,0,.012,0,1.2,.008,1.2);for(let i=0;i<12;i++){const a=i*PI/6+PI/12,x=Math.cos(a)*.64,z=Math.sin(a)*.64,h=R(.34,.48)*(z>.3?.65:1);S('box',pick([0x8a8690,0x76727c,0x98949c]),x,h/2,z,R(.11,.15),h,R(.08,.11),R(-.07,.07),-a+H,R(-.07,.07));S('ball',0x5a7a3a,x,.02,z,.17,.03,.14)}
      for(let i=0;i<46;i++){const a=R(0,6.3),t=R(.08,.5);tuft(Math.cos(a)*t,Math.sin(a)*t,pick([0x7aba40,0x8aca48,0x6aaa38]),1.7)}person(.14,.1,0x3a3a8a,{hair:0xe0e0e0,hat:0x2a2a6a});Gl('ball',0xc0e0ff,.28,.34,.1,.04,.04,.04);flames.push([.28,TOP+.36,.1,0xa0c8ff]);return}
    if(id==='park_pond'){lawn();gravel(.28);S('disc',0x8a8478,0,.02,0,1.2,.025,1.2);S('disc',0x2a5a78,0,.034,0,1.1,.008,1.1);W('disc',0x9ad0e8,0,.042,0,1.1,.006,1.1);
      for(let i=0;i<9;i++){const a=R(0,6.3),t=R(.3,.48);S('box',0xe8f8ff,Math.cos(a)*t,.048,Math.sin(a)*t,R(.05,.13),.002,.006,0,R(0,3),0)}
      S('disc',0xc8c4b8,0,.08,0,.2,.09,.2);S('cyl',0xd8d4c8,0,.18,0,.05,.16,.05);S('disc',0xd8d4c8,0,.27,0,.15,.025,.15);for(let i=0;i<14;i++){const a=i*.45,t=.04+i%3*.035;W('ball',0xd0f0ff,Math.cos(a)*t,.34+Math.sin(i)*.05,Math.sin(a)*t,.02,.045,.02)}
      const BOW=[0xe83030,0xf08020,0xf0e030,0x40c040,0x3080e0,0x5040c0,0x9040c0];BOW.forEach((c,i)=>Gl('arch',c,.0,.28,0,.82-i*.05,.9-i*.055,.25));
      for(let i=0;i<10;i++){const a=R(0,6.3),p=[Math.cos(a)*.68,Math.sin(a)*.68];if(off(p[0],p[1],.16))flowers(p[0],p[1],.16,pick([0xe85090,0xf0d030,0x8a60e0,WHITE]),6)}
      for(const [x,z] of[[-.6,-.62],[.62,-.6],[-.66,.58]])oak(x,z,z>0?.32:.55,0x3e7a30);
      duck(.3,.22,0x8a6a40,.04);duck(.36,-.12,0xe8d050,.04);swan(-.32,.2);duck(-.56,.42);person(.56,.34,0x2a6a5a,{hair:0xe0e0c0,hat:0x1a4a3a});person(.62,-.3,0x8a2020,{hat:GOLD});return}
    if(/^park\d/.test(id)){lawn();gravel();parkTrees([1,3,4,6].includes(n)?4:7);
      if([1,3,4,6].includes(n)){const k={1:'w',3:'w',4:'s',6:'e'}[n],[x,z]=DIR[k];if(has(k))for(const e of[-.27,.27]){S('box',DSTONE,x*.95+(z?e:0),.18,z*.95+(x?e:0),.09,.36,.09);S('ball',STONE,x*.95+(z?e:0),.4,z*.95+(x?e:0),.09,.09,.09)}}
      if(n===6)bench(-.45,-.35);if(n===5||n===2)bench(.45,.45,WOOD);if(n===7||n===9){const s=n===9?-1:1;water(n===9?-.72:0,n===7?.72:0,n===9?.2:.7,n===7?.2:.7,0x3a80a8)}
      inhabit();return}
    if(/^rainbow_/.test(id)){rainbowDeck(n===3);for(let i=0;i<14;i++){const x=R(-.9,.9),z=R(-.9,.9);if(Math.hypot(x,z)>.5){for(let k=0;k<3;k++)S('ball',0xf8f8ff,x+R(-.09,.09),-.02+R(-.04,.03),z+R(-.07,.07),R(.14,.24),R(.06,.1),R(.12,.2))}}
      for(let i=0;i<16;i++)Gl('ball',pick([0xfff0a0,WHITE,0xa0e0ff,0xffb0e0]),R(-.8,.8),R(.15,.6),R(-.8,.8),.012,.012,.012);if(has('u'))stairs(.5,-.45,true,0xe8d8f8);if(has('d'))stairs(-.55,.4,false,0xc8d8f8);return}
    road(0x7a6a50,.5);cobbles(.46);inhabit();return;
  }
  function rainbowDeck(flat){const BOW=[0xe83030,0xf08020,0xf0e030,0x40c040,0x3080e0,0x5040c0,0x9040c0];
    const along=has('e')||has('w');BOW.forEach((c,i)=>{const o=-.33+i*.11;for(let k=0;k<12;k++){const u=-.82+k*.15,y=flat?.09-u*u*.11:.05+u*.06;S('box',c,along?u:o,Math.max(.012,y),along?o:u,along?.155:.108,.022,along?.108:.155)}});flames.push([0,TOP+.5,0,0xfff0d0])}
  function skeleton_(){const B=0xe0d8c0;S('ball',B,.6,.04,.55,.07,.06,.07);for(let i=0;i<5;i++)S('box',B,.5-i*.035,.022,.55+R(-.02,.02),.012,.012,.11)}
  function flag_(x,c){S('cyl',0x4a2e1c,x,.3,-.6,.02,.6,.02);S('box',c,x+.08,.52,-.6,.14,.12,.008)}
  function sword_(x,z){S('box',0xc8ccd4,x,.02,z,.2,.008,.022,0,.7,0);S('box',0xe0b040,x-.07,.026,z+.06,.02,.01,.06,0,.7,0)}
  function reed_(x,z){for(let i=0;i<6;i++)S('cyl',0x6a8a3a,x+R(-.06,.06),.1,z+R(-.05,.05),.008,.2,.008,R(-.2,.2),0,R(-.2,.2))}
  function reedsT(){for(const x of[-.7,-.3,.4,.75])for(const z of[-.58,.58])reed_(x,z)}
  function hedge_(x){for(let z=-.7;z<=.71;z+=.14)S('ball',0x2e5a2a,x*1.18,.09,z,.17,.2,.17)}
  function torii_(x,z){for(const e of[-.26,.26])S('box',0x5a545c,x,.2,z+e,.09,.4,.09);for(let o=-.18;o<=.19;o+=.072)S('cyl',0x3a3a44,x,.12,z+o,.014,.24,.014)}

  /* ---------- Farm (farm, farm1, farm2, farm3) ---------- */
  if(/^farm\d?$/.test(zone)||r.id==='new_road3@torsbay'){
    const d=(r.desc||''), dl=d.toLowerCase(), n=+(id.match(/\d+$/)||[0])[0], kind=id.replace(/_?\d+$/,''), mobs=r.mobs||[], items=r.items||[];
    const says=w=>dl.includes(w), SIDES=['n','s','e','w'], NAME={n:'north',s:'south',e:'east',w:'west'};
    const sent=dl.split(/(?<=\.)\s+|, and |, while |\bwhile\b/);
    const fenced={};for(const t of sent){if(!/fence|fenced/.test(t))continue;for(const k of SIDES)if(t.includes(NAME[k])&&!has(k))fenced[k]=/wire|small fence|smaller/.test(t)?'wire':'wood'}
    const along=(k,f,step=.24)=>{const [x,z]=DIR[k];for(let u=-.8;u<=.81;u+=step)f(x?x*1.02:u,z?z*1.02:u,u)};
    const rail=(k,type)=>{const [a,b]=DIR[k];const h=type==='wire'?.14:(k==='s'?.15:.24);along(k,(x,z)=>post(x,z,h),type==='wire'?.4:.2);
      for(const y of type==='wire'?[.05,.09,.13]:[h*.4,h*.85])S('box',type==='wire'?0xb8bcc4:WOOD,a*1.02,y,b*1.02,a?(type==='wire'?.006:.022):1.68,type==='wire'?.006:.026,a?1.68:(type==='wire'?.006:.022))};
    for(const k in fenced)rail(k,fenced[k]);
    const soil=(c=0x6a4a2a)=>{S('box',c,0,.004,0,1.82,.008,1.82);for(let i=0;i<150;i++)S('ball',pick([c+0x0c0804,c-0x0c0804,c]),R(-.86,.86),.012,R(-.86,.86),R(.02,.06),.012,R(.02,.05))};
    const turf=(c=0x5a8a34,m=60)=>{S('box',c,0,.004,0,1.82,.008,1.82);for(let i=0;i<m;i++)tuft(R(-.85,.85),R(-.85,.85),pick([0x6a9e3a,0x7ab044,0x589030,0x88b848]),R(.6,1.3))};
    const rows=(f,dx=.27,dz=.3,m=.17)=>{for(let z=-.72;z<=.73;z+=dz){S('box',0x57381e,0,.014,z,1.74,.014,.1);for(let x=-.74;x<=.75;x+=dx){if(Math.abs(x)<m&&Math.abs(z)<m)continue;f(x+R(-.03,.03),z+R(-.02,.02),z>.4?.7:1)}}};
    const leaf=(x,y,z,s,c)=>S('ball',c,x,y,z,s,s*.35,s*.55,R(-.4,.4),R(0,3),R(-.4,.4));
    const worms=()=>scatter(5,(x,z)=>{for(let i=0;i<4;i++)S('ball',0xc87868,x+i*.018,.018,z+Math.sin(i*1.6)*.012,.022,.015,.018)},.02,0);
    const pebbles=(m=40)=>{for(let i=0;i<m;i++)S('ball',pick([0x9a948a,0x8a847c,0xb0aaa0,0x6a665e]),R(-.8,.8),.02,R(-.8,.8),R(.018,.042),.016,R(.018,.04))};
    const leaves=(m=14,c=[0xb87830,0x8a9a40,0xa85828])=>{for(let i=0;i<m;i++)S('box',pick(c),R(-.75,.75),.03,R(-.75,.75),.035,.004,.022,0,R(0,3),R(-.3,.3))};
    const fly=(m,c)=>{for(let i=0;i<m;i++)bird(R(-.7,.7),R(.34,.62),R(-.7,.6),pick(c))};
    const bees=m=>{for(let i=0;i<m;i++){const x=R(-.7,.7),y=R(.14,.32),z=R(-.7,.6);S('ball',0xf0c020,x,y,z,.034,.028,.026);S('box',0x181410,x,y,z,.008,.032,.03);for(const e of[-.014,.014])S('ball',0xf0f4ff,x,y+.022,z+e,.022,.006,.018)}};
    const blooms=(m,cols=[0xf8e020,0xf8e020,0xffffff,0xe060a0,0x8060e0,0xf06030])=>scatter(m,(x,z)=>{flower(x,z,pick(cols));flower(x+R(-.05,.05),z+R(-.05,.05),pick(cols))},.1,.1);
    /* --- creatures and folk --- */
    const quad=(x,z,c,s=1,o={})=>{S('ball',c,x,.14*s,z,.24*s,.14*s,.13*s);for(const a of[-.075,.075])for(const b of[-.038,.038])S('cyl',o.leg??c,x+a*s,.045*s,z+b*s,.026*s,.09*s,.026*s);S('ball',o.head??c,x+.14*s,.2*s,z,.095*s,.085*s,.08*s);
      for(const e of[-.03,.03])S('cone',o.ear??c,x+.135*s,.255*s,z+e*s,.028*s,(o.long?.09:.04)*s,.018*s);for(const e of[-.02,.02])S('box',0x14100c,x+.185*s,.215*s,z+e*s,.008,.012,.012);if(o.tail)S('ball',o.tail,x-.15*s,.17*s,z,.11*s,.06*s,.06*s,0,0,.5);
      if(o.patch)for(let i=0;i<4;i++)S('ball',o.patch,x+R(-.08,.07)*s,.17*s+R(-.02,.03),z+(i%2?.055:-.055)*s,.07*s,.06*s,.03*s);if(o.horn)for(const e of[-.03,.03])S('cone',0xe8dcc0,x+.14*s,.27*s,z+e*s,.016*s,.07*s,.016*s,e*8,0,0);if(o.snout)S('cyl',o.snout,x+.195*s,.19*s,z,.045*s,.035*s,.045*s,0,0,H)};
    const fowl=(x,z,body,head,o={})=>{const s=o.s||1,y=o.y||0;S('ball',body,x,y+.07*s,z,.12*s,.08*s,.085*s);S('ball',head,x+.055*s,y+.135*s,z,.052*s,.052*s,.048*s);S('cone',0xe8a020,x+.092*s,y+.13*s,z,.022*s,.04*s,.022*s,0,0,-H);for(const e of[-.02,.02])S('cyl',0xd89020,x+e,y+.02*s,z,.008,.045*s,.008);
      if(o.comb)S('ball',0xd02818,x+.055*s,y+.175*s,z,.035*s,.028*s,.012*s);if(o.fan)for(let i=0;i<7;i++){const a=-.9+i*.3;S('box',i%2?0x7a4a20:0x4a2a14,x-.07*s,y+.1*s+Math.cos(a)*.06*s,z+Math.sin(a)*.08*s,.012,.11*s,.03*s,a,0,0)}else S('cone',body,x-.075*s,y+.09*s,z,.04*s,.06*s,.02*s,0,0,1.1)};
    const frog=(x,z,c,y=.02)=>{S('disc',0x3a7a30,x,y,z,.16,.008,.16);S('ball',c,x,y+.035,z,.075,.05,.065);S('ball',c,x+.035,y+.065,z,.045,.035,.05);for(const e of[-.02,.02]){S('ball',0xf0e060,x+.045,y+.09,z+e,.018,.018,.018);S('ball',c,x-.03,y+.02,z+e*2.4,.05,.025,.022)}};
    const turtle=(x,z)=>{S('dome',0x4a6a30,x,.035,z,.14,.08,.12);for(let i=0;i<4;i++)S('ball',0x6a8a40,x+(i%2?.05:-.05),.035,z+(i<2?.06:-.06),.04,.028,.035);S('ball',0x7a9a48,x+.09,.06,z,.045,.04,.035)};
    const ant=(x,z)=>{for(const [dx,s] of[[-.09,.11],[0,.07],[.08,.08]])S('ball',0x3a1810,x+dx,.075,z,s,s*.75,s*.75);for(let i=0;i<6;i++){const e=i<3?1:-1,k=(i%3)-1;S('cyl',0x1a0c08,x+k*.045,.05,z+e*.065,.01,.11,.01,e*.9,0,k*.4)}for(const e of[-.022,.022])S('cyl',0x1a0c08,x+.12,.12,z+e,.005,.08,.005,0,0,-.9)};
    const dragon=(x,z,c)=>{S('ball',c,x,.14,z,.34,.19,.19);S('cyl',c,x+.17,.24,z,.07,.2,.07,0,0,-.7);S('ball',c,x+.26,.32,z,.11,.08,.08);S('cone',c,x+.34,.31,z,.05,.09,.05,0,0,-H);for(const e of[-1,1]){S('box',c,x-.02,.28,z+e*.15,.2,.012,.2,e*-.6,0,.2);S('cone',0xf0e8d0,x+.24,.39,z+e*.03,.018,.07,.018,e*.3,0,0)}S('cone',c,x-.26,.09,z,.09,.3,.07,0,0,1.75)};
    const big=(x,z,a)=>{const C={watermelon:[0x2a6a30,0x4a9a3a],pumpkin:[0xe07820,0xf09030],tomato:[0xd02818,0xe84030],bean:[0x4a8a34,0x6aaa40],strawberry:[0xd01830,0xe83848],raspberry:[0xb01848,0xd03060],potato:[0x9a7a48,0xb8965a],carrot:[0xe87018,0xf08828],'green pepper':[0x2a8a34,0x3aa040]};
      const k=Object.keys(C).find(k=>a.includes(k))||'bean';for(let i=0;i<7;i++){const t=i*.9;S('cyl',0x3a7a2c,x+Math.cos(t)*.09,.13,z+Math.sin(t)*.09,.018,.28,.018,Math.sin(t)*.7,0,-Math.cos(t)*.7);leaf(x+Math.cos(t)*.19,.23+R(-.03,.05),z+Math.sin(t)*.19,.13,pick([0x4a9a38,0x3a8030]))}
      S('ball',C[k][0],x,.13,z,.2,k==='carrot'?.26:.18,.2);S('ball',C[k][1],x+.08,.3,z,.09,.09,.09);for(const e of[-.028,.028])Gl('ball',0xfff060,x+e,.16,z+.1,.022,.018,.014)};
    const horseStall=(x,z,pony)=>horse(x,z,pony?0x9a6a3a:0x5a3018,pony?.8:1.15);
    const creature=(s,x,z)=>{const a=s.toLowerCase();
      if(/scarecrow/.test(a)){post(x,z,.4);S('box',WOOD,x,.3,z,.34,.025,.025);S('taper',0x7a5a30,x,.25,z,.14,.18,.09);S('ball',0xd8b878,x,.4,z,.09,.09,.09);S('cone',0x4a3418,x,.47,z,.17,.08,.17);for(const e of[-.17,.17])for(let i=0;i<4;i++)S('box',STRAW,x+e,.28,z+R(-.02,.02),.008,.06,.008,0,0,R(-.6,.6));return}
      if(/crow/.test(a)){post(x,z,.14);fowl(x,z,0x14141a,0x14141a,{s:.7,y:.13});return}
      if(/large (watermelon|pumpkin|green pepper|carrot|raspberry|potato|tomato|bean|strawberry)|strawberry plant/.test(a))return big(x,z,a);
      if(/corn stalk|wheat stalk/.test(a)){const c=/corn/.test(a)?0x7a9a34:0xd8b848;for(let i=0;i<5;i++){const u=x+R(-.08,.08),v=z+R(-.08,.08);S('cyl',c,u,.28,v,.022,.56,.022,R(-.2,.2),0,R(-.2,.2));leaf(u+.04,.3,v,.12,c);S('ball',0xf0d050,u,.58,v,.045,.11,.045)}for(const e of[-.03,.03])Gl('ball',0xfff060,x+e,.36,z+.11,.022,.018,.014);return}
      if(/vines|waving|twigs|tree towers|pear tree|apple tree/.test(a)){const f=/pear/.test(a)?0xc8d040:/apple|cherry/.test(a)?0xc81830:/grape/.test(a)?0x6a2a8a:/blueberry/.test(a)?0x3a4ac0:0x4a8a34;S('taper',DWOOD,x,.2,z,.11,.4,.11);for(let i=0;i<5;i++){const t=i*1.26;S('cyl',DWOOD,x+Math.cos(t)*.13,.42,z+Math.sin(t)*.13,.028,.3,.028,Math.sin(t),0,-Math.cos(t));S('ball',0x3a7a30,x+Math.cos(t)*.23,.5,z+Math.sin(t)*.23,.17,.13,.17);S('ball',f,x+Math.cos(t)*.25,.43,z+Math.sin(t)*.25,.05,.06,.05)}for(const e of[-.03,.03])Gl('ball',0xfff060,x+e,.27,z+.07,.022,.018,.014);return}
      if(/head of (lettuce|cabbage)/.test(a)){for(let i=0;i<9;i++)leaf(x+R(-.05,.05),.07+R(0,.06),z+R(-.05,.05),.17,pick([0x8ac050,0x6aa844,0xa8d060]));return}
      if(/dragon/.test(a))return dragon(x,z,/silver/.test(a)?0xc8d0dc:/cobalt/.test(a)?0x2050b0:0x70747c);
      if(/horse|pony/.test(a))return horseStall(x,z,/pony/.test(a));
      if(/mad cow/.test(a))return quad(x,z,0xf0ece4,1.45,{patch:0x8a2020,horn:1,snout:0xd89898,leg:0x2a2420});
      if(/cow/.test(a))return quad(x,z,0xf0ece4,1.4,{patch:0x1c1816,horn:1,snout:0xe0a0a0});
      if(/calf/.test(a))return quad(x,z,0xc09060,.95,{patch:0xf0e8d8,snout:0xe0a0a0});
      if(/billy goat/.test(a))return quad(x,z,/old/.test(a)?0x9a948c:0xd8d0c0,1,{horn:1});
      if(/lamb/.test(a))return quad(x,z,0xf8f4ea,.65,{head:0xe8d8c8,leg:0x3a3430});
      if(/sheep/.test(a)){quad(x,z,0xf0ece0,1.05,{head:0x3a3430,leg:0x3a3430});for(let i=0;i<9;i++)S('ball',0xf8f4ea,x+R(-.09,.07),.17+R(-.02,.05),z+R(-.05,.05),.09,.08,.08);return}
      if(/piglet/.test(a))return quad(x,z,0xf0a8a8,.6,{snout:0xd07878});
      if(/\bpig\b/.test(a))return quad(x,z,0xe89898,1.1,{snout:0xc87070,leg:0x9a6a5a});
      if(/fawn/.test(a))return quad(x,z,0xc08850,.85,{leg:0x8a5a30,long:1,tail:0xf0ece0});
      if(/bunny|rabbit/.test(a))return quad(x,z,0xd8d0c8,.6,{long:1,tail:0xffffff});
      if(/fox/.test(a))return quad(x,z,0xd86020,/kit/.test(a)?.6:.85,{tail:0xf0e0d0,leg:0x2a1a10});
      if(/raccoon/.test(a))return quad(x,z,0x7a747c,/baby/.test(a)?.55:.75,{ear:0x2a2a30,head:0x4a454c,tail:0x2a2a30});
      if(/beaver/.test(a)){quad(x,z,0x7a4a28,/baby/.test(a)?.55:.8,{});S('box',0x3a2414,x-.14,.05,z,.11,.018,.07);return}
      if(/chipmunk|squirrel|mouse/.test(a))return quad(x,z,/mouse/.test(a)?0x8a8a90:0x9a5a28,.38,{tail:/mouse/.test(a)?0x8a8a90:0x7a4420});
      if(/mole/.test(a)){S('ball',0x5a4028,x,.02,z,.22,.06,.2);S('ball',0x2a2224,x,.075,z,.11,.08,.09);S('ball',0xe89890,x+.055,.085,z,.028,.025,.025);return}
      if(/\bcat\b/.test(a))return quad(x,z,0xe08830,.55,{tail:0xc86820});
      if(/turkey/.test(a))return fowl(x,z,0x5a3418,0xc87060,{s:1.25,fan:1,comb:1});
      if(/rooster/.test(a))return fowl(x,z,0xa83818,0xe0a030,{s:1.15,comb:1,fan:1});
      if(/chicken|hen\b/.test(a)){S('ball',STRAW,x,.03,z,.17,.05,.15);return fowl(x,z,/hen/.test(a)?0xb87838:0xf0e8d8,0xf0e8d8,{comb:1})}
      if(/nest/.test(a)){S('ball',STRAW,x,.03,z,.17,.05,.15);for(let i=0;i<3;i++)S('ball',0xf0e8d0,x+i*.04-.04,.065,z,.038,.05,.038);return}
      if(/duckling|gosling/.test(a))return fowl(x,z,/gosling/.test(a)?0xf0eee0:0xf0d850,/gosling/.test(a)?0xf0eee0:0xf0d850,{s:.65});
      if(/goose/.test(a)){fowl(x,z,0xf4f2ea,0xf4f2ea,{s:1.2});return}
      if(/duck/.test(a))return fowl(x,z,0xf4f2ea,0xf4f2ea);
      if(/frog|toad/.test(a))return frog(x,z,/toad/.test(a)?0x7a6a38:0x4a9a30,/toad/.test(a)?.05:.03);
      if(/turtle/.test(a))return turtle(x,z);
      if(/cardinal|bluejay|sparrow/.test(a)){const c=/cardinal/.test(a)?0xd02818:/jay/.test(a)?0x2868c0:0x8a6a48;post(x,z,.12);return fowl(x,z,c,c,{s:.6,y:.11})}
      if(/ant\b/.test(a))return ant(x,z);
      if(/dandelion/.test(a))return;
      const P={boy:[0x3a5a9a,.7,0x8a6430],girl:[0xc85880,.7,0xc89840],maude:[0x8a4a6a,1,0x9a7a50],bertil:[0x3a5a3a,1.1,0x3a2414],flotsam:[0x6a5a8a,1,0x2a2018],worker:[0x6a6a44,1,0x4a3018]};
      const k=Object.keys(P).find(k=>a.includes(k));if(k){const [c,s,h]=P[k];person(x,z,c,{s,hair:h,hat:k==='worker'||k==='bertil'?0xc8a850:undefined});if(k==='worker'){S('cyl',WOOD,x+.1,.18,z,.012,.36,.012,0,0,.3);S('box',IRON,x+.045,.36,z,.09,.018,.012)}return}
      if(/pile of hay/.test(a))return hay(x,z);};
    const populate=()=>{const all=[...mobs,...items];let i=0;const spots=[[.45,.42],[-.46,.4],[.48,-.4],[-.44,-.42],[.02,.62],[-.62,.02],[.62,.04],[0,-.6],[.24,.18],[-.24,.22]];
      for(const line of all){const q=+((line.match(/^\[x(\d+)\]/)||[0,1])[1]);for(let j=0;j<Math.min(q,3)&&i<spots.length;j++,i++)creature(line.replace(/^\[x\d+\]\s*/,''),...spots[i])}};
    /* --- crops --- */
    const stalks=(c,head,h)=>rows((x,z,k)=>{for(let i=0;i<2;i++){const u=x+R(-.04,.04),v=z+R(-.03,.03),hh=h*k*R(.85,1.15);S('cyl',c,u,hh/2,v,.015,hh,.015,R(-.08,.08),0,R(-.08,.08));head(u,hh,v)}},.21,.29,.14);
    const trodden=(c,m=14)=>{for(let i=0;i<m;i++)S('cyl',c,R(-.55,.55),.025,R(-.55,.55),.014,R(.1,.2),.014,H,R(0,3),0)};
    const CROP={
      corn:()=>{soil();stalks(0x7a9a34,(x,h,z)=>{leaf(x+.04,h*.55,z,.12,0x6a9030);leaf(x-.04,h*.75,z,.11,0x7aa038);S('ball',0xf0d050,x+.022,h*.68,z,.03,.085,.03);S('cone',0xd8c080,x,h+.03,z,.03,.07,.03)},.48);trodden(0x9a9a48);if(says('corncob'))scatter(7,(x,z)=>S('cyl',0xf0c838,x,.035,z,.035,.1,.035,H,R(0,3),0),.02,0)},
      wheat:()=>{soil(0x7a5a30);stalks(0xc8a840,(x,h,z)=>{S('ball',0xe8c858,x,h+.03,z,.028,.085,.028);S('ball',0xe0c050,x+.02,h,z,.02,.06,.02)},.4);trodden(0xb89838)},
      bean:()=>{soil();rows((x,z,k)=>{S('cyl',0x4a7a30,x,.07*k,z,.012,.14*k,.012);for(let i=0;i<4;i++)leaf(x+R(-.05,.05),R(.05,.15)*k,z+R(-.04,.04),.08,pick([0x5a9a38,0x6aaa40]));for(const e of[-.03,.03])S('cyl',0x8ac848,x+e,.08*k,z+.03,.012,.075,.012,0,0,e*6)},.2,.27)},
      lettuce:()=>{soil();rows((x,z)=>{const c=(Math.round(z*10)%2)?[0x8ac050,0xa8d060]:[0x3a7a3a,0x5a9a50];for(let i=0;i<6;i++){const a=i*1.05;S('ball',pick(c),x+Math.cos(a)*.045,.045,z+Math.sin(a)*.045,.085,.035,.06,.3,a,0)}S('ball',c[1],x,.065,z,.075,.065,.075)},.24,.27);leaves(10,[0x8ac050,0x6aa840])},
      potato:()=>{soil(0x5e3e22);rows((x,z)=>{for(let i=0;i<7;i++)leaf(x+R(-.07,.07),R(.04,.1),z+R(-.05,.05),.085,pick([0x2e6a2c,0x3a7a30]))},.25,.28);scatter(8,(x,z)=>S('ball',0xb8965a,x,.03,z,.075,.05,.055,0,R(0,3),0),.02,0)},
      pumpkin:()=>{soil();rows((x,z,k)=>{if(R()<.62){S('ball',0xe07820,x,.075*k,z,.17*k,.13*k,.17*k);S('ball',0xf08c28,x,.08*k,z,.09*k,.135*k,.18*k);S('cyl',0x4a7a30,x,.15*k,z,.022,.05,.022,0,0,.3)}for(let i=0;i<3;i++)leaf(x+R(-.12,.12),.05,z+R(-.1,.1),.11,0x3a7a30)},.34,.34,.2);if(says('trampled')){S('dome',0xc86818,.12,.02,.3,.2,.07,.18);for(let i=0;i<16;i++)S('ball',0xf0e8c8,.12+R(-.12,.12),.04,.3+R(-.1,.1),.022,.008,.014)}},
      tomato:()=>{soil();rows((x,z,k)=>{S('cyl',WOOD,x,.1*k,z,.012,.2*k,.012);for(let i=0;i<4;i++)leaf(x+R(-.05,.05),R(.06,.18)*k,z+R(-.04,.04),.08,pick([0x3a8030,0x4a9038]));for(let i=0;i<3;i++)S('ball',0xd82818,x+R(-.05,.05),R(.05,.15)*k,z+.035,.042,.04,.042)},.24,.28);scatter(8,(x,z)=>S('disc',0xb82010,x,.022,z,.06,.008,.05),.02,0)},
      carrot:()=>{soil(0x5e3c20);rows((x,z)=>{S('cone',0xe87820,x,.028,z,.045,.055,.045,PI);for(let i=0;i<5;i++)S('cone',pick([0x5aa838,0x6ab840]),x+R(-.025,.025),.09,z+R(-.025,.025),.022,.12,.022,R(-.45,.45),0,R(-.45,.45))},.19,.27);if(says('dug up')||says('carrots lie'))scatter(8,(x,z)=>{S('cone',0xf08020,x,.028,z,.04,.13,.04,0,R(0,3),H);S('ball',0x5aa838,x+.075,.028,z,.04,.018,.03)},.02,0);if(says('worm'))worms()},
      straw:()=>{soil();rows((x,z)=>{for(let i=0;i<6;i++)leaf(x+R(-.06,.06),R(.03,.08),z+R(-.04,.04),.08,0x3a7a30);for(let i=0;i<3;i++)S('cone',0xd81828,x+R(-.07,.07),.04,z+R(.01,.06),.035,.045,.035,PI);S('ball',0xf8f4f0,x+R(-.04,.04),.09,z,.025,.01,.025)},.22,.25);scatter(8,(x,z)=>S('disc',0xa81020,x,.022,z,.055,.008,.045),.02,0)},
      rasp:()=>{soil();rows((x,z,k)=>{bush(x,z,.14*k,0x3a6a2c);for(let i=0;i<6;i++)S('ball',0xc01850,x+R(-.07,.07),R(.05,.13)*k,z+R(-.01,.08),.026,.026,.026)},.26,.3);scatter(8,(x,z)=>S('disc',0x981040,x,.022,z,.055,.008,.045),.02,0)},
      bberry:()=>{soil();rows((x,z,k)=>{bush(x,z,.13*k,0x2e6a3a);for(let i=0;i<8;i++)S('ball',pick([0x2a3a9a,0x4a50b8,0x1e2a70]),x+R(-.07,.07),R(.05,.13)*k,z+R(-.01,.08),.025,.025,.025)},.26,.3);if(says('smushed'))scatter(9,(x,z)=>S('disc',0x2a2068,x,.022,z,.05,.008,.04),.02,0)},
      melon:()=>{soil();rows((x,z,k)=>{if(R()<.55){S('ball',0x2a6a30,x,.085*k,z,.22*k,.15*k,.15*k);for(const e of[-.05,0,.05])S('ball',0x6aaa50,x+e*k,.087*k,z,.02,.153*k,.153*k)}for(let i=0;i<3;i++)leaf(x+R(-.14,.14),.04,z+R(-.1,.1),.1,0x4a8a34)},.34,.34,.2);if(says('seed')||says('splatter')){for(let i=0;i<3;i++)S('dome',0xe04050,R(-.3,.3),.02,R(.1,.4),.13,.05,.1,0,R(0,3),0);for(let i=0;i<24;i++)S('ball',0x1a1210,R(-.4,.4),.026,R(-.1,.5),.014,.008,.02)}},
      pepper:()=>{soil();rows((x,z,k)=>{S('cyl',0x4a7a30,x,.07*k,z,.014,.14*k,.014);for(let i=0;i<4;i++)leaf(x+R(-.05,.05),R(.09,.17)*k,z+R(-.04,.04),.085,0x3a8a30);for(const e of[-.035,.035])S('ball',0x2a9a34,x+e,.07*k,z+.035,.048,.07,.048)},.24,.28);S('ball',0x2a9a34,.3,.03,.34,.09,.05,.055)},
      grape:()=>{soil(0x665030);const hh=.46;for(const z of[-.62,-.2,.22,.64]){const h=z>.4?.26:hh;for(let x=-.78;x<=.79;x+=.39)post(x,z,h);for(const y of[h*.55,h*.95])S('box',WOOD,0,y,z,1.62,.016,.016);for(let x=-.76;x<=.77;x+=.095){leaf(x+R(-.03,.03),h*R(.5,1.05),z+R(-.03,.03),.11,pick([0x3a7a30,0x5a9a38]));if(R()<.34)for(let i=0;i<6;i++)S('ball',pick([0x5a2078,0x7a3098]),x+R(-.02,.02),h*.6-i*.014,z+.03,.03,.03,.03)}}scatter(10,(x,z)=>S('ball',0x6a2a88,x,.025,z,.028,.022,.028),.02,0)}};
    const orchard=fruit=>()=>{turf(0x548030,45);for(const [x,z] of[[-.56,-.56],[.56,-.56],[-.58,.5],[.58,.5],[0,-.66]]){const k=z>.3?.66:1;if(!off(x,z,.1))continue;S('taper',DWOOD,x,.19*k,z,.1*k,.38*k,.1*k);for(let i=0;i<6;i++)S('ball',pick([0x3a7030,0x4a8438,0x2e6028]),x+R(-.14,.14),R(.42,.6)*k,z+R(-.12,.12),.26*k,.2*k,.26*k);
      for(let i=0;i<10;i++){const u=x+R(-.2,.2)*k,v=z+R(.02,.17)*k,y=R(.36,.56)*k;if(fruit==='pear'){S('ball',0xc0c838,u,y,v,.042,.05,.042);S('ball',0xc0c838,u,y+.028,v,.026,.035,.026)}else if(fruit==='cherry'){for(const e of[-.016,.016])S('ball',0xd01028,u+e,y,v,.026,.026,.026)}else S('ball',0xd02820,u,y,v,.046,.045,.046)}}
      const col=fruit==='pear'?0xa8b030:fruit==='cherry'?0xa80c20:0xb82018;scatter(16,(x,z)=>S(R()<.4?'disc':'ball',col,x,.028,z,.036,fruit==='cherry'?.016:.028,.036),.02,0)};
    CROP.apple=orchard('apple');CROP.cherry=orchard('cherry');CROP.pear=orchard('pear');
    if(CROP[kind]){CROP[kind]();populate();return}
    /* --- the trail through the wood --- */
    if(kind==='trail'){turf(0x3e5c2a,30);road(0x8a6c48,.34);for(const k of SIDES.filter(k=>!has(k)))along(k,(x,z)=>{const h=(k==='s'?.3:.62)*R(.8,1.2);R()<.6?pine(x*.9,z*.9,h,0x2a5430):oak(x*.9,z*.9,h*.85,0x386428)},.27);
      for(const [x,z] of[[-.62,-.62],[.62,-.62],[-.62,.6],[.62,.6]])if(off(x,z,.22))pine(x,z,z>0?.3:.58,0x2a5430);
      if(says('pine needles')){pine(.56,-.56,.8,0x1e4a2c);S('ring',0x6a4a28,.56,.6,-.42,.13,.1,1.8,H,0,0);for(const e of[-.025,.025])S('ball',0xd8e8f0,.56+e,.62,-.42,.035,.042,.035)}
      if(says('sticks'))for(let i=0;i<20;i++)S('cyl',0x6a4a2c,R(-.6,.6),.028,R(-.6,.6),.012,R(.07,.16),.012,H,R(0,3),0);
      if(says('pebbles')||says('stones'))pebbles(30);if(says('small plants'))scatter(22,(x,z)=>bush(x,z,.07,0x4a7a30),.12,.05);if(says('twigs'))for(let i=0;i<12;i++){const x=(i%2?.2:-.2),z=R(-.7,.7);S('cyl',0x5a3e24,x,.12,z,.012,.16,.012,0,0,x>0?.9:-.9)}
      leaves(16);if(says('birds'))fly(3,[0x3a2a1a,0xc03020,0x2a5a9a]);if(says('apple orchard')){CROPfar()}populate();return}
    function CROPfar(){S('taper',DWOOD,-.8,.16,.3,.08,.32,.08);S('ball',0x4a8438,-.8,.4,.3,.3,.24,.3);for(let i=0;i<7;i++)S('ball',0xd02820,-.8+R(-.1,.12),R(.34,.46),.3+R(-.13,.13),.045,.045,.045)}
    /* --- road and dirt paths --- */
    if(kind==='road'||kind==='new_road'){turf(0x6a8a3a,30);road(0x9a7a50,.6);pebbles(says('rocky')?60:24);if(says('weeds'))scatter(30,(x,z)=>{tuft(x,z,0x8a9a40,2);tuft(x+.03,z,0x6a8a34,2.4)},.3,.1);
      if(says('leaves'))leaves(12);if(says('dense trees')||says('large trees'))along('n',(x,z)=>oak(x*.9,z*.9,R(.5,.7),0x386428),.3);
      if(says('cows')){quad(-.45,.62,0xf0ece4,1,{patch:0x1c1816,horn:1,snout:0xe0a0a0});quad(.4,.66,0xf0ece4,.9,{patch:0x6a3a20,horn:1,snout:0xe0a0a0})}
      if(n===6){house(.62,-.5,.5,0xe8dcc0,0x8a3a2a);S('box',WOOD,.6,.03,-.26,.4,.035,.16);S('cyl',WOOD,.82,.14,-.34,.01,.24,.01,0,0,.3);S('box',STRAW,.86,.04,-.34,.08,.06,.03)}
      if(says('small farm house')&&n!==6)house(.7,-.52,.34,0xe8dcc0,0x8a3a2a);if(says('hen house'))house(.45,.66,.36,0xc8a070,0x6a3a24,{h:.18});if(says('vegetable stand')){counter(.64,.3,.34);for(let i=0;i<9;i++)S('ball',pick([0xd02818,0xe07820,0x5aa838]),.5+i*.035,.24,.3+R(-.04,.04),.05,.05,.05)}
      if(id==='new_road3'){for(const x of[-.55,.55]){crate(x,-.4,.2);sack(x*.9,.3)}person(.42,.1,0x4a3a5a,{hat:0x2a1a20})}populate();return}
    if(kind==='path'){turf(0x688c38,26);road(0x9a7a52,.4);
      if(says('pebbles')||says('rocks')||says('stones')||says('rubble'))pebbles(48);if(says('weeds'))scatter(26,(x,z)=>tuft(x,z,0x7a9040,2),.24,.1);if(says('leaves')||says('leaf'))leaves(says('single')?1:14);if(says('dust'))for(let i=0;i<10;i++)S('ball',0xc8b088,R(-.2,.2),.045,R(-.6,.6),.07,.025,.07);
      if(says('wildflowers'))blooms(26);
      // what grows or stands on each side
      const WHAT=[[/corn/,0x7a9a34,.42],[/wheat/,0xd8b848,.32],[/lettuce|cabbage/,0x8ac050,.09],[/pumpkin/,0xe07820,.1],[/potato/,0x3a7a30,.08],[/strawberry/,0xd01830,.07],[/tomato/,0xd82818,.13],[/bean/,0x5a9a38,.11],[/carrot/,0xe87820,.09],[/pepper/,0x2a9a34,.12],[/blueberr/,0x3a4ac0,.13],[/raspberr/,0xc01850,.13],[/watermelon/,0x2a6a30,.11],[/vineyard/,0x6a2a88,.3],[/cherry/,0xd01028,.4],[/pear/,0xc0c838,.4],[/apple/,0xd02820,.4]];
      for(const k of['n','s','e','w']){const re=new RegExp('(to the '+NAME[k]+'[^.]*?|'+NAME[k]+' is [^.]*?)(corn|wheat|lettuce|cabbage|pumpkin|potato|strawberry|tomato|bean|carrot|pepper|blueberr|raspberr|watermelon|vineyard|cherry|pear|apple|meadow|pond|stable|barn|pig pen|hen house|pasture)'),re2=new RegExp('(corn|wheat|lettuce|pumpkin|potato|strawberry|tomato|bean|carrot|pepper|blueberry|watermelon|vineyard|cherry orchard|pear orchard|apple orchard|meadow|pig pen|barn|stable|hen house|pasture)[^.,]{0,28}?to the '+NAME[k]);
        const m=dl.match(re),m2=dl.match(re2),w=m?m[2]:m2?m2[1]:null;if(!w)continue;
        if(/meadow|pasture/.test(w)){along(k,(x,z)=>{for(let i=0;i<4;i++)tuft(x*.8+R(-.09,.09),z*.8+R(-.09,.09),0x78b040,2);flower(x*.82,z*.82,pick([0xf8e020,0xffffff,0x8060e0]))},.2)}
        else if(/pond/.test(w)){const [a,b]=DIR[k];water(a*.86,b*.86,a?.24:1.7,b?.24:1.7)}
        else if(/stable|barn/.test(w)){const [a,b]=DIR[k],h=k==='s'?.16:.44;for(const u of[-.55,.55]){S('box',0x8a3a28,a?a*.98:u,h/2,b?b*.98:u,a?.1:.6,h,b?.1:.6);S('box',0x4a2a1c,a?a*.98:u,h+.03,b?b*.98:u,a?.18:.66,.05,b?.18:.66);S('box',WHITE,a?a*.92:u,h*.55,b?b*.92:u,.1,.09,.1)}}
        else if(/pig|hen/.test(w)){if(/pig/.test(w))quad(DIR[k][0]*.72,DIR[k][1]*.72,0xe89898,.9,{snout:0xc87070});else{house(DIR[k][0]*.82,DIR[k][1]*.82,.34,0xc8a070,0x6a3a24,{h:.18})}}
        else{const c=WHAT.find(q=>q[0].test(w));if(c)along(k,(x,z)=>{for(const t of[.9,.72]){const u=x*(x*x>.9?t:1),v=z*(z*z>.9?t:1);if(!off(u,v,.2))continue;S('cyl',0x4a7a30,u,c[2]/2,v,.016,c[2],.016);S('ball',0x4a8a34,u,c[2]*.8,v,.1,c[2]>.3?.14:.05,.1);S('ball',c[1],u+.02,c[2],v+.02,.06,.06,.06)}},.19)}}
      if(says('large wooden stable')&&says('to the west')&&!has('w'))for(let z=-.6;z<=.61;z+=.3)S('box',0x8a3a28,-.98,.2,z,.1,.4,.29);
      if(says('barn to the east')){house(.62,-.52,.46,0x8a3a28,0x4a2a1c,{h:.34})}
      for(let i=0;i<5;i++)S('box',pick([0xd8b848,0xc86818,0x8ac050]),R(-.16,.16),.03,R(-.6,.6),.06,.006,.022,0,R(0,3),0);populate();return}
    /* --- open farm land --- */
    if(kind==='farm'){
      if(id==='farm_1'){turf(0x5a8a34,30);road(0x8a7050,.24);for(const [x,z] of[[-.52,-.55],[.52,-.55],[-.52,.5],[.52,.5]])flowers(x,z,.56,pick([0xe85090,0xf0d030,0x8a60e0,0xe83828,WHITE]),22);for(const x of[-.3,.3])flowers(x,-.72,.3,0xf08020,10);bees(4);for(let i=0;i<5;i++)bird(R(-.5,.5),R(.2,.4),R(-.5,.5),pick([0xf0a030,0xe060c0,0x60a0f0]));populate();return}
      soil(0x5a3a20);road(0x8a6a44,.2);const C=[0x8ac050,0xd8b848,0x4a9a38,0xe07820];[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(([cx,cz],q)=>{const c=C[(q+n)%4];for(let i=0;i<4;i++){S('box',0x4a2e18,cx,.016,cz-.24+i*.16,.6,.016,.07);for(let j=0;j<6;j++){const x=cx-.26+j*.104,z=cz-.24+i*.16;if(off(x,z,.14))S('ball',c,x,.05,z,.055,c===0xd8b848?.12:.06,.055)}}});
      if(says('irrigated'))for(const x of[-.2,.2])W('box',0x5ab0d8,x,.024,0,.05,.006,1.7);if(says('oats'))for(let i=0;i<40;i++)S('cyl',0xe0c868,R(.3,.8),.09,R(-.8,-.2),.008,.18,.008,R(-.2,.2),0,R(-.2,.2));
      if(says('farm house')&&!has('n'))house(0,-.72,.55,0xe8dcc0,0x8a3a2a);if(says('wooden barn')&&!has('w'))for(let z=-.5;z<=.51;z+=.33){S('box',0x8a3a28,-.96,.22,z,.12,.44,.32);S('box',0x4a2a1c,-.96,.46,z,.2,.05,.34)}
      if(says('pig pen')){const k=has('s')?'e':'s';quad(DIR[k][0]*.8+.2,DIR[k][1]*.8,0xe89898,.8,{snout:0xc87070})}populate();return}
    /* --- the farmstead --- */
    if(kind==='house'){
      if(id==='house_8'){tiles(0x6a5a48,0x5e4e3e,6);walls(0x6a5e50,.56,0x3a2a1c,.24);for(const x of[-.55,0,.55]){for(const y of[.1,.25,.4]){S('box',WOOD,x,y,-.78,.46,.018,.14);for(let i=0;i<5;i++){const c=pick([0xa81828,0xe09020,0x6a2a78,0x5a9a30]);S('cyl',c,x-.18+i*.09,y+.055,-.78,.06,.09,.06);S('disc',0xd8ccb0,x-.18+i*.09,y+.105,-.78,.065,.014,.065)}}}for(const z of[-.3,.15])shelf(-.76,z,.36,[0xc83828,0xe0a020]);stairs(.55,.35,true);crate(-.4,.5,.18);fog('#8a7858',.16,2,.2);populate();return}
      floorBoards(0xa8784a,0x9a6c40);walls(0xe0d4b8,.5,DWOOD,.24);
      if(id==='house_1'){for(let x=-.7;x<=-.19;x+=.17)counter(x,-.72,.16);shelf(.45,-.76,.6,[0xf0f0f0,0x60a0d0,0xd8a060]);forge(.72,-.34,true);table(0,.05,.5,.3,.15);for(const x of[-.34,.34])stool(x,.05);S('ball',0xc8904a,0,.2,.05,.12,.06,.09);S('ball',0xa86a30,-.14,.18,.08,.07,.04,.05);
        for(const y of[.26])for(const z of[.1]){S('box',0x88c8f0,.865,y,z,.014,.18,.26);S('box',WOOD,.855,y,z,.02,.2,.014);S('box',WOOD,.855,y,z,.02,.014,.28);for(let i=0;i<4;i++)flower(.8,z-.12+i*.08,pick([0xe85090,0xf0d030]))}}
      if(id==='house_2'){S('box',IRON,-.66,.14,-.56,.24,.24,.2);S('cyl',IRON,-.66,.44,-.56,.07,.4,.07);Gl('box',0xff8020,-.66,.11,-.45,.1,.08,.01);flames.push([-.66,TOP+.2,-.45,0xff8030]);stairs(.6,-.45,true);S('box',0x0c0806,-.45,.018,.45,.34,.012,.3);S('box',WOOD,-.45,.09,.3,.34,.014,.28,-1,0,0);for(let i=0;i<3;i++)S('box',0x5a3a1c,-.45,.022,.38+i*.07,.28,.006,.04);table(.45,.45,.3,.22,.12)}
      if(id==='house_3'){S('box',0x8a3a34,0,.02,.0,.9,.008,.8);for(const [x,z,ry] of[[-.68,-.25,H],[.68,-.25,-H]]){S('box',0x5a6a9a,x,.08,z,.24,.12,.55);S('box',0x4a5a88,x+(x<0?-.1:.1),.2,z,.07,.2,.55);for(const e of[-.26,.26])S('box',0x4a5a88,x,.16,z+e,.24,.07,.07)}for(const x of[-.6,.6]){S('ball',0x8a6a3a,x,.1,.48,.24,.18,.22);S('ball',0x9a7a48,x,.23,.54,.22,.2,.09)}table(0,.0,.4,.28,.1);for(let i=0;i<3;i++)S('box',PAPER,-.1+i*.09,.118+i*.004,R(-.05,.05),.12,.006,.09,0,R(-.5,.5),0);lantern(-.25,.36,-.7)}
      if(id==='house_4'||id==='house_6'){const c=id==='house_4'?0x3a5a9a:0xc86890;for(const y of[0,.24]){S('box',DWOOD,-.62,y+.05,-.45,.34,.05,.6);S('box',c,-.62,y+.09,-.45,.3,.035,.56);S('ball',WHITE,-.62,y+.12,-.68,.2,.05,.1)}for(const x of[-.79,-.45])for(const z of[-.74,-.16])post(x,z,.44);
        if(id==='house_4'){for(let i=0;i<4;i++){S('box',0xc0c4cc,.45+R(-.08,.08),.03+i*.012,.35,.28,.012,.025,0,R(-.8,.8),0);S('box',WOOD,.32,.03+i*.012,.35,.025,.018,.09)}for(let i=0;i<9;i++){const x=.3+R(-.1,.25),z=-.35+R(-.15,.15);S('cyl',0x8a2020,x,.04,z,.028,.06,.028);S('ball',0xe8c098,x,.085,z,.028,.028,.028);S('ball',0x181418,x,.103,z,.03,.018,.03)}}
        else{for(const [y,x] of[[.13,-.6],[.37,-.66]]){person(x,-.4,0xf0a0c0,{s:.42,hair:0xd8a040});S('ball',0xb08050,x+.06,y+.04,-.3,.09,.09,.08);for(const e of[-.03,.03])S('ball',0xb08050,x+.06+e,y+.095,-.3,.035,.035,.03)}S('box',0xf0a8c8,.2,.02,.2,.7,.008,.6);quad(.45,.3,0xe0c8a0,.5,{long:1});quad(.2,.42,0x8a6a4a,.45,{})}}
      if(id==='house_5'){S('box',0x7a2a2a,0,.022,0,.26,.008,1.7);stairs(-.66,.0,false);painting('n',0,'land',.3);for(const x of[-.45,.45])lantern(x,.34,-.72)}
      if(id==='house_7'){bed(-.55,-.35,0x6a3a7a,.56,.72);for(const x of[-.72,-.4])S('ball',WHITE,x,.13,-.62,.24,.06,.14);S('box',DWOOD,.72,.26,-.15,.22,.52,.6);for(const e of[-.04,.04])S('ball',GOLD,.6,.28,-.15+e,.024,.024,.024);chest(-.55,.2);S('box',0x88a0b8,0,.02,.25,.6,.008,.4)}
      populate();return}
    if(id==='veg_stand'){turf(0x6a8a3a,24);road(0x9a7a50,.4);counter(.3,-.35,.8);for(const x of[-.1,.7])post(x,-.35,.55);S('box',0xc83828,.3,.57,-.35,.92,.03,.34,.25,0,0);for(let i=0;i<4;i++)S('box',WHITE,-.04+i*.23,.588,-.35,.11,.012,.34,.25,0,0);
      const C=[0xd02818,0xe07820,0x5aa838,0xf0d040,0x6a2a88,0xc01850];[[.0,-.35],[.2,-.35],[.4,-.35],[.6,-.35]].forEach(([x,z],i)=>{for(let k=0;k<12;k++)S('ball',C[i],x+R(-.06,.06),.22+R(0,.035),z+R(-.05,.05),.05,.05,.05)});
      [[-.5,-.5],[-.55,-.1],[-.5,.4],[.55,.25],[.5,.6]].forEach(([x,z],i)=>{S('cyl',0xa8783c,x,.07,z,.2,.14,.2);S('ring',0x7a5428,x,.14,z,.2,.2,1,H,0,0);for(let k=0;k<12;k++)S('ball',C[i%6],x+R(-.06,.06),.16+R(0,.04),z+R(-.06,.06),.065,.06,.065)});populate();return}
    if(kind==='barn'){
      if(id==='barn_4'){floorBoards(0x9a7448,0x8a663c);walls(0x7a4a30,.34,DWOOD,.24);straw(200);for(const [x,z] of[[-.62,-.6],[-.34,-.66],[.6,-.55],[-.66,.4],[.62,.45]])hay(x,z);hay(-.48,-.62);S('box',STRAW,-.48,.17,-.62,.22,.12,.14);for(let i=0;i<30;i++)S('ball',0xc8a040,R(-.8,.8),.025,R(-.8,.8),R(.08,.2),.04,R(.08,.2));eaves(0x4a2a1c,.7);stairs(.25,.25,false);populate();return}
      if(id==='barn_5'){tiles(0x4a3e30,0x42362a,5);walls(0x5a4a3a,.56,0x2a1e14,.24);straw(70);for(const [f,u] of[['n',-.4],['n',.35],['w',-.3],['e',.2]])panel(f,u,.24,.3,.22,0x5a4a3a,P=>{for(let i=0;i<9;i++)P(0xd8ccb0,R(-.12,.12),R(-.08,.08),.006,R(.04,.1),.02,R(-.4,.4))});stairs(.55,-.4,true);fog('#3a3020',.24,3,.2);populate();return}
      S('box',0x7a5a38,0,.004,0,1.82,.008,1.82);straw(says('hay')?120:30);walls(0x8a3a28,.62,DWOOD,.26);for(const z of[-.55,.05,.55]){if(has('e')&&z===.05)continue;S('box',WOOD,.66,.12,z+.22,.44,.24,.028);quad(.66,z,pick([0xf0ece4,0xc89868]),1.05,{patch:0x2a1a12,horn:1,snout:0xe0a0a0})}
      for(const z of[-.45,.45])S('box',DWOOD,0,.72,z,1.76,.05,.05);for(const x of[-.5,.5])for(const z of[-.45,.45])if(off(x,z,.12))post(x,z,.72);if(has('u'))stairs(-.6,-.45,true);if(has('d'))stairs(-.6,.45,false);hay(-.66,.0);populate();return}
    if(kind==='stable'){S('box',0x6e5234,0,.004,0,1.82,.008,1.82);straw(says('loose stones')?30:90);if(says('loose stones'))pebbles(50);walls(0x9a6a3c,.48,DWOOD,.28);
      for(const k of SIDES.filter(k=>!has(k)&&k!=='s')){const [a,b]=DIR[k];if(says('gear'))for(const u of[-.4,0,.4]){S('ring',0x4a2a14,a?a*.93:u,.3,b?b*.93:u,.13,.16,.6,0,a?H:0,0);S('box',0x3a2010,a?a*.93:u,.2,b?b*.93:u,.016,.12,.016)}}
      if(says('bridles'))for(const u of[-.55,.55]){S('ring',0x4a2a14,u,.3,-.83,.13,.17,.6);S('box',IRON,u,.22,-.83,.11,.012,.012)}
      if(says('gates'))for(const k of['n','s']){const z=DIR[k][1];for(const e of[-1,1])for(let i=0;i<3;i++)S('box',WOOD,e*(.33+i*.07),.14,z*.97,.035,.28,.035)}
      if(says('gear')){saddle(-.55,.2,.45);post(-.55,.45,.18)}hay(.6,-.6);S('box',DWOOD,-.56,.07,-.62,.36,.12,.15);W('box',0x4a98c8,-.56,.135,-.62,.3,.006,.1);if(id==='stable_5'){barrel(.62,.55);barrel(.46,.62)}populate();return}
    if(kind==='hen'){S('box',0x8a6a40,0,.004,0,1.82,.008,1.82);straw(90);walls(0xc8a070,.48,DWOOD,.24);
      for(const k of['w','e','n'].filter(k=>!has(k)))for(const y of[.14,.3])for(const u of[-.55,-.18,.19,.56]){const [a,b]=DIR[k],x=a?a*.86:u,z=b?b*.86:u;S('box',WOOD,x,y,z,a?.14:.3,.018,b?.14:.3);S('ball',STRAW,x,y+.025,z,.16,.05,.14);if(R()<.6)for(let i=0;i<1+R(0,3);i++)S('ball',0xf4ecd8,x+i*.035-.035,y+.055,z,.034,.044,.034)}
      for(let i=0;i<22;i++)S('dome',0xf0e8d8,R(-.55,.55),.02,R(-.55,.55),.032,.016,.028,R(-.6,.6),R(0,3),R(-.6,.6));populate();return}
    if(kind==='pig'){S('box',0x5a3e28,0,.004,0,1.82,.008,1.82);for(let i=0;i<60;i++)S('ball',pick([0x4a3020,0x6a4a30,0x3a2618]),R(-.8,.8),.012,R(-.8,.8),R(.1,.26),.022,R(.08,.22));puddle(7,0x4a3824);S('box',DWOOD,0,.06,-.62,.8,.1,.18);for(let i=0;i<30;i++)S('ball',pick([0x8ab040,0xd86020,0xd8c080,0x9a3030]),R(-.36,.36),.12,-.62+R(-.06,.06),.05,.04,.05);
      for(let i=0;i<14;i++)S('ball',pick([0x8ab040,0xd86020,0xd8c080]),R(-.6,.6),.028,R(-.4,.6),.045,.022,.035);populate();return}
    if(kind==='pasture'){turf(0x5a9434,70);scatter(says('high grass')||says('tall')?60:30,(x,z)=>{tuft(x,z,0x74b040,2.1)},.1,.1);if(says('dandelion'))blooms(34,[0xf8e020,0xf8e020,0xf0f0e0]);else blooms(8,[0xf8e020]);
      if(id==='pasture_7')for(const z of[-.38,.38]){post(.94,z,.36);S('box',WOOD,.78,.2,z,.32,.03,.03)}
      if(n%3===0){S('box',DWOOD,-.5,.07,-.55,.44,.1,.18);W('box',0x4a98c8,-.5,.122,-.55,.38,.006,.12)}populate();return}
    /* --- meadows, the grassy field, the pond --- */
    if(kind==='meadow'||kind==='field'){turf(kind==='field'?0x4e8a30:0x589434,85);
      if(kind==='meadow'){scatter(says('tall')?48:26,(x,z)=>tuft(x,z,pick([0x78b840,0x8ac84c]),says('tall')?2.4:1.5),.02,0);blooms(says('wildflowers')?46:20);
        if(says('butterflies'))for(let i=0;i<8;i++){const x=R(-.6,.6),y=R(.22,.46),z=R(-.6,.5),c=pick([0xf08020,0xf0e040,0x50a0f0,0xe060c0]);for(const e of[-1,1])S('box',c,x+e*.028,y,z,.048,.006,.052,0,0,e*.6)}
        if(says('bumblebee'))bees(8);if(says('hummingbird'))for(let i=0;i<3;i++){const x=R(-.5,.5),y=R(.24,.4),z=R(-.5,.5);fowl(x,z,0x20a060,0x208a70,{s:.45,y})}if(says('birds')||says('bird '))fly(4,[0x2a2a34,0x8a5a30]);if(says('butterfl')&&R()<.5)fly(1,[0x3a5a9a])}
      else{if(says('trees'))for(const [x,z] of[[-.62,-.62],[.64,-.56],[-.66,.55]])oak(x,z,z>0?.34:.62,0x3a7a2c);else oak(.66,-.6,.55,0x3a7a2c);blooms(10,[0xffffff,0xf8e020]);if(says('clouds'))for(const [x,z] of[[-.45,-.5],[.35,-.2]]){for(let i=0;i<4;i++)S('ball',0xf8f8ff,x+i*.085,.86+R(-.02,.03),z+R(-.03,.03),.16,.09,.12)}
        if(says('wind'))for(let i=0;i<9;i++)S('box',0x9ad060,R(-.6,.6),R(.14,.38),R(-.6,.6),.03,.004,.018,R(-.6,.6),R(0,3),R(-.6,.6))}
      populate();return}
    if(kind==='pond'){const deep=says('very cold')||says('center of the pond.')?2:says('thigh')||says('waist')?1:0, wc=[0x4a9ab8,0x2a7098,0x1a4a7a][deep];S('box',[0x8a8260,0x3a5a60,0x14324a][deep],0,.002,0,1.84,.006,1.84);
      if(deep<2)pebbles(deep?30:80);W('box',wc,0,.05,0,1.84,.012,1.84);for(let i=0;i<14;i++)S('box',0xd8f4ff,R(-.75,.75),.06,R(-.75,.75),R(.07,.2),.002,.008,0,R(-.2,.2),0);
      for(const k of SIDES.filter(k=>!has(k))){along(k,(x,z)=>{S('box',0x7a6440,x*.95,.05,z*.95,z*z>.9?.26:.14,.09,x*x>.9?.26:.14);for(let i=0;i<3;i++)tuft(x*.95+R(-.06,.06),z*.95+R(-.06,.06),0x6a9a38,2.2)},.22)}
      if(says('ferns'))scatter(14,(x,z)=>{for(let i=0;i<6;i++){const a=i*1.05;S('box',0x3a9048,x+Math.cos(a)*.035,.075,z+Math.sin(a)*.035,.085,.008,.024,0,-a,.6)}},.02,0);
      if(says('weeds'))scatter(8,(x,z)=>reed_(x,z),.3,.3);if(says('larger rocks')||says('large rocks'))stones(6,.1,.17,.05);if(says('glare')||says('sparkl')||says('glimmer'))for(let i=0;i<20;i++)Gl('ball',0xfff8c0,R(-.7,.7),.065,R(-.7,.7),.018,.008,.018);
      if(says('leafy fern that is tickling')||says('something else'))eyes(.3,.07,.34,0x80ff80);populate();return}
    if(kind==='bank'){turf(0x5a8a34,40);const water_=SIDES.filter(k=>new RegExp('(pond[^.]*'+NAME[k]+'|'+NAME[k]+'[^.]*(is|lies)[^.]*pond(?! is a))').test(dl.split(/\.\s+/).filter(t=>/pond (itself )?(lies|continues|branches|is)|lies the pond|clear blue pond|the pond to/.test(t)).join('. ')));
      for(const k of(water_.length?water_:['s'])){const [a,b]=DIR[k];S('box',0x6a5030,a*.68,.013,b*.68,a?.34:1.8,.01,b?.34:1.8);water(a*.86,b*.86,a?.3:1.8,b?.3:1.8,0x2a7098);along(k,(x,z)=>{if(R()<.7)reed_(x*.72+R(-.05,.05),z*.72+R(-.05,.05))},.3)}
      if(says('pebbles'))pebbles(45);if(says('muddy'))for(let i=0;i<22;i++)S('ball',0x4a3420,R(-.6,.6),.012,R(-.6,.6),R(.1,.22),.02,R(.08,.18));
      if(says('large rocks')||says('large stones'))for(const [x,z] of[[-.45,.3],[.4,-.35],[.2,.45]]){rock(x,z,R(.17,.24),0x8a847c);if(says('moss'))S('ball',0x3a6a28,x,.13,z,.14,.06,.12)}
      scatter(says('knee-high')||says('tall')||says('high')?34:16,(x,z)=>tuft(x,z,0x7a9a3a,2.5),.2,.2);if(says('worms'))worms();if(says('bugs'))for(let i=0;i<10;i++)S('ball',0x1a1a14,R(-.6,.6),.026,R(-.6,.6),.03,.016,.022);populate();return}
    turf();populate();return;
  }

  /* ---------- Farm (farm, farm1, farm2, farm3) ---------- */
  if(/^farm\d?$/.test(zone)||r.id==='new_road3@torsbay'){
    const d=(r.desc||''), dl=d.toLowerCase(), n=+(id.match(/\d+$/)||[0])[0], kind=id.replace(/_?\d+$/,''), mobs=r.mobs||[], items=r.items||[];
    const says=w=>dl.includes(w), SIDES=['n','s','e','w'], NAME={n:'north',s:'south',e:'east',w:'west'};
    const sent=dl.split(/(?<=\.)\s+|, and |, while |\bwhile\b/);
    const fenced={};for(const t of sent){if(!/fence|fenced/.test(t))continue;for(const k of SIDES)if(t.includes(NAME[k])&&!has(k))fenced[k]=/wire|small fence|smaller/.test(t)?'wire':'wood'}
    const along=(k,f,step=.24)=>{const [x,z]=DIR[k];for(let u=-.8;u<=.81;u+=step)f(x?x*1.02:u,z?z*1.02:u,u)};
    const rail=(k,type)=>{const [a,b]=DIR[k];const h=type==='wire'?.14:(k==='s'?.15:.24);along(k,(x,z)=>post(x,z,h),type==='wire'?.4:.2);
      for(const y of type==='wire'?[.05,.09,.13]:[h*.4,h*.85])S('box',type==='wire'?0xb8bcc4:WOOD,a*1.02,y,b*1.02,a?(type==='wire'?.006:.022):1.68,type==='wire'?.006:.026,a?1.68:(type==='wire'?.006:.022))};
    for(const k in fenced)rail(k,fenced[k]);
    const soil=(c=0x6a4a2a)=>{S('box',c,0,.004,0,1.82,.008,1.82);for(let i=0;i<150;i++)S('ball',pick([c+0x0c0804,c-0x0c0804,c]),R(-.86,.86),.012,R(-.86,.86),R(.02,.06),.012,R(.02,.05))};
    const turf=(c=0x5a8a34,m=60)=>{S('box',c,0,.004,0,1.82,.008,1.82);for(let i=0;i<m;i++)tuft(R(-.85,.85),R(-.85,.85),pick([0x6a9e3a,0x7ab044,0x589030,0x88b848]),R(.6,1.3))};
    const rows=(f,dx=.27,dz=.3,m=.17)=>{for(let z=-.72;z<=.73;z+=dz){S('box',0x57381e,0,.014,z,1.74,.014,.1);for(let x=-.74;x<=.75;x+=dx){if(Math.abs(x)<m&&Math.abs(z)<m)continue;f(x+R(-.03,.03),z+R(-.02,.02),z>.4?.7:1)}}};
    const leaf=(x,y,z,s,c)=>S('ball',c,x,y,z,s,s*.35,s*.55,R(-.4,.4),R(0,3),R(-.4,.4));
    const worms=()=>scatter(5,(x,z)=>{for(let i=0;i<4;i++)S('ball',0xc87868,x+i*.018,.018,z+Math.sin(i*1.6)*.012,.022,.015,.018)},.02,0);
    const pebbles=(m=40)=>{for(let i=0;i<m;i++)S('ball',pick([0x9a948a,0x8a847c,0xb0aaa0,0x6a665e]),R(-.8,.8),.02,R(-.8,.8),R(.018,.042),.016,R(.018,.04))};
    const leaves=(m=14,c=[0xb87830,0x8a9a40,0xa85828])=>{for(let i=0;i<m;i++)S('box',pick(c),R(-.75,.75),.03,R(-.75,.75),.035,.004,.022,0,R(0,3),R(-.3,.3))};
    const fly=(m,c)=>{for(let i=0;i<m;i++)bird(R(-.7,.7),R(.34,.62),R(-.7,.6),pick(c))};
    const bees=m=>{for(let i=0;i<m;i++){const x=R(-.7,.7),y=R(.14,.32),z=R(-.7,.6);S('ball',0xf0c020,x,y,z,.034,.028,.026);S('box',0x181410,x,y,z,.008,.032,.03);for(const e of[-.014,.014])S('ball',0xf0f4ff,x,y+.022,z+e,.022,.006,.018)}};
    const blooms=(m,cols=[0xf8e020,0xf8e020,0xffffff,0xe060a0,0x8060e0,0xf06030])=>scatter(m,(x,z)=>{flower(x,z,pick(cols));flower(x+R(-.05,.05),z+R(-.05,.05),pick(cols))},.1,.1);
    /* --- creatures and folk --- */
    const quad=(x,z,c,s=1,o={})=>{S('ball',c,x,.14*s,z,.24*s,.14*s,.13*s);for(const a of[-.075,.075])for(const b of[-.038,.038])S('cyl',o.leg??c,x+a*s,.045*s,z+b*s,.026*s,.09*s,.026*s);S('ball',o.head??c,x+.14*s,.2*s,z,.095*s,.085*s,.08*s);
      for(const e of[-.03,.03])S('cone',o.ear??c,x+.135*s,.255*s,z+e*s,.028*s,(o.long?.09:.04)*s,.018*s);for(const e of[-.02,.02])S('box',0x14100c,x+.185*s,.215*s,z+e*s,.008,.012,.012);if(o.tail)S('ball',o.tail,x-.15*s,.17*s,z,.11*s,.06*s,.06*s,0,0,.5);
      if(o.patch)for(let i=0;i<4;i++)S('ball',o.patch,x+R(-.08,.07)*s,.17*s+R(-.02,.03),z+(i%2?.055:-.055)*s,.07*s,.06*s,.03*s);if(o.horn)for(const e of[-.03,.03])S('cone',0xe8dcc0,x+.14*s,.27*s,z+e*s,.016*s,.07*s,.016*s,e*8,0,0);if(o.snout)S('cyl',o.snout,x+.195*s,.19*s,z,.045*s,.035*s,.045*s,0,0,H)};
    const fowl=(x,z,body,head,o={})=>{const s=o.s||1,y=o.y||0;S('ball',body,x,y+.07*s,z,.12*s,.08*s,.085*s);S('ball',head,x+.055*s,y+.135*s,z,.052*s,.052*s,.048*s);S('cone',0xe8a020,x+.092*s,y+.13*s,z,.022*s,.04*s,.022*s,0,0,-H);for(const e of[-.02,.02])S('cyl',0xd89020,x+e,y+.02*s,z,.008,.045*s,.008);
      if(o.comb)S('ball',0xd02818,x+.055*s,y+.175*s,z,.035*s,.028*s,.012*s);if(o.fan)for(let i=0;i<7;i++){const a=-.9+i*.3;S('box',i%2?0x7a4a20:0x4a2a14,x-.07*s,y+.1*s+Math.cos(a)*.06*s,z+Math.sin(a)*.08*s,.012,.11*s,.03*s,a,0,0)}else S('cone',body,x-.075*s,y+.09*s,z,.04*s,.06*s,.02*s,0,0,1.1)};
    const frog=(x,z,c,y=.02)=>{S('disc',0x3a7a30,x,y,z,.16,.008,.16);S('ball',c,x,y+.035,z,.075,.05,.065);S('ball',c,x+.035,y+.065,z,.045,.035,.05);for(const e of[-.02,.02]){S('ball',0xf0e060,x+.045,y+.09,z+e,.018,.018,.018);S('ball',c,x-.03,y+.02,z+e*2.4,.05,.025,.022)}};
    const turtle=(x,z)=>{S('dome',0x4a6a30,x,.035,z,.14,.08,.12);for(let i=0;i<4;i++)S('ball',0x6a8a40,x+(i%2?.05:-.05),.035,z+(i<2?.06:-.06),.04,.028,.035);S('ball',0x7a9a48,x+.09,.06,z,.045,.04,.035)};
    const ant=(x,z)=>{for(const [dx,s] of[[-.09,.11],[0,.07],[.08,.08]])S('ball',0x3a1810,x+dx,.075,z,s,s*.75,s*.75);for(let i=0;i<6;i++){const e=i<3?1:-1,k=(i%3)-1;S('cyl',0x1a0c08,x+k*.045,.05,z+e*.065,.01,.11,.01,e*.9,0,k*.4)}for(const e of[-.022,.022])S('cyl',0x1a0c08,x+.12,.12,z+e,.005,.08,.005,0,0,-.9)};
    const dragon=(x,z,c)=>{S('ball',c,x,.14,z,.34,.19,.19);S('cyl',c,x+.17,.24,z,.07,.2,.07,0,0,-.7);S('ball',c,x+.26,.32,z,.11,.08,.08);S('cone',c,x+.34,.31,z,.05,.09,.05,0,0,-H);for(const e of[-1,1]){S('box',c,x-.02,.28,z+e*.15,.2,.012,.2,e*-.6,0,.2);S('cone',0xf0e8d0,x+.24,.39,z+e*.03,.018,.07,.018,e*.3,0,0)}S('cone',c,x-.26,.09,z,.09,.3,.07,0,0,1.75)};
    const big=(x,z,a)=>{const C={watermelon:[0x2a6a30,0x4a9a3a],pumpkin:[0xe07820,0xf09030],tomato:[0xd02818,0xe84030],bean:[0x4a8a34,0x6aaa40],strawberry:[0xd01830,0xe83848],raspberry:[0xb01848,0xd03060],potato:[0x9a7a48,0xb8965a],carrot:[0xe87018,0xf08828],'green pepper':[0x2a8a34,0x3aa040]};
      const k=Object.keys(C).find(k=>a.includes(k))||'bean';for(let i=0;i<7;i++){const t=i*.9;S('cyl',0x3a7a2c,x+Math.cos(t)*.09,.13,z+Math.sin(t)*.09,.018,.28,.018,Math.sin(t)*.7,0,-Math.cos(t)*.7);leaf(x+Math.cos(t)*.19,.23+R(-.03,.05),z+Math.sin(t)*.19,.13,pick([0x4a9a38,0x3a8030]))}
      S('ball',C[k][0],x,.13,z,.2,k==='carrot'?.26:.18,.2);S('ball',C[k][1],x+.08,.3,z,.09,.09,.09);for(const e of[-.028,.028])Gl('ball',0xfff060,x+e,.16,z+.1,.022,.018,.014)};
    const horseStall=(x,z,pony)=>horse(x,z,pony?0x9a6a3a:0x5a3018,pony?.8:1.15);
    const creature=(s,x,z)=>{const a=s.toLowerCase();
      if(/scarecrow/.test(a)){post(x,z,.4);S('box',WOOD,x,.3,z,.34,.025,.025);S('taper',0x7a5a30,x,.25,z,.14,.18,.09);S('ball',0xd8b878,x,.4,z,.09,.09,.09);S('cone',0x4a3418,x,.47,z,.17,.08,.17);for(const e of[-.17,.17])for(let i=0;i<4;i++)S('box',STRAW,x+e,.28,z+R(-.02,.02),.008,.06,.008,0,0,R(-.6,.6));return}
      if(/crow/.test(a)){post(x,z,.14);fowl(x,z,0x14141a,0x14141a,{s:.7,y:.13});return}
      if(/large (watermelon|pumpkin|green pepper|carrot|raspberry|potato|tomato|bean|strawberry)|strawberry plant/.test(a))return big(x,z,a);
      if(/corn stalk|wheat stalk/.test(a)){const c=/corn/.test(a)?0x7a9a34:0xd8b848;for(let i=0;i<5;i++){const u=x+R(-.08,.08),v=z+R(-.08,.08);S('cyl',c,u,.28,v,.022,.56,.022,R(-.2,.2),0,R(-.2,.2));leaf(u+.04,.3,v,.12,c);S('ball',0xf0d050,u,.58,v,.045,.11,.045)}for(const e of[-.03,.03])Gl('ball',0xfff060,x+e,.36,z+.11,.022,.018,.014);return}
      if(/vines|waving|twigs|tree towers|pear tree|apple tree/.test(a)){const f=/pear/.test(a)?0xc8d040:/apple|cherry/.test(a)?0xc81830:/grape/.test(a)?0x6a2a8a:/blueberry/.test(a)?0x3a4ac0:0x4a8a34;S('taper',DWOOD,x,.2,z,.11,.4,.11);for(let i=0;i<5;i++){const t=i*1.26;S('cyl',DWOOD,x+Math.cos(t)*.13,.42,z+Math.sin(t)*.13,.028,.3,.028,Math.sin(t),0,-Math.cos(t));S('ball',0x3a7a30,x+Math.cos(t)*.23,.5,z+Math.sin(t)*.23,.17,.13,.17);S('ball',f,x+Math.cos(t)*.25,.43,z+Math.sin(t)*.25,.05,.06,.05)}for(const e of[-.03,.03])Gl('ball',0xfff060,x+e,.27,z+.07,.022,.018,.014);return}
      if(/head of (lettuce|cabbage)/.test(a)){for(let i=0;i<9;i++)leaf(x+R(-.05,.05),.07+R(0,.06),z+R(-.05,.05),.17,pick([0x8ac050,0x6aa844,0xa8d060]));return}
      if(/dragon/.test(a))return dragon(x,z,/silver/.test(a)?0xc8d0dc:/cobalt/.test(a)?0x2050b0:0x70747c);
      if(/horse|pony/.test(a))return horseStall(x,z,/pony/.test(a));
      if(/mad cow/.test(a))return quad(x,z,0xf0ece4,1.45,{patch:0x8a2020,horn:1,snout:0xd89898,leg:0x2a2420});
      if(/cow/.test(a))return quad(x,z,0xf0ece4,1.4,{patch:0x1c1816,horn:1,snout:0xe0a0a0});
      if(/calf/.test(a))return quad(x,z,0xc09060,.95,{patch:0xf0e8d8,snout:0xe0a0a0});
      if(/billy goat/.test(a))return quad(x,z,/old/.test(a)?0x9a948c:0xd8d0c0,1,{horn:1});
      if(/lamb/.test(a))return quad(x,z,0xf8f4ea,.65,{head:0xe8d8c8,leg:0x3a3430});
      if(/sheep/.test(a)){quad(x,z,0xf0ece0,1.05,{head:0x3a3430,leg:0x3a3430});for(let i=0;i<9;i++)S('ball',0xf8f4ea,x+R(-.09,.07),.17+R(-.02,.05),z+R(-.05,.05),.09,.08,.08);return}
      if(/piglet/.test(a))return quad(x,z,0xf0a8a8,.6,{snout:0xd07878});
      if(/\bpig\b/.test(a))return quad(x,z,0xe89898,1.1,{snout:0xc87070,leg:0x9a6a5a});
      if(/fawn/.test(a))return quad(x,z,0xc08850,.85,{leg:0x8a5a30,long:1,tail:0xf0ece0});
      if(/bunny|rabbit/.test(a))return quad(x,z,0xd8d0c8,.6,{long:1,tail:0xffffff});
      if(/fox/.test(a))return quad(x,z,0xd86020,/kit/.test(a)?.6:.85,{tail:0xf0e0d0,leg:0x2a1a10});
      if(/raccoon/.test(a))return quad(x,z,0x7a747c,/baby/.test(a)?.55:.75,{ear:0x2a2a30,head:0x4a454c,tail:0x2a2a30});
      if(/beaver/.test(a)){quad(x,z,0x7a4a28,/baby/.test(a)?.55:.8,{});S('box',0x3a2414,x-.14,.05,z,.11,.018,.07);return}
      if(/chipmunk|squirrel|mouse/.test(a))return quad(x,z,/mouse/.test(a)?0x8a8a90:0x9a5a28,.38,{tail:/mouse/.test(a)?0x8a8a90:0x7a4420});
      if(/mole/.test(a)){S('ball',0x5a4028,x,.02,z,.22,.06,.2);S('ball',0x2a2224,x,.075,z,.11,.08,.09);S('ball',0xe89890,x+.055,.085,z,.028,.025,.025);return}
      if(/\bcat\b/.test(a))return quad(x,z,0xe08830,.55,{tail:0xc86820});
      if(/turkey/.test(a))return fowl(x,z,0x5a3418,0xc87060,{s:1.25,fan:1,comb:1});
      if(/rooster/.test(a))return fowl(x,z,0xa83818,0xe0a030,{s:1.15,comb:1,fan:1});
      if(/chicken|hen\b/.test(a)){S('ball',STRAW,x,.03,z,.17,.05,.15);return fowl(x,z,/hen/.test(a)?0xb87838:0xf0e8d8,0xf0e8d8,{comb:1})}
      if(/nest/.test(a)){S('ball',STRAW,x,.03,z,.17,.05,.15);for(let i=0;i<3;i++)S('ball',0xf0e8d0,x+i*.04-.04,.065,z,.038,.05,.038);return}
      if(/duckling|gosling/.test(a))return fowl(x,z,/gosling/.test(a)?0xf0eee0:0xf0d850,/gosling/.test(a)?0xf0eee0:0xf0d850,{s:.65});
      if(/goose/.test(a)){fowl(x,z,0xf4f2ea,0xf4f2ea,{s:1.2});return}
      if(/duck/.test(a))return fowl(x,z,0xf4f2ea,0xf4f2ea);
      if(/frog|toad/.test(a))return frog(x,z,/toad/.test(a)?0x7a6a38:0x4a9a30,/toad/.test(a)?.05:.03);
      if(/turtle/.test(a))return turtle(x,z);
      if(/cardinal|bluejay|sparrow/.test(a)){const c=/cardinal/.test(a)?0xd02818:/jay/.test(a)?0x2868c0:0x8a6a48;post(x,z,.12);return fowl(x,z,c,c,{s:.6,y:.11})}
      if(/ant\b/.test(a))return ant(x,z);
      if(/dandelion/.test(a))return;
      const P={boy:[0x3a5a9a,.7,0x8a6430],girl:[0xc85880,.7,0xc89840],maude:[0x8a4a6a,1,0x9a7a50],bertil:[0x3a5a3a,1.1,0x3a2414],flotsam:[0x6a5a8a,1,0x2a2018],worker:[0x6a6a44,1,0x4a3018]};
      const k=Object.keys(P).find(k=>a.includes(k));if(k){const [c,s,h]=P[k];person(x,z,c,{s,hair:h,hat:k==='worker'||k==='bertil'?0xc8a850:undefined});if(k==='worker'){S('cyl',WOOD,x+.1,.18,z,.012,.36,.012,0,0,.3);S('box',IRON,x+.045,.36,z,.09,.018,.012)}return}
      if(/pile of hay/.test(a))return hay(x,z);};
    const populate=()=>{const all=[...mobs,...items];let i=0;const spots=[[.45,.42],[-.46,.4],[.48,-.4],[-.44,-.42],[.02,.62],[-.62,.02],[.62,.04],[0,-.6],[.24,.18],[-.24,.22]];
      for(const line of all){const q=+((line.match(/^\[x(\d+)\]/)||[0,1])[1]);for(let j=0;j<Math.min(q,3)&&i<spots.length;j++,i++)creature(line.replace(/^\[x\d+\]\s*/,''),...spots[i])}};
    /* --- crops --- */
    const stalks=(c,head,h)=>rows((x,z,k)=>{for(let i=0;i<2;i++){const u=x+R(-.04,.04),v=z+R(-.03,.03),hh=h*k*R(.85,1.15);S('cyl',c,u,hh/2,v,.015,hh,.015,R(-.08,.08),0,R(-.08,.08));head(u,hh,v)}},.21,.29,.14);
    const trodden=(c,m=14)=>{for(let i=0;i<m;i++)S('cyl',c,R(-.55,.55),.025,R(-.55,.55),.014,R(.1,.2),.014,H,R(0,3),0)};
    const CROP={
      corn:()=>{soil();stalks(0x7a9a34,(x,h,z)=>{leaf(x+.04,h*.55,z,.12,0x6a9030);leaf(x-.04,h*.75,z,.11,0x7aa038);S('ball',0xf0d050,x+.022,h*.68,z,.03,.085,.03);S('cone',0xd8c080,x,h+.03,z,.03,.07,.03)},.48);trodden(0x9a9a48);if(says('corncob'))scatter(7,(x,z)=>S('cyl',0xf0c838,x,.035,z,.035,.1,.035,H,R(0,3),0),.02,0)},
      wheat:()=>{soil(0x7a5a30);stalks(0xc8a840,(x,h,z)=>{S('ball',0xe8c858,x,h+.03,z,.028,.085,.028);S('ball',0xe0c050,x+.02,h,z,.02,.06,.02)},.4);trodden(0xb89838)},
      bean:()=>{soil();rows((x,z,k)=>{S('cyl',0x4a7a30,x,.07*k,z,.012,.14*k,.012);for(let i=0;i<4;i++)leaf(x+R(-.05,.05),R(.05,.15)*k,z+R(-.04,.04),.08,pick([0x5a9a38,0x6aaa40]));for(const e of[-.03,.03])S('cyl',0x8ac848,x+e,.08*k,z+.03,.012,.075,.012,0,0,e*6)},.2,.27)},
      lettuce:()=>{soil();rows((x,z)=>{const c=(Math.round(z*10)%2)?[0x8ac050,0xa8d060]:[0x3a7a3a,0x5a9a50];for(let i=0;i<6;i++){const a=i*1.05;S('ball',pick(c),x+Math.cos(a)*.045,.045,z+Math.sin(a)*.045,.085,.035,.06,.3,a,0)}S('ball',c[1],x,.065,z,.075,.065,.075)},.24,.27);leaves(10,[0x8ac050,0x6aa840])},
      potato:()=>{soil(0x5e3e22);rows((x,z)=>{for(let i=0;i<7;i++)leaf(x+R(-.07,.07),R(.04,.1),z+R(-.05,.05),.085,pick([0x2e6a2c,0x3a7a30]))},.25,.28);scatter(8,(x,z)=>S('ball',0xb8965a,x,.03,z,.075,.05,.055,0,R(0,3),0),.02,0)},
      pumpkin:()=>{soil();rows((x,z,k)=>{if(R()<.62){S('ball',0xe07820,x,.075*k,z,.17*k,.13*k,.17*k);S('ball',0xf08c28,x,.08*k,z,.09*k,.135*k,.18*k);S('cyl',0x4a7a30,x,.15*k,z,.022,.05,.022,0,0,.3)}for(let i=0;i<3;i++)leaf(x+R(-.12,.12),.05,z+R(-.1,.1),.11,0x3a7a30)},.34,.34,.2);if(says('trampled')){S('dome',0xc86818,.12,.02,.3,.2,.07,.18);for(let i=0;i<16;i++)S('ball',0xf0e8c8,.12+R(-.12,.12),.04,.3+R(-.1,.1),.022,.008,.014)}},
      tomato:()=>{soil();rows((x,z,k)=>{S('cyl',WOOD,x,.1*k,z,.012,.2*k,.012);for(let i=0;i<4;i++)leaf(x+R(-.05,.05),R(.06,.18)*k,z+R(-.04,.04),.08,pick([0x3a8030,0x4a9038]));for(let i=0;i<3;i++)S('ball',0xd82818,x+R(-.05,.05),R(.05,.15)*k,z+.035,.042,.04,.042)},.24,.28);scatter(8,(x,z)=>S('disc',0xb82010,x,.022,z,.06,.008,.05),.02,0)},
      carrot:()=>{soil(0x5e3c20);rows((x,z)=>{S('cone',0xe87820,x,.028,z,.045,.055,.045,PI);for(let i=0;i<5;i++)S('cone',pick([0x5aa838,0x6ab840]),x+R(-.025,.025),.09,z+R(-.025,.025),.022,.12,.022,R(-.45,.45),0,R(-.45,.45))},.19,.27);if(says('dug up')||says('carrots lie'))scatter(8,(x,z)=>{S('cone',0xf08020,x,.028,z,.04,.13,.04,0,R(0,3),H);S('ball',0x5aa838,x+.075,.028,z,.04,.018,.03)},.02,0);if(says('worm'))worms()},
      straw:()=>{soil();rows((x,z)=>{for(let i=0;i<6;i++)leaf(x+R(-.06,.06),R(.03,.08),z+R(-.04,.04),.08,0x3a7a30);for(let i=0;i<3;i++)S('cone',0xd81828,x+R(-.07,.07),.04,z+R(.01,.06),.035,.045,.035,PI);S('ball',0xf8f4f0,x+R(-.04,.04),.09,z,.025,.01,.025)},.22,.25);scatter(8,(x,z)=>S('disc',0xa81020,x,.022,z,.055,.008,.045),.02,0)},
      rasp:()=>{soil();rows((x,z,k)=>{bush(x,z,.14*k,0x3a6a2c);for(let i=0;i<6;i++)S('ball',0xc01850,x+R(-.07,.07),R(.05,.13)*k,z+R(-.01,.08),.026,.026,.026)},.26,.3);scatter(8,(x,z)=>S('disc',0x981040,x,.022,z,.055,.008,.045),.02,0)},
      bberry:()=>{soil();rows((x,z,k)=>{bush(x,z,.13*k,0x2e6a3a);for(let i=0;i<8;i++)S('ball',pick([0x2a3a9a,0x4a50b8,0x1e2a70]),x+R(-.07,.07),R(.05,.13)*k,z+R(-.01,.08),.025,.025,.025)},.26,.3);if(says('smushed'))scatter(9,(x,z)=>S('disc',0x2a2068,x,.022,z,.05,.008,.04),.02,0)},
      melon:()=>{soil();rows((x,z,k)=>{if(R()<.55){S('ball',0x2a6a30,x,.085*k,z,.22*k,.15*k,.15*k);for(const e of[-.05,0,.05])S('ball',0x6aaa50,x+e*k,.087*k,z,.02,.153*k,.153*k)}for(let i=0;i<3;i++)leaf(x+R(-.14,.14),.04,z+R(-.1,.1),.1,0x4a8a34)},.34,.34,.2);if(says('seed')||says('splatter')){for(let i=0;i<3;i++)S('dome',0xe04050,R(-.3,.3),.02,R(.1,.4),.13,.05,.1,0,R(0,3),0);for(let i=0;i<24;i++)S('ball',0x1a1210,R(-.4,.4),.026,R(-.1,.5),.014,.008,.02)}},
      pepper:()=>{soil();rows((x,z,k)=>{S('cyl',0x4a7a30,x,.07*k,z,.014,.14*k,.014);for(let i=0;i<4;i++)leaf(x+R(-.05,.05),R(.09,.17)*k,z+R(-.04,.04),.085,0x3a8a30);for(const e of[-.035,.035])S('ball',0x2a9a34,x+e,.07*k,z+.035,.048,.07,.048)},.24,.28);S('ball',0x2a9a34,.3,.03,.34,.09,.05,.055)},
      grape:()=>{soil(0x665030);const hh=.46;for(const z of[-.62,-.2,.22,.64]){const h=z>.4?.26:hh;for(let x=-.78;x<=.79;x+=.39)post(x,z,h);for(const y of[h*.55,h*.95])S('box',WOOD,0,y,z,1.62,.016,.016);for(let x=-.76;x<=.77;x+=.095){leaf(x+R(-.03,.03),h*R(.5,1.05),z+R(-.03,.03),.11,pick([0x3a7a30,0x5a9a38]));if(R()<.34)for(let i=0;i<6;i++)S('ball',pick([0x5a2078,0x7a3098]),x+R(-.02,.02),h*.6-i*.014,z+.03,.03,.03,.03)}}scatter(10,(x,z)=>S('ball',0x6a2a88,x,.025,z,.028,.022,.028),.02,0)}};
    const orchard=fruit=>()=>{turf(0x548030,45);for(const [x,z] of[[-.56,-.56],[.56,-.56],[-.58,.5],[.58,.5],[0,-.66]]){const k=z>.3?.66:1;if(!off(x,z,.1))continue;S('taper',DWOOD,x,.19*k,z,.1*k,.38*k,.1*k);for(let i=0;i<6;i++)S('ball',pick([0x3a7030,0x4a8438,0x2e6028]),x+R(-.14,.14),R(.42,.6)*k,z+R(-.12,.12),.26*k,.2*k,.26*k);
      for(let i=0;i<10;i++){const u=x+R(-.2,.2)*k,v=z+R(.02,.17)*k,y=R(.36,.56)*k;if(fruit==='pear'){S('ball',0xc0c838,u,y,v,.042,.05,.042);S('ball',0xc0c838,u,y+.028,v,.026,.035,.026)}else if(fruit==='cherry'){for(const e of[-.016,.016])S('ball',0xd01028,u+e,y,v,.026,.026,.026)}else S('ball',0xd02820,u,y,v,.046,.045,.046)}}
      const col=fruit==='pear'?0xa8b030:fruit==='cherry'?0xa80c20:0xb82018;scatter(16,(x,z)=>S(R()<.4?'disc':'ball',col,x,.028,z,.036,fruit==='cherry'?.016:.028,.036),.02,0)};
    CROP.apple=orchard('apple');CROP.cherry=orchard('cherry');CROP.pear=orchard('pear');
    if(CROP[kind]){CROP[kind]();populate();return}
    /* --- the trail through the wood --- */
    if(kind==='trail'){turf(0x3e5c2a,30);road(0x8a6c48,.34);for(const k of SIDES.filter(k=>!has(k)))along(k,(x,z)=>{const h=(k==='s'?.3:.62)*R(.8,1.2);R()<.6?pine(x*.9,z*.9,h,0x2a5430):oak(x*.9,z*.9,h*.85,0x386428)},.27);
      for(const [x,z] of[[-.62,-.62],[.62,-.62],[-.62,.6],[.62,.6]])if(off(x,z,.22))pine(x,z,z>0?.3:.58,0x2a5430);
      if(says('pine needles')){pine(.56,-.56,.8,0x1e4a2c);S('ring',0x6a4a28,.56,.6,-.42,.13,.1,1.8,H,0,0);for(const e of[-.025,.025])S('ball',0xd8e8f0,.56+e,.62,-.42,.035,.042,.035)}
      if(says('sticks'))for(let i=0;i<20;i++)S('cyl',0x6a4a2c,R(-.6,.6),.028,R(-.6,.6),.012,R(.07,.16),.012,H,R(0,3),0);
      if(says('pebbles')||says('stones'))pebbles(30);if(says('small plants'))scatter(22,(x,z)=>bush(x,z,.07,0x4a7a30),.12,.05);if(says('twigs'))for(let i=0;i<12;i++){const x=(i%2?.2:-.2),z=R(-.7,.7);S('cyl',0x5a3e24,x,.12,z,.012,.16,.012,0,0,x>0?.9:-.9)}
      leaves(16);if(says('birds'))fly(3,[0x3a2a1a,0xc03020,0x2a5a9a]);if(says('apple orchard')){CROPfar()}populate();return}
    function CROPfar(){S('taper',DWOOD,-.8,.16,.3,.08,.32,.08);S('ball',0x4a8438,-.8,.4,.3,.3,.24,.3);for(let i=0;i<7;i++)S('ball',0xd02820,-.8+R(-.1,.12),R(.34,.46),.3+R(-.13,.13),.045,.045,.045)}
    /* --- road and dirt paths --- */
    if(kind==='road'||kind==='new_road'){turf(0x6a8a3a,30);road(0x9a7a50,.6);pebbles(says('rocky')?60:24);if(says('weeds'))scatter(30,(x,z)=>{tuft(x,z,0x8a9a40,2);tuft(x+.03,z,0x6a8a34,2.4)},.3,.1);
      if(says('leaves'))leaves(12);if(says('dense trees')||says('large trees'))along('n',(x,z)=>oak(x*.9,z*.9,R(.5,.7),0x386428),.3);
      if(says('cows')){quad(-.45,.62,0xf0ece4,1,{patch:0x1c1816,horn:1,snout:0xe0a0a0});quad(.4,.66,0xf0ece4,.9,{patch:0x6a3a20,horn:1,snout:0xe0a0a0})}
      if(n===6){house(.62,-.5,.5,0xe8dcc0,0x8a3a2a);S('box',WOOD,.6,.03,-.26,.4,.035,.16);S('cyl',WOOD,.82,.14,-.34,.01,.24,.01,0,0,.3);S('box',STRAW,.86,.04,-.34,.08,.06,.03)}
      if(says('small farm house')&&n!==6)house(.7,-.52,.34,0xe8dcc0,0x8a3a2a);if(says('hen house'))house(.45,.66,.36,0xc8a070,0x6a3a24,{h:.18});if(says('vegetable stand')){counter(.64,.3,.34);for(let i=0;i<9;i++)S('ball',pick([0xd02818,0xe07820,0x5aa838]),.5+i*.035,.24,.3+R(-.04,.04),.05,.05,.05)}
      if(id==='new_road3'){for(const x of[-.55,.55]){crate(x,-.4,.2);sack(x*.9,.3)}person(.42,.1,0x4a3a5a,{hat:0x2a1a20})}populate();return}
    if(kind==='path'){turf(0x688c38,26);road(0x9a7a52,.4);
      if(says('pebbles')||says('rocks')||says('stones')||says('rubble'))pebbles(48);if(says('weeds'))scatter(26,(x,z)=>tuft(x,z,0x7a9040,2),.24,.1);if(says('leaves')||says('leaf'))leaves(says('single')?1:14);if(says('dust'))for(let i=0;i<10;i++)S('ball',0xc8b088,R(-.2,.2),.045,R(-.6,.6),.07,.025,.07);
      if(says('wildflowers'))blooms(26);
      // what grows or stands on each side
      const WHAT=[[/corn/,0x7a9a34,.42],[/wheat/,0xd8b848,.32],[/lettuce|cabbage/,0x8ac050,.09],[/pumpkin/,0xe07820,.1],[/potato/,0x3a7a30,.08],[/strawberry/,0xd01830,.07],[/tomato/,0xd82818,.13],[/bean/,0x5a9a38,.11],[/carrot/,0xe87820,.09],[/pepper/,0x2a9a34,.12],[/blueberr/,0x3a4ac0,.13],[/raspberr/,0xc01850,.13],[/watermelon/,0x2a6a30,.11],[/vineyard/,0x6a2a88,.3],[/cherry/,0xd01028,.4],[/pear/,0xc0c838,.4],[/apple/,0xd02820,.4]];
      for(const k of['n','s','e','w']){const re=new RegExp('(to the '+NAME[k]+'[^.]*?|'+NAME[k]+' is [^.]*?)(corn|wheat|lettuce|cabbage|pumpkin|potato|strawberry|tomato|bean|carrot|pepper|blueberr|raspberr|watermelon|vineyard|cherry|pear|apple|meadow|pond|stable|barn|pig pen|hen house|pasture)'),re2=new RegExp('(corn|wheat|lettuce|pumpkin|potato|strawberry|tomato|bean|carrot|pepper|blueberry|watermelon|vineyard|cherry orchard|pear orchard|apple orchard|meadow|pig pen|barn|stable|hen house|pasture)[^.,]{0,28}?to the '+NAME[k]);
        const m=dl.match(re),m2=dl.match(re2),w=m?m[2]:m2?m2[1]:null;if(!w)continue;
        if(/meadow|pasture/.test(w)){along(k,(x,z)=>{for(let i=0;i<4;i++)tuft(x*.8+R(-.09,.09),z*.8+R(-.09,.09),0x78b040,2);flower(x*.82,z*.82,pick([0xf8e020,0xffffff,0x8060e0]))},.2)}
        else if(/pond/.test(w)){const [a,b]=DIR[k];water(a*.86,b*.86,a?.24:1.7,b?.24:1.7)}
        else if(/stable|barn/.test(w)){const [a,b]=DIR[k],h=k==='s'?.16:.44;for(const u of[-.55,.55]){S('box',0x8a3a28,a?a*.98:u,h/2,b?b*.98:u,a?.1:.6,h,b?.1:.6);S('box',0x4a2a1c,a?a*.98:u,h+.03,b?b*.98:u,a?.18:.66,.05,b?.18:.66);S('box',WHITE,a?a*.92:u,h*.55,b?b*.92:u,.1,.09,.1)}}
        else if(/pig|hen/.test(w)){if(/pig/.test(w))quad(DIR[k][0]*.72,DIR[k][1]*.72,0xe89898,.9,{snout:0xc87070});else{house(DIR[k][0]*.82,DIR[k][1]*.82,.34,0xc8a070,0x6a3a24,{h:.18})}}
        else{const c=WHAT.find(q=>q[0].test(w));if(c)along(k,(x,z)=>{for(const t of[.9,.72]){const u=x*(x*x>.9?t:1),v=z*(z*z>.9?t:1);if(!off(u,v,.2))continue;S('cyl',0x4a7a30,u,c[2]/2,v,.016,c[2],.016);S('ball',0x4a8a34,u,c[2]*.8,v,.1,c[2]>.3?.14:.05,.1);S('ball',c[1],u+.02,c[2],v+.02,.06,.06,.06)}},.19)}}
      if(says('large wooden stable')&&says('to the west')&&!has('w'))for(let z=-.6;z<=.61;z+=.3)S('box',0x8a3a28,-.98,.2,z,.1,.4,.29);
      if(says('barn to the east')){house(.62,-.52,.46,0x8a3a28,0x4a2a1c,{h:.34})}
      for(let i=0;i<5;i++)S('box',pick([0xd8b848,0xc86818,0x8ac050]),R(-.16,.16),.03,R(-.6,.6),.06,.006,.022,0,R(0,3),0);populate();return}
    /* --- open farm land --- */
    if(kind==='farm'){
      if(id==='farm_1'){turf(0x5a8a34,30);road(0x8a7050,.24);for(const [x,z] of[[-.52,-.55],[.52,-.55],[-.52,.5],[.52,.5]])flowers(x,z,.56,pick([0xe85090,0xf0d030,0x8a60e0,0xe83828,WHITE]),22);for(const x of[-.3,.3])flowers(x,-.72,.3,0xf08020,10);bees(4);for(let i=0;i<5;i++)bird(R(-.5,.5),R(.2,.4),R(-.5,.5),pick([0xf0a030,0xe060c0,0x60a0f0]));populate();return}
      soil(0x5a3a20);road(0x8a6a44,.2);const C=[0x8ac050,0xd8b848,0x4a9a38,0xe07820];[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(([cx,cz],q)=>{const c=C[(q+n)%4];for(let i=0;i<4;i++){S('box',0x4a2e18,cx,.016,cz-.24+i*.16,.6,.016,.07);for(let j=0;j<6;j++){const x=cx-.26+j*.104,z=cz-.24+i*.16;if(off(x,z,.14))S('ball',c,x,.05,z,.055,c===0xd8b848?.12:.06,.055)}}});
      if(says('irrigated'))for(const x of[-.2,.2])W('box',0x5ab0d8,x,.024,0,.05,.006,1.7);if(says('oats'))for(let i=0;i<40;i++)S('cyl',0xe0c868,R(.3,.8),.09,R(-.8,-.2),.008,.18,.008,R(-.2,.2),0,R(-.2,.2));
      if(says('farm house')&&!has('n'))house(0,-.72,.55,0xe8dcc0,0x8a3a2a);if(says('wooden barn')&&!has('w'))for(let z=-.5;z<=.51;z+=.33){S('box',0x8a3a28,-.96,.22,z,.12,.44,.32);S('box',0x4a2a1c,-.96,.46,z,.2,.05,.34)}
      if(says('pig pen')){const k=has('s')?'e':'s';quad(DIR[k][0]*.8+.2,DIR[k][1]*.8,0xe89898,.8,{snout:0xc87070})}populate();return}
    /* --- the farmstead --- */
    if(kind==='house'){
      if(id==='house_8'){tiles(0x6a5a48,0x5e4e3e,6);walls(0x6a5e50,.56,0x3a2a1c,.24);for(const x of[-.55,0,.55]){for(const y of[.1,.25,.4]){S('box',WOOD,x,y,-.78,.46,.018,.14);for(let i=0;i<5;i++){const c=pick([0xa81828,0xe09020,0x6a2a78,0x5a9a30]);S('cyl',c,x-.18+i*.09,y+.055,-.78,.06,.09,.06);S('disc',0xd8ccb0,x-.18+i*.09,y+.105,-.78,.065,.014,.065)}}}for(const z of[-.3,.15])shelf(-.76,z,.36,[0xc83828,0xe0a020]);stairs(.55,.35,true);crate(-.4,.5,.18);fog('#8a7858',.16,2,.2);populate();return}
      floorBoards(0xa8784a,0x9a6c40);walls(0xe0d4b8,.5,DWOOD,.24);
      if(id==='house_1'){for(let x=-.7;x<=-.19;x+=.17)counter(x,-.72,.16);shelf(.45,-.76,.6,[0xf0f0f0,0x60a0d0,0xd8a060]);forge(.72,-.34,true);table(0,.05,.5,.3,.15);for(const x of[-.34,.34])stool(x,.05);S('ball',0xc8904a,0,.2,.05,.12,.06,.09);S('ball',0xa86a30,-.14,.18,.08,.07,.04,.05);
        for(const y of[.26])for(const z of[.1]){S('box',0x88c8f0,.865,y,z,.014,.18,.26);S('box',WOOD,.855,y,z,.02,.2,.014);S('box',WOOD,.855,y,z,.02,.014,.28);for(let i=0;i<4;i++)flower(.8,z-.12+i*.08,pick([0xe85090,0xf0d030]))}}
      if(id==='house_2'){S('box',IRON,-.66,.14,-.56,.24,.24,.2);S('cyl',IRON,-.66,.44,-.56,.07,.4,.07);Gl('box',0xff8020,-.66,.11,-.45,.1,.08,.01);flames.push([-.66,TOP+.2,-.45,0xff8030]);stairs(.6,-.45,true);S('box',0x0c0806,-.45,.018,.45,.34,.012,.3);S('box',WOOD,-.45,.09,.3,.34,.014,.28,-1,0,0);for(let i=0;i<3;i++)S('box',0x5a3a1c,-.45,.022,.38+i*.07,.28,.006,.04);table(.45,.45,.3,.22,.12)}
      if(id==='house_3'){S('box',0x8a3a34,0,.02,.0,.9,.008,.8);for(const [x,z,ry] of[[-.68,-.25,H],[.68,-.25,-H]]){S('box',0x5a6a9a,x,.08,z,.24,.12,.55);S('box',0x4a5a88,x+(x<0?-.1:.1),.2,z,.07,.2,.55);for(const e of[-.26,.26])S('box',0x4a5a88,x,.16,z+e,.24,.07,.07)}for(const x of[-.6,.6]){S('ball',0x8a6a3a,x,.1,.48,.24,.18,.22);S('ball',0x9a7a48,x,.23,.54,.22,.2,.09)}table(0,.0,.4,.28,.1);for(let i=0;i<3;i++)S('box',PAPER,-.1+i*.09,.118+i*.004,R(-.05,.05),.12,.006,.09,0,R(-.5,.5),0);lantern(-.25,.36,-.7)}
      if(id==='house_4'||id==='house_6'){const c=id==='house_4'?0x3a5a9a:0xc86890;for(const y of[0,.24]){S('box',DWOOD,-.62,y+.05,-.45,.34,.05,.6);S('box',c,-.62,y+.09,-.45,.3,.035,.56);S('ball',WHITE,-.62,y+.12,-.68,.2,.05,.1)}for(const x of[-.79,-.45])for(const z of[-.74,-.16])post(x,z,.44);
        if(id==='house_4'){for(let i=0;i<4;i++){S('box',0xc0c4cc,.45+R(-.08,.08),.03+i*.012,.35,.28,.012,.025,0,R(-.8,.8),0);S('box',WOOD,.32,.03+i*.012,.35,.025,.018,.09)}for(let i=0;i<9;i++){const x=.3+R(-.1,.25),z=-.35+R(-.15,.15);S('cyl',0x8a2020,x,.04,z,.028,.06,.028);S('ball',0xe8c098,x,.085,z,.028,.028,.028);S('ball',0x181418,x,.103,z,.03,.018,.03)}}
        else{for(const [y,x] of[[.13,-.6],[.37,-.66]]){person(x,-.4,0xf0a0c0,{s:.42,hair:0xd8a040});S('ball',0xb08050,x+.06,y+.04,-.3,.09,.09,.08);for(const e of[-.03,.03])S('ball',0xb08050,x+.06+e,y+.095,-.3,.035,.035,.03)}S('box',0xf0a8c8,.2,.02,.2,.7,.008,.6);quad(.45,.3,0xe0c8a0,.5,{long:1});quad(.2,.42,0x8a6a4a,.45,{})}}
      if(id==='house_5'){S('box',0x7a2a2a,0,.022,0,.26,.008,1.7);stairs(-.66,.0,false);painting('n',0,'land',.3);for(const x of[-.45,.45])lantern(x,.34,-.72)}
      if(id==='house_7'){bed(-.55,-.35,0x6a3a7a,.56,.72);for(const x of[-.72,-.4])S('ball',WHITE,x,.13,-.62,.24,.06,.14);S('box',DWOOD,.72,.26,-.15,.22,.52,.6);for(const e of[-.04,.04])S('ball',GOLD,.6,.28,-.15+e,.024,.024,.024);chest(-.55,.2);S('box',0x88a0b8,0,.02,.25,.6,.008,.4)}
      populate();return}
    if(id==='veg_stand'){turf(0x6a8a3a,24);road(0x9a7a50,.4);counter(.3,-.35,.8);for(const x of[-.1,.7])post(x,-.35,.55);S('box',0xc83828,.3,.57,-.35,.92,.03,.34,.25,0,0);for(let i=0;i<4;i++)S('box',WHITE,-.04+i*.23,.588,-.35,.11,.012,.34,.25,0,0);
      const C=[0xd02818,0xe07820,0x5aa838,0xf0d040,0x6a2a88,0xc01850];[[.0,-.35],[.2,-.35],[.4,-.35],[.6,-.35]].forEach(([x,z],i)=>{for(let k=0;k<12;k++)S('ball',C[i],x+R(-.06,.06),.22+R(0,.035),z+R(-.05,.05),.05,.05,.05)});
      [[-.5,-.5],[-.55,-.1],[-.5,.4],[.55,.25],[.5,.6]].forEach(([x,z],i)=>{S('cyl',0xa8783c,x,.07,z,.2,.14,.2);S('ring',0x7a5428,x,.14,z,.2,.2,1,H,0,0);for(let k=0;k<12;k++)S('ball',C[i%6],x+R(-.06,.06),.16+R(0,.04),z+R(-.06,.06),.065,.06,.065)});populate();return}
    if(kind==='barn'){
      if(id==='barn_4'){floorBoards(0x9a7448,0x8a663c);walls(0x7a4a30,.34,DWOOD,.24);straw(200);for(const [x,z] of[[-.62,-.6],[-.34,-.66],[.6,-.55],[-.66,.4],[.62,.45]])hay(x,z);hay(-.48,-.62);S('box',STRAW,-.48,.17,-.62,.22,.12,.14);for(let i=0;i<30;i++)S('ball',0xc8a040,R(-.8,.8),.025,R(-.8,.8),R(.08,.2),.04,R(.08,.2));eaves(0x4a2a1c,.7);stairs(.25,.25,false);populate();return}
      if(id==='barn_5'){tiles(0x4a3e30,0x42362a,5);walls(0x5a4a3a,.56,0x2a1e14,.24);straw(70);for(const [f,u] of[['n',-.4],['n',.35],['w',-.3],['e',.2]])panel(f,u,.24,.3,.22,0x5a4a3a,P=>{for(let i=0;i<9;i++)P(0xd8ccb0,R(-.12,.12),R(-.08,.08),.006,R(.04,.1),.02,R(-.4,.4))});stairs(.55,-.4,true);fog('#3a3020',.24,3,.2);populate();return}
      S('box',0x7a5a38,0,.004,0,1.82,.008,1.82);straw(says('hay')?120:30);walls(0x8a3a28,.62,DWOOD,.26);for(const z of[-.55,.05,.55]){if(has('e')&&z===.05)continue;S('box',WOOD,.66,.12,z+.22,.44,.24,.028);quad(.66,z,pick([0xf0ece4,0xc89868]),1.05,{patch:0x2a1a12,horn:1,snout:0xe0a0a0})}
      for(const z of[-.45,.45])S('box',DWOOD,0,.72,z,1.76,.05,.05);for(const x of[-.5,.5])for(const z of[-.45,.45])if(off(x,z,.12))post(x,z,.72);if(has('u'))stairs(-.6,-.45,true);if(has('d'))stairs(-.6,.45,false);hay(-.66,.0);populate();return}
    if(kind==='stable'){S('box',0x6e5234,0,.004,0,1.82,.008,1.82);straw(says('loose stones')?30:90);if(says('loose stones'))pebbles(50);walls(0x9a6a3c,.48,DWOOD,.28);
      for(const k of SIDES.filter(k=>!has(k)&&k!=='s')){const [a,b]=DIR[k];if(says('gear'))for(const u of[-.4,0,.4]){S('ring',0x4a2a14,a?a*.93:u,.3,b?b*.93:u,.13,.16,.6,0,a?H:0,0);S('box',0x3a2010,a?a*.93:u,.2,b?b*.93:u,.016,.12,.016)}}
      if(says('bridles'))for(const u of[-.55,.55]){S('ring',0x4a2a14,u,.3,-.83,.13,.17,.6);S('box',IRON,u,.22,-.83,.11,.012,.012)}
      if(says('gates'))for(const k of['n','s']){const z=DIR[k][1];for(const e of[-1,1])for(let i=0;i<3;i++)S('box',WOOD,e*(.33+i*.07),.14,z*.97,.035,.28,.035)}
      if(says('gear')){saddle(-.55,.2,.45);post(-.55,.45,.18)}hay(.6,-.6);S('box',DWOOD,-.56,.07,-.62,.36,.12,.15);W('box',0x4a98c8,-.56,.135,-.62,.3,.006,.1);if(id==='stable_5'){barrel(.62,.55);barrel(.46,.62)}populate();return}
    if(kind==='hen'){S('box',0x8a6a40,0,.004,0,1.82,.008,1.82);straw(90);walls(0xc8a070,.48,DWOOD,.24);
      for(const k of['w','e','n'].filter(k=>!has(k)))for(const y of[.14,.3])for(const u of[-.55,-.18,.19,.56]){const [a,b]=DIR[k],x=a?a*.86:u,z=b?b*.86:u;S('box',WOOD,x,y,z,a?.14:.3,.018,b?.14:.3);S('ball',STRAW,x,y+.025,z,.16,.05,.14);if(R()<.6)for(let i=0;i<1+R(0,3);i++)S('ball',0xf4ecd8,x+i*.035-.035,y+.055,z,.034,.044,.034)}
      for(let i=0;i<22;i++)S('dome',0xf0e8d8,R(-.55,.55),.02,R(-.55,.55),.032,.016,.028,R(-.6,.6),R(0,3),R(-.6,.6));populate();return}
    if(kind==='pig'){S('box',0x5a3e28,0,.004,0,1.82,.008,1.82);for(let i=0;i<60;i++)S('ball',pick([0x4a3020,0x6a4a30,0x3a2618]),R(-.8,.8),.012,R(-.8,.8),R(.1,.26),.022,R(.08,.22));puddle(7,0x4a3824);S('box',DWOOD,0,.06,-.62,.8,.1,.18);for(let i=0;i<30;i++)S('ball',pick([0x8ab040,0xd86020,0xd8c080,0x9a3030]),R(-.36,.36),.12,-.62+R(-.06,.06),.05,.04,.05);
      for(let i=0;i<14;i++)S('ball',pick([0x8ab040,0xd86020,0xd8c080]),R(-.6,.6),.028,R(-.4,.6),.045,.022,.035);populate();return}
    if(kind==='pasture'){turf(0x5a9434,70);scatter(says('high grass')||says('tall')?60:30,(x,z)=>{tuft(x,z,0x74b040,2.1)},.1,.1);if(says('dandelion'))blooms(34,[0xf8e020,0xf8e020,0xf0f0e0]);else blooms(8,[0xf8e020]);
      if(id==='pasture_7')for(const z of[-.38,.38]){post(.94,z,.36);S('box',WOOD,.78,.2,z,.32,.03,.03)}
      if(n%3===0){S('box',DWOOD,-.5,.07,-.55,.44,.1,.18);W('box',0x4a98c8,-.5,.122,-.55,.38,.006,.12)}populate();return}
    /* --- meadows, the grassy field, the pond --- */
    if(kind==='meadow'||kind==='field'){turf(kind==='field'?0x4e8a30:0x589434,85);
      if(kind==='meadow'){scatter(says('tall')?48:26,(x,z)=>tuft(x,z,pick([0x78b840,0x8ac84c]),says('tall')?2.4:1.5),.02,0);blooms(says('wildflowers')?46:20);
        if(says('butterflies'))for(let i=0;i<8;i++){const x=R(-.6,.6),y=R(.22,.46),z=R(-.6,.5),c=pick([0xf08020,0xf0e040,0x50a0f0,0xe060c0]);for(const e of[-1,1])S('box',c,x+e*.028,y,z,.048,.006,.052,0,0,e*.6)}
        if(says('bumblebee'))bees(8);if(says('hummingbird'))for(let i=0;i<3;i++){const x=R(-.5,.5),y=R(.24,.4),z=R(-.5,.5);fowl(x,z,0x20a060,0x208a70,{s:.45,y})}if(says('birds')||says('bird '))fly(4,[0x2a2a34,0x8a5a30]);if(says('butterfl')&&R()<.5)fly(1,[0x3a5a9a])}
      else{if(says('trees'))for(const [x,z] of[[-.62,-.62],[.64,-.56],[-.66,.55]])oak(x,z,z>0?.34:.62,0x3a7a2c);else oak(.66,-.6,.55,0x3a7a2c);blooms(10,[0xffffff,0xf8e020]);if(says('clouds'))for(const [x,z] of[[-.45,-.5],[.35,-.2]]){for(let i=0;i<4;i++)S('ball',0xf8f8ff,x+i*.085,.86+R(-.02,.03),z+R(-.03,.03),.16,.09,.12)}
        if(says('wind'))for(let i=0;i<9;i++)S('box',0x9ad060,R(-.6,.6),R(.14,.38),R(-.6,.6),.03,.004,.018,R(-.6,.6),R(0,3),R(-.6,.6))}
      populate();return}
    if(kind==='pond'){const deep=says('very cold')||says('center of the pond.')?2:says('thigh')||says('waist')?1:0, wc=[0x4a9ab8,0x2a7098,0x1a4a7a][deep];S('box',[0x8a8260,0x3a5a60,0x14324a][deep],0,.002,0,1.84,.006,1.84);
      if(deep<2)pebbles(deep?30:80);W('box',wc,0,.05,0,1.84,.012,1.84);for(let i=0;i<14;i++)S('box',0xd8f4ff,R(-.75,.75),.06,R(-.75,.75),R(.07,.2),.002,.008,0,R(-.2,.2),0);
      for(const k of SIDES.filter(k=>!has(k))){along(k,(x,z)=>{S('box',0x7a6440,x*.95,.05,z*.95,z*z>.9?.26:.14,.09,x*x>.9?.26:.14);for(let i=0;i<3;i++)tuft(x*.95+R(-.06,.06),z*.95+R(-.06,.06),0x6a9a38,2.2)},.22)}
      if(says('ferns'))scatter(14,(x,z)=>{for(let i=0;i<6;i++){const a=i*1.05;S('box',0x3a9048,x+Math.cos(a)*.035,.075,z+Math.sin(a)*.035,.085,.008,.024,0,-a,.6)}},.02,0);
      if(says('weeds'))scatter(8,(x,z)=>reed_(x,z),.3,.3);if(says('larger rocks')||says('large rocks'))stones(6,.1,.17,.05);if(says('glare')||says('sparkl')||says('glimmer'))for(let i=0;i<20;i++)Gl('ball',0xfff8c0,R(-.7,.7),.065,R(-.7,.7),.018,.008,.018);
      if(says('leafy fern that is tickling')||says('something else'))eyes(.3,.07,.34,0x80ff80);populate();return}
    if(kind==='bank'){turf(0x5a8a34,40);const water_=SIDES.filter(k=>new RegExp('(pond[^.]*'+NAME[k]+'|'+NAME[k]+'[^.]*(is|lies)[^.]*pond(?! is a))').test(dl.split(/\.\s+/).filter(t=>/pond (itself )?(lies|continues|branches|is)|lies the pond|clear blue pond|the pond to/.test(t)).join('. ')));
      for(const k of(water_.length?water_:['s'])){const [a,b]=DIR[k];S('box',0x6a5030,a*.68,.013,b*.68,a?.34:1.8,.01,b?.34:1.8);water(a*.86,b*.86,a?.3:1.8,b?.3:1.8,0x2a7098);along(k,(x,z)=>{if(R()<.7)reed_(x*.72+R(-.05,.05),z*.72+R(-.05,.05))},.3)}
      if(says('pebbles'))pebbles(45);if(says('muddy'))for(let i=0;i<22;i++)S('ball',0x4a3420,R(-.6,.6),.012,R(-.6,.6),R(.1,.22),.02,R(.08,.18));
      if(says('large rocks')||says('large stones'))for(const [x,z] of[[-.45,.3],[.4,-.35],[.2,.45]]){rock(x,z,R(.17,.24),0x8a847c);if(says('moss'))S('ball',0x3a6a28,x,.13,z,.14,.06,.12)}
      scatter(says('knee-high')||says('tall')||says('high')?34:16,(x,z)=>tuft(x,z,0x7a9a3a,2.5),.2,.2);if(says('worms'))worms();if(says('bugs'))for(let i=0;i<10;i++)S('ball',0x1a1a14,R(-.6,.6),.026,R(-.6,.6),.03,.016,.022);populate();return}
    turf();populate();return;
  }

  /* ---------- Cypress Forest and the Etz-Nab Woods ---------- */
  if(zone==='cypress'||zone==='etznab'){
    const d=(r.desc||'').toLowerCase(), says=w=>d.includes(w), mobs=(r.mobs||[]).join(' ').toLowerCase();
    const cy=zone==='cypress', dark=/^d_|^de_/.test(id);
    const turf=(c,m=50)=>{S('box',c,0,.004,0,1.82,.008,1.82);for(let i=0;i<m;i++)tuft(R(-.85,.85),R(-.85,.85),pick([c+0x101808,c+0x1a2408,c-0x060a04]),R(.6,1.2))};
    const trees=(n,c,h0=.45,h1=.8)=>scatter(n,(x,z)=>{const h=R(h0,h1)*(z>.35?.55:1);cy||R()<.3?pine(x,z,h,c):oak(x,z,h*.85,c)},.28,.34);
    const leaves=m=>{for(let i=0;i<m;i++)S('box',pick([0xb87830,0x8a7a30,0xa85828]),R(-.75,.75),.03,R(-.75,.75),.04,.004,.025,0,R(0,3),R(-.3,.3))};
    const house=(w=0x8a6a44)=>{floorBoards();walls(w,.46);eaves(0x5a3a26,.55)};
    const stall=(x,z)=>{S('box',WOOD,x,.12,z,.42,.04,.2);for(const e of[-.19,.19])S('cyl',DWOOD,x+e,.22,z,.025,.44,.025);S('box',pick([RED,0x3a6a8a,0xc0a040]),x,.45,z,.48,.04,.28,.25,0,0)};
    const hay=(x,z)=>{S('box',STRAW,x,.07,z,.2,.14,.14);S('box',DWOOD,x,.07,z,.02,.145,.145)};
    if(id==='smithy'){house(STONE);S('box',DSTONE,-.5,.2,-.6,.4,.4,.3);Gl('box',0xff7020,-.5,.22,-.44,.22,.14,.02);flames.push([-.5,TOP+.3,-.45,0xff7020]);S('box',IRON,.1,.14,-.25,.22,.08,.1);S('box',IRON,.1,.06,-.25,.08,.1,.08);for(let i=0;i<5;i++)S('disc',IRON,.4+i*.08,.3,-.82,.06,.015,.06,H)}
    else if(id==='tack_shop'){house();for(let i=0;i<6;i++){S('box',0x6a3a1e,-.65+i*.26,.34,-.82,.14,.08,.08);S('disc',0x3a2414,-.65+i*.26,.2,-.82,.1,.02,.1,H)}S('box',MAHOG,0,.12,-.3,.6,.2,.16)}
    else if(id==='stable1'){house(0x7a5030);for(const x of[-.55,0,.55])S('box',DWOOD,x,.16,-.6,.04,.32,.45);hay(-.3,-.62);hay(.3,-.62);for(let i=0;i<60;i++)S('box',STRAW,R(-.8,.8),.018,R(-.8,.5),.07,.004,.008,0,R(0,3),0)}
    else if(id==='hut'){house(0x8a7450);S('box',0x8a2a24,-.5,.1,-.55,.32,.08,.46);S('box',WHITE,-.5,.15,-.72,.24,.05,.12);S('box',WOOD,.4,.16,-.3,.3,.03,.22);S('cyl',DWOOD,.4,.08,-.3,.04,.16,.04);S('box',DSTONE,.55,.15,-.78,.3,.3,.14);Gl('ball',0xff8020,.55,.08,-.7,.14,.07,.04);flames.push([.55,TOP+.2,-.68,0xff8020])}
    else if(id==='stall1'){turf(0x6a5a34,20);road(EARTH,.5);stall(-.55,-.55);stall(.55,-.55);stall(-.55,.45);stall(.55,.45);hay(.2,-.65)}
    else if(id==='river'){water(0,0,1.82,1.82);for(let i=0;i<30;i++)S('box',0x8ac0d8,R(-.8,.8),.03,R(-.8,.8),R(.08,.16),.002,.008);for(const x of[-.75,-.35,.4,.75]){pine(x,-.8,R(.4,.6),0x2f5e38)}for(let i=0;i<14;i++){const x=R(-.85,.85);tuft(x,-.68+R(-.06,.04),0x6a8a3a,1.6)}}
    else if(id==='tree_circle'){turf(0x2a4a2e,40);for(let k=0;k<11;k++){const a=k*.571;const x=Math.cos(a)*.72,z=Math.sin(a)*.72;if(off(x,z,.2))pine(x,z,z>.3?.45:.8,0x2a5a40)}for(let i=0;i<22;i++)Gl('ball',pick([0x60ffa0,0x90ffc0]),R(-.6,.6),R(.5,.75),R(-.6,.6),.022,.012,.022);for(const e of[-.06,.02,.09])S('box',pick([RED,GOLD,WHITE]),e,.22,-.7,.015,.14,.006);fog('#70ffb0',.14,3,.55)}
    else if(id==='burrow'){caveFloor(0x46382a);for(let k=0;k<14;k++){const a=k*.45;S('ball',pick([0x5a4028,0x6a4a30]),Math.cos(a)*.82,.14,Math.sin(a)*.82,.28,Math.sin(a)>.4?.14:.36,.28,R(0,3),R(0,3),0)}for(let i=0;i<30;i++)S('box',STRAW,R(-.3,.3),.03,R(-.4,.2),.09,.004,.01,0,R(0,3),0)}
    else if(id==='cave_entrance'||id==='bushes'){turf(0x35502a,30);for(let i=0;i<16;i++){const p=free(.2,.24);if(p)thorn(p[0],p[1],R(.16,.28))}if(id==='cave_entrance'){for(const e of[-.3,.3])S('ball',DSTONE,e,.2,.78,.3,.45,.24);S('box',0x0a0806,0,.12,.8,.34,.24,.1)}}
    else if(id==='hill'){S('ball',0x5a7a34,0,-.02,0,1.7,.3,1.7);for(const x of[-.55,-.3])for(const z of[-.6,-.35])S('cyl',DWOOD,x,.4,z,.04,.8,.04);S('box',WOOD,-.425,.8,-.475,.36,.04,.36);S('cone',0x5a3a26,-.425,.95,-.475,.46,.24,.46);weeds(30)}
    else if(id==='out_wgate'){turf(0x5a7a34,30);road(EARTH,.5);for(const z of[-.55,.55]){S('box',STONE,.8,.32,z,.22,.64,.4);for(const e of[-.13,.13])S('box',DSTONE,.8,.69,z+e,.22,.1,.1)}S('box',DWOOD,.8,.5,0,.1,.1,.7);trees(3,0x2f5e38)}
    else if(id==='a_tree2'){floorBoards(0x8a6440,0x7a5434);for(let k=0;k<16;k++){const a=k*.393,s=Math.sin(a);S('cyl',k%2?0x5a3e28:0x6a4a30,Math.cos(a)*.82,s>.3?.1:.34,s*.82,.3,s>.3?.2:.68,.3)}for(let i=0;i<7;i++)S('box',WOOD,-.4+i*.09,.06+i*.08,-.45,.18,.03,.14)}
    else if(id==='a_tree3'){floorBoards();walls(0x7a5a38,.3);eaves(0x4a6a2c,.55);for(let i=0;i<14;i++)S('ball',pick([0x3e7a30,0x4a8a34]),R(-.85,.85),R(.55,.7),-.85,.3,.2,.2);S('box',0x8a6a44,.35,.12,-.3,.28,.03,.2);S('cyl',DWOOD,.35,.06,-.3,.05,.12,.05);S('box',0x6a8a5a,-.45,.06,-.4,.3,.06,.44)}
    else{
      const base=cy?0x35502a:dark?(id[1]==='e'?0x1e3a26:0x1c2430):0x3a5a28;
      turf(base,dark?35:60);
      if(id.startsWith('c_trail')||id==='n_incline')road(0x9a7c54,.46);else if(id==='trail1')road(EARTH,.5);else road(cy?0x5a4a30:0x4a3e28,.22);
      const sparse=says('clearing')||/^ct_15$|^clearing$/.test(id)||id.startsWith('n_edge');
      trees(sparse?4:dark?15:10,cy?0x2f5e38:dark?(id[1]==='e'?0x1e4a2e:0x222e3a):0x3e6e2c,.45,dark?.95:.8);
      leaves(dark?8:14);
      if(says('thorn')||says('bush'))for(let i=0;i<5;i++){const p=free(.25,.3);if(p)bush(p[0],p[1],.14)}
      if(sparse)flowers(.45,-.45,.3,0xf0d040,8);
      if(id==='a_tree1'){S('taper',0x5a3e28,-.45,.5,-.5,.55,1.0,.55);for(let i=0;i<9;i++)S('ball',pick([0x3e7a30,0x356a2a]),-.45+R(-.4,.4),R(1,1.25),-.5+R(-.35,.35),.55,.35,.55);S('box',0x0c0806,-.45,.14,-.22,.14,.24,.04)}
      if(id.startsWith('crk')){water(.62,0,.34,1.82,0x2e7890);stones(10,.04,.09,.2)}
      if(id==='btm_h2ofall'){for(let i=0;i<9;i++)rock(-.7+i*.17,-.82,R(.14,.28),STONE);W('box',0x9ad8f0,.1,.32,-.7,.36,.6,.04);water(.1,-.35,.9,.6,0x3a90b0);fog('#d0f0ff',.25,3,.15)}
      if(id==='dead_end')for(let i=0;i<10;i++)thorn(-.8+i*.18,-.72,.24);
      if(id==='ct_22')for(let i=0;i<6;i++)S('cyl',0x6a4a30,-.6+i*.22,.08,-.72,.09,.42,.09,0,0,H);
      if(id.startsWith('d_'))fog('#202838',.22,3,.25);
    }
    const spot=f=>{const p=free(.14,.16)||[.3,.3];f(p[0],p[1])};
    const beast_=(c,s=1)=>spot((x,z)=>{S('ball',c,x,.09*s,z,.2*s,.12*s,.12*s);S('ball',c,x+.11*s,.14*s,z,.09*s,.085*s,.08*s);for(const a of[-.06,.06])for(const b of[-.035,.035])S('cyl',c,x+a*s,.035*s,z+b*s,.025*s,.07*s,.025*s)});
    if(mobs.includes('bear'))beast_(0x221a14,1.7);
    if(mobs.includes('wolf'))beast_(0x6a6a70,1.2);
    if(mobs.includes('boar'))beast_(0x2e2420,1.2);
    if(mobs.includes('lion'))beast_(0xc09050,1.4);
    if(mobs.includes('fox'))beast_(0xc86028,.8);
    if(/deer|doe|fawn/.test(mobs))beast_(0xa87c50,mobs.includes('fawn')?.8:1.3);
    if(mobs.includes('badger'))beast_(0x55555a,.8);
    if(mobs.includes('skunk'))beast_(0x101014,.7);
    if(/racoon|weasel|squirrel/.test(mobs))beast_(0x7a6a58,.55);
    if(mobs.includes('ant'))spot((x,z)=>{for(let i=0;i<3;i++)S('ball',0x5a1e14,x+i*.07,.05,z,.08,.06,.06);for(let i=0;i<6;i++)S('cyl',0x2a0e0a,x+.02+(i%3)*.05,.025,z+(i<3?-.045:.045),.008,.07,.008,i<3?.7:-.7,0,0)});
    if(mobs.includes('snake'))spot((x,z)=>snake(x-.15,z));
    if(/owl|magpie|robin/.test(mobs))bird(R(-.5,.5),R(.55,.75),R(-.5,.3),mobs.includes('robin')?0xc05030:mobs.includes('owl')?0x8a7050:0x181820);
    return;
  }
  /* ---------- Hades, planes I to VIII ---------- */
  if(/^hades\d$/.test(zone)||/^(cor_1|first_gateway)$/.test(id)){
    const d=(r.desc||'').toLowerCase(), says=w=>d.includes(w), mobs=(r.mobs||[]).join(' ').toLowerCase(), pl=+(zone.match(/\d/)||[0])[0];
    const kind=id.replace(/_?\d+$/,'');
    const lava=(x,z,sx,sz)=>{S('box',0x3a0c04,x,.01,z,sx+.06,.012,sz+.06);Gl('box',0xff5010,x,.02,z,sx,.008,sz);for(let i=0;i<8;i++)Gl('ball',pick([0xffa020,0xff7018]),x+R(-.45,.45)*sx,.026,z+R(-.45,.45)*sz,R(.04,.1),.008,R(.04,.1))};
    const flame=(x,z,s=1)=>{Gl('cone',0xff6010,x,.1*s,z,.1*s,.2*s,.1*s);Gl('cone',0xffc030,x+.03,.07*s,z+.02,.05*s,.13*s,.05*s);flames.push([x,TOP+.18*s,z,0xff7020])};
    const spire=(x,z,h,c=0x2a2024)=>S('cone',c,x,h/2,z,h*.4,h,h*.4,0,R(0,3),0);
    const soul=(x,z)=>{S('cone',0xb8c8d8,x,.11,z,.09,.22,.09);S('ball',0xd8e4f0,x,.24,z,.06,.06,.06)};
    const demon=(x,z,c=0x6a1a14)=>{S('cone',c,x,.14,z,.16,.28,.16);S('ball',c,x,.31,z,.09,.09,.09);for(const e of[-.04,.04])S('cone',0x181010,x+e,.38,z,.03,.08,.03);eyes(x,.32,z+.05,0xffd020)};
    const spot=f=>{const p=free(.14,.18)||[.35,.35];f(p[0],p[1])};
    const floor=(c,n=60,cs=[0x000000])=>{S('box',c,0,.004,0,1.82,.008,1.82);for(let i=0;i<n;i++)S('ball',pick(cs),R(-.85,.85),.01,R(-.85,.85),R(.04,.12),.012,R(.04,.1))};
    const table_=(x,z,l=1.1)=>{S('box',0x6a3a1c,x,.16,z,l,.04,.3);for(const a of[-l/2+.06,l/2-.06])S('box',0x4a2410,x+a,.07,z,.05,.14,.26);for(let i=0;i<14;i++)S('ball',pick([0xc08040,0xd0a848,0x9a2a2a,0x6a9a40,0xe8d8b0]),x+R(-.45,.45)*l,.21,z+R(-.1,.1),R(.05,.11),.05,R(.05,.1))};
    const mirror=(x,z,side)=>{S('box',0xc09840,x,.24,z,side?.04:.26,.44,side?.26:.04);Gl('box',0xa8d0e8,side?x-Math.sign(x)*.025:x,.24,side?z:z+.025,side?.006:.2,.36,side?.2:.006)};
    const chains=n=>{for(let i=0;i<n;i++){const x=-.7+i*1.4/Math.max(1,n-1);S('box',0x8a8a94,x,.34,-.8,.016,.3,.016);for(const e of[.2,.28,.36,.44])S('box',0xa8a8b0,x,e,-.8,.04,.022,.022);soul(x,-.7)}};
    const obsidian=()=>{floor(0x141018,40,[0x1e1824,0x0a080c]);walls(0x1a1422,.46,0x0a080e)};
    const marble=()=>{tiles(0xe8e4dc,0xbcb4ac,6);for(const x of[-.7,.7])for(const z of[-.7,.2]){S('cyl',0xf0ece4,x,.3,z,.11,.6,.11);S('box',0xd8d0c4,x,.61,z,.17,.04,.17)}};
    if(id==='death_trap'){floor(0x100808,20);lava(0,0,1.2,1.2);for(let i=0;i<9;i++)spire(-.8+i*.2,-.78,R(.2,.4));S('ball',0xd8d0c0,0,.12,0,.18,.16,.16);for(const e of[-.04,.04])S('ball',0x100808,e,.13,.075,.045,.045,.02)}
    else if(pl===1){
      if(kind==='marble_court'){marble();if(says('fountain'))water(0,0,.4,.4,0x3a90b0)}
      else if(kind==='rope_bridge'){floor(0x140808,10);lava(-.62,0,.44,1.7);lava(.62,0,.44,1.7);for(let i=0;i<13;i++)S('box',i%3?WOOD:DWOOD,0,.09,-.8+i*.133,.5,.025,.11);for(const e of[-.27,.27]){S('box',0x9a8a60,e,.24,0,.016,.016,1.7);for(const z of[-.8,-.27,.27,.8])S('cyl',DWOOD,e,.16,z,.03,.18,.03)}}
      else if(kind==='lit_cavern'||kind==='large_cavern'){floor(0x4a382c,50,[0x5a463a,0x342620]);for(let k=0;k<14;k++){const a=k*.449,x=Math.cos(a)*.84,z=Math.sin(a)*.84;if(off(x,z,.2))rock(x,z,z>.4?.14:.3,0x5a4438)}for(const e of[-.6,.6]){S('cyl',DWOOD,e,.14,-.5,.04,.28,.04);flame(e,-.5,.6);}}
      else if(kind==='rocky_tunnel'){floor(0x3a2c24,70,[0x4a3a30,0x2a201a]);road(0x5a4638,.5);for(let i=0;i<34;i++){const p=free(.32,.2);if(p)rock(p[0],p[1],R(.08,.2),0x4a3830)}}
      else{floor(0x2a120c,50,[0x4a1c10,0x1a0a06]);scatter(5,(x,z)=>lava(x,z,R(.12,.26),R(.1,.22)),.22,.25);for(let i=0;i<7;i++)spire(-.78+i*.26,-.8,R(.18,.46));if(id==='ent_hell'){for(const e of[-.3,.3])S('box',0x141014,e,.34,.7,.1,.68,.1);S('box',0x141014,0,.7,.7,.72,.09,.12);Gl('ball',0xff3010,0,.72,.77,.08,.08,.04)}}
    }
    else if(pl===2){
      if(kind==='tar'){floor(0x0c0a08,30,[0x161210,0x050404]);scatter(9,(x,z)=>{S('ball',0x060504,x,.03,z,R(.16,.34),R(.05,.13),R(.16,.3));Gl('ball',0x3a3428,x+.03,.085,z,.03,.01,.02)},.2,.18)}
      else if(kind.startsWith('molt')){floor(0x3a1006,40,[0x5a1a08,0x2a0a04]);scatter(6,(x,z)=>lava(x,z,R(.14,.3),R(.1,.22)),.2,.2);for(let k=0;k<16;k++){const a=k*.393,x=Math.cos(a)*.85,z=Math.sin(a)*.85;if(off(x,z,.2)){rock(x,z,z>.4?.14:.28,0x7a2410);Gl('ball',0xff5818,x*.92,.08,z*.92,.04,.03,.04)}}fog('#ff6020',.14,3,.2)}
      else if(kind==='hell2_tel'){floor(0x3a2a18,40,[0x4a3820]);S('box',WOOD,0,.14,-.3,.6,.28,.22);for(const e of[-.28,.28])S('cyl',DWOOD,e,.34,-.3,.03,.68,.03);S('box',0xe8d040,0,.68,-.3,.74,.06,.34,.2,0,0);for(const e of[-.16,0,.16])S('cyl',0xf0e070,e,.32,-.28,.06,.09,.06)}
      else if(kind==='hell2_exit'){floor(0x0c0a08,20);for(let k=1;k<6;k++)S('disc',k%2?0x1a1612:0x040302,0,.012+k*.003,0,1.5-k*.25,.006,1.5-k*.25);for(let i=0;i<20;i++){const a=i*.5,q=.12+i*.032;S('ball',0x2a241c,Math.cos(a)*q,.035,Math.sin(a)*q,.07,.02,.05,0,-a,0)}}
      else if(kind==='spark_room'){floor(0x141030,30,[0x1e1844]);for(let i=0;i<34;i++)Gl('ball',pick([0x80d0ff,0xd0a0ff,0xffffff]),R(-.7,.7),R(.05,.6),R(-.7,.6),.022,.022,.022);S('cone',0x6070c0,0,.16,0,.14,.32,.14);fog('#6080ff',.16,3,.3)}
      else{caveFloor(0x3a241a);rockWall(0x4a2a20,.4);for(let i=0;i<5;i++){const x=-.6+i*.3;S('ball',0x8a6a3a,x,.035,-.55,.24,.05,.16)}flame(.5,.45,.9)}
    }
    else if(pl===3){
      if(kind==='fire_pits'){floor(0x200a04,40,[0x3a1208]);scatter(8,(x,z)=>{S('disc',0x0c0402,x,.014,z,.28,.01,.28);Gl('disc',0xff5010,x,.022,z,.2,.006,.2);flame(x,z,R(.5,1.1))},.2,.24);bones(10)}
      else if(kind==='ananta_lair'){caveFloor(0x1a1420);rockWall(0x2a2030,.46);for(let i=0;i<46;i++){const a=i*.34,q=.5-i*.006;S('ball',i%4?0x2a6a4a:0x3a8a5a,Math.cos(a)*q,.06+i*.003,Math.sin(a)*q*.8,.13,.11,.13)}eyes(.02,.3,.2,0xffc020);Gl('ball',0xa060ff,-.62,.3,-.62,.14,.14,.14);flames.push([-.62,TOP+.3,-.62,0xa060ff])}
      else{floor(0x3a1c10,50,[0x4a2414,0x24100a]);bones(16);for(let i=0;i<6;i++)spire(-.75+i*.3,-.8,R(.2,.5),0x3a1c18);if(says('crevice')||says('fissure'))lava(.3,.2,.1,.9)}
    }
    else if(pl===4){
      if(kind.startsWith('maze')){floor(0x22222c,30,[0x2e2e3a]);walls(0x3a3a4c,.4,0x1c1c28);S('box',0x44445a,-.35,.18,-.3,.06,.36,.5);S('box',0x44445a,.35,.18,.3,.5,.36,.06);fog('#8890c0',.16,3,.25)}
      else if(kind==='pit'){floor(0x34343e,30,[0x40404c]);S('disc',0x000000,0,.016,0,1.3,.008,1.3);for(let k=0;k<14;k++){const a=k*.449;rock(Math.cos(a)*.7,Math.sin(a)*.7,.1,0x505060)}}
      else if(kind==='gateway'){floor(0x26222c,30);for(const e of[-.34,.34])S('box',0x100c14,e,.36,-.2,.14,.72,.14);S('box',0x100c14,0,.76,-.2,.86,.12,.16);for(let i=0;i<22;i++)Gl('ball',pick([0xff40a0,0x40ffc0,0x8060ff,0xffd040]),R(-.24,.24),R(.06,.66),-.2,.05,.07,.012);flames.push([0,TOP+.4,-.1,0xb060ff])}
      else if(kind==='castle'){floor(0x2a2a32,40);for(let x=-.7;x<=.71;x+=.2)S('box',0x50505e,x,.3,-.7,.19,.6,.2);for(const x of[-.75,-.25,.25,.75])S('box',0x60606e,x,.66,-.7,.12,.12,.22);S('box',0x120c0a,0,.18,-.59,.28,.36,.02)}
      else{floor(0x4a4a54,70,[0x585864,0x3a3a44,0x2a2a32]);for(let i=0;i<5;i++){const p=free(.2,.3);if(p)S('cone',0x1c1c26,p[0],.16,p[1],.08,.32,.08,R(-.2,.2),0,R(-.2,.2))}fog('#b0b0c0',.24,4,.15)}
    }
    else if(pl===5){
      if(kind==='jail_illusion'){floor(0x3a3a40,30);walls(0x55555e,.5);for(let u=-.36;u<=.37;u+=.09)S('cyl',0x3a3a44,u,.25,-.8,.024,.5,.024)}
      else if(kind==='accuse_illusion'){floorBoards();walls(0x8a7a60,.46);table(0,-.2,.5,.3);stool(0,.15)}
      else if(kind==='altar_illusion'){marble();S('box',0xf0ece4,0,.07,-.35,.6,.14,.3);S('cone',0xd8b048,0,.32,-.35,.14,.36,.14);S('ball',0xd8b048,0,.54,-.35,.09,.09,.09)}
      else if(kind==='cave_illusion'){floor(0x2a0e06,40);scatter(7,(x,z)=>flame(x,z,R(.5,1)),.2,.2);rockWall(0x4a241a,.4);fog('#e0e0e0',.2,3,.2)}
      else if(kind==='under_lake'){floor(0x241008,40);for(let i=0;i<50;i++)Gl('ball',pick([0xff6010,0xffa030,0xc03008]),R(-.8,.8),R(.68,.82),R(-.85,-.2),R(.08,.2),.03,R(.08,.2));scatter(8,(x,z)=>rock(x,z,R(.07,.16),0x4a2418),.2,.2)}
      else if(kind==='grave_ent'||kind==='open_plot'){floor(0x2a2418,50,[0x3a3020]);if(kind==='grave_ent')for(let x=-.75;x<=.76;x+=.1){if(Math.abs(x)<.2)continue;S('box',0x22222a,x,.3,-.75,.025,.6,.025);S('cone',0x44444c,x,.63,-.75,.04,.07,.04)}else for(const x of[-.55,0,.55]){S('box',0x080604,x,.012,-.45,.3,.008,.5);S('ball',0x5a4428,x+.2,.04,-.3,.16,.1,.3)}for(const x of[-.6,.6]){S('box',0x6a6a70,x,.14,.5,.16,.28,.05)}fog('#90c0a0',.2,3,.15)}
      else if(kind==='under_ground'){caveFloor(0x2e2014);rockWall(0x3a2a1a,.42);for(let i=0;i<10;i++)S('cyl',0x5a4a30,R(-.7,.7),R(.3,.55),-.75,.02,R(.15,.3),.02,0,0,R(-.6,.6));bones(8)}
      else if(kind==='throne'){marble();S('box',RED,0,.012,.15,.36,.01,1.3);S('box',GOLD,0,.16,-.6,.34,.2,.24);S('box',GOLD,0,.44,-.7,.36,.5,.07);S('box',RED,0,.28,-.57,.26,.05,.18)}
      else if(kind==='lair'){caveFloor(0x241410);rockWall(0x3a1c14,.46);lava(0,.35,1.6,.2);fog('#505050',.3,4,.3);bones(14)}
      else if(kind==='sm_path'){floor(0x2a1c14,50,[0x3a281c]);road(0x6a4a30,.4);for(let i=0;i<8;i++){const p=free(.3,.2);if(p){Gl('ball',0xff6020,p[0],.02,p[1],.06,.012,.05)}}fog('#909090',.2,3,.15)}
      else if(kind==='untouched'){floor(0x6a8a5a,40,[0x7a9a68]);weeds(30);flowers(.4,-.4,.34,0xf0f0ff,10);flowers(-.4,.4,.3,0xf0d040,8)}
      else if(kind==='off_plane'){floor(0x08060a,10);for(let i=0;i<30;i++)Gl('ball',pick([0xff6010,0xffc060]),R(-.8,.8),R(.02,.6),R(-.8,.6),.02,.02,.02);rock(0,0,.3,0x2a1c18)}
      else{floor(0x3a2416,40,[0x4a3020]);const e=kind==='eotp';lava(0,-.6,1.76,.5);if(e)lava(.62,.2,.45,1.1);stones(14,.05,.12)}
    }
    else if(pl===6){
      if(kind==='floor'){floor(0x0c1018,50,[0x161c28,0x080a10]);for(let i=0;i<10;i++){const p=free(.2,.2);if(p)S('cone',0x6a90b8,p[0],.05,p[1],.05,R(.08,.18),.05)}}
      else if(kind==='abyss'){floor(0x05060a,8);for(const e of[-.78,.78])for(let i=0;i<6;i++)S('cone',0x22304a,e,.14,-.7+i*.28,.3,R(.25,.55),.3,0,R(0,3),R(-.3,.3));S('box',0x1c2638,0,.03,0,.6,.04,.6);for(let i=0;i<30;i++)S('box',0x8aa0c0,R(-.7,.7),R(.1,.6),R(-.7,.6),.09,.004,.006,0,0,.4)}
      else if(kind==='infinity'){floor(0x030308,6);for(let i=0;i<40;i++)Gl('ball',pick([0x8090ff,0xd0d8ff,0x6040a0]),R(-.85,.85),R(.02,.7),R(-.85,.7),.014,.014,.014);S('box',0x14141e,0,.025,-.1,1.2,.04,.5)}
      else if(kind==='side'){floor(0x06070c,8);S('box',0x2a3040,0,.3,-.8,1.8,.6,.18);S('box',0x3a4254,0,.14,-.62,1.5,.05,.2);for(let i=0;i<10;i++)rock(R(-.75,.75),-.68,R(.06,.14),0x4a5268)}
      else if(kind==='edge'){floor(0x2a2a34,40,[0x363642]);S('box',0x000000,0,.016,.55,1.82,.01,.7);for(let i=0;i<12;i++)rock(-.82+i*.15,.18+R(-.04,.04),R(.07,.13),0x44444e)}
      else if(kind==='bridge'){floor(0x030306,6);for(let i=0;i<14;i++){Gl('box',0xc0e0ff,-.24,.09,-.8+i*.123,.02,.008,.07);Gl('box',0xc0e0ff,.24,.09,-.8+i*.123,.02,.008,.07)}fog('#c0d0ff',.1,3,.1)}
      else if(kind==='platform'){floor(0x030306,6);S('disc',0x5a5a6a,0,.05,0,1.1,.07,1.1);for(let k=0;k<12;k++){const a=k*.524;S('cyl',0x8a8a9a,Math.cos(a)*.5,.16,Math.sin(a)*.5,.035,.18,.035)}}
      else if(kind==='done'){marble();for(let i=0;i<34;i++)Gl('ball',pick([0xffffff,0xffe890,0xc0a0ff,0x90e0ff]),R(-.7,.7),R(.08,.7),R(-.7,.6),.03,.03,.03)}
      else{floor(0x26222a,40);walls(0x3a343e,.46);flame(.55,-.6,.6);fog('#a0b0d0',.16,3,.3)}
    }
    else{
      const pre=id.split('_')[0];
      if(pre==='pride'){floor(0x6a645c,30);walls(0x9a9286,.46);for(const x of[-.4,0,.4]){S('cone',0x5a4028,x,.14,-.45,.14,.28,.14);S('ball',0xd8b898,x,.31,-.45,.07,.07,.07)}}
      else if(pre==='avar'){floor(0x3a3420,40,[0x4a4428]);for(let i=0;i<110;i++)S('ball',0x14120c,R(-.8,.8),R(.05,.62),R(-.8,.7),.014,.01,.014);scatter(3,soul,.2,.25)}
      else if(pre==='lust'){floor(0x3a241e,30);walls(0x5a3a30,.5);chains(id.endsWith('third')?3:5)}
      else if(pre==='glut'){floor(0x4a3020,30);table_(0,-.38,1.5);if(id.endsWith('fourth'))table_(0,.38,.8);scatter(4,soul,.25,.3)}
      else if(pre==='van'){floor(0x2a2a34,20);for(const x of[-.55,-.18,.18,.55])mirror(x,-.82,false);for(const z of[-.45,0,.45]){mirror(-.84,z,true);mirror(.84,z,true)}if(id.endsWith('fourth')||id.endsWith('third'))Gl('box',0x80b0d0,0,.012,0,.7,.006,.7)}
      else if(pre==='ath'){floor(0x3a2a26,40,[0x4a342e]);for(const[x,h]of[[-.45,.34],[-.2,.52],[.05,.4],[.3,.58],[.52,.36]]){S('box',0xf8f0c8,x,.45+h/4,-.82,.16,h/2,.06);S('cone',0xe8c860,x,.45+h/2+.07,-.82,.18,.16,.08)}for(let i=0;i<14;i++)Gl('ball',0xfff0b0,R(-.7,.7),R(.5,.85),-.78,.016,.016,.016);scatter(4,soul,.22,.25)}
      else if(pre==='dec'){floor(0x3a2a14,30,[0x4a3418]);const n={first:6,second:10,third:14,fourth:8}[id.split('_')[1]]||8;road(0x6a6a72,.22);scatter(n,(x,z)=>S('ball',pick([0x4a3418,0x5a4020,0x3a2810]),x,.05,z,R(.2,.4),R(.1,.26),R(.2,.36)),.24,.25)}
      else if(pre==='murder'){floor(0x2a0e06,30);for(let i=0;i<7;i++){flame(-.75+i*.25,-.78,R(.8,1.4))}for(const e of[-.8,.8])for(const z of[-.35,.15,.6])flame(e,z,.8);scatter(3,soul,.22,.22)}
      else if(pre==='slan'){floor(0x3a0a0a,50,[0x5a0e0c,0x24060a]);walls(0x4a1010,.44);if(id.endsWith('third'))for(let i=0;i<5;i++)spot((x,z)=>snake(x-.15,z,pick([0x3a7a2a,0x7a6a20])));else scatter(4,soul,.22,.22)}
      else if(pre==='sui'){floor(0x1c2028,30);walls(0x30384a,.44);scatter(5,soul,.22,.22);fog('#8090b0',.18,3,.2)}
      else if(pre==='theft'){floor(0x2a2420,30);walls(0x44382c,.44);for(let i=0;i<20;i++)S('disc',GOLD,R(-.5,.5),.016,R(-.7,-.3),.06,.008,.06);scatter(3,soul,.22,.22)}
      else if(pre==='trea'){floor(0x14202c,30,[0x8ab0c8]);walls(0x3a5266,.44);for(let i=0;i<10;i++){const p=free(.2,.2);if(p)S('cone',0xa8d0e8,p[0],.09,p[1],.09,R(.12,.24),.09)}scatter(3,soul,.22,.22)}
      else if(pre==='pact'){obsidian();if(id==='pact_sixth')for(const x of[-.3,.3])flame(x,-.65,.9);else{S('box',0x241c2c,0,.08,-.4,.4,.16,.24);Gl('ball',0xa02030,0,.21,-.4,.07,.07,.07)}}
      else if(pre==='kings'||pre==='queens'){marble();S('box',pre==='kings'?RED:0x7a2a8a,0,.012,.15,.36,.01,1.3);S('box',GOLD,0,.15,-.55,.34,.18,.24);S('box',GOLD,0,.42,-.66,.36,.46,.07);for(let i=0;i<30;i++)S('disc',GOLD,pick([-1,1])*R(.3,.62),.02,R(-.7,0),.07,.012,.07)}
      else if(kind==='light_room'){floor(0x1a1c2c,10);for(let i=0;i<40;i++)Gl('ball',pick([0xffffff,0xffe890,0xb0d8ff]),R(-.7,.7),R(.05,.7),R(-.7,.6),.026,.026,.026);flames.push([0,TOP+.4,0,0xfff0c0])}
      else if(says('gravel')||says('path')||says('hill')){floor(0x2a1c18,40,[0x3a2822]);road(0x6a5a50,.42);stones(16,.04,.09,.25);if(says('steep'))S('ball',0x4a342a,.55,0,-.55,.7,.4,.7)}
      else{floor(0x26181a,40,[0x342022]);walls(0x44303a,.44);for(const e of[-.62,.62])flame(e,-.62,.6)}
    }
    if(mobs.includes('demon')||mobs.includes('devil'))spot(demon);
    if(/soul|spirit|ghost|shade|wraith|phantom/.test(mobs))spot(soul);
    if(mobs.includes('minotaur'))spot((x,z)=>demon(x,z,0x6a4428));
    if(/snake|serpent/.test(mobs))spot((x,z)=>snake(x-.15,z));
    if(/dog|hound|cerberus/.test(mobs))spot((x,z)=>{S('ball',0x1c1414,x,.1,z,.24,.14,.14);for(const e of[-.07,0,.07])S('ball',0x241818,x+.13,.18,z+e,.08,.08,.07);eyes(x+.17,.19,z,0xff3010)});
    return;
  }
  /*ZONES*/
  const f=S_[r.id]; if(f)f(); else {trail();weeds(12)}
}
