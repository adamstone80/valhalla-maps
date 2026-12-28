// Hand-built scenes for Haon Dor: one per room, taken from its in-game description.
// Floor is y=0, the room is about ±0.9, north is -z. Helpers are shared with yamato.js.
export function haon({r,R,S,Gl,W,flames,mist,ex,TOP}){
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


  /* ---------- Haon Dor ---------- */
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

  const F={
    lightriver:()=>{river(false);raft();for(const x of[-.7,-.45,.5,.72]){bush(x,-.76,.1,0x5a8a3a)}oak(-.62,-.72,.5,0x70aa4c);oak(.66,-.72,.45,0x86b858);for(let i=0;i<8;i++)tuft(R(-.8,.8),-.6,0x8aa040)},
    darkriver1:()=>{river(true);raft();for(const x of[-.72,-.42,.45,.74])trunk(x,-.74,R(.16,.22),GTRUNK,1.05);for(const x of[-.3,.3])S('ball',0x14261a,x,.92,-.4,.8,.12,.7);gloom()},
    darkriver2:()=>{river(true);raft(.2,.3);for(const x of[-.75,-.5,.35,.6,.8])trunk(x,-.74,R(.14,.2),GTRUNK,1.05);S('ball',0x14261a,0,.95,-.45,1.1,.1,.6);fog('#406878',.2,3,.14)},
    forest_edge:()=>{paved(.6,.34,[0x9a8a6a,0x8a7a5a,0xa89870]);for(const z of[-.66,-.36,.4,.68])for(const x of[-.75,-.45]){z>0?bush(x,z,.18):pine(x,z,R(.55,.8),0x244a2c)}sign(.3,-.42);house(.66,-.6,.34,0x8a6a44,0x5a3a2a);grass(8)},
    rn_6001:()=>{trail(.32);lightWood(13)},
    rn_6002:()=>{trail(.32);lightWood(8);for(const x of[-.7,-.5])for(const z of[-.6,-.3])pine(x,z,.6,0x2a5030)},
    rn_6003:()=>{trail(.3);dense(9);lightWood(4)},
    rn_6004:()=>{trail(.3);dense(16);gloom()},
    rn_6005:()=>{trail(.26);dense(14);giants(1)},
    rn_6006:()=>{trail(.26);dense(10);for(const z of[-.36,.36]){post(-.68,z,.5);S('box',RED,-.68,.36,z,.02,.2,.13);S('ball',GOLD,-.68,.52,z,.06,.06,.06)}S('box',STONE,-.68,.54,0,.08,.07,.86)},
    rn_6007:()=>{trail(.28);dense(12);sign(.34,-.4)},
    rn_6008:()=>{trail(.26,0x9a7a4a);grass(16);for(const [x,z] of[[-.55,-.5],[-.28,-.62],[.45,.45],[.62,.62],[-.6,.5],[.3,-.55],[-.35,.62]]){const s=R(.1,.18);S('cyl',WOOD,x,.05,z,s,.1,s);S('disc',0xd8b880,x,.102,z,s*.92,.006,s*.92);S('ring',0x8a6a40,x,.106,z,s*.5,s*.5,.2,H,0,0)}
      for(const [dy,n] of[[.05,4],[.13,3],[.21,2]])for(let i=0;i<n;i++)S('cyl',WOOD,.62,dy,-.62+i*.09+(4-n)*.045,.085,.36,.085,0,0,H);for(const x of[.46,.78])post(x,-.36,.2);person(.34,.3,0x8a3a2a,{hat:0x3a2a1a});S('cyl',WOOD,.46,.12,.3,.016,.2,.016,0,0,.3);S('box',0xb0b4bc,.49,.21,.3,.08,.05,.015)},
    rn_6009:()=>{trail(.26);house(-.02,-.62,.62,0x7a5030,0x4a3424);for(let y=.05;y<.28;y+=.06)for(const e of[-.21,.21])S('cyl',0x6a4226,e,y,-.4,.045,.2,.045,0,0,H);S('box',0x9a6a3c,-.02,.11,-.39,.15,.22,.014);for(const x of[-.75,.72])pine(x,-.3,.6);for(const x of[-.66,.62])pine(x,.58,.4);barrel(.5,-.42);sticks(-.52,-.34,4);fog('#c8c8c8',.18,2,.62)},
    cabin:()=>{floorBoards(0x8a5c34,0x7a4e28);logWalls();bed(-.56,-.52,0x7a3a2a,.26,.46);table(.08,-.1,.34,.24);stool(.34,-.08);S('box',DSTONE,.76,.16,-.2,.14,.32,.4);S('box',0x140c08,.7,.1,-.2,.02,.16,.22);for(let i=0;i<4;i++)Gl('cone',pick([0xff7020,0xffb030]),.68,.08,-.28+i*.05,.04,.11,.04);flames.push([.66,TOP+.14,-.2,0xff7020]);S('cyl',IRON,.66,.16,-.08,.09,.07,.09);chest(.58,-.68);for(let i=0;i<3;i++)barrel(-.62+i*.17,.55,.8);lantern(.1,.17,-.1,0xffc060);person(.3,.35,0x5a6a9a,{hair:0x6a3a1a,belt:WHITE});S('ball',0xe8d8b0,.08,.13,-.14,.07,.03,.07)},
    rn_6011:()=>{trail(.26);lightWood(14)},
    rn_6012:()=>{trail(.28);dense(13)},
    rn_6013:()=>{trail(.26);dense(15)},
    rn_6014:()=>{trail(.26);dense(9);lightWood(3)},
    rn_6015:()=>{trail(.26);dense(14);toad(.3,.35,.7)},
    rn_6016:()=>{trail(.26);dense(15);fog('#203828',.18,2,.3)},
    rn_6017:()=>{trail(.26);dense(10);lightWood(3);S('box',0x8a5a3a,.34,.09,.55,.14,.18,.1);S('cone',RED,.34,.23,.55,.18,.1,.14)},
    rn_6018:()=>{trail(.3);lightWood(7);dense(3);water(0,.83,1.84,.18);sign(-.36,-.36)},
    rn_6019:()=>{trail(.26);dense(10);for(const [x,z] of[[-.45,0],[-.5,.16],[-.48,-.17],[-.62,0]])bush(x,z,.26,0x2e5a26);for(let i=0;i<14;i++)S('ball',0x801830,-.45+R(-.15,.1),R(.06,.17),R(-.2,.2),.024,.024,.024)},
    rn_6020:()=>{trail(.26);dense(15)},
    rn_6021:()=>{trail(.26);dense(10);for(const z of[-.34,0,.34])rock(-.8,z,.3,0x6a645c);rock(-.68,-.26,.22);rock(-.68,.26,.22);S('box',0x08060a,-.72,.12,0,.05,.24,.24)},
    cave:()=>{caveFloor(0x4a4238);rockWall(0x6a645c);filth(24,[0x5a4a2a,0x3a3420,0x6a5a3a]);bones(5);S('ball',0x5a3a22,-.3,.13,-.22,.46,.24,.3);S('ball',0x5a3a22,-.08,.14,-.14,.2,.16,.18);for(const e of[-.06,.06])S('ball',0x4a2e1a,-.07+e,.24,-.14,.06,.06,.04);S('ball',0x8a6844,.02,.12,-.1,.09,.07,.08);fog('#8a8a50',.2,2,.2)},
    rn_6023:()=>{grass(70);for(const [x,z] of exits.length?[]:[])0;scatter(26,(x,z)=>{const h=R(.14,.24);for(let k=0;k<4;k++)S('cone',pick([0x9aaa4a,0xb8b058]),x+R(-.04,.04),h/2,z+R(-.04,.04),.018,h,.018,R(-.2,.2),0,R(-.2,.2))},.14,.1);for(let i=0;i<11;i++){const a=i*.57+.3;if(Math.sin(a)>.85)continue;const x=Math.cos(a)*.86,z=Math.sin(a)*.86;oak(x,z,z>.4?.36:.6,i%2?0x3a6a2c:0x5a7a34)}},
    rn_6024:()=>{trail(.28);dense(13)},
    rn_6025:()=>{trail(.26);dense(15)},
    rn_6026:()=>{trail(.28);grass(14);tower(-.36,-.42,.2,.82);for(const z of[-.6,-.2,.2])pine(.76,z,.6);for(const z of[0,.45])pine(-.76,z,z>.3?.4:.65)},
    rn_6027:()=>{trail(.26);dense(14)},
    rn_6028:()=>{trail(.26,0x8a7050);for(const [x,y,s] of[[-.66,.1,.66],[-.58,.34,.4]]){S('dome',0x4a7a34,x,0,-.5,s,y+.1,s)}for(const z of[-.22,.22])rock(-.78,z,.24,0x6a645c);S('box',0x08060a,-.76,.13,0,.06,.26,.26);bones(14);weeds(8);stones(6);for(let i=0;i<5;i++)S('box',0x8a7050,.1+i*.02,.02+i*.028,-.46-i*.08,.24,.035,.09);pine(.66,-.55,.6);oak(.66,.55,.4)},
    rn_6029:()=>{S('dome',0x5a8a3c,0,0,0,1.7,.3,1.7);for(let i=0;i<30;i++){const x=R(-.5,.5),z=R(-.5,.5);tuft(x,z,0x86a84a,1.2)}for(let i=0;i<26;i++){const a=i*.24,x=Math.cos(a)*R(.72,.9),z=Math.sin(a)*R(.72,.9);pine(x,z,R(.18,.3),pick([0x2a5a30,0x3a6a34]))}for(let i=0;i<6;i++)S('box',0x8a7050,.42+i*.07,.17-i*.025,0,.08,.03,.22);for(let i=0;i<14;i++)S('ball',0xd8e8f0,R(-.8,.8),R(.45,.75),R(-.8,.2),R(.05,.14),.006,.008)},
    orc_cave_other:()=>{caveFloor();rockWall(0x6a5a48);filth(20);bones(6);person(-.2,-.25,0x5a4a2a,{skin:0x6a8a3a,hair:0x20180c,s:1.2});S('cyl',DWOOD,-.06,.17,-.25,.04,.26,.04,0,0,-.5);sack(.55,-.55,0x7a6a48);torchless();},
    orc_cave_chief:()=>{caveFloor(0x3e362e);rockWall(0x52463a,.4);filth(14);bones(8);for(let i=0;i<30;i++)S('box',pick([0x7a5a34,0x5a3e22]),-.3+R(-.28,.28),.025,-.4+R(-.16,.16),.12,.014,.06,0,R(0,3),0);S('ball',0x6a8a3a,-.42,.1,-.4,.14,.11,.12);S('ball',0x5a3a22,-.22,.085,-.4,.36,.13,.2);S('cone',GOLD,-.45,.19,-.4,.09,.07,.09);S('cyl',DWOOD,-.05,.04,-.22,.05,.34,.05,0,.6,H);chest(.5,-.6,0x5a3a22);fog('#6a7058',.16,2,.2)},
    tower_entrance:()=>{tiles(0xd8d4cc,0xc0bcb4);walls(0xe8e6e0,.62,0x9a948c);stairs(.55,-.52,true,0x9a9a94);S('box',0x9a6a2c,0,.18,.86,.3,.3,.04);for(const y of[.08,.2,.3])S('box',0xc89040,0,y,.83,.3,.018,.012);lantern(-.62,.28,-.66,0xc080ff);table(-.55,.2,.28,.2);scroll(-.55,.2)},
    tower_lab:()=>{floorBoards(0x7a5a44,0x6a4c38);walls(0xe8e6e0,.56,0x9a948c);shelf(-.48,-.76,.56,[0x60c0ff,0xff60a0,0x80ff80,0xc080ff],true);shelf(.48,-.76,.56,[0xffd060,0x60ffc0,0xff8040]);for(const x of[-.4,.4])S('box',0x9ad0f0,x,.3,-.87,.2,.18,.01);stairs(-.62,.42,false,0x9a9a94);S('cyl',IRON,.1,.11,0,.2,.14,.2);Gl('disc',0x60ff60,.1,.185,0,.17,.006,.17);for(let i=0;i<6;i++)Gl('ball',0x90ff90,.1+R(-.06,.06),.2+i*.045,R(-.06,.06),.03,.03,.03);flames.push([.1,TOP+.3,0,0x60ff60]);table(.55,.2,.3,.22);S('box',0x6a2030,.55,.135,.2,.16,.035,.12);S('box',PAPER,.55,.156,.2,.14,.006,.1);person(-.15,.3,0x2a1a3a,{hair:0xb0b0b0,hat:0x1a1020})},
    dragon_cave:()=>{caveFloor(0x3a362c);rockWall(0x4a4a3e,.56);bones(30);gold(.45,-.45,30,.28);const G=0x2e7a30,G2=0x4a9a3a;S('ball',G,-.16,.2,-.28,.56,.3,.34);for(let i=0;i<5;i++)S('ball',G,-.12+i*.07,.24+i*.055,-.2+i*.02,.16-i*.012,.14-i*.01,.15);S('ball',G,.24,.52,-.1,.2,.13,.14);S('cone',G,.36,.5,-.07,.09,.16,.08,0,-.25,-H);for(const e of[-.04,.04]){Gl('ball',0xffd820,.3,.55,-.09+e,.03,.022,.02);S('cone',0xd8d0a0,.19,.62,-.1+e,.03,.11,.03,0,0,.5)}for(let i=0;i<9;i++)S('ball',G,-.4-i*.05,.1-i*.006,-.28+Math.sin(i*.7)*.14,.14-i*.012,.12-i*.01,.13-i*.011);for(const e of[-1,1]){S('cone',G2,-.18,.5,-.28+e*.2,.36,.34,.02,e*.6,0,e*.15);S('cyl',G,-.02,.07,-.28+e*.17,.07,.14,.07)}for(let i=0;i<8;i++)S('cone',0xd8c860,-.38+i*.075,.36+(i>4?(i-4)*.06:0),-.26,.035,.07,.02);fog('#607040',.24,3,.15);flames.push([.3,TOP+.4,0,0x80ff40])},
    under_web:()=>{deep(4);for(const [x,y,z] of[[-.2,.4,0],[.25,.46,.05],[-.6,.34,-.1]])web(x,y,z,.34,1);for(const x of[-.55,.1,.6])web(x,.36,-.5,.32);for(let i=0;i<14;i++)S('cyl',SILK,R(-.8,.8),R(.2,.4),R(-.6,.4),.006,R(.1,.3),.006,R(-.5,.5),0,R(-.5,.5))},
    rn_6130:()=>{deep(5);web(-.7,.34,0,.42,0,H);for(const z of[-.25,.25])S('cyl',SILK,0,.55+z*.2,z,.008,1.7,.008,0,0,H);for(let i=0;i<8;i++)S('cyl',SILK,R(-.7,.7),.42,R(-.25,.25),.005,R(.1,.24),.005);cocoon(-.45,.4,-.4,.8)},
    rn_6132:()=>{trunk(.3,0,.42,GTRUNK,1.15);for(let i=0;i<22;i++)S('ball',0xc8d0c0,.3-R(.14,.21),R(.1,.9),R(-.16,.16),.04,R(.04,.12),.04);web(-.45,.45,0,.45,0,H);for(const y of[.2,.45,.7]){S('cyl',SILK,-.25,y,0,.008,.55,.008,0,0,H)}for(const x of[-.7,.75])trunk(x,-.7,.16);S('cyl',GTRUNK,.55,.6,.1,.08,.45,.08,0,0,-1.2);gloom()},
    on_web:()=>{caveFloor(0x1a2420);web(0,.28,0,.84,1);web(0,.285,0,.6,1);trunk(.72,-.2,.3,GTRUNK,1.1);S('ball',0xc8d0d8,-.74,.34,-.1,.34,.44,.4);S('ball',0x14121a,-.6,.34,-.05,.1,.2,.18);for(const [x,z] of[[-.2,-.35],[.25,.2],[0,.45],[-.4,.3]])spider(x,.34,z,x===-.2?1:.7);gloom()},
    spider_den:()=>{caveFloor(0xb8bcc4);for(const d of['n','s','e','w']){const side=d==='e'||d==='w',sg=d==='n'||d==='w'?-1:1;for(let u=-.84;u<=.85;u+=.17){if(has(d)&&Math.abs(u)<.26)continue;S('ball',pick([0xd0d4dc,0xc0c4cc,0xe0e4ea]),side?sg*.9:u,d==='s'?.06:R(.14,.26),side?u:sg*.9,.3,d==='s'?.16:R(.4,.62),.28,0,R(0,3),0)}}for(const [x,z] of[[-.66,-.6],[-.35,-.68],[.05,-.7],[.45,-.66],[.68,-.4],[-.7,-.2],[-.66,.3]])cocoon(x,R(.15,.3),z+.06,1,true);spider(-.1,.19,-.18,2.4,0x1a101e);for(const x of[-.5,.4])web(x,.5,-.55,.3);web(0,.026,.2,.5,1);fog('#c8b8d8',.22,2,.2);S('cone',SILK,.35,.03,.35,.14,.05,.14)},
    rn_6135:()=>{deep(7,{w:.32})},
    rn_6136:()=>{deep(6,{w:.32});for(let i=0;i<5;i++)S('ball',0x6a5438,.25+i*.14,.022,R(-.08,.08),.2,.01,.26)},
    rn_6137:()=>{deep(7,{w:.32})},
    rn_6142:()=>{deep(3);for(const [x,s] of[[-.55,.42],[-.34,.34],[.34,.36],[.56,.44]])rock(x,-.76,s,0x5c585e);rock(0,-.86,.4,0x4c484e);S('box',0x040404,0,.17,-.74,.46,.34,.05);for(const x of[-.08,.08])Gl('ball',0x80ff40,x,.2,-.7,.025,.018,.01);for(const x of[-.62,.62]){trunk(x,.05,.2,GTRUNK,.9);for(let i=0;i<3;i++)S('box',0xe8d8b0,x-.05+i*.05,.3,.152,.016,.2,.012,0,0,.5)}bones(5);fog('#506838',.18,2,.15)},
    rn_6144:()=>{deep(7);for(let i=0;i<14;i++){const p=free(.15,.1);if(p)S('ball',0xc8d0c0,p[0],.03,p[1],.06,.012,.05)}for(const x of[-.5,.5])web(x,.38,-.55,.2)},
  };
  function torchless(){fog('#70683c',.16,2,.2)}
  const G={rn_6001:0,
    rn_6100:()=>deep(7),rn_6101:()=>{deep(6);for(const x of[-.55,.55])trunk(x,-.55,.24,GTRUNK,1.2)},rn_6102:()=>deep(8),
    rn_6103:()=>{deep(4);trunk(-.6,0,.55,GTRUNK,1.25)},rn_6104:()=>deep(7,{w:.22}),rn_6105:()=>deep(8,{w:.22}),rn_6106:()=>deep(7,{w:.22}),rn_6107:()=>deep(6,{w:.22}),
    rn_6108:()=>deep(9),rn_6109:()=>deep(8),rn_6110:()=>deep(9),rn_6111:()=>{deep(6);fog('#0c1410',.2,2,.6)},rn_6112:()=>deep(9),
    rn_6113:()=>deep(6,{w:.22}),rn_6114:()=>deep(7,{w:.22}),rn_6115:()=>{deep(7,{w:.22});eyes(-.5,.3,-.5,0xd8e860);eyes(.55,.42,-.45,0xd8e860)},rn_6116:()=>deep(9,{w:.22}),
    rn_6117:()=>deep(6,{w:.22}),rn_6118:()=>deep(8,{w:.22}),rn_6119:()=>{deep(9,{w:.22})},
    rn_6120:()=>{deep(6,{w:.22});water(0,.78,1.84,.28,0x14303c)},
    rn_6121:()=>{deep(6,{w:.22});water(0,.78,1.84,.28,0x14303c);for(let i=0;i<14;i++){let x=R(-.7,.2),z=R(-.5,.45),a=R(0,6.3);for(let k=0;k<3;k++){a+=R(-.7,.7);S('cyl',BARK,x,.035,z,.035,.13,.035,0,-a,H);x+=Math.cos(a)*.1;z+=Math.sin(a)*.1}}},
    rn_6122:()=>deep(8,{w:.22}),rn_6123:()=>{deep(6,{w:.22});water(0,.8,1.84,.22,0x14303c)},
    rn_6124:()=>{deep(7,{w:.22});for(let i=0;i<10;i++){S('cyl',BARK,R(-.7,-.25),.04,R(-.3,.3),.04,R(.2,.35),.04,0,R(0,3),H)}trunk(-.66,0,.3);water(0,.82,1.84,.18,0x14303c)},
    rn_6125:()=>{deep(6,{w:.22});water(0,.78,1.84,.28,0x14303c)},
    rn_6126:()=>deep(8),rn_6127:()=>deep(9),rn_6128:()=>{deep(7);fog('#9aa8a0',.1,2,.12)},rn_6129:()=>deep(10),
  };
  const B={
    'watch_tower2@udgaard':()=>{paved(.15,.4);for(const x of[-.55,-.25])for(const z of[-.6,-.3])post(x,z,.6);S('box',WOOD,-.4,.62,-.45,.5,.04,.5);for(const e of[-.23,.23]){S('box',DWOOD,-.4+e,.72,-.45,.03,.18,.5)}S('cone',0x5a3a2a,-.4,.95,-.45,.62,.24,.62);for(let i=0;i<8;i++)S('box',WOOD,-.12,.06+i*.075,-.45,.02,.02,.16);house(.6,-.6,.4);person(.4,.3,0x6a6a5a,{});S('cyl',DWOOD,.5,.14,.3,.014,.28,.014,0,0,.4)},
    'river@udgaard':()=>{river(false,false);for(let x=-.7;x<=.7;x+=.35){S('ball',WOOD,x,.05,-.45,.3,.09,.14);S('box',0x9a7444,x,.11,-.45,.3,.025,.3)}house(.6,-.7,.34)},
    'river1@toy':()=>{river(false,false);raft(-.2,-.1);for(const [x,z] of[[-.7,-.7],[.7,-.65],[.72,.6]])bush(x,z,.18,0x5a8a3a);S('box',RED,.35,.07,.2,.12,.08,.07);S('cone',WHITE,.35,.17,.2,.1,.1,.01)},
    'path1@toy':()=>{trail(.3);lightWood(6);for(const [x,z,c] of[[-.5,-.4,0xd03030],[.45,-.5,0x3060d0],[.5,.4,0xe0b020]]){S('box',c,x,.08,z,.16,.16,.16,0,.5,0);S('box',WHITE,x,.165,z,.165,.012,.04,0,.5,0)}},
    'mountriv@elfdom':()=>{river(true,false);for(const [x,s] of[[-.66,.6],[-.3,.45],[.6,.55]])S('cone',0x8a8a94,x,s/2,-.7,s,s,s*.7)},
    'pt_d_fo@elfdom':()=>{deep(6);trunk(-.66,-.1,.34);Gl('box',0xffd870,-.66,.22,.08,.07,.09,.01)},
    'path_8@fields':()=>{trail(.34,0x8a7458);for(let i=0;i<50;i++){const x=R(-.85,.85),z=R(-.85,.85);if(off(x,z,.22))S('cone',pick([0x3a2e22,0x5a4a2a,0x2a2420]),x,.05,z,.018,R(.06,.14),.018,R(-.5,.5),0,R(-.5,.5))}fog('#8a7a6a',.16,2,.2)},
    'clan_guard@clan_bus':()=>{tiles(0x9a9298,0x8a828a);walls(0xc8c0b0,.56,MAHOG);spirit(-.3,-.3,0xa8e8ff,{spear:true,s:1.3});for(const x of[-.66,.66])banner('n',x,RED,GOLD)},
    'small_valley@halfzon':()=>{trail(.3,0x9a7a50);grass(24);for(const e of[-1,1])S('dome',0x5a8a3c,e*.82,0,0,.5,.34,1.7);flowers(-.34,-.4,.2,0xf0e070,6);bush(.36,.4,.14)},
    'haon_link@ogre1':()=>{caveFloor(0x6a5a48);trail(.3,0x8a7050);for(const x of[-.55,.55]){rock(x,-.66,.42,0x6a645c);trunk(x,.3,.16)}rock(0,-.86,.4,0x5c585e);S('box',0x08060a,0,.14,-.74,.3,.28,.05);bones(4)},
  };
  const f=r.id.endsWith('@haon_dor')?(F[id]||G[id]):B[r.id];
  if(f)f();else{trail();giants(5)}
}
