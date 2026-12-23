// Hand-built scenes for the Village of Udgaard: one per room, taken from its in-game description.
// scenery.js calls udgaard(ctx) for every Udgaard region. Floor is y=0, the room is about ±0.9, north is -z.
export function udgaard({r,R,S,Gl,W,flames,mist,ex,TOP}){
  const id=r.id.split('@')[0], zone=r.id.split('@')[1], H=Math.PI/2;
  const PI=Math.PI, pick=(a)=>a[R(0,a.length)|0];
  const WOOD=0x8a5a34, DARK=0x4a2c18, PALE=0xb08a58, IRON=0x3a3a44, STEEL=0xc8ced8, GOLD=0xe0b040, PAPER=0xf0e6c8, SNOW=0xf4f8ff;
  const BOOKS=[0x8a2a2a,0x2a4a7a,0x6a6a2a,0x2f6a4a,0x6a3a6a,0xd8c8a0,0x7a4a24];

  /* ---------- surfaces ---------- */
  const planks=(c=0x8a6038)=>{for(let i=0;i<9;i++){const x=-.8+i*.2;S('box',i%3===0?c:i%3===1?c-0x0a0604:c+0x0a0704,x,.006,0,.19,.012,1.8);
      const z=R(-.7,.7);S('box',0x3a2414,x,.0135,z,.19,.002,.008);for(const e of[-.03,.03])S('box',0x2a1a10,x+e,.014,z+.03,.012,.002,.012)}};
  const flags=(a=0x7c7a7e,b=0x6c6a70)=>{S('box',0x45434a,0,.003,0,1.8,.006,1.8);for(let i=0;i<6;i++)for(let j=0;j<6;j++){const o=(j%2)*.08;S('box',(i+j)%3?a:b,-.75+i*.3+o-.04,.008,-.75+j*.3,.285,.012,.285)}};
  const earth=(c=0x7a6244)=>{S('box',c,0,.004,0,1.82,.008,1.82);for(let i=0;i<26;i++)S('ball',pick([0x9a825c,0x66503a,0x8a7a6a]),R(-.85,.85),.008,R(-.85,.85),R(.025,.07),.012,R(.02,.06))};
  const snow=(n=22,keep=.3)=>{for(let i=0;i<n;i++){let x=R(-.86,.86),z=R(-.86,.86);if(Math.abs(x)<keep)x+=x<0?-.4:.4;S('ball',SNOW,x,.008,z,R(.07,.2),.025,R(.06,.18),0,R(0,3),0)}};
  const has=d=>ex.has(d);
  // walls with a doorway on a straight exit and a cut corner on a diagonal one; the south wall stays low
  const walls=(c,h,style='wood')=>{for(const d of['n','s','e','w']){const side=d==='e'||d==='w', sgn=d==='n'||d==='w'?-1:1, hh=d==='s'?Math.min(h*.28,.2):h;
      const lo=(d==='n'&&has('nw'))||(d==='s'&&has('sw'))||(d==='w'&&has('nw'))||(d==='e'&&has('ne'))?-.56:-.88;
      const hi=(d==='n'&&has('ne'))||(d==='s'&&has('se'))||(d==='w'&&has('sw'))||(d==='e'&&has('se'))?.56:.88;
      const seg=(a,b)=>{if(b-a<.04)return;const m=(a+b)/2,l=b-a,at=(u,y,v,su,sy,sv,col,list=S)=>side?list('box',col,sgn*.89+v,y,u,sv,sy,su):list('box',col,u,y,sgn*.89+v,su,sy,sv);
        at(m,hh/2,0,l,hh,.09,c);at(m,hh+.012,0,l,.026,.115,style==='stone'?0x55535c:DARK);
        if(style==='stone'){for(let y=.11,k=0;y<hh-.02;y+=.11,k++){at(m,y,-sgn*.047,l,.006,.004,0x4c4a52);for(let u=a+(k%2?.1:.21);u<b-.03;u+=.22)at(u,y-.055,-sgn*.047,.006,.11,.004,0x4c4a52)}}
        else if(style==='wood'){for(let u=a+.12;u<b-.02;u+=.13)at(u,hh/2,-sgn*.047,.008,hh,.004,0x4a2e1a);at(a+.02,hh/2,-sgn*.02,.045,hh,.09,DARK);at(b-.02,hh/2,-sgn*.02,.045,hh,.09,DARK)}};
      if(has(d)){seg(lo,-.29);seg(.29,hi);for(const u of[-.3,.3]){const x=side?sgn*.89:u,z=side?u:sgn*.89;S('box',DARK,x,hh/2+.01,z,.07,hh+.02,.11)}S('box',0x6a5a48,side?sgn*.86:0,.016,side?0:sgn*.86,side?.1:.56,.012,side?.56:.1)}
      else seg(lo,hi)}};

  /* ---------- things ---------- */
  const candle=(x,y,z,h=.09)=>{S('cyl',0xc9a860,x,y+.008,z,.06,.016,.06);S('cyl',0xefe6cc,x,y+h/2+.015,z,.028,h,.028);Gl('cone',0xffc860,x,y+h+.04,z,.022,.05,.022);flames.push([x,TOP+y+h+.04,z,0xffb050])};
  const fire=(x,y,z,s=1,c=0xff8020)=>{for(let i=0;i<5;i++)S('cyl',0x3a2416,x+R(-.05,.05)*s,y+.015,z+R(-.04,.04)*s,.035*s,.16*s,.035*s,H,0,R(-1.2,1.2));
    for(let i=0;i<6;i++){const h=R(.07,.19)*s;Gl('cone',i%2?c:0xffd040,x+R(-.07,.07)*s,y+.02+h/2,z+R(-.05,.05)*s,.055*s,h,.055*s)}flames.push([x,TOP+y+.1*s,z,c])};
  const torch=(x,y,z)=>{S('box',IRON,x,y,z,.05,.03,.05);S('cyl',DARK,x,y+.07,z,.028,.15,.028);Gl('cone',0xff9030,x,y+.19,z,.06,.11,.06);flames.push([x,TOP+y+.19,z,0xff9030])};
  const lamp=(x,z,y=.5,top=.72)=>{for(let k=y+.07;k<top;k+=.035)S('ring',0x55555e,x,k,z,.026,.026,.3,0,(k*29|0)%2?H:0,0);S('cyl',IRON,x,y+.062,z,.075,.016,.075);Gl('ball',0xffc860,x,y+.025,z,.07,.08,.07);S('cyl',IRON,x,y-.018,z,.055,.014,.055);flames.push([x,TOP+y+.02,z,0xffc050])};
  const barrel=(x,z,s=1,broken=false)=>{S('cyl',0x7a5030,x,.11*s,z,.17*s,.22*s,.17*s);S('cyl',0x8a5c38,x,.11*s,z,.19*s,.11*s,.19*s);for(const y of[.04,.18])S('cyl',IRON,x,y*s,z,.183*s,.014*s,.183*s);
    if(broken){for(let i=0;i<5;i++)S('box',0x8a5c38,x+R(-.14,.14),.012,z+R(.06,.16),.025,.016,.14*s,0,R(0,3),0)}else S('disc',0x5a3820,x,.222*s,z,.14*s,.008,.14*s)};
  const crate=(x,z,s=.2,y=0)=>{S('box',0x9a7040,x,y+s/2,z,s,s,s);for(const e of[-1,1]){S('box',DARK,x+e*s*.46,y+s/2,z,s*.09,s*1.02,s*1.02);S('box',DARK,x,y+s/2+e*s*.46,z,s*1.02,s*.09,s*1.02)}S('box',DARK,x,y+s/2,z+s*.502,s*.09,s*1.25,.008,0,0,.75)};
  const sack=(x,z,c=0xb8a074)=>{S('ball',c,x,.08,z,.17,.19,.15);S('taper',c,x,.19,z,.08,.07,.08);S('ring',0x6a5030,x,.18,z,.065,.065,.5,H,0,0)};
  const bottle=(x,y,z,c)=>{S('cyl',c,x,y+.05,z,.042,.1,.042);S('taper',c,x,y+.115,z,.04,.035,.04);S('cyl',c,x,y+.145,z,.016,.03,.016);S('cyl',PAPER,x,y+.045,z,.045,.03,.045)};
  const jar=(x,y,z,c)=>{S('cyl',c,x,y+.035,z,.065,.07,.065);S('cyl',DARK,x,y+.078,z,.048,.018,.048)};
  const mug=(x,y,z)=>{S('cyl',0xb8975a,x,y+.028,z,.042,.056,.042);S('ring',0xb8975a,x+.028,y+.03,z,.034,.034,.5);S('disc',0xf4e8c0,x,y+.058,z,.036,.006,.036)};
  const book=(x,y,z,c,ry=0)=>{S('box',c,x,y+.014,z,.09,.028,.12,0,ry,0);S('box',PAPER,x+.004,y+.014,z,.084,.018,.11,0,ry,0)};
  const scroll=(x,y,z,a=R(0,3))=>{S('cyl',PAPER,x,y+.018,z,.034,.14,.034,H,0,a);S('cyl',0xa03030,x,y+.018,z,.037,.018,.037,H,0,a)};
  const papers=(x,y,z,n=5,s=.14)=>{for(let i=0;i<n;i++)S('box',i%3?PAPER:0xd8cca8,x+R(-s,s),y+i*.0016,z+R(-s,s),.075,.002,.1,0,R(0,3),0)};
  const table=(x,z,w=.44,d=.26,h=.2)=>{S('box',WOOD,x,h,z,w,.035,d);S('box',DARK,x,h-.03,z,w*.86,.03,d*.8);for(const a of[-1,1])for(const b of[-1,1])S('box',DARK,x+a*(w/2-.035),h/2,z+b*(d/2-.035),.032,h,.032)};
  const round=(x,z,s=.34,h=.2)=>{S('disc',WOOD,x,h,z,s,.03,s);S('ring',DARK,x,h+.016,z,s*.92,s*.92,.15,H,0,0);S('cyl',DARK,x,h/2,z,.05,h,.05);S('disc',DARK,x,.012,z,s*.5,.024,s*.5)};
  const stool=(x,z,seat=0x2a2226)=>{S('disc',seat,x,.13,z,.12,.035,.12);for(let i=0;i<3;i++){const a=i*2.1;S('cyl',DARK,x+Math.cos(a)*.035,.06,z+Math.sin(a)*.035,.018,.13,.018,Math.sin(a)*.2,0,-Math.cos(a)*.2)}};
  const chair=(x,z,ry=0)=>{const c=Math.cos(ry),s=Math.sin(ry);S('box',WOOD,x,.11,z,.13,.025,.13,0,ry,0);for(const a of[-.05,.05])for(const b of[-.05,.05])S('box',DARK,x+a*c+b*s,.052,z-a*s+b*c,.02,.104,.02);
    for(const a of[-.05,.05])S('box',DARK,x+a*c-.058*s,.2,z-a*s-.058*c,.02,.17,.02);S('box',WOOD,x-.058*s,.26,z-.058*c,.13,.045,.016,0,ry,0)};
  const bench=(x,z,len=.5,ry=0)=>{S('box',WOOD,x,.11,z,len,.03,.1,0,ry,0);for(const e of[-len*.38,len*.38])S('box',DARK,x+Math.cos(ry)*e,.05,z-Math.sin(ry)*e,.04,.1,.08,0,ry,0)};
  // a shelf unit against the north wall, filled by fill(x, y)
  const shelves=(x,w,rows,z=-.79,fill=null,h0=.1,gap=.17)=>{for(const e of[-w/2,w/2])S('box',DARK,x+e,(h0+rows*gap)/2,z,.035,h0+rows*gap,.13);S('box',0x2a1a10,x,(h0+rows*gap)/2,z-.062,w,h0+rows*gap,.012);
    for(let j=0;j<=rows;j++){const y=h0+j*gap;S('box',WOOD,x,y,z,w,.022,.13);if(j<rows&&fill)fill(x,y+.012,z+.01,w)}};
  const bookrow=(x,y,z,w)=>{let u=x-w/2+.04;while(u<x+w/2-.04){const t=R(.022,.042),h=R(.085,.135),lean=R()<.08?.25:0;S('box',pick(BOOKS),u,y+h/2,z,t,h,.085,0,0,lean);S('box',GOLD,u,y+h*.75,z+.0435,t*.9,.008,.002,0,0,lean);u+=t+.006}};
  const counter=(z=-.28,w=1.1,c=WOOD)=>{S('box',c,0,.17,z,w,.34,.18);S('box',PALE,0,.353,z,w+.08,.026,.24);S('box',DARK,0,.03,z+.092,w,.06,.012);for(let u=-w/2+.1;u<w/2;u+=.22)S('box',DARK,u,.18,z+.093,.015,.3,.008);return .367};
  const sign=(x,y,z,w=.22,h=.14,c=PALE,hang=false)=>{S('box',DARK,x,y,z,w+.03,h+.03,.014);S('box',c,x,y,z+.009,w,h,.008);for(let i=0;i<3;i++){let u=-w*.4;while(u<w*.36){const l=R(.015,.045);S('box',0x3a2414,x+u+l/2,y+h*.26-i*h*.27,z+.014,l,.012,.002);u+=l+.012}}
    if(hang)for(const e of[-w*.4,w*.4])for(let k=y+h/2+.015;k<y+h/2+.12;k+=.028)S('ring',0x77777e,x+e,k,z,.022,.022,.3,0,(k*36|0)%2?H:0,0)};
  const plaque=(x,y,z,ry=0)=>{S('box',0xb8893c,x,y,z,.11,.07,.012,0,ry,0);for(const e of[-.016,.016])S('box',0x5a3a18,x+Math.sin(ry)*.008,y+e,z+Math.cos(ry)*.008,.075,.008,.002,0,ry,0)};
  const pillar=(x,z,h=.72,c=0x6a4024)=>{S('box',DARK,x,.02,z,.15,.04,.15);S('box',c,x,h/2,z,.085,h,.085);S('box',DARK,x,h,z,.14,.045,.14)};
  const beams=(y=.74)=>{for(const z of[-.6,0])S('box',DARK,0,y,z,1.78,.05,.06)};
  const window_=(x,y,z,side=false,curtain=null,lit=0x8fb8e8)=>{const sz=side?[.014,.22,.24]:[.24,.22,.014];S('box',DARK,x,y,z,sz[0]+(side?0:.03),sz[1]+.03,sz[2]+(side?.03:0));
    Gl('box',lit,x+(side?(x<0?.008:-.008):0),y,z+(side?0:.008),...sz);S('box',DARK,x+(side?(x<0?.018:-.018):0),y,z+(side?0:.018),side?.006:.014,.22,side?.014:.006);S('box',DARK,x+(side?(x<0?.018:-.018):0),y,z+(side?0:.018),side?.006:.24,.014,side?.24:.006);
    if(curtain!=null)for(const e of[-.1,.1])S('box',curtain,x+(side?(x<0?.026:-.026):e),y,z+(side?e:.026),side?.012:.06,.25,side?.06:.012,0,0,side?0:e*.5)};
  const ladder=(x,z,h,lean=0)=>{for(const e of[-.07,.07])S('box',DARK,x+e,h/2,z,.025,h,.025,lean,0,0);for(let y=.08;y<h;y+=.11)S('box',PALE,x,y,z+(y-h/2)*Math.sin(lean),.16,.018,.018)};
  const rug=(x,z,w,d,c,c2)=>{S('box',c2,x,.015,z,w,.006,d);S('box',c,x,.019,z,w-.07,.006,d-.07);S('box',c2,x,.023,z,w*.35,.004,d*.35);for(let u=-w/2+.02;u<w/2;u+=.045)for(const e of[-1,1])S('box',PAPER,x+u,.015,z+e*(d/2+.018),.01,.004,.035)};
  const sword=(x,y,z,rz=0)=>{S('box',STEEL,x,y,z,.028,.34,.01,0,0,rz);const s=Math.sin(rz),c=Math.cos(rz);S('cone',STEEL,x-s*.19,y+c*.19,z,.028,.05,.01,0,0,rz);S('box',GOLD,x+s*.17,y-c*.17,z,.11,.022,.018,0,0,rz);S('cyl',DARK,x+s*.22,y-c*.22,z,.024,.08,.024,0,0,rz);S('ball',GOLD,x+s*.27,y-c*.27,z,.032,.032,.026)};
  const axe=(x,y,z,rz=0)=>{S('cyl',DARK,x,y,z,.026,.4,.026,0,0,rz);const s=Math.sin(rz),c=Math.cos(rz);S('box',STEEL,x-s*.17+c*.05,y+c*.17+s*.05,z,.09,.09,.016,0,0,rz);S('arch',STEEL,x-s*.17+c*.095,y+c*.17+s*.095,z,.1,.09,.6,0,0,rz-H)};
  const shield=(x,y,z,c)=>{S('disc',IRON,x,y,z,.19,.02,.19,H,0,0);S('disc',c,x,y,z+.012,.155,.008,.155,H,0,0);S('ball',GOLD,x,y,z+.02,.05,.05,.025)};
  const spear=(x,z,h=.65)=>{S('cyl',0x6a4a28,x,h/2,z,.018,h,.018);S('cone',STEEL,x,h+.045,z,.045,.09,.045)};
  const banner=(x,y,z,c)=>{S('cyl',DARK,x,y+.15,z,.018,.22,.018,0,0,H);S('box',c,x,y,z,.17,.28,.012);S('cone',c,x,y-.17,z,.17,.08,.012,PI,0,0);S('ring',GOLD,x,y+.02,z+.01,.08,.08,.5)};
  const tree=(x,z,h=.6,snowy=true)=>{S('cyl',0x4a3020,x,h*.14,z,.05,h*.28,.05);for(let i=0;i<4;i++){const w=.36-i*.07,y=h*(.34+i*.19);S('cone',i%2?0x2c5e34:0x336a3a,x,y,z,w,h*.3,w);if(snowy)S('cone',SNOW,x,y+h*.1,z,w*.42,h*.1,w*.42)}};
  const bare=(x,z,h=.6)=>{S('taper',0x4a3828,x,h/2,z,.07,h,.07);for(let i=0;i<5;i++){const a=R(0,6.3),y=h*R(.45,.9);S('taper',0x4a3828,x+Math.cos(a)*.08,y+.05,z+Math.sin(a)*.08,.028,.2,.028,Math.sin(a)*.9,0,-Math.cos(a)*.9)}};
  const house=(x,z,s,wall,roof)=>{S('box',0x6a645c,x,.025*s,z,.44*s,.05*s,.34*s);S('box',wall,x,.17*s,z,.42*s,.26*s,.32*s);for(const e of[-.205,0,.205])S('box',DARK,x+e*s,.17*s,z+.162*s,.018*s,.26*s,.006);S('box',DARK,x,.29*s,z+.162*s,.42*s,.018*s,.006);
    for(const e of[-1,1]){S('box',roof,x,.385*s,z+e*.095*s,.5*s,.026*s,.25*s,e*.68,0,0);S('box',SNOW,x,.403*s,z+e*.08*s,.5*s,.012*s,.17*s,e*.68,0,0)}S('box',SNOW,x,.47*s,z,.5*s,.028*s,.05*s);
    S('box',wall,x,.34*s,z,.4*s,.09*s,.12*s);S('box',DARK,x-.07*s,.09*s,z+.165*s,.08*s,.15*s,.008);for(const e of[.09,-.17]){Gl('box',0xffd070,x+e*s,.17*s,z+.166*s,.065*s,.065*s,.004);S('box',DARK,x+e*s,.17*s,z+.17*s,.007,.065*s,.002)}
    S('box',0x7a6a62,x+.13*s,.48*s,z-.06*s,.06*s,.16*s,.06*s);for(let i=0;i<3;i++)S('ball',0xc8c8cc,x+.13*s+i*.03*s,.6*s+i*.06*s,z-.06*s,.05+i*.012,.045,.05+i*.012)};
  const fence=(x,z0,z1,alongX=false,c=0x7a5a38)=>{const n=Math.max(2,Math.round((z1-z0)/.22));for(let i=0;i<=n;i++){const u=z0+(z1-z0)*i/n;S('box',c,alongX?u:x,.1,alongX?x:u,.035,.2,.035);S('ball',SNOW,alongX?u:x,.205,alongX?x:u,.045,.025,.045)}
    for(const y of[.075,.15])S('box',c,alongX?(z0+z1)/2:x,y,alongX?x:(z0+z1)/2,alongX?z1-z0:.02,.028,alongX?.02:z1-z0)};
  const road=()=>{const c=0x8a765a;S('box',c,0,.01,0,.6,.008,.6);const arm={n:[0,-.6,.6,.62],s:[0,.6,.6,.62],e:[.6,0,.62,.6],w:[-.6,0,.62,.6]};
    for(const [d,[x,z,w,l]] of Object.entries(arm))if(has(d)){S('box',c,x,.01,z,w,.008,l);const v=d==='n'||d==='s';for(const e of[-.17,.17])S('box',0x6a5640,v?e:x,.016,v?z:e,v?.035:l?w:.6,.002,v?l:.035)}
    for(let i=0;i<14;i++)S('ball',0x9a9288,R(-.22,.22),.015,R(-.22,.22),.04,.012,.035)};
  const footprints=(n,x0=0,z0=0,s=.5)=>{for(let i=0;i<n;i++){const x=x0+R(-s,s),z=z0+R(-s,s),a=R(0,6.3);S('disc',0x5a4636,x,.017,z,.025,.002,.045,0,a,0);S('disc',0x5a4636,x+Math.sin(a)*.035,.017,z+Math.cos(a)*.035,.022,.002,.022)}};
  const water=(c=0x2a6288)=>{W('box',c,0,.014,0,1.82,.02,1.82);for(let i=0;i<16;i++)S('arch',0xbfe4f4,R(-.78,.78),.02,R(-.8,.8),R(.08,.2),R(.03,.06),.12,0,R(-.2,.2),0)};
  const reeds=(x,z,n=7)=>{for(let i=0;i<n;i++){const a=x+R(-.11,.11),b=z+R(-.11,.11),h=R(.14,.34);S('cyl',0x8a8a48,a,h/2,b,.012,h,.012,R(-.2,.2),0,R(-.2,.2));if(i%2)S('cyl',0x6a4422,a,h,b,.032,.08,.032)}};
  const coins=(x,y,z,n=12,s=.06)=>{for(let i=0;i<n;i++)S('disc',i%4?GOLD:0xc8ccd4,x+R(-s,s),y+R(0,.02),z+R(-s,s),.035,.008,.035)};
  const vendor=(x,z,s,c,goods)=>{for(const a of[-.21,.21])for(const b of[-.14,.14])S('cyl',DARK,x+a*s,.26*s,z+b*s,.028*s,.52*s,.028*s);
    S('box',WOOD,x,.19*s,z,.48*s,.045*s,.3*s);S('box',c,x,.11*s,z+.152*s,.47*s,.14*s,.012);for(let u=-.2;u<=.2;u+=.08)S('cone',PAPER,x+u*s,.04*s,z+.16*s,.05*s,.05*s,.006,PI,0,0);
    for(let i=0;i<6;i++){S('box',i%2?PAPER:c,x+(i-2.5)*.085*s,.545*s,z,.084*s,.022,.4*s,.2,0,0);S('cone',i%2?PAPER:c,x+(i-2.5)*.085*s,.475*s,z+.2*s,.085*s,.055*s,.014,PI,0,0)}goods&&goods(x,.213*s,z,s)};
  const tavernTable=(x,z,cards)=>{round(x,z,.34);for(let i=0;i<3;i++){const a=i*2.1+.4;stool(x+Math.cos(a)*.24,z+Math.sin(a)*.24,DARK)}mug(x+.08,.215,z-.02);mug(x-.09,.215,z+.05);if(cards){for(let i=0;i<7;i++)S('box',PAPER,x+R(-.09,.09),.218+i*.001,z+R(-.09,.09),.032,.002,.048,0,R(0,3),0);coins(x-.03,.217,z-.06,5,.03)}else candle(x,.215,z,.06)};
  const hall=()=>{planks(0x8a5c34);walls(WOOD,.66);beams(.72)};
  const longTable=(x,z,w=.56,ry=0)=>{const c=Math.cos(ry),s=Math.sin(ry);S('box',WOOD,x,.19,z,w,.035,.17,0,ry,0);for(const e of[-w*.4,w*.4])S('box',DARK,x+c*e,.09,z-s*e,.035,.18,.14,0,ry,0);for(const e of[-.15,.15])bench(x+s*e,z+c*e,w*.95,ry);mug(x+R(-.2,.2)*c,.21,z-R(-.2,.2)*s)};
  const attic=()=>{planks(0x6e4e30);walls(0x8a6a48,.56);for(const x of[-.62,.62]){S('box',0x7a5a3a,x*1.12,.7,0,.56,.03,1.76,0,0,x<0?.62:-.62);for(const z of[-.6,0,.6])S('box',DARK,x*1.1,.675,z,.56,.035,.05,0,0,x<0?.62:-.62)}};
  const dustballs=n=>{for(let i=0;i<n;i++)S('ball',0x9a948a,R(-.78,.78),.02,pick([-1,1])*R(.45,.8),R(.025,.06),.025,R(.025,.06))};
  const web=(x,y,z)=>{for(let i=0;i<5;i++)S('box',0xd0d0cc,x,y,z,.2,.003,.003,0,0,i*.63);for(const s of[.06,.11])S('ring',0xd0d0cc,x,y,z,s*1.7,s*1.7,.04)};

  /* ---------- rooms ---------- */
  if(zone!=='udgaard'){
    if(id==='river'||id==='lightriver'){water();for(const [x,z] of[[-.7,-.75],[.72,-.7],[-.72,.7],[.7,.72]]){S('ball',0x3e5a36,x,.02,z,.4,.1,.34);tree(x,z,id==='river'?.7:.55,false)}reeds(-.5,-.55);reeds(.55,.5);
      if(id==='lightriver'){W('box',0x2a6288,0,.015,0,.1,.02,.1);for(let i=0;i<4;i++)S('box',PALE,-.1+i*.07,.045,-.7,.06,.02,.34);for(const x of[-.12,.14])S('cyl',DARK,x,.06,-.55,.03,.12,.03)}}
    else if(id==='sew_ent'){walls(0x5a6458,.6,'stone');flags(0x46504a,0x3c4640);W('box',0x14180e,0,.026,0,.62,.012,1.8);for(const x of[-.34,.34])S('box',0x6a746a,x,.03,0,.07,.05,1.8);ladder(-.62,-.72,.78);for(let y=.1;y<.75;y+=.11)S('box',0x8a4a28,-.62,y,-.72,.162,.02,.022);sign(-.3,.34,-.83,.18,.11);for(let i=0;i<9;i++)S('ball',pick([0x6a8a30,0x3a4a20]),R(-.25,.25),.04,R(-.8,.8),.05,.02,.04);mist.push([0,TOP+.2,0,1.4,'#90b060',.24,1])}
    else if(id==='hallway'){planks(0x6a3a22);walls(0x6a3018,.6);for(let z=-.6;z<.7;z+=.4)for(const x of[-.83,.83])if(!has(x<0?'w':'e')||Math.abs(z)>.35){S('box',0x8a4a26,x,.3,z,.015,.3,.24);S('box',0x5a2a14,x+(x<0?.01:-.01),.3,z,.008,.2,.16)}
      rug(0,0,.42,1.3,0x8a2a2a,GOLD);for(const [x,z] of[[-.3,-.83],[.3,-.83]]){sign(x,.45,z,.15,.07);candle(x*2.2,.02,z+.08,.14)}for(let i=0;i<5;i++)S('box',DARK,.62,.015+i*.0,.34+i*.09,.34,.03-i*.005,.07);S('box',0x140c08,.62,.02,.56,.36,.004,.5)}
    else if(id==='hill'){S('dome',0x5a7a40,0,0,0,1.7,.5,1.7);for(let i=0;i<18;i++){const a=i*.349;tree(Math.cos(a)*.8,Math.sin(a)*.8,R(.22,.34),false)}for(let i=0;i<8;i++)S('ball',0x8a765a,-.66+i*.095,.02+Math.sin(i/7*H)*.22,0,.13,.04,.14);
      S('cyl',DARK,.1,.4,-.1,.022,.34,.022);S('box',0xc03030,.2,.52,-.1,.18,.1,.008);rockpile(.3,.2)}
    else if(id==='forest_edge'){earth(0x4a5a34);for(let z=-.7;z<=.7;z+=.28){tree(-.62+R(-.08,.08),z,R(.6,.95),true);if(Math.abs(z)>.3)tree(-.28+R(-.06,.06),z,R(.45,.7),true)}S('box',0x7a6244,0,.012,0,1.82,.006,.22);snow(10);fence(.7,-.82,-.3);fence(.7,.3,.82)}
    else if(id==='sm_path'){earth(0x6a7440);S('box',0x7a6244,0,.012,0,.42,.008,1.82);footprints(10,0,0,.16);for(const x of[-.3,.3])fence(x,-.86,.86);for(const x of[-.66,-.52,-.4,.4,.52,.66])for(let z=-.78;z<.8;z+=.13){S('cyl',0xc8a848,x,.05,z,.014,.1,.014);S('ball',0xe0c060,x,.11,z,.03,.05,.03)}snow(8,.35)}
    else if(id==='lane1'){earth(0x7a5e40);S('box',0x8a7050,0,.012,0,1.82,.008,.36);house(-.5,-.56,.95,0xc8b490,0x8a3a2a);house(.46,-.56,.8,0xa88a68,0x5a4a6a);house(-.42,.56,.8,0xb8a080,0x6a5a3a);house(.5,.58,.9,0xc0a888,0x8a3a2a);footprints(12,0,0,.14);barrel(.04,-.34,.7);crate(.82,.26,.14);snow(10,.2)}
    return}

  switch(id){
  /* --- streets --- */
  case 'square':{snow(16,.55);S('disc',0x9a9288,0,.012,0,1.66,.014,1.66);for(const [s,n] of[[1.5,30],[1.05,20],[.6,12]])for(let i=0;i<n;i++){const a=i*PI*2/n;S('box',i%2?0x8a827a:0xaaa298,Math.cos(a)*s/2,.022,Math.sin(a)*s/2,s*PI/n*.82,.006,.075,0,-a-H,0)}
    for(const d of['n','s','e','w'])if(has(d)){const v=d==='n'||d==='s',u=d==='n'||d==='w'?-.86:.86;S('box',0x8a765a,v?0:u,.014,v?u:0,v?.55:.16,.01,v?.16:.55)}
    tree(0,-.02,1.3);for(let i=0;i<34;i++){const a=i*2.4,f=i/34,y=.34+f*.86,w=.2*(1-f)+.035;Gl('ball',[0xff4040,0xffd040,0x50c0ff,0xff80d0][i%4],Math.cos(a)*w,y,Math.sin(a)*w-.02,.032,.032,.032)}
    for(let i=0;i<5;i++)Gl('box',0xffe060,0,1.36,-.02,.1,.018,.01,0,0,i*PI/5);for(let i=0;i<5;i++){const x=R(-.25,.25),z=R(.14,.26);S('box',pick([0xc03040,0x3060b0,0x309050]),x,.055,z,.08,.07,.08);S('box',GOLD,x,.092,z,.084,.008,.018);S('box',GOLD,x,.092,z,.018,.008,.084)}
    // Yule Wheel: 24 spokes, hung with candles
    for(const x of[-.66,-.42])S('box',DARK,x,.16,-.5,.035,.32,.08);S('ring',0x8a5a2a,-.54,.42,-.5,.56,.56,1.3);S('ring',0x6a421c,-.54,.42,-.5,.3,.3,1.1);S('cyl',DARK,-.54,.42,-.5,.09,.09,.09,H,0,0);
    for(let i=0;i<24;i++){const a=i*PI/12;S('box',0x8a5a2a,-.54+Math.cos(a)*.13,.42+Math.sin(a)*.13,-.5,.25,.012,.016,0,0,a);const x=-.54+Math.cos(a)*.295,y=.42+Math.sin(a)*.295;S('cyl',PAPER,x,y+.022,-.5,.014,.044,.014);Gl('cone',0xffc860,x,y+.06,-.5,.013,.03,.013)}flames.push([-.54,TOP+.72,-.5,0xffb050]);
    // pole of ice
    S('disc',0xd8f0ff,.56,.02,-.52,.24,.03,.24);Gl('cyl',0xa8e4ff,.56,.42,-.52,.06,.8,.06);S('cyl',0xe8faff,.56,.42,-.52,.085,.62,.085);for(let i=0;i<7;i++){const a=i*.9;S('cone',0xd8f4ff,.56+Math.cos(a)*.07,.08+i*.02,-.52+Math.sin(a)*.07,.035,.13,.035,Math.sin(a)*.4,0,-Math.cos(a)*.4)}Gl('ball',0xe0fbff,.56,.87,-.52,.12,.15,.12);
    // straw Yule goat with red ribbon
    const gx=.5,gz=.5;S('cyl',0xd8b860,gx,.22,gz,.16,.3,.16,0,0,H);for(const x of[-.11,.09])for(const z of[-.055,.055])S('cyl',0xc0a050,gx+x,.085,gz+z,.04,.17,.04,0,0,x<0?.15:-.15);S('cyl',0xd8b860,gx+.15,.31,gz,.08,.18,.08,0,0,-.7);S('ball',0xd8b860,gx+.22,.4,gz,.13,.11,.1);for(const e of[-.04,.04])S('arch',0x8a6a30,gx+.19,.45,gz+e,.11,.13,.5,0,0,.6);S('cone',0x8a6a30,gx+.27,.33,gz,.03,.08,.03,PI,0,0);
    for(const x of[-.08,.02,.11])S('ring',0xc02028,gx+x,.22,gz,.17,.17,.5,0,H,0);S('box',0xc02028,gx+.14,.27,gz+.08,.03,.1,.008,0,0,.4);
    footprints(20,0,.1,.6);bench(-.5,.55,.34);break}
  case 'village_rd1':{road();snow(20);house(-.62,.6,.75,0xc8b490,0x8a3a2a);house(.6,-.6,.8,0xa88a68,0x6a5a3a);tree(-.72,-.66,.55);tree(.72,.66,.45);
    S('box',DARK,-.34,.18,-.34,.035,.36,.035);sign(-.34,.36,-.33,.2,.09);S('box',PALE,-.44,.36,-.33,.09,.05,.012);for(let i=0;i<9;i++)S('box',pick([0xe0e0e0,0x303040,0xa04040]),R(.24,.32),.02,R(.3,.7),.05,.004,.035,0,R(0,3),0);break}
  case 'village_rd2':{road();snow(20);house(-.6,-.6,.85,0xd8c090,0x8a5a2a);house(.58,-.6,.75,0xc0a080,0x7a3a3a);house(-.56,.62,.8,0xb0a090,0x4a4a6a);house(.6,.62,.7,0xc8b490,0x8a3a2a);
    for(const [x,c] of[[-.6,0xd0a040],[-.44,0x70a040]])S('ball',c,x,.035,-.36,.07,.06,.07);sack(-.3,-.38);barrel(-.3,.4,.6);break}
  case 'village_rd3':{road();snow(16);S('box',0xb8b4b0,0,.26,-.68,.86,.5,.3);for(const x of[-.34,-.12,.12,.34])S('cyl',0xf0eee8,x,.24,-.5,.06,.46,.06);S('box',0xf0eee8,0,.49,-.5,.86,.05,.1);S('cone',0x8a8a90,0,.64,-.62,1.3,.26,.56,0,PI/4,0);S('box',0x2a2018,0,.14,-.52,.16,.28,.01);sign(0,.39,-.52,.18,.07,0xf4f4f0);
    for(let y=.1;y<.5;y+=.1)S('box',0x9a968f,0,y,-.525,.86,.004,.004);
    S('box',0x7a7680,0,.14,.68,.8,.28,.3);S('cone',0x4a3a3a,0,.37,.68,1.15,.2,.52,0,PI/4,0);S('box',0x2a1a10,0,.1,.525,.14,.2,.008);for(const x of[-.24,.24]){Gl('box',0xffd070,x,.17,.524,.09,.08,.004);for(const e of[-.025,.025])S('box',IRON,x+e,.17,.52,.008,.08,.004)}for(const x of[-.46,.46])spear(x,.52,.42);break}
  case 'village_rd4':{road();snow(16);house(-.0,-.66,1.15,0x8a7a70,0x5a3a2a);house(0,.68,1.1,0x9a8a70,0x3a4a5a);sign(-.36,.24,-.4,.16,.12,PALE,true);shield(-.36,.245,-.385,0x8a2a2a);sign(.36,.24,.42,.16,.12,PALE,true);sword(.36,.25,.438,.8);
    S('box',IRON,.56,.09,-.4,.18,.07,.09);S('box',IRON,.56,.035,-.4,.08,.07,.06);fire(-.62,.0,.4,.55);break}
  case 'village_rd5':{road();snow(14);for(let i=0;i<10;i++)tree(-.75+i*.165,.7+R(-.07,.07),R(.5,.8));for(let i=0;i<5;i++)tree(.7+R(-.06,.06),.56-i*.0-i*.0+R(-.1,.1),R(.35,.55));house(-.6,-.62,.75,0xc8b490,0x8a3a2a);
    for(let i=0;i<5;i++){const a=H+i*H/4;S('ball',0x8a765a,.3+Math.cos(a)*.3,.016,-.3+Math.sin(a)*.3,.2,.01,.2)}for(const x of[.66,.82])for(const z of[-.46,-.3])S('box',DARK,x,.2,z,.03,.4,.03);S('box',WOOD,.74,.41,-.38,.24,.03,.24);break}
  case 'village_rd6':{road();snow(14);for(let z=-.78;z<.85;z+=.2){tree(.58+R(-.05,.05),z,R(.5,.85));tree(.8,z+.1,R(.4,.6))}
    S('box',0x8a7a70,-.72,.24,.05,.26,.48,.9);for(const e of[-1,1])S('box',0x5a3a2a,-.72+e*.09,.54,.05,.22,.03,1,0,0,-e*.6);for(const z of[-.25,.3]){Gl('box',0xffc060,-.586,.22,z,.004,.1,.12);S('box',DARK,-.583,.22,z,.004,.11,.01)}barrel(-.48,.62,.75);crate(-.5,-.55,.15);break}
  case 'village_rd7':{road();snow(16);house(0,-.64,.95,0xd8c8a8,0x6a3a2a);for(let z=-.7;z<.8;z+=.22)tree(.62+R(-.05,.05),z,R(.55,.9));tree(.82,.0,.6);fence(-.82,-.55,-.34,true);fence(-.82,.34,.55,true);S('box',DARK,-.34,.13,.36,.03,.26,.03);sign(-.34,.27,.37,.16,.07);bare(-.66,.62,.5);break}
  case 'village_rd8':{road();snow(18);house(-.55,-.62,.7,0xc8b490,0x8a3a2a);house(.05,-.66,.6,0xa8b4a0,0x6a5a3a);house(.6,-.6,.72,0xc0a888,0x5a3a5a);
    S('box',0x6a5a50,0,.13,.72,1.3,.26,.24);for(const e of[-1,1])S('box',0x3a4a5a,0,.31,.72+e*.09,1.36,.03,.2,e*.6,0,0);for(let x=-.55;x<.6;x+=.22)S('box',DARK,x,.13,.595,.025,.26,.008);barrel(-.4,.5,.7);crate(.42,.49,.16);crate(.55,.5,.12);S('box',0x7a6a62,.3,.38,.72,.08,.22,.08);for(let i=0;i<4;i++)S('ball',0x9a9aa0,.3+i*.04,.54+i*.07,.72,.07+i*.015,.06,.07+i*.015);break}
  case 'village_rd9':{road();snow(18);S('box',0xaaa6a2,0,.15,.7,1.2,.3,.3);for(let y=.09,k=0;y<.29;y+=.1,k++){S('box',0x7a766f,0,y,.546,1.2,.006,.004);for(let x=-.54+(k%2)*.09;x<.6;x+=.18)S('box',0x7a766f,x,y-.05,.546,.006,.1,.004)}S('box',0x8a8a90,0,.33,.7,1.3,.06,.38);for(const x of[-.3,.3]){S('box',0x1a1a20,x,.17,.545,.13,.13,.008);for(let e=-.04;e<=.04;e+=.027)S('cyl',IRON,x+e,.17,.538,.01,.14,.01)}
    fence(-.7,-.86,.86,true);bare(-.6,-.45,.55);bare(.6,-.42,.45);S('cyl',DARK,.5,.2,.42,.025,.4,.025);S('box',IRON,.5,.41,.42,.09,.02,.09);Gl('ball',0xffd070,.5,.45,.42,.06,.07,.06);flames.push([.5,TOP+.45,.42,0xffc050]);break}
  case 'village_rd10':{road();snow(18);S('box',0x9a949a,0,.14,.68,.9,.28,.34);S('cone',0x5a4a48,0,.38,.68,1.35,.22,.58,0,PI/4,0);for(const x of[-.28,.28]){S('box',0x2a2030,x,.14,.508,.09,.16,.006);S('arch',0x5a5058,x,.22,.505,.1,.1,.5)}S('box',SNOW,0,.5,.68,.16,.03,.1);
    for(const x of[-.3,.02])S('box',DARK,x,.2,-.7,.04,.4,.04);S('box',WOOD,-.14,.4,-.7,.4,.03,.22);ladder(-.14,-.6,.4);tree(-.66,-.6,.6);tree(-.7,.3,.45);stoneMarker(.62,-.5);break}
  case 'post_path':{earth(0x66603c);S('box',0x8a6e4a,0,.012,0,.34,.008,1.82);footprints(12,0,.1,.12);for(let z=-.76;z<.85;z+=.25){tree(-.55+R(-.08,.08),z,R(.55,.85));if(z>-.3)tree(.55+R(-.08,.08),z,R(.55,.85))}
    house(.56,-.66,.62,0x7a4a28,0x4a3a2a);for(let y=.05;y<.2;y+=.045)S('box',0x5a3418,.56,y,-.555,.27,.008,.006);
    for(const x of[.2,.46,.8])S('cyl',DARK,x,.14,-.32,.022,.28,.022);S('cyl',0x8a7a50,.5,.27,-.32,.008,.62,.008,0,0,H);for(let i=0;i<5;i++){const x=.26+i*.12,c=pick([0x8a5a30,0x6a5a4a,0xc8b090,0x4a3426]);S('box',c,x,.2,-.32,.08,.12,.012);for(const e of[-.04,.04])S('box',c,x+e,.14,-.32,.022,.05,.012,0,0,e*8)}snow(10,.25);break}
  case 'trading_post':{planks(0x7a4e2a);walls(0x8a5a30,.6);for(let y=.12;y<.58;y+=.12){S('cyl',0x6a3e1e,0,y,-.83,.07,1.7,.07,0,0,H);for(const x of[-.83,.83])S('cyl',0x6a3e1e,x,y,0,.07,1.7,.07,H,0,0)}
    // wood stove on the north wall
    S('box',0x22222a,0,.17,-.66,.34,.26,.24);for(const x of[-.14,.14])S('cyl',0x22222a,x,.025,-.6,.035,.05,.035);S('disc',0x3a3a44,0,.31,-.66,.1,.015,.1);S('cyl',0x2a2a32,.09,.54,-.72,.07,.48,.07);Gl('box',0xff7020,0,.16,-.535,.13,.1,.006);for(let e=-.04;e<=.04;e+=.027)S('box',IRON,e,.16,-.53,.008,.11,.004);fire(0,.07,-.55,.4);
    const pelt=(x,z,c,rz=0,y=.02,flat=true)=>{if(flat){S('disc',c,x,y,z,.3,.014,.22,0,rz,0);for(const a of[-.6,.6,2.5,3.8])S('box',c,x+Math.cos(a+rz)*.16,y,z-Math.sin(a+rz)*.13,.09,.012,.045,0,a+rz,0);S('ball',c,x+Math.cos(rz)*.18,y+.01,z-Math.sin(rz)*.18,.08,.03,.06)}};
    for(let i=0;i<7;i++)pelt(R(-.55,.55),R(-.3,.65),pick([0x8a5a30,0x6a5a4a,0xc8b090,0x4a3426,0x9a6a3a]),R(0,3),.02+i*.006);for(let i=0;i<5;i++){S('disc',pick([0x6a4a30,0x8a7050,0x5a4030]),-.62,.04+i*.025,.38,.34-i*.02,.022,.28,0,R(0,1),0)}
    for(let i=0;i<4;i++){const x=-.62+i*.14;S('box',pick([0x8a5a30,0x6a5a4a,0x4a3426]),x,.34,-.775,.1,.2,.014);for(const e of[-.05,.05])S('box',0x6a4a30,x+e,.45,-.775,.025,.05,.012,0,0,e*9)}
    for(const x of[.42,.74])S('box',DARK,x,.2,-.55,.025,.4,.025);S('box',DARK,.58,.4,-.55,.34,.025,.025);S('box',0xc8a878,.58,.27,-.55,.27,.22,.012);antlers(.34,.48,-.8);antlers(-.3,.5,-.8);barrel(.7,.5,.8);sack(.55,.66);table(.62,.05,.3,.2);coins(.62,.22,.05,8);break}

  /* --- watchtowers --- */
  case 'watch_tower':case 'watch_tower2':case 'watch_tower3':{earth(0x66603c);road();snow(16,.32);
    for(const x of[-.5,.5])for(const z of[-.46,.46]){S('box',DARK,x*1.04,.04,z*1.04,.17,.08,.17);S('box',0x7a5430,x,.56,z,.09,1.12,.09)}
    for(const z of[-.46,.46]){S('box',0x6a4424,0,.6,z,1.28,.03,.03,0,0,.72);S('box',0x6a4424,0,.6,z,1.28,.03,.03,0,0,-.72)}for(const x of[-.5,.5])S('box',0x6a4424,x,.7,0,.03,.03,1.1,.55,0,0);
    for(let i=0;i<9;i++)S('box',i%2?0x8a6238:0x96703f,-.52+i*.13,1.13,-.1,.12,.05,.9);S('box',DARK,0,1.09,.36,1.16,.05,.06);ladder(.0,.2,1.12,-.06);
    if(id==='watch_tower'){for(const z of[-.72,.74])for(let x=-.75;x<.8;x+=.25)tree(x,z,R(.42,.62));tree(.78,-.3,.7);tree(.8,.34,.55)}
    if(id==='watch_tower2'){for(const z of[-.72,.74])for(let x=-.75;x<.8;x+=.25)tree(x,z,R(.45,.7));for(const z of[-.42,.4])tree(-.78,z,.85)}
    if(id==='watch_tower3'){for(const x of[-.68,.68]){fence(x,-.86,.86);for(let z=-.74;z<.8;z+=.12)for(const e of[.09,.17]){S('cyl',0xc8a848,x+(x<0?-e:e),.045,z,.013,.09,.013);S('ball',0xe0c060,x+(x<0?-e:e),.1,z,.028,.045,.028)}}}
    spear(-.62,.3,.6);barrel(.3,-.3,.65);break}
  case 'up_tower1':case 'up_tower2':case 'up_tower3':{planks(0x9a7040);
    for(const x of[-.8,.8])for(const z of[-.8,.8]){S('box',DARK,x,.4,z,.08,.8,.08);S('ball',SNOW,x,.81,z,.09,.04,.09)}
    for(const e of[-.8,.8]){for(const y of[.14,.3]){S('box',WOOD,0,y,e,1.6,.045,.04);S('box',WOOD,e,y,0,.04,.045,1.6)}for(let u=-.6;u<.65;u+=.2){S('box',DARK,u,.17,e,.025,.3,.025);S('box',DARK,e,.17,u,.025,.3,.025)}S('box',SNOW,0,.33,e,1.6,.014,.05)}
    S('box',DARK,0,.79,-.8,1.68,.06,.07);S('box',DARK,-.8,.79,0,.07,.06,1.68);S('box',DARK,.8,.79,0,.07,.06,1.68);S('cone',0x7a3a24,0,1.02,-.52,1.75,.36,.95,0,PI/4,0);S('ball',SNOW,0,1.21,-.52,.18,.06,.14);
    S('box',0x140c08,.45,.016,.45,.3,.004,.3);for(const x of[.37,.53])S('box',DARK,x,.1,.33,.025,.18,.025);for(const y of[.06,.13])S('box',PALE,.45,y,.33,.18,.018,.018);
    if(id==='up_tower1'){S('cyl',IRON,-.1,.03,-.15,.34,.06,.34);S('taper',IRON,-.1,.16,-.15,.16,.22,.16);S('cyl',0x22222a,-.1,.3,-.15,.34,.09,.34);for(let i=0;i<8;i++){const a=i*H/2;S('box',IRON,-.1+Math.cos(a)*.18,.37,-.15+Math.sin(a)*.18,.02,.14,.02,Math.sin(a)*.3,0,-Math.cos(a)*.3)}for(let i=0;i<6;i++)S('cyl',DARK,-.1+R(-.08,.08),.36,-.15+R(-.08,.08),.035,.24,.035,H,0,R(0,3));fire(-.1,.34,-.15,.95,0xff9030);barrel(-.55,.45,.7)}
    if(id==='up_tower2'){table(-.35,-.25,.4,.28);S('box',PAPER,-.35,.222,-.25,.3,.004,.2);for(let i=0;i<8;i++)S('box',0x5a7a40,-.35+R(-.12,.12),.226,-.25+R(-.07,.07),.02,.002,.02);candle(-.2,.218,-.18,.05);chair(-.35,.05,PI);S('cyl',GOLD,.3,.36,-.74,.04,.2,.04,0,0,H);S('cyl',0x8a6a30,.39,.36,-.74,.055,.06,.055,0,0,H)}
    if(id==='up_tower3'){bench(-.45,-.45,.5);S('box',0x6a4a6a,-.62,.14,-.45,.14,.05,.12);for(let i=0;i<5;i++)S('box',PAPER,.05+R(-.12,.12),.016+i*.001,.15+R(-.1,.1),.032,.002,.048,0,R(0,3),0);mug(-.2,.13,-.45);coins(.1,.018,-.02,7)}
    spear(-.68,-.68,.62);spear(-.6,-.72,.56);S('cyl',0x8a6a40,.68,.2,-.68,.05,.4,.05);for(let i=0;i<5;i++)S('cyl',0x6a4a28,.68+R(-.02,.02),.43,-.68+R(-.02,.02),.008,.12,.008);break}

  /* --- shops --- */
  case 'armourer':{flags(0x6a6468,0x5c565a);walls(0x6a6064,.62,'stone');
    // forge, anvil and bellows
    S('box',0x8a4a3a,.55,.16,-.6,.5,.32,.4);for(let y=.06;y<.3;y+=.07)S('box',0x5a2a20,.55,y,-.398,.5,.006,.004);S('box',0x140c08,.55,.325,-.58,.36,.015,.28);fire(.55,.32,-.58,.9,0xff6010);for(let i=0;i<8;i++)Gl('ball',0xff5010,.55+R(-.16,.16),.338,-.58+R(-.1,.1),.035,.02,.035);
    S('cone',0x55555e,.55,.68,-.62,.55,.28,.45,0,PI/4,0);S('cyl',0x55555e,.55,.88,-.66,.1,.2,.1);S('cone',0x6a4424,.2,.2,-.62,.18,.2,.1,0,0,-H);S('cyl',IRON,.31,.2,-.62,.025,.08,.025,0,0,H);
    S('cyl',0x6a4424,.3,.07,-.05,.16,.14,.16);S('box',IRON,.3,.18,-.05,.2,.07,.09);S('cone',IRON,.43,.19,-.05,.06,.09,.06,0,0,-H);S('box',DARK,.24,.235,.0,.03,.025,.16);S('box',STEEL,.24,.24,-.07,.07,.045,.045);Gl('box',0xff7030,.34,.222,-.05,.14,.014,.025);
    barrel(.7,.15,.75);S('disc',0x2a4a6a,.7,.172,.15,.11,.006,.11);
    // armour stands and hanging garments
    for(const [x,z,c] of[[-.6,-.5,0x8a90a0],[-.6,.05,0x6a4a2a]]){S('cyl',DARK,x,.14,z,.035,.28,.035);S('disc',DARK,x,.012,z,.18,.024,.18);S('taper',c,x,.33,z,.22,.22,.15,PI,0,0);for(const e of[-.11,.11])S('ball',c,x+e,.43,z,.09,.07,.09);S('ball',c,x,.52,z,.11,.12,.11);S('box',0x140c08,x,.52,z+.056,.07,.018,.005);S('cone',0xa03030,x,.6,z,.03,.08,.03)}
    for(let i=0;i<4;i++){const x=-.36+i*.17,c=[0x8a2a2a,0x2a4a7a,0x3a6a4a,0x6a3a6a][i];S('box',c,x,.36,-.815,.11,.2,.02);for(const e of[-.07,.07])S('box',c,x+e,.41,-.815,.03,.11,.018,0,0,e*5);S('box',GOLD,x,.3,-.8,.11,.014,.006);S('box',DARK,x,.49,-.815,.14,.012,.02)}
    table(-.15,.42,.42,.24);for(let i=0;i<3;i++)S('box',[0x8a2a2a,0x2a4a7a,0xd8c8a0][i],-.25+i*.05,.232+i*.018,.42,.2,.018,.14,0,R(-.3,.3),0);sign(0,.54,-.82,.2,.09);break}
  case 'weaponsmith':{planks(0x9a7048);walls(0x9a7a58,.62);
    for(let i=0;i<6;i++){sword(-.66+i*.15,.34,-.815);S('box',DARK,-.66+i*.15,.18,-.81,.06,.02,.04)}S('box',DARK,-.29,.54,-.82,.92,.025,.04);axe(.42,.34,-.81,.35);axe(.6,.34,-.81,-.35);shield(.51,.33,-.8,0x8a2a2a);
    for(let i=0;i<4;i++){S('box',DARK,-.82,.38,-.45+i*.28,.02,.02,.2);spear(-.76,-.45+i*.28,.56)}
    const y=counter(.0,.85);sword(-.1,y+.012,0,H);for(let i=0;i<3;i++){S('cone',STEEL,.18+i*.06,y+.006,.02,.022,.14,.008,H,0,R(-.2,.2));S('cyl',DARK,.18+i*.06,y+.006,.11,.02,.06,.02,H,0,0)}
    for(const x of[.66,.66]){S('cyl',0x6a4a28,x,.08,.4,.2,.16,.2);for(let i=0;i<5;i++)sword(x-.06+i*.03,.3,.4+R(-.04,.04),R(-.12,.12))}S('disc',0x8a8a8a,-.55,.19,.45,.22,.06,.22,H,0,0);for(const e of[-.09,.09])S('box',DARK,-.55+e,.09,.45,.02,.18,.14);sign(0,.56,-.82,.22,.09);break}
  case 'ironmonger':{planks(0x84582e);walls(WOOD,.64);
    shelves(-.52,.6,3,-.78,(x,y,z,w)=>{for(let u=-w/2+.07;u<w/2;u+=.11){const k=R(0,5)|0;if(k===0)jar(x+u,y,z,pick([0x8ab0c0,0xc0a060]));else if(k===1){S('cyl',IRON,x+u,y+.03,z,.08,.06,.08);S('ring',IRON,x+u,y+.065,z,.07,.07,.4)}else if(k===2){S('ring',0xc8a870,x+u,y+.04,z,.08,.08,1.6);S('ring',0xc8a870,x+u,y+.04,z+.02,.075,.075,1.4)}else if(k===3){S('box',0x9a7040,x+u,y+.035,z,.08,.07,.08)}else bottle(x+u,y-.0,z,pick([0x3a7a40,0x8a5a20]))}});
    shelves(.25,.6,3,-.78,(x,y,z,w)=>{for(let u=-w/2+.07;u<w/2;u+=.12){const k=R(0,4)|0;if(k===0)scroll(x+u,y,z,0);else if(k===1){S('cyl',IRON,x+u,y+.05,z,.05,.07,.05);Gl('ball',0xffd070,x+u,y+.05,z+.026,.025,.035,.01);S('cone',IRON,x+u,y+.1,z,.06,.03,.06)}else if(k===2)sack(x+u,z,0xa89068);else jar(x+u,y,z,0x8a4a3a)}});
    const y=counter(-.36,1.3);for(const e of[-.04,.04])S('cone',IRON,-.4,y+.02,-.36+e*.4,.02,.13,.02,H,0,e*6);jar(.05,y,-.36,0xd0a840);S('box',0x6a4a28,.45,y+.02,-.36,.16,.04,.1);coins(.45,y+.035,-.36,8,.05);
    barrel(-.68,.25,.95);for(let i=0;i<6;i++)S('cyl',pick([0x7a5430,IRON]),-.68+R(-.05,.05),.33,.25+R(-.05,.05),.016,.26,.016,R(-.3,.3),0,R(-.3,.3));sack(.55,.2);sack(.7,.32,0xa89068);crate(.62,.58,.19);ladder(.75,-.2,.56,0);for(let i=0;i<3;i++)S('ring',0xb89860,-.82,.34,-.1+i*.18,.14,.14,1,0,H,0);sign(.72,.45,-.82,.16,.11);break}
  case 'food_store':{planks(0x9a6c3c);walls(0xb08a5c,.62);
    shelves(-.42,.75,3,-.78,(x,y,z,w)=>{for(let u=-w/2+.07;u<w/2;u+=.11){const k=R(0,3)|0;if(k===0){S('dome',0xc8903a,x+u,y,z,.1,.12,.09);for(const e of[-.015,.015])S('box',0x8a5a20,x+u+e,y+.055,z,.008,.008,.05,0,.4,0)}else if(k===1)jar(x+u,y,z,pick([0xb03028,0x70a040,0xd8a040]));else bottle(x+u,y,z,pick([0x3a7a40,0x8a2a3a]))}});
    for(let i=0;i<6;i++){const x=.2+i*.12;S('cyl',0x8a6a40,x,.56,-.78,.008,.1,.008);if(i%2){S('cyl',0x9a3a2a,x,.45,-.78,.05,.14,.05)}else S('ball',0xc86a50,x,.44,-.78,.08,.13,.07)}
    const y=counter(-.3,1.15);S('cyl',0xe8c040,-.3,y+.04,-.3,.18,.08,.18);S('box',0xf4e090,-.15,y+.035,-.26,.07,.07,.07,0,.6,0);S('box',PALE,.15,y+.012,-.3,.2,.024,.14);S('dome',0xc8903a,.12,y+.024,-.3,.13,.13,.1);S('box',STEEL,.24,y+.03,-.27,.1,.006,.018,0,.4,0);S('cyl',IRON,.42,y+.04,-.3,.015,.08,.015);S('box',IRON,.42,y+.085,-.3,.18,.01,.01);for(const e of[-.08,.08])S('disc',GOLD,.42+e,y+.05,-.3,.07,.008,.07);
    for(const [x,c] of[[-.55,0xc03028],[-.25,0x70a040],[.05,0xe09030]]){crate(x,.35,.22);for(let i=0;i<10;i++)S('ball',c,x+R(-.08,.08),.235+R(0,.025),.35+R(-.08,.08),.065,.062,.065)}
    sack(.45,.3);sack(.62,.38);sack(.52,.5,0xd0b888);barrel(.66,.0,.9);for(let i=0;i<5;i++)S('ball',0xb8a0d0,.66+R(-.05,.05),.23,R(-.05,.05),.05,.05,.05);sign(.62,.3,-.82,.18,.12);break}
  case 'postoffice':{planks(0x9a7044);walls(0xc0a880,.62);
    shelves(.1,.9,3,-.78,(x,y,z,w)=>{for(let u=-w/2+.075;u<w/2;u+=.15){S('box',DARK,x+u+.075,y+.07,z,.014,.15,.12);const n=R(0,4)|0;for(let i=0;i<n;i++)S('box',pick([PAPER,0xd8cca8,0xc8b888]),x+u+R(-.02,.02),y+.01+i*.012,z,.1,.01,.085,0,R(-.2,.2),0)}},.14,.15);
    const y=counter(-.36,1.0);papers(-.22,y,-.36,6,.05);S('cyl',0x9a2030,.1,y+.03,-.36,.025,.06,.025);S('box',0x22222a,.2,y+.015,-.34,.05,.03,.05);S('cyl',PAPER,.2,y+.06,-.34,.006,.1,.006,0,0,.5);candle(.42,y,-.36,.06);
    tree(.66,-.1,.82,false);for(let i=0;i<18;i++){const a=i*2.4,f=i/18;Gl('ball',[0xff4040,0xffd040,0x50c0ff][i%3],.66+Math.cos(a)*(.15*(1-f)+.03),.24+f*.46,-.1+Math.sin(a)*(.15*(1-f)+.03),.028,.028,.028)}Gl('ball',0xffe060,.66,.85,-.1,.06,.06,.06);
    sign(-.64,.4,-.82,.24,.2,PAPER);for(const x of[-.55,-.35]){S('box',0x7a4a28,x,.13,.42,.15,.26,.14);S('box',0x140c08,x,.262,.42,.1,.008,.02)}S('box',0x55555e,.3,.11,.46,.22,.22,.18);S('box',0x140c08,.3,.225,.46,.18,.008,.03);for(let i=0;i<8;i++)S('box',PAPER,.3+R(-.14,.14),.016,.62+R(-.05,.08),.012,.003,.09,0,R(0,3),0);
    for(const [x,z] of[[-.68,-.25],[-.72,-.02]])sack(x,z,0xc8b888);for(let i=0;i<4;i++)S('box',PAPER,-.62+R(-.05,.05),.19+i*.01,-.15,.06,.006,.04,0,R(0,3),0);rug(0,.05,.5,.34,0x2a4a7a,GOLD);break}
  case 'records':{planks(0x8a5c34);walls(0x8a6a4a,.64);
    for(const x of[-.62,.62]){S('box',0x6a3e1c,x,.3,-.5,.38,.6,.28);S('box',DARK,x,.615,-.5,.42,.03,.32);for(let j=0;j<3;j++)for(const e of[-.09,.09]){S('box',0x7a4a24,x+e,.13+j*.18,-.355,.16,.15,.012);S('ball',GOLD,x+e,.13+j*.18,-.342,.028,.028,.02);S('box',PAPER,x+e,.17+j*.18,-.346,.08,.028,.004)}sign(x,.69,-.5,.24,.07)}
    sign(0,.44,-.82,.34,.22,0xf4e8c0);S('box',0xc02028,0,.59,-.815,.2,.04,.012);
    table(0,-.2,.52,.3,.22);papers(-.1,.242,-.2,6,.08);book(.14,.24,-.22,0x6a2a2a,.3);S('cyl',0x22222a,.02,.26,-.1,.035,.04,.035);S('cyl',PAPER,.02,.32,-.1,.006,.11,.006,0,0,.4);candle(.22,.238,-.12,.07);chair(0,-.46,0);
    for(const x of[-.66,.66])for(let i=0;i<4;i++)book(x+R(-.08,.08),.015+i*.028,.32,pick(BOOKS),R(-.3,.3));for(let i=0;i<5;i++)scroll(R(-.5,.5),.012,R(.45,.7));rug(0,.22,.52,.3,0x6a2a2a,0xc8a860);break}
  case 'bank':{flags(0xd8d4cc,0x9a968e);walls(0xb0aca6,.72,'stone');
    for(const x of[-.66,.66])for(const z of[-.58,.28]){S('box',0xf4f2ec,x,.025,z,.15,.05,.15);S('cyl',0xf4f2ec,x,.34,z,.09,.6,.09);S('box',0xf4f2ec,x,.66,z,.16,.05,.16)}
    const y=counter(-.2,.95,0x6a3a1c);S('box',0xeae6de,0,y+.008,-.2,1.04,.016,.24);for(let e=-.42;e<=.42;e+=.07)S('cyl',GOLD,e,y+.12,-.24,.012,.22,.012);S('box',GOLD,0,y+.23,-.24,.92,.02,.025);
    S('dome',0x8a6a30,.2,y+.02,-.13,.13,.07,.13);coins(.2,y+.05,-.13,10,.04);S('disc',0x9a8250,.2,y+.085,-.13,.04,.008,.04);for(let i=0;i<4;i++)for(let k=0;k<4;k++)S('disc',GOLD,-.34+i*.07,y+.024+k*.009,-.14,.045,.008,.045);book(-.02,y+.016,-.15,0x2a3a6a);
    // white marble sign and the passage to the back room
    sign(-.52,.48,-.82,.28,.2,0xf8f8f4);for(const x of[.56]){S('box',0x2a2a34,x,.26,-.79,.3,.48,.08);S('ring',GOLD,x,.3,-.745,.16,.16,.9);for(let i=0;i<4;i++)S('box',GOLD,x,.3,-.744,.17,.012,.008,0,0,i*PI/4);S('box',STEEL,x+.1,.18,-.745,.03,.08,.02)}
    rug(0,.42,.44,.6,0x8a2a2a,GOLD);for(const x of[-.3,.3]){S('cyl',GOLD,x,.11,.45,.025,.22,.025);S('ball',GOLD,x,.23,.45,.045,.045,.045);S('cyl',GOLD,x,.01,.45,.09,.02,.09)}break}
  case 'ud_storage':{planks(0x6e4c2e);walls(0x7a5a3c,.62);
    for(const x of[-.75,.75]){for(let j=0;j<3;j++){S('box',WOOD,x,.2+j*.18,-.2,.18,.022,1.2);for(let z=-.68;z<.4;z+=.19)j%2?crate(x,z,.13,.21+j*.18):S('box',0x8a6238,x,.2+j*.18+.07,z,.14,.12,.15);}for(const z of[-.8,-.2,.4])S('box',DARK,x,.32,z,.03,.64,.03)}
    for(let i=0;i<4;i++){const x=-.45+i*.3;S('box',0x7a4a28,x,.15,-.78,.26,.3,.13);for(const e of[-.06,.06]){S('box',0x6a3e1c,x+e,.15,-.71,.11,.26,.008);S('ball',GOLD,x+e*.35,.15,-.702,.022,.022,.016)}}sign(0,.45,-.82,.17,.09);
    for(let i=0;i<6;i++)sword(R(-.45,.45),.02+i*.006,R(-.3,.5),H+R(-.6,.6));for(let i=0;i<3;i++){S('disc',IRON,R(-.45,.45),.02,R(-.3,.5),.16,.018,.16);}for(let i=0;i<9;i++)bottle(R(-.5,.5),0,R(-.45,-.1),pick([0x3a7a40,0x3a5a9a,0x9a3a3a]));for(let i=0;i<10;i++)scroll(R(-.55,.55),.01,R(-.2,.7));
    S('ball',0x8a90a0,.3,.07,.45,.13,.13,.13);S('taper',0x8a90a0,-.4,.09,.4,.18,.16,.12,0,0,1.3);axe(.05,.03,.62,1.6);crate(-.55,.62,.2);crate(-.33,.66,.16);barrel(.6,.62,.75);break}

  /* --- temple --- */
  case 'temple':{flags(0x8c8886,0x7a7674);walls(0x9a9492,.74,'stone');
    // statue of Odin behind the altar
    S('box',0x55535c,0,.08,-.68,.42,.16,.24);S('taper',0x8a929c,0,.42,-.7,.3,.54,.2);S('box',0x727a86,0,.5,-.7,.36,.12,.14);for(const e of[-.19,.19])S('cyl',0x8a929c,e,.44,-.68,.07,.24,.07,0,0,e);S('ball',0xa8b0b8,0,.76,-.69,.16,.18,.15);S('taper',0xd0d4da,0,.66,-.62,.13,.17,.06,PI,0,0);S('dome',0x70788a,0,.81,-.69,.19,.14,.19);for(const e of[-.13,.13])S('arch',0x70788a,e,.86,-.69,.13,.19,.5,0,0,e*5);S('box',0x140c08,-.035,.775,-.615,.035,.03,.01);Gl('ball',0x90d0ff,.035,.775,-.615,.022,.022,.012);
    S('cyl',0x6a4a28,.27,.55,-.64,.022,.95,.022);S('cone',STEEL,.27,1.07,-.64,.05,.12,.035);for(const e of[-.3,.02]){S('ball',0x16141c,e+(e<0?-.02:.14),.66,-.66,.1,.08,.07);S('cone',0xc8902a,e+(e<0?-.02:.14),.66,-.605,.025,.05,.025,H,0,0)}
    // stone altar with strange carvings
    S('box',0x6a666c,0,.1,-.34,.5,.2,.22);S('box',0xb8b2aa,0,.22,-.34,.64,.05,.28);for(let i=0;i<9;i++){const x=-.2+i*.05;S('box',0x2a2630,x,.11,-.228,.008,R(.05,.11),.003,0,0,pick([0,.6,-.6]));S('box',0x2a2630,x+.012,.12,-.228,.02,.008,.003,0,0,pick([0,.7,-.7]))}
    fire(.0,.245,-.34,.55,0xff9030);S('dome',0x8a6a30,0,.245,-.34,.16,.05,.16);S('cyl',0xf0e8d0,.24,.33,-.34,.05,.18,.05);for(const [x,z] of[[-.24,-.3],[-.26,-.4]])candle(x,.245,z,.06);
    // stairs down to the crypt along the west wall
    S('box',0x08060a,-.66,.016,.3,.3,.004,.66);for(let i=0;i<6;i++){const v=0x80-i*0x12;S('box',(v<<16)|(v<<8)|(v+6),-.66,.05-i*.006,.02+i*.1,.3,.07-i*.011,.095)}for(const z of[-.02,.34,.64])S('cyl',0x55535c,-.49,.11,z,.03,.22,.03);S('box',0x6a666c,-.49,.22,.31,.035,.03,.7);
    for(const x of[-.34,.34])for(const z of[.12,.45])bench(x,z,.32);S('box',DARK,.44,.14,.74,.03,.28,.03);sign(.44,.3,.75,.18,.11);
    for(const x of[-.72,.72]){S('box',0xaaa4a0,x,.02,-.62,.14,.04,.14);S('cyl',0xaaa4a0,x,.36,-.62,.085,.68,.085);S('box',0xaaa4a0,x,.72,-.62,.15,.05,.15)}banner(-.45,.46,-.83,0x2a3a6a);banner(.45,.46,-.83,0x2a3a6a);break}
  case 'heal_room':{flags(0x9a9690,0x8a867e);walls(0x9c968e,.66,'stone');
    // etchings of great battles
    for(let k=0;k<3;k++){const cx=-.52+k*.52;S('box',0x7a746c,cx,.36,-.84,.42,.3,.01);for(let i=0;i<4;i++){const x=cx-.14+i*.095,y=R(.29,.35);S('box',0x3a362e,x,y,-.832,.014,.08,.003);S('ball',0x3a362e,x,y+.055,-.832,.028,.028,.004);S('box',0x3a362e,x+.02,y+.02,-.832,.07,.008,.003,0,0,R(-.9,.9));for(const e of[-.016,.016])S('box',0x3a362e,x+e,y-.065,-.832,.008,.06,.003,0,0,e*12)}S('box',0x3a362e,cx,.22,-.832,.38,.007,.003)}
    for(const x of[-.55,.55]){S('box',DARK,x,.09,.05,.26,.12,.62);S('box',0xf0ece0,x,.17,.05,.27,.05,.6);S('box',0xb03838,x,.198,.12,.28,.014,.38);S('box',0xffffff,x,.215,-.19,.19,.05,.11)}
    // the Phoenix
    S('cyl',0x8a6a30,0,.09,-.42,.24,.18,.24);fire(0,.18,-.42,.85,0xff7010);Gl('ball',0xff9030,0,.5,-.42,.14,.2,.13);Gl('ball',0xffd060,0,.64,-.4,.09,.09,.09);Gl('cone',0xffe080,0,.63,-.34,.035,.07,.035,H,0,0);for(const e of[-1,1])for(let i=0;i<5;i++)Gl('cone',i%2?0xff6020:0xffb030,e*(.11+i*.05),.52+i*.035,-.42,.045,.22-i*.02,.018,0,0,-e*(.9+i*.14));for(let i=-2;i<=2;i++)Gl('cone',0xff5010,i*.04,.33,-.45,.035,.22,.02,0,0,PI+i*.2);flames.push([0,TOP+.55,-.42,0xffa040]);
    table(.62,-.6,.3,.2);for(let i=0;i<4;i++)bottle(.52+i*.07,.218,-.6,pick([0x40a060,0x4070c0]));S('box',0x9a9080,-.62,.12,-.6,.24,.24,.2);for(let i=0;i<4;i++)candle(-.7+i*.055,.24,-.6,.04+R(0,.05));rug(0,.22,.42,.5,0x6a8aa0,0xe8e0c8);for(let i=0;i<5;i++)Gl('ball',0xd0ffe0,R(-.5,.5),R(.3,.7),R(-.3,.4),.018,.018,.018);break}
  case 'udonate':{planks(0x8a6238);walls(0x9a9088,.62,'stone');
    for(const x of[-.45,.05]){S('box',0x7a4a24,x,.11,-.58,.36,.22,.24);S('cyl',0x8a5a30,x,.22,-.58,.24,.36,.24,0,0,H);for(const e of[-.13,.13])S('ring',IRON,x+e,.22,-.58,.245,.245,.5,0,H,0);S('box',GOLD,x,.2,-.455,.05,.06,.012)}
    shelves(.56,.45,2,-.78,(x,y,z,w)=>{for(let u=-w/2+.07;u<w/2;u+=.11)bottle(x+u,y,z,0x80c8e0)});
    for(const x of[-.66,-.52]){bottle(x,0,-.25,0x80c8e0)}table(.3,.0,.46,.26);bottle(.16,.218,.0,0x80c8e0);bottle(.26,.218,.03,0x80c8e0);book(.42,.216,-.02,0x6a2a2a,.3);for(let i=0;i<4;i++)S('box',[0x8a2a2a,0x2a4a7a,0x3a6a4a,0xc8b090][i],-.55,.025+i*.035,.25,.26,.035,.2,0,R(-.3,.3),0);
    for(const x of[-.3,-.05])S('ball',0x5a3a20,x,.04,.5,.1,.08,.18);S('taper',0x8a90a0,.62,.09,.4,.18,.18,.12);shield(.1,.36,-.83,0x3a6a4a);sword(.7,.2,.55,.3);S('box',DARK,-.7,.12,.6,.03,.24,.03);sign(-.7,.27,.61,.14,.09);break}
  case 'crypt':{flags(0x55535a,0x48464e);walls(0x5c585e,.7,'stone');
    for(let j=0;j<3;j++){const y=.14+j*.18;for(const x of[-.54,0,.54]){S('box',0x16141a,x,y+.055,-.838,.42,.12,.02);S('box',0x76727a,x,y-.012,-.8,.46,.028,.12);
        if((j+Math.round(x*3))%2){S('cyl',0xd8d2bd,x-.06,y+.022,-.79,.022,.2,.022,0,0,H);for(const e of[-.17,.05])S('ball',0xd8d2bd,x+e,y+.022,-.79,.04,.04,.04);S('ball',0xddd6c0,x+.14,y+.045,-.79,.08,.075,.08);for(const e of[-.016,.016])S('box',0x140c10,x+.14+e,y+.05,-.748,.018,.018,.006)}else{S('box',0x8a8070,x,y+.028,-.79,.3,.06,.08);S('box',0x6a6058,x,y+.064,-.79,.3,.012,.082)}}}
    S('box',0x6a666c,0,.1,-.12,.4,.2,.72);S('box',0x8a868c,0,.225,-.12,.46,.05,.78);S('box',0x76727a,0,.265,-.12,.2,.04,.5);S('ball',0x76727a,0,.29,-.4,.12,.09,.12);sword(0,.29,-.06,0);S('box',STEEL,0,.29,-.06,.028,.008,.34);S('box',GOLD,0,.292,.12,.12,.012,.022);
    for(const x of[-.83,.83])torch(x,.34,-.35);for(let i=0;i<5;i++){S('box',0x76727a,.52,.035+i*.07,.62-i*.13,.34,.07+0,.13)}for(const z of[.62,.1])S('cyl',0x44424a,.32,.24,z,.026,.34,.026);
    web(-.7,.55,-.78);web(.72,.5,-.78);for(let i=0;i<8;i++)S('ball',0x6a665e,R(-.7,.7),.015,R(.2,.75),R(.04,.1),.025,R(.03,.08));mist.push([0,TOP+.16,.1,1.5,'#90a0c0',.22,2]);break}
  case 'newbie_chat':case 'command_chat':{planks(0x9a6c40);walls(0xb09870,.56);rug(0,0,1.15,1.15,id==='command_chat'?0x2a4a7a:0x7a2a2a,GOLD);
    for(let i=0;i<6;i++){const a=i*PI/3+.5,x=Math.cos(a)*.42,z=Math.sin(a)*.42;chair(x,z,Math.atan2(-x,-z))}round(0,0,.34,.17);book(0,.19,0,id==='command_chat'?0x2a3a6a:0x6a2a2a,.4);S('box',PAPER,.08,.19,.05,.08,.003,.1,0,-.5,0);candle(-.09,.188,-.04,.07);
    shelves(-.48,.55,2,-.78,bookrow);S('box',DARK,.4,.4,-.83,.62,.4,.02);S('box',0x2a3a30,.4,.4,-.815,.56,.34,.008);for(let i=0;i<5;i++){let u=.17;const e=.2+R(.0,.35);while(u<.17+e){const l=R(.02,.06);S('box',0xe0e8e0,u+l/2,.52-i*.06,-.808,l,.01,.003);u+=l+.015}}
    for(let y=.08,i=0;i<6;i++,y+=.09)S('box',PALE,-.7+i*.0,y,.55-i*.07,.24,.025,.08);for(const e of[-.82,-.58])S('box',DARK,e,.27,.38,.025,.52,.025,.66,0,0);break}

  /* --- guards --- */
  case 'accuse_room':{planks(0x7a5432);walls(0x86828a,.66,'stone');
    // window north, looking across the road to the bank
    S('box',DARK,.18,.4,-.83,.5,.32,.02);Gl('box',0x8fb8e8,.18,.4,-.818,.46,.28,.006);S('box',0xd8d4cc,.18,.36,-.812,.26,.14,.004);S('cone',0x8a8a90,.18,.47,-.812,.36,.08,.004);for(const e of[.1,.16,.2,.26])S('box',0x8a8680,e,.35,-.808,.012,.12,.002);S('box',0xf4f8ff,.18,.275,-.812,.46,.03,.004);S('box',DARK,.18,.4,-.806,.015,.3,.006);S('box',DARK,.18,.4,-.806,.48,.015,.006);
    S('box',0x8a6238,-.5,.42,-.83,.5,.38,.02);for(let i=0;i<6;i++){const x=-.66+(i%3)*.16,y=.5-(i/3|0)*.17;S('box',0xf0e0b0,x,y,-.815,.11,.14,.006);S('ball',0x3a2a20,x,y+.015,-.81,.045,.05,.004);S('box',0x3a2a20,x,y-.038,-.81,.07,.008,.002);S('ball',0xc02020,x,y+.062,-.808,.015,.015,.008)}
    S('box',0x30323c,.66,.17,-.64,.28,.34,.26);S('box',0x44465a,.66,.17,-.505,.23,.29,.012);S('ring',GOLD,.62,.2,-.495,.09,.09,.7);S('box',STEEL,.72,.16,-.49,.02,.07,.018);for(const y of[.03,.31])S('box',GOLD,.66,y,-.5,.24,.012,.006);
    table(-.08,-.18,.56,.3,.22);papers(-.2,.24,-.18,5,.06);S('cyl',0x22222a,.02,.26,-.22,.035,.04,.035);candle(.15,.238,-.14,.08);S('ring',IRON,.08,.242,-.08,.06,.06,.6,H,0,0);chair(-.08,-.44,0);
    for(let i=0;i<4;i++){spear(-.76+i*.075,.3,.55)}S('box',DARK,-.65,.22,.3,.34,.03,.04);for(const z of[-.12,.08,.28]){shield(.72,.3,z,0x2a3a6a)}bench(.62,.55,.4);sign(-.72,.36,-.6,.14,.1);
    S('box',IRON,.32,.017,.62,.3,.006,.06);for(const x of[.2,.44])S('cyl',IRON,x,.2,.82,.03,.4,.03);break}
  case 'jail':{flags(0x46444a,0x3a383e);walls(0x46424a,.7,'stone');
    // heavy steel door in the north wall
    S('box',0x6a7080,0,.3,-.83,.42,.6,.03);for(const y of[.08,.3,.52]){S('box',0x8a90a0,0,y,-.812,.42,.035,.01);for(let x=-.17;x<.2;x+=.085)S('ball',0x2a2e38,x,y,-.804,.022,.022,.016)}S('box',0x0a080c,0,.42,-.812,.16,.1,.012);for(let x=-.05;x<=.06;x+=.033)S('cyl',0x8a90a0,x,.42,-.8,.012,.1,.012);S('ring',0x8a90a0,.13,.25,-.8,.07,.07,.9);
    for(const x of[-.62,.6]){S('box',0x6a5030,x,.14,-.35,.3,.03,.7);S('box',0xb8a060,x,.175,-.35,.26,.04,.62);for(const z of[-.66,-.04]){for(let k=.19;k<.46;k+=.035)S('ring',0x6a6a72,x+(x<0?-.17:.17),k,z,.024,.024,.4,0,(k*29|0)%2?H:0,0)}S('box',0x8a8070,x,.21,-.62,.2,.05,.12)}
    for(let i=0;i<40;i++)S('box',0xb8a050,R(-.75,.75),.018,R(-.1,.75),.1,.003,.006,0,R(0,3),0);S('box',PAPER,.0,.02,.15,.13,.004,.1,0,.6,0);for(let i=0;i<3;i++)S('box',0x3a3426,.0,.0235,.125+i*.025,.08,.001,.006,0,.6,0);
    S('cyl',0x9a9aa0,.3,.05,.3,.07,.09,.07);S('ring',0x9a9aa0,.345,.05,.3,.045,.045,.5);S('ball',0xc8903a,-.25,.05,.36,.17,.09,.1);for(const e of[-.03,.03])S('box',0x8a5a20,-.25+e,.096,.36,.008,.006,.06,0,.4,0);
    S('cyl',0x6a4a28,-.62,.07,.5,.16,.14,.16);S('disc',0x2a2a20,-.62,.142,.5,.13,.006,.13);web(-.74,.6,-.78);torch(.72,.34,-.8);for(const x of[-.3,.3])W('disc',0x2a3a44,x,.018,.6,.16,.004,.12);mist.push([0,TOP+.14,.2,1.4,'#708070',.18,3]);break}

  /* --- the Chicken's Rest --- */
  case 'inn':{planks(0x8a5830);walls(0x8a5a34,.66);beams(.72);
    // bar, bottles and the barkeep's barrels
    shelves(-.42,.82,2,-.8,(x,y,z,w)=>{for(let u=-w/2+.05;u<w/2;u+=.08)bottle(x+u,y,z,pick([0x3a7a40,0x8a3a2a,0x3a4a8a,0x9a7020]))},.2,.18);
    S('box',0x6a3e1c,-.4,.18,-.45,.9,.36,.18);S('box',PALE,-.4,.375,-.45,.98,.035,.25);for(let x=-.78;x<0;x+=.19)S('box',DARK,x,.18,-.357,.02,.34,.008);S('cyl',GOLD,-.4,.06,-.33,.02,.9,.02,0,0,H);
    for(let i=0;i<4;i++)mug(-.7+i*.19,.394,-.44+R(-.04,.04));for(const x of[-.66,-.42,-.18])stool(x,-.2,DARK);
    for(const [z,y] of[[-.65,.11],[-.45,.11],[-.55,.29]]){S('cyl',0x7a5030,.62,y,z,.19,.24,.19,H,0,0);S('ring',IRON,.62,y,z-.07,.2,.2,.5);S('ring',IRON,.62,y,z+.07,.2,.2,.5)}
    // rickety stairs upstairs
    for(let i=0;i<7;i++)S('box',i%2?0x7a4a24:0x6e4020,.66+R(-.015,.015),.05+i*.085,.55-i*.11,.32,.028,.12,0,R(-.06,.06),R(-.05,.05));S('box',DARK,.49,.3,.22,.025,.025,.9,.66,0,0);
    tavernTable(-.3,.3,false);tavernTable(.18,.56,false);
    sign(.2,.44,-.83,.16,.1);S('box',DARK,-.84,.4,.42,.02,.34,.44);S('box',0x9a7448,-.828,.4,.42,.008,.3,.4);for(let i=0;i<7;i++)S('box',pick([PAPER,0xe8d8b0]),-.82,R(.3,.5),R(.26,.58),.004,.08,.06,R(-.2,.2),0,0);
    for(let i=0;i<9;i++)S('ball',0x3a8040,-.06+R(-.07,.07),.7+R(-.03,.02),.0+R(-.02,.02),.05,.025,.04);for(let i=0;i<5;i++)Gl('ball',0xf4f8f0,-.06+R(-.05,.05),.67,R(-.02,.02),.022,.022,.022);S('box',0xc02030,-.06,.73,0,.03,.03,.02);lamp(.2,.0,.55);break}
  case 'inn_2':{planks(0x764a28);walls(0x7a4e2c,.62);beams(.68);tavernTable(-.38,-.28,true);tavernTable(.34,.34,true);tavernTable(-.34,.46,false);
    // Yule log in the hearth
    S('box',0x7a706a,.56,.2,-.72,.56,.4,.22);S('box',0x140a06,.56,.14,-.61,.36,.26,.012);for(let y=.08;y<.4;y+=.08)S('box',0x55504c,.56,y,-.608,.56,.005,.003);S('box',0x8a827a,.56,.415,-.68,.66,.05,.3);S('cyl',0x5a3418,.56,.06,-.58,.09,.32,.09,0,0,H);fire(.56,.08,-.57,.85);candle(.36,.44,-.7,.06);candle(.76,.44,-.7,.05);
    S('box',DARK,-.3,.4,-.83,.5,.32,.02);S('box',0x2a3a30,-.3,.4,-.815,.44,.27,.008);for(let i=0;i<5;i++){let u=-.5;const e=-.5+R(.1,.38);while(u<e){const l=R(.02,.05);S('box',0xe0e8e0,u+l/2,.5-i*.047,-.808,l,.009,.003);u+=l+.012}}
    for(let i=0;i<3;i++){S('cyl',0x3a7a40,.72,.04,.6+i*.07,.04,.09,.04,H,0,R(-.6,.6))}barrel(-.72,.0,.8);lamp(0,.05,.52);break}
  case 'inn_3':{planks(0x764a28);walls(0x7a4e2c,.62);
    // the weapons teacher's end
    for(let i=0;i<4;i++)sword(-.6+i*.13,.34,-.815,0);axe(.02,.33,-.81,0);shield(.24,.34,-.81,0x2a3a6a);axe(.46,.33,-.81,.3);
    for(const x of[-.45,.45]){S('box',DARK,x,.02,-.25,.24,.03,.05);S('cyl',DARK,x,.18,-.25,.035,.34,.035);S('cyl',0xc8a860,x,.33,-.25,.14,.2,.14);S('ball',0xc8a860,x,.49,-.25,.11,.11,.11);S('box',0x8a2a2a,x,.33,-.178,.09,.09,.004,0,0,.78);for(const e of[-.11,.11])S('cyl',0xb89850,x+e,.37,-.25,.04,.12,.04,0,0,H)}
    for(let i=0;i<5;i++)spear(.68+R(-.02,.02),-.6+i*.07,.55);barrel(-.7,.35,.8);for(let i=0;i<4;i++)sword(-.72+i*.035,.34,.35,R(-.2,.2));table(.4,.35,.4,.22);mug(.3,.218,.35);book(.48,.216,.34,0x6a4a2a);lamp(0,.1,.52);break}
  case 'inn_4':{planks(0x764a28);walls(0x7a4e2c,.62);
    shelves(-.45,.6,3,-.78,bookrow);for(let k=0;k<3;k++){const x=.18+k*.24;S('box',PAPER,x,.4,-.83,.19,.25,.006);S('ring',0x3a2a20,x,.45,-.822,.055,.055,.4);for(const [dx,dy,a] of[[0,-.04,H],[0,-.01,0],[-.02,-.1,1.1],[.02,-.1,-1.1]])S('box',0x3a2a20,x+dx,.4+dy,-.822,.065,.007,.003,0,0,a)}
    table(0,-.2,.62,.3);book(-.18,.218,-.2,0x2a4a7a,.2);S('box',PAPER,.04,.22,-.2,.22,.003,.16);for(let i=0;i<5;i++)S('box',0x3a2a20,.04,.223,-.26+i*.03,.16,.002,.005);S('cyl',STEEL,.2,.24,-.14,.008,.13,.008,0,.6,H);candle(.24,.218,-.26,.07);chair(0,-.45,0);
    for(const x of[-.3,.3])bench(x,.3,.42);for(const [x,z] of[[-.72,.45],[.72,.45]])crate(x,z,.18);S('box',DARK,.66,.16,-.1,.03,.32,.03);S('cyl',0x8a6a40,.66,.34,-.1,.11,.11,.11);S('cyl',0xc8a878,.66,.34,-.1,.09,.115,.09);lamp(0,.15,.52);break}
  case 'inn_5':{planks(0x5e3c22);walls(0x5a3c3c,.62);
    // the spells teacher's end
    for(const [s,n] of[[1.0,10],[.72,7]]){S('ring',0x8060e0,0,.018,0,s,s,.08,H,0,0);for(let i=0;i<n;i++){const a=i*PI*2/n;Gl('box',0xb090ff,Math.cos(a)*s*.43,.022,Math.sin(a)*s*.43,.05,.003,.012,0,R(0,3),0)}}
    Gl('ball',0x9060ff,0,.5,0,.15,.15,.15);Gl('ring',0xc0a0ff,0,.5,0,.34,.34,.18,H/1.4,0,0);Gl('ring',0x80d0ff,0,.5,0,.28,.28,.18,H/.7,.6,0);S('cyl',IRON,0,.18,0,.05,.36,.05);S('disc',IRON,0,.015,0,.2,.03,.2);S('dome',IRON,0,.42,0,.13,-.08,.13);flames.push([0,TOP+.5,0,0x9060ff]);
    for(const a of[0,2.09,4.19]){candle(Math.cos(a)*.5,.012,Math.sin(a)*.5,.11)}shelves(-.5,.55,3,-.78,bookrow);shelves(.38,.5,2,-.78,(x,y,z,w)=>{for(let u=-w/2+.07;u<w/2;u+=.11)jar(x+u,y,z,pick([0x40a060,0x9040a0,0x4070c0]))});
    table(.55,.4,.34,.22);book(.5,.216,.4,0x3a2a5a,.5);S('ball',0xddd6c0,.66,.26,.38,.085,.08,.08);scroll(-.6,.01,.4);scroll(-.55,.01,.55);mist.push([0,TOP+.3,0,1.1,'#8060c0',.2,4]);break}

  /* --- market --- */
  case 'market':{flags(0x8a8278,0x7a7268);for(let i=0;i<20;i++)S('ball',0x5a544c,R(-.85,.85),.012,R(-.85,.85),.05,.008,.04);
    vendor(-.5,-.04,.62,0xb03030,(x,y,z)=>{for(let i=0;i<8;i++)S('ball',pick([0xc03028,0xd8a040,0x70a040]),x+R(-.11,.11),y+.02,z+R(-.06,.06),.045,.045,.045)});
    vendor(.5,.06,.62,0x2a5a9a,(x,y,z)=>{for(let i=0;i<4;i++)jar(x-.1+i*.065,y,z,pick([0x8ab0c0,0xc0a060]))});
    for(const [x,z] of[[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]]){S('box',0x6a5a48,x,.016,z,.34,.008,.24);for(let i=0;i<4;i++)S('box',DARK,x-.14+i*.095,.022,z,.02,.004,.24)}
    // bronze Yule bell on its post
    S('cyl',DARK,-.14,.34,-.14,.045,.68,.045);S('box',DARK,.02,.68,-.14,.36,.04,.04);S('box',DARK,-.08,.61,-.14,.16,.025,.025,0,0,.75);S('dome',0xb87830,.15,.52,-.14,.17,.19,.17);S('ring',0x9a6020,.15,.525,-.14,.18,.18,.6,H,0,0);S('ring',0x9a6020,.15,.63,-.14,.05,.05,.6);S('ball',0x6a4018,.15,.5,-.14,.045,.045,.045);S('box',0xc02030,.02,.645,-.11,.05,.05,.012);
    barrel(.2,.68,.7);crate(.02,.7,.16);S('box',DARK,.34,.14,-.62,.03,.28,.03);sign(.34,.29,-.61,.15,.07);footprints(18,0,0,.7);snow(10,.45);break}
  case 'mageshop':{flags(0x8a8278,0x7a7268);vendor(0,-.22,1.45,0x8a3a8a,(x,y,z,s)=>{book(x-.24,y,z,0x3a2a6a,.3);S('cyl',0x6a4020,x-.08,y+.02,z,.018,.3,.018,0,0,H);Gl('ball',0x60e0ff,x+.08,y+.035,z,.055,.055,.055);for(let i=0;i<3;i++)bottle(x+.18+i*.06,y,z,pick([0x9040a0,0x4070c0]));scroll(x,y,z+.12,1.3);S('cone',STEEL,x+.02,y+.01,z-.1,.022,.18,.01,H,0,1.2)});
    for(let i=0;i<4;i++){const c=[0x3a2a7a,0x7a2a3a,0x2a6a4a,0x8a6a20][i],x=-.3+i*.2;S('cone',c,x,.45,-.5,.15,.34,.07);S('ball',0x1a1420,x,.63,-.5,.07,.07,.06);S('box',GOLD,x,.34,-.462,.11,.015,.006)}S('box',DARK,0,.68,-.5,.9,.025,.025);
    for(const x of[-.66,.66]){S('cyl',DARK,x,.2,.1,.025,.4,.025);S('cone',0x3a2a7a,x,.48,.1,.17,.24,.17);S('disc',0x3a2a7a,x,.37,.1,.24,.012,.24)}sign(0,.9,-.25,.34,.1,PALE,true);crate(-.56,.45,.19);S('cyl',0x6a4a28,.55,.08,.5,.17,.16,.17);for(let i=0;i<5;i++){const x=.55+R(-.04,.04),z=.5+R(-.04,.04);S('cyl',0x6a4020,x,.27,z,.014,.3,.014,R(-.2,.2),0,R(-.2,.2));Gl('ball',pick([0x60e0ff,0xff70d0]),x,.43,z,.028,.028,.028)}break}
  case 'side_alley':{flags(0x6e6660,0x5e5750);for(let i=0;i<34;i++)S('box',pick([0x6a5a38,0x55604a,0x8a8070,0x4a3a2a]),R(-.85,.85),.02,R(-.85,.85),R(.02,.07),.008,R(.02,.06),0,R(0,3),0);
    for(const x of[-.36,.36])for(const z of[-.48,-.16])S('cyl',0x5a4430,x,.24+(x<0?0:.02),z,.03,.48+(x<0?0:.04),.03,0,0,x*.12);S('box',0x6a5a40,0,.2,-.32,.82,.04,.34,0,0,.03);S('box',0x5a5a50,-.1,.52,-.32,.56,.02,.44,.1,0,.08);S('box',0x6a6050,.24,.48,-.3,.36,.018,.4,.1,0,-.22);S('box',0x4a3a28,.05,.53,-.3,.18,.022,.2,.1,.3,0);
    for(let i=0;i<22;i++){const x=R(-.36,.36),z=R(-.44,-.2),c=pick([0x8a90a0,0x7a5430,0x9a6a40,IRON,0x6a7a8a]);pick([()=>jar(x,.22,z,c),()=>S('box',c,x,.24,z,R(.04,.1),R(.02,.06),R(.03,.07),0,R(0,3),0),()=>S('ball',c,x,.245,z,.055,.055,.055),()=>S('cyl',c,x,.235,z,.014,.17,.014,H,0,R(0,3)),()=>S('ring',c,x,.23,z,.07,.07,.7,H,0,0)])()}
    barrel(-.66,.12,1,true);barrel(-.55,.5,.85,true);barrel(.68,-.1,.9);for(let i=0;i<14;i++)S('ball',pick([0x6a8a30,0xa07020,0x8a3a2a,0xc8c090]),-.6+R(-.22,.24),.028,.33+R(-.2,.34),.06,.04,.055);crate(.58,.42,.2);S('box',0x8a6a40,.62,.215,.42,.12,.03,.14,0,.4,.2);sack(.72,.66,0x8a7a5a);sign(.0,.36,-.14,.2,.08,0x8a7050,true);break}
  case 'heal_shop':{flags(0x8a8278,0x7a7268);vendor(0,-.18,1.45,0x3a8a4a,(x,y,z)=>{for(let i=0;i<5;i++)jar(x-.28+i*.075,y,z-.09,pick([0x8a9a60,0xc0a060,0x8a4a3a]));for(let i=0;i<14;i++){const u=x+R(-.28,.28),v=z+R(0,.14);i%3?S('ring',pick([GOLD,STEEL]),u,y+.008,v,.045,.045,.5,H,0,0):Gl('ball',pick([0x60e0a0,0x70b0ff,0xff7080]),u,y+.014,v,.025,.025,.025)}S('dome',0x8a8a90,x+.24,y,z-.07,.1,.08,.1);S('cyl',0xb0a890,x+.26,y+.07,z-.07,.018,.1,.018,0,0,-.5)});
    for(let i=0;i<9;i++){const x=-.3+i*.075;S('cyl',0x8a7a50,x,.66,.07,.004,.09,.004);S('cone',pick([0x4a8a3a,0x8a9a50,0xa08050,0x7a5a8a]),x,.57,.07,.05,.12,.05,PI,0,0)}
    // small bells
    for(let i=0;i<6;i++){const x=-.28+i*.11;S('cyl',0x8a7a50,x,.71,.12,.003,.07+ (i%2)*.03,.003);S('cone',GOLD,x,.66-(i%2)*.03,.12,.04,.045,.04);S('ball',0x8a6a20,x,.632-(i%2)*.03,.12,.012,.012,.012)}S('box',DARK,0,.755,.1,.68,.022,.022);
    for(const x of[-.66,.66]){S('cyl',0x8a5a3a,x,.07,.3,.16,.14,.16);for(let i=0;i<9;i++)S('cone',0x4a9a4a,x+R(-.05,.05),.2,.3+R(-.05,.05),.035,.14,.035,R(-.5,.5),0,R(-.5,.5))}
    S('cyl',0x6a5a4a,.6,.05,-.6,.14,.1,.14);fire(.6,.1,-.6,.35);for(let i=0;i<4;i++)S('ball',0xc8c8d0,.6+R(-.03,.03),.28+i*.09,-.6,.05+i*.015,.05,.05+i*.015);S('box',DARK,-.6,.13,-.55,.03,.26,.03);sign(-.6,.29,-.54,.18,.11);break}
  case 'field_shop':{flags(0x8a8278,0x7a7268);vendor(0,-.22,1.45,0x3a6a8a,(x,y,z)=>{for(let i=0;i<3;i++){S('cyl',IRON,x-.24+i*.09,y+.045,z,.05,.07,.05);Gl('ball',0xffd070,x-.24+i*.09,y+.045,z+.026,.028,.035,.008);S('cone',IRON,x-.24+i*.09,y+.095,z,.06,.03,.06)}S('ring',0xb89860,x+.08,y+.012,z,.13,.13,1.6,H,0,0);S('ring',0xb89860,x+.08,y+.03,z,.11,.11,1.4,H,0,0);jar(x+.24,y,z,0x8a4a3a);S('cyl',0x8a6a40,x+.02,y+.02,z+.13,.035,.2,.035,0,0,H)});
    // tent, bedrolls, packs, shovel and pick
    S('cone',0x8a8a58,-.58,.16,.35,.5,.32,.44,0,PI/4,0);S('box',0x2a2a18,-.58,.08,.535,.1,.16,.006);S('cyl',DARK,-.58,.35,.35,.012,.08,.012);
    for(let i=0;i<3;i++){S('cyl',[0x8a3a2a,0x3a6a4a,0x3a4a7a][i],.55,.06+(i===2?.09:0),.28+(i===2?.07:i*.14),.11,.28,.11,0,0,H);for(const e of[-.08,.08])S('ring',DARK,.55+e,.06+(i===2?.09:0),.28+(i===2?.07:i*.14),.113,.113,.3,0,H,0)}
    for(const x of[.2,.0]){S('box',0x7a6a3a,x,.11,.55,.15,.2,.11);S('box',0x6a5a30,x,.21,.56,.16,.05,.13);S('box',DARK,x,.1,.61,.03,.17,.008)}
    S('cyl',DARK,.68,.24,-.45,.022,.48,.022,0,0,.18);S('box',STEEL,.725,.035,-.45,.09,.1,.02);S('cyl',DARK,-.68,.24,-.45,.022,.48,.022,0,0,-.18);S('arch',IRON,-.64,.47,-.45,.2,.1,.7,0,0,.18);fire(.3,.01,.72,.45);sign(0,.9,-.25,.3,.09,PALE,true);break}
  case 'tobacco_shop':{flags(0x8a8278,0x7a7268);
    for(const x of[-.56,.56])for(const z of[-.56,.3])S('box',DARK,x,.34,z,.05,.68,.05);S('box',0x6a4020,0,.69,-.13,1.2,.03,.96);for(let i=0;i<8;i++){S('cone',i%2?PAPER:0x6a2a2a,-.525+i*.15,.64,.355,.15,.08,.014,PI,0,0)}
    S('box',0x5a3418,0,.3,-.58,1.12,.6,.04);for(const y of[.34,.48]){S('box',WOOD,0,y,-.53,1.04,.02,.09);for(let i=0;i<9;i++)jar(-.46+i*.115,y+.01,-.53,pick([0x6a3a20,0x8a6a30,0x4a5a3a,0x7a2a2a]))}
    table(0,-.15,.9,.34,.22);for(let i=0;i<5;i++){const x=-.36+i*.08;S('cyl',0x7a5a30,x,.245,-.22,.016,.13,.016,H,0,0);S('ring',GOLD,x,.245,-.2,.018,.018,.4)}for(let i=0;i<3;i++){const x=.08+i*.11;S('box',0x6a3418,x,.262,-.2,.09,.045,.12);S('box',GOLD,x,.286,-.2,.05,.003,.04)}
    for(let i=0;i<5;i++){const x=-.3+i*.14,z=-.06;S('cyl',0x5a3418,x,.255,z,.045,.04,.045);S('cyl',0x3a2414,x+.055,.245,z,.014,.09,.014,0,0,H+.25)}for(let i=0;i<6;i++)S('ball',0x8a6030,.3+R(-.05,.05),.245,-.08+R(-.04,.04),.05,.025,.04);
    for(let i=0;i<6;i++)S('cone',0x8a6a30,-.4+i*.16,.59,-.2,.07,.13,.02,PI,0,0);S('box',DARK,.34,.3,.0,.012,.12,.012);sign(.34,.35,.01,.15,.08);barrel(-.66,.55,.75);crate(.66,.55,.18);stool(.2,.3,DARK);for(let i=0;i<5;i++)S('ball',0xd0d0d4,.02+R(-.08,.08),.4+i*.06,.05+R(-.05,.05),.05+i*.012,.035,.05+i*.012);break}

  /* --- river --- */
  case 'bridge':{water();reeds(-.66,-.62);reeds(.68,.62);reeds(-.7,.5,5);
    for(const z of[-.58,0,.58]){for(const x of[-.3,.3]){S('box',0x5a3a24,x,.05,z,.2,.09,.34);S('cone',0x5a3a24,x,.05,z-.21,.2,.09,.09,-H,0,0);S('cone',0x5a3a24,x,.05,z+.21,.2,.09,.09,H,0,0);S('box',0x2a1a10,x,.097,z,.14,.006,.3)}}
    for(let i=0;i<15;i++){const z=-.86+i*.123;S('box',i%2?0x9a7044:0x86602e,0,.125,z,.72,.035,.11);for(const x of[-.3,.3])S('ball',IRON,x,.147,z,.018,.012,.018)}
    for(const x of[-.34,.34]){for(let z=-.82;z<.85;z+=.27){S('cyl',0x4a3020,x,.22,z,.035,.19,.035);S('ball',SNOW,x,.32,z,.04,.022,.04)}for(let z=-.685;z<.75;z+=.27)for(let k=0;k<5;k++)S('ball',0xc8b080,x,.29-Math.sin(k/4*PI)*.045,z-.1+k*.05,.022,.022,.03)}
    for(const x of[.5,.66,.82])S('box',0x86602e,x,.11,0,.13,.03,.4);S('ball',0x6a5a40,.88,.05,0,.2,.12,.5);for(const x of[-.34,.34]){S('cyl',DARK,x,.3,-.8,.04,.34,.04);Gl('ball',0xffd070,x,.5,-.8,.06,.07,.06);S('cone',IRON,x,.56,-.8,.09,.05,.09);flames.push([x,TOP+.5,-.8,0xffc050])}break}
  case 'river':{water(0x255c84);for(const x of[-.8,.8])for(let z=-.7;z<.8;z+=.5){S('ball',0x4a6a3a,x,.02,z,.24,.1,.44);if(z<.3)tree(x,z,.42);else reeds(x*.9,z)}
    // village seen beyond the boat bridge
    for(let i=0;i<9;i++)S('box',0x86602e,-.6+i*.15,.09,-.42,.14,.03,.13);for(const x of[-.5,0,.5]){S('box',0x5a3a24,x,.04,-.42,.16,.08,.24)}for(const x of[-.6,-.3,0,.3,.6])S('cyl',0x4a3020,x,.14,-.48,.022,.1,.022);
    S('ball',0x5a7a44,0,0,-.78,1.3,.12,.3);house(-.42,-.76,.42,0xc8b490,0x8a3a2a);house(-.12,-.8,.36,0xa88a68,0x6a5a3a);house(.42,-.76,.46,0xc0a888,0x5a3a5a);S('box',0x9a949a,.14,.16,-.8,.14,.24,.12);S('cone',0x5a4a48,.14,.34,-.8,.2,.14,.18);
    for(let i=0;i<14;i++)S('box',pick([0x6a5a38,0x8a8070]),.66+R(-.12,.12),.06+R(0,.08),-.66+R(-.08,.08),.07,.04,.06,R(0,3),R(0,3),0);
    S('ball',0x6a4424,-.1,.05,.32,.26,.11,.54);S('box',0x3a2414,-.1,.1,.32,.17,.012,.38);for(const z of[.2,.42])S('box',PALE,-.1,.12,z,.22,.018,.05);for(const e of[-1,1])S('cyl',DARK,-.1+e*.2,.11,.32,.016,.34,.016,0,0,e*1.25);break}
  case 'dump':{earth(0x5a5236);walls(0x76705e,.3,'stone');
    const junk=()=>{const x=R(-.5,.55),z=R(-.6,.35),h=.02+Math.max(0,.3-Math.hypot(x,z+.15)*.42);return [x,R(.015,h),z]};
    for(let i=0;i<70;i++){const [x,y,z]=junk();S(pick(['box','box','ball','cyl']),pick([0x6a5a38,0x55604a,0x8a8070,0x7a4a30,0x4a4a52,0x9a8a60]),x,y,z,R(.04,.16),R(.025,.09),R(.04,.14),R(0,3),R(0,3),0)}
    for(let i=0;i<6;i++){const [x,y,z]=junk();bottle(x,y+.03,z,pick([0x3a7a40,0x8a5a20]))}barrel(-.6,-.55,.85,true);S('ring',0x6a4a28,.45,.12,-.3,.26,.26,.8,.7,.3,0);for(let i=0;i<6;i++)S('box',0x6a4a28,.45,.12,-.3,.24,.012,.012,.7,.3,i*PI/6);S('box',0x8a6238,-.35,.24,.1,.04,.32,.04,0,0,.9);S('cyl',0x55555e,.1,.34,-.2,.16,.11,.16,.5,0,.4);
    // Beastly Fido
    S('ball',0x8a6a44,.3,.14,.5,.3,.17,.16);for(const x of[.21,.39])for(const z of[.45,.55])S('cyl',0x7a5a38,x,.05,z,.04,.11,.04);S('ball',0x8a6a44,.45,.21,.5,.14,.13,.13);S('box',0x7a5a38,.53,.19,.5,.08,.05,.07);S('ball',0x1a1210,.575,.2,.5,.025,.025,.025);for(const z of[.45,.55])S('cone',0x6a4a2c,.43,.29,z,.04,.08,.025);S('cone',0x8a6a44,.13,.2,.5,.04,.16,.04,0,0,.8);bone(.52,.68);bone(-.1,.6);
    W('box',0x2a6288,0,.012,.79,1.82,.016,.22);for(let i=0;i<5;i++)S('arch',0xbfe4f4,-.65+i*.32,.02,.79,.16,.04,.12);fog2('#a0a060');break}

  /* --- Moot Hall --- */
  case 'moot_ent':{planks(0x6a4426);for(const x of[-.34,.34]){S('box',0x6a4020,x,.5,0,.14,1.0,1.8);for(let z=-.75;z<.8;z+=.25){S('box',DARK,x+(x<0?.072:-.072),.5,z,.008,1.0,.02)}for(let i=0;i<12;i++)S('box',0xd8b888,x+(x<0?.077:-.077),R(.15,.75),R(-.7,.7),.003,.008,R(.05,.16),R(-.7,.7),0,0);S('box',DARK,x,1.02,0,.18,.06,1.82)}
    for(const z of[-.7,0,.7])S('box',DARK,0,1.06,z,.8,.06,.07);sign(0,.82,.72,.3,.14,PALE,true);
    S('box',PALE,.262,.42,.1,.012,.18,.24);for(let i=0;i<4;i++)S('box',DARK,.254,.47-i*.035,.1,.003,.012,.18);
    S('cyl',DARK,-.24,.45,-.2,.028,.55,.028,.25,0,0);S('box',0x140c08,-.24,.75,-.13,.035,.05,.035);S('ball',0xddd6c0,-.24,.45,.3,.09,.09,.09);S('box',DARK,-.26,.4,.3,.02,.06,.05);axe(-.2,.2,-.55,.2);lamp(0,0,.66,1.04);rug(0,.1,.4,.9,0x5a3a2a,0x8a6a40);break}
  case 'moot_sou':{hall();for(const x of[-.44,.44]){longTable(x,-.25,.5,H);}longTable(0,.42,.6);
    for(const [x,z] of[[-.62,-.62],[.62,-.62],[-.62,.6],[.62,.6]])pillar(x,z);plaque(.62,.36,.648);lamp(-.25,-.6,.54);lamp(.25,.0,.54);lamp(-.4,.3,.54);
    vendor(-.0,-.66,.55,0x8a6a30,(x,y,z)=>{for(let i=0;i<4;i++)mug(x-.1+i*.07,y,z)});Gl('box',0xff8030,0,.02,-.86,.4,.004,.1);break}
  case 'moot_cen':{planks(0x7a5030);walls(WOOD,.6);
    // circular stage, brick retaining wall and the great fire
    S('disc',0x9a7048,0,.03,0,1.2,.04,1.2);for(let i=0;i<24;i++){const a=i*PI/12;S('box',0x6a4424,Math.cos(a)*.47,.052,Math.sin(a)*.47,.24,.004,.01,0,-a,0)}S('ring',DARK,0,.052,0,1.18,1.18,.2,H,0,0);
    for(let j=0;j<3;j++)for(let i=0;i<14;i++){const a=i*PI/7+(j%2)*.22;S('box',(i+j)%3?0x9a4a34:0x82402c,Math.cos(a)*.27,.07+j*.045,Math.sin(a)*.27,.075,.042,.115,0,-a,0)}
    S('disc',0x140806,0,.056,0,.5,.008,.5);for(let i=0;i<16;i++)Gl('ball',pick([0xff4010,0xff8020]),R(-.14,.14),.07,R(-.14,.14),.05,.03,.05);fire(0,.07,0,1.9);fire(.09,.07,-.07,1.2);fire(-.08,.07,.08,1.2);
    S('cone',0x5a5a66,0,.84,0,.42,.16,.42,PI,0,0);S('ring',GOLD,0,.93,0,.42,.42,.5,H,0,0);S('cyl',0x5a5a66,0,1.02,0,.1,.18,.1);for(let i=0;i<3;i++)S('ball',0x9a9aa0,R(-.04,.04),1.15+i*.08,R(-.04,.04),.08+i*.03,.05,.08+i*.03);
    for(let i=0;i<6;i++){const a=i*PI/3+H;pillar(Math.cos(a)*.66,Math.sin(a)*.66,.72)}
    // harp with its plaque, a sign, the golden bucket and mistletoe
    const hx=-.66,hz=.16;S('cyl',GOLD,hx-.07,.24,hz,.022,.3,.022);S('box',GOLD,hx+.02,.385,hz,.19,.025,.022,0,0,-.18);S('box',GOLD,hx+.03,.22,hz,.022,.36,.022,0,0,-.55);for(let i=0;i<6;i++)S('cyl',PAPER,hx-.05+i*.025,.29+i*.008,hz,.003,.2-i*.026,.003);plaque(-.57,.46,-.32,H/3);sign(.6,.34,-.26,.14,.09);
    S('cyl',GOLD,.6,.3,.33,.14,.14,.14);S('ring',GOLD,.6,.38,.33,.14,.14,.5);S('cyl',DARK,.6,.46,.33,.008,.1,.008);
    for(let i=0;i<8;i++)S('ball',0x3a8040,.34+R(-.06,.06),.7+R(-.03,.02),.6,.045,.022,.04);for(let i=0;i<5;i++)Gl('ball',0xf4f8f0,.34+R(-.05,.05),.675,.6,.02,.02,.02);flames.push([0,TOP+.4,0,0xff7020]);break}
  case 'moot_soea':{hall();for(const [x,z,a] of[[-.3,-.3,.5],[.36,-.05,-.9],[-.12,.44,1.9],[.4,.52,.2]]){longTable(x,z,.34,a)}chair(.5,-.5,2.4);S('box',WOOD,-.6,.06,.3,.13,.025,.13,H/1.1,.4,0);
    pillar(-.6,-.55);pillar(.55,.25);plaque(.55,.38,.3);lamp(-.3,-.55,.54);lamp(.3,.1,.54);S('box',DARK,0,.71,.45,1.76,.06,.07);for(let i=0;i<10;i++)S('box',0x1a100a,R(-.7,.7),.743,.45,.07,.004,.05);break}
  case 'moot_noea':{hall();for(const [s,n] of[[.55,3],[.88,4]])for(let i=0;i<n;i++){const a=PI+H*(i+.5)/n;longTable(.42+Math.cos(a)*s,.42+Math.sin(a)*s,s*H/n*.82,-a-H)}
    for(const [x,z] of[[-.62,-.6],[.1,-.62],[-.62,.1],[.62,.62]])pillar(x,z);axe(.1,.42,-.565,.6);plaque(.1,.2,-.57);
    for(let i=0;i<26;i++)Gl('ball',i%2?0xffd890:0xc8d8ff,.62+R(-.28,.14),R(.04,.56),-.62+R(-.14,.28),.012,.012,.012);for(let i=0;i<30;i++)S('box',0xb8bcc8,R(.3,.82),.0145,R(-.82,-.3),.012,.002,.012,0,R(0,3),0);
    lamp(-.25,-.3,.54);lamp(.35,.2,.54);break}
  case 'moot_nor':{hall();
    // staircase up, lamps and the lit display case
    for(let i=0;i<9;i++)S('box',i%2?0x8a5a30:0x7a4c26,-.62+i*.0,.04+i*.08,.22-i*.11,.34,.075,.12);for(const x of[-.44]){S('box',DARK,x,.5,-.22,.028,.028,1.14,.63,0,0);for(let i=0;i<5;i++)S('cyl',DARK,x,.14+i*.155,.2-i*.21,.018,.2,.018)}lamp(-.62,-.45,.82,1.04);lamp(-.4,.25,.36);
    S('box',0x4a2c14,.56,.12,-.6,.42,.24,.22);S('box',0xbfe0ff,.56,.245,-.6,.4,.006,.2);Gl('box',0xfff4d0,.56,.25,-.6,.36,.004,.16);for(const x of[.36,.76])for(const z of[-.7,-.5])S('box',GOLD,x,.34,z,.012,.2,.012);S('box',GOLD,.56,.44,-.6,.42,.012,.22);coins(.46,.26,-.6,5,.03);S('ball',0x80e0ff,.6,.285,-.6,.05,.05,.05);sword(.68,.268,-.6,H);
    for(const [x,z] of[[.0,-.2],[.46,.14],[.1,.45],[-.3,.56]]){round(x,z,.22,.18);chair(x+.17,z,-H);mug(x-.03,.196,z)}lamp(.25,-.3,.54);Gl('box',0xff8030,0,.02,.86,.4,.004,.1);break}
  case 'moot_nowe':{planks(0x9a5030);walls(0x9a5a34,.66);beams(.72);for(const [x,z,a] of[[-.3,-.1,.6],[.2,-.42,-.3],[-.15,.45,-.7],[.45,.2,1.2]])longTable(x,z,.36,a);
    pillar(-.62,-.55);pillar(.3,-.62);pillar(-.62,.35);pillar(.62,.62);S('cyl',0x6a4a28,-.555,.4,.35,.028,.62,.028,.0,0,.1);S('ball',0x60e0a0,-.53,.72,.35,.055,.055,.055);plaque(-.56,.2,.4,0);
    for(let i=0;i<5;i++)S('box',0x3a2014,R(-.3,.5),.0135,R(.1,.7),R(.2,.5),.002,.03,0,-.7,0);Gl('box',0xff7020,.6,.018,.6,.3,.004,.3);flames.push([.6,TOP+.2,.6,0xff6020]);lamp(0,0,.54);break}
  case 'moot_sowe':{planks(0x8a5c34);walls(WOOD,.62);for(let i=0;i<230;i++)S('box',pick([0xd8b878,0xc8a060,0xe8cc90]),R(-.72,.72),.015,R(-.72,.72),.018,.003,.012,0,R(0,3),0);
    for(let i=0;i<10;i++){const a=i*PI/5;barrel(Math.cos(a)*.52,Math.sin(a)*.52,.55)}footprints(26,0,0,.34);bench(-.68,0,.42,H);bench(.68,0,.42,H);
    pillar(-.66,-.66);pillar(.66,-.66);pillar(.66,.66);S('box',0x2a1a10,.66,.37,-.608,.035,.1,.022);S('box',GOLD,.66,.43,-.6,.09,.018,.022);S('box',STEEL,.66,.465,-.6,.028,.05,.01,0,0,0);S('cone',STEEL,.668,.5,-.6,.022,.025,.01,0,0,-.5);plaque(.66,.24,-.61);lamp(0,0,.6);break}
  case 'moot_food':{planks(0x6a5030);walls(0x9a8a58,.6);for(let i=0;i<36;i++){const x=R(-.8,.8);S('ball',pick([0x6a5a30,0x8a7a38,0x4a3a20]),x,R(.08,.5),-.842,R(.03,.11),R(.02,.08),.004)}
    const y=counter(-.1,1.1,0x2a2018);S('box',0x161008,0,y+.004,-.1,1.16,.008,.2);for(let i=0;i<8;i++)S('ball',0x8a7a30,R(-.5,.5),y+.009,-.1+R(-.07,.07),R(.03,.08),.004,R(.02,.05));S('dome',0x9a5a30,-.3,y+.01,-.1,.11,.09,.1);S('dome',0xc8903a,-.14,y+.01,-.1,.11,.08,.1);
    S('box',IRON,.25,.18,-.62,.55,.3,.28);Gl('box',0xff5010,.25,.3,-.62,.5,.01,.24);for(let x=.02;x<.5;x+=.055)S('box',0x2a2a30,x,.34,-.62,.014,.012,.28);for(let i=0;i<4;i++)S('cyl',pick([0x8a4a30,0x6a3a20]),.1+i*.1,.362,-.62+R(-.05,.05),.035,.13,.035,H,0,R(-.3,.3));fire(.25,.3,-.64,.5);
    // notched cleaver by the grill
    S('box',STEEL,-.3,.42,-.82,.19,.13,.012);S('box',0x9a8a58,-.36,.358,-.813,.025,.025,.012,0,0,.78);S('box',0x9a8a58,-.26,.358,-.813,.018,.018,.012,0,0,.78);S('box',DARK,-.15,.45,-.82,.13,.035,.02);S('ball',0xddd6c0,-.3,.49,-.81,.018,.018,.012);
    torch(-.82,.34,-.2);torch(.82,.34,-.2);barrel(-.68,.4,.8);sack(.66,.46);mist.push([0,TOP+.42,-.5,1.1,'#d0b060',.22,5]);break}
  case 'moot_bar':{planks(0x6a4426);walls(WOOD,.66);
    // bottles reflected in the polished metal mirror
    S('box',DARK,0,.42,-.838,1.34,.42,.012);S('box',0xd0d8e4,0,.42,-.828,1.28,.36,.008);for(let i=0;i<5;i++)Gl('box',0xf0f8ff,-.5+i*.26,.42,-.822,.02,.34,.002,0,0,-.35);
    for(const [y,h] of[[.22,0],[.4,0]]){S('box',0x6a3e1c,0,y,-.76,1.34,.022,.12);for(let x=-.6;x<.65;x+=.085){bottle(x,y+.011,-.76,pick([0x3a7a40,0x8a3a2a,0x3a4a8a,0x9a7020,0x5a2a6a]));S('cyl',0x6a7080,x,y+.06,-.815,.03,.09,.03)}}
    const y=counter(-.3,1.15,0x4a2c14);S('box',0xb8905c,0,y+.004,-.3,1.22,.008,.22);for(let i=0;i<3;i++)Gl('box',0xfff8e0,-.4+i*.4,y+.009,-.3,.14,.001,.012,0,.5,0);
    // broken ball and chain with a brass plaque
    S('ball',0x2a2a32,.62,.54,-.79,.11,.11,.08);for(let k=0;k<4;k++)S('ring',0x6a6a72,.54-k*.04,.55+k*.022,-.79,.045,.045,.6,0,0,k%2?H:0);S('ring',0x6a6a72,.36,.62,-.79,.045,.045,.6,0,0,1);plaque(.55,.43,-.79);lamp(-.5,.1,.54);lamp(.5,.1,.54);break}
  case 'moot_weap':{planks(0x6e5036);walls(0x6a5a50,.62);
    // counter filmed with rock and metal dust, with its sign
    const y=counter(-.32,1.1,0x5a3a20);S('box',0x8a8880,0,y+.003,-.32,1.16,.006,.22);for(let i=0;i<60;i++)S('box',pick([0xc8ccd4,0x6a665e,0x9a948a]),R(-.55,.55),y+.008,-.32+R(-.1,.1),.012,.004,.012,0,R(0,3),0);sign(.3,y+.075,-.28,.18,.11,PAPER);sword(-.2,y+.02,-.33,H);
    for(let i=0;i<4;i++)sword(-.55+i*.14,.5,-.815,0);axe(.2,.48,-.81,.3);axe(.4,.48,-.81,-.3);shield(.62,.45,-.81,0x5a5a6a);
    // grindstone with tools strewn around it
    for(const e of[-.08,.08]){S('box',DARK,-.4+e,.1,.2,.025,.2,.2)}S('disc',0x9a968c,-.4,.2,.2,.28,.08,.28,0,0,H);S('cyl',IRON,-.4,.2,.2,.025,.22,.025,0,0,H);S('box',IRON,-.27,.2,.2,.015,.1,.015);
    for(let i=0;i<9;i++){const x=-.4+R(-.34,.42),z=.3+R(-.2,.4),a=R(0,6.3);S('cyl',DARK,x,.022,z,.022,.13,.022,H,0,a);S('box',STEEL,x-Math.sin(a)*.08,.025,z+Math.cos(a)*.08,.07,.028,.035,0,-a,0)}
    for(let i=0;i<30;i++)S('box',0xb8bcc8,-.4+R(-.3,.3),.0145,.2+R(-.3,.3),.01,.002,.01,0,R(0,3),0);
    // work bench with jars of oil
    table(.55,.2,.3,.58,.22);for(let i=0;i<5;i++)jar(.52+(i%2)*.09,.238,-.02+i*.11,[0xd8a030,0x8a6a20,0x5a4a18,0xc08028,0xa87820][i]);S('box',0xb0a890,.55,.243,.47,.14,.012,.08,0,.4,0);
    lamp(-.1,.05,.54);barrel(.66,.66,.7);break}
  case 'moot_vote':{planks(0x8a6238);walls(0x9a7a54,.6);const y=counter(-.3,1.3);
    for(let i=0;i<4;i++){const x=-.48+i*.32;S('box',0x8a6a40,x,y+.09,-.3,.2,.18,.18);S('box',0x140c08,x,y+.182,-.3,.1,.006,.02);S('box',PAPER,x,y+.2,-.3,.06,.06,.004,0,0,R(-.4,.4));sign(x,y+.08,-.2,.14,.08,[0xf0e6c8,0xd8e8f0,0xf0d8d0,0xe0f0d0][i]);
      for(let k=0;k<6;k++)S('ring',0x8a90a0,x+.06,y+.05-k*.04,-.19+k*.004,.03,.03,.5,0,k%2?H:0,0);S('ball',GOLD,x+.06,y-.2,-.165,.03,.035,.02)}
    for(const [x,z] of[[-.62,-.66],[-.3,-.68],[.55,-.66]]){crate(x,z,.19);papers(x,.2,z,8,.05)}papers(.3,.014,.3,14,.3);table(-.55,.35,.3,.2);S('cyl',0x22222a,-.55,.24,.35,.035,.04,.035);S('cyl',PAPER,-.55,.3,.35,.006,.11,.006,0,0,.4);lamp(0,0,.54);break}
  case 'moot_bet':{planks(0x6a4828);walls(WOOD,.66);S('box',0x6a4020,0,.45,-.6,1.7,.9,.08);S('box',DARK,0,.91,-.6,1.74,.05,.11);
    for(const x of[-.55,0,.55]){S('box',0x140c08,x,.45,-.553,.32,.28,.01);Gl('box',0xffc860,x,.45,-.546,.26,.22,.004);for(let i=0;i<6;i++)S('cyl',0xb0b4c0,x-.125+i*.05,.45,-.535,.013,.28,.013);S('box',PALE,x,.29,-.52,.34,.03,.1);coins(x,.31,-.51,5,.05);S('box',PAPER,x+.08,.309,-.5,.06,.003,.045,0,.5,0)}
    sign(-.28,.74,-.55,.4,.18,0xf4e8c0);S('box',0x2a3a30,.36,.74,-.552,.42,.22,.012);for(let i=0;i<4;i++){for(let k=0;k<3;k++)S('box',0xf0f8f0,.21+k*.13,.81-i*.045,-.544,R(.05,.1),.01,.002)}
    for(let i=0;i<24;i++)S('box',pick([PAPER,0xf0d0c8]),R(-.7,.7),.015,R(-.35,.7),.04,.002,.025,0,R(0,3),0);bench(-.4,.4,.4);for(const x of[-.2,.2]){S('cyl',GOLD,x,.12,.05,.02,.24,.02);S('ball',GOLD,x,.25,.05,.038,.038,.038)}S('box',0x8a2a2a,0,.22,.05,.4,.016,.016);lamp(.5,.2,.54);break}
  case 'moot_sta1':{planks(0x7a4e2a);walls(0x6a5a3c,.66);
    S('box',DARK,0,.42,-.838,1.2,.4,.012);S('box',0xdce4ee,0,.42,-.828,1.14,.34,.008);S('box',0x6a3e1c,0,.27,-.76,1.2,.022,.12);for(let x=-.5;x<.55;x+=.09)bottle(x,.281,-.76,pick([0x3a1a2a,0x6a3a10,0x2a3a1a,0x8a5a20]));
    for(const x of[-.56,-.34,.34,.56]){S('box',GOLD,x,.57,-.83,.17,.2,.012);S('box',pick([0x3a4a6a,0x5a2a2a,0x2a4a3a]),x,.57,-.82,.135,.165,.006);S('ball',0xd8b090,x,.595,-.815,.05,.065,.01);S('taper',0x22222a,x,.53,-.815,.09,.06,.008)}
    const y=counter(-.28,1.0,0x4a2c14);S('box',0xc89860,0,y+.004,-.28,1.08,.008,.23);for(let i=0;i<3;i++)Gl('box',0xfff8e0,-.3+i*.3,y+.009,-.28,.13,.001,.012,0,.5,0);
    for(const x of[-.42,.42]){S('cyl',STEEL,x,y+.08,-.3,.018,.16,.018);S('disc',STEEL,x,y+.008,-.3,.09,.016,.09);S('box',STEEL,x,y+.15,-.3,.14,.012,.012);for(const e of[-.07,0,.07])candle(x+e,y+.15,-.3,.05)}
    for(const x of[-.32,0,.32])stool(x,-.02,0x1a1418);
    // the living staff and wispy plants
    S('cyl',0x6a4a28,.72,.34,-.5,.03,.68,.03);for(let i=0;i<22;i++){const a=i*.9,yy=.06+i*.029;S('ball',i%3?0x4a9a4a:0x70b050,.72+Math.cos(a)*.035,yy,-.5+Math.sin(a)*.035,.045,.02,.03,0,-a,0)}
    for(const [x,z] of[[-.68,.35],[.66,.4],[-.3,.66]]){S('cyl',0x8a4a3a,x,.07,z,.15,.14,.15);for(let i=0;i<16;i++){const a=i*.8;S('cone',0x7ac070,x+Math.cos(a)*.08,.22,z+Math.sin(a)*.08,.016,.28,.016,Math.sin(a)*.8,0,-Math.cos(a)*.8)}}sign(.0,.6,-.82,.18,.1);break}
  case 'moot_sta2':{planks(0x6e5236);walls(0x8a7458,.58);for(const x of[-.55,.55])for(const z of[-.62,-.22])S('box',0x8a7458,x,.32,z,.05,.64,.05);S('box',0x7a6448,0,.65,-.42,1.2,.03,.5);
    const y=counter(-.28,1.0,0x7a6448);S('box',0xb0a894,0,y+.003,-.28,1.06,.006,.22);sign(.1,y+.075,-.28,.3,.13,PAPER);for(let i=0;i<5;i++)S('box',0x8a8272,-.3+R(-.1,.1),y+.008,-.28+R(-.05,.05),R(.06,.12),.001,.008,0,R(0,3),0);
    web(-.5,.54,-.6);web(.5,.56,-.6);web(-.72,.45,-.82);for(let j=0;j<2;j++)S('box',0x6a5438,0,.18+j*.18,-.8,.9,.02,.1);dustballs(14);crate(.64,.42,.19);S('cyl',0x6a4a28,-.66,.2,.4,.022,.4,.022,0,0,.2);S('cone',0xc8b070,-.62,.04,.4,.09,.1,.09,PI,0,0);break}

  /* --- upstairs --- */
  case 'moot_uha1':{attic();for(let i=0;i<6;i++){}
    // stairwell down to the hall
    S('box',0x100a06,.38,.016,.38,.5,.004,.5);for(let i=0;i<5;i++){const v=1-i*.17;S('box',((0x8a*v|0)<<16)|((0x5a*v|0)<<8)|(0x30*v|0),.38,.04-i*.006,.18+i*.1,.46,.05-i*.009,.09)}for(const x of[.1,.66]){S('box',DARK,x,.14,.12,.035,.28,.035);S('box',DARK,x,.14,.66,.035,.28,.035);S('box',WOOD,x,.27,.39,.035,.03,.6)}S('box',WOOD,.38,.27,.12,.58,.03,.035);
    Gl('box',0xffb050,.38,.022,.38,.2,.002,.2);lamp(-.3,-.3,.5,.8);rug(0,-.45,.34,.6,0x6a3a2a,0xc8a860);break}
  case 'moot_uha2':{attic();rug(0,0,.36,1.6,0x5a2a2a,0x8a6a40);for(const x of[-.62,.62])for(const z of[-.4,.4]){S('box',0x8a6a48,x*1.2,.28,z,.05,.5,.05)}Gl('box',0xff9040,0,.03,.8,.32,.004,.14);flames.push([0,TOP+.14,.8,0xff8030]);mist.push([0,TOP+.3,.3,1,'#403020',.2,6]);lamp(.0,-.5,.46,.78);break}
  case 'moot_uha3':{attic();for(let i=0;i<10;i++){const a=i*PI/5;S('box',DARK,Math.cos(a)*.42,.82,Math.sin(a)*.42,.86,.022,.028,0,-a,-.34)}S('ball',DARK,0,.97,0,.09,.07,.09);
    // the painted door to the southeast
    S('box',0x7a4a28,.66,.25,.66,.36,.5,.05,0,H/2,0);S('box',0x4a6a9a,.64,.3,.636,.2,.2,.006,0,-PI*.75,0);S('ball',0xffd060,.615,.35,.625,.05,.05,.012);S('cone',0x3a6a3a,.66,.26,.61,.09,.09,.012,0,-PI*.75,0);S('ball',GOLD,.53,.24,.73,.03,.03,.03);
    lamp(-.3,-.3,.5,.82);rug(-.05,.05,.4,.9,0x5a2a2a,0x8a6a40);for(let i=0;i<4;i++)S('box',0x8a5a30,.82-i*.08,.03-i*.006,0,.075,.04-i*.008,.42);break}
  case 'moot_uha4':{attic();lamp(-.4,-.45,.46,.82);lamp(.4,.3,.46,.82);S('box',0x6a5238,.83,.25,0,.04,.5,.36);for(const y of[.1,.25,.4])S('box',0x55452e,.805,y,0,.012,.03,.34);S('ball',0x8a7a50,.8,.24,.12,.035,.035,.035);dustballs(16);S('box',0x9a948a,.8,.503,0,.05,.006,.34);
    rug(0,0,.34,1.6,0x4a3a2a,0x7a6a48);web(.72,.5,-.72);break}
  case 'moot_uha5':{attic();for(const z of[-.42,.3])window_(-.83,.34,z,true,null,0x9ac0f0);window_(-.4,.34,.84,false,null,0x9ac0f0);lamp(-.3,-.4,.46,.82);lamp(.35,.35,.46,.82);rug(0,-.05,.36,1.5,0x4a3a2a,0x7a6a48);
    for(let i=0;i<14;i++)Gl('ball',0xffb060,R(-.6,.6),.02,R(.2,.75),.022,.004,.022);bench(-.6,-.05,.34,H);S('box',0x6a5238,.6,.25,-.6,.05,.5,.3,0,PI/4,0);break}
  case 'moot_uha6':{attic();for(const x of[-.45,0,.45])lamp(x,-.1+Math.abs(x)*.3,.46,.84);S('box',DARK,0,.84,-.1,1.6,.05,.05);
    for(const x of[-.45,.45]){window_(x,.34,.84,false,0xd8d0b8,0xbcd8f8)}window_(-.45,.34,-.83,false,0xd8d0b8,0xbcd8f8);rug(0,0,1.6,.34,0x4a3a2a,0x7a6a48);for(const x of[-.45,.45])S('box',0xffe8b0,x,.016,.55,.2,.002,.34);break}
  case 'moot_uha7':{attic();window_(.83,.34,-.3,true,null,0xbcd8f8);window_(.83,.34,.3,true,null,0xbcd8f8);
    // the torn window covering, stirring in the breeze
    S('box',0xd8d0b8,.79,.36,-.36,.012,.22,.09,.25,0,0);S('box',0xd8d0b8,.77,.32,-.23,.012,.16,.05,-.4,0,.15);for(let i=0;i<5;i++)S('box',0xd8d0b8,.72-i*.05,.3+R(-.06,.06),-.3+R(-.1,.1),.05,.004,.004,0,R(-.4,.4),0);
    house(.76,.72,.3,0xc8b490,0x8a3a2a);S('box',0x6a4a2a,-.62,.25,-.62,.34,.5,.05,0,PI/4,0);S('ball',GOLD,-.53,.24,-.55,.035,.035,.035);for(let i=0;i<9;i++)S('box',0x4a3420,-.45+R(-.16,.16),.0145,-.45+R(-.16,.16),.06,.002,.03,0,.78,0);lamp(-.2,.2,.46,.82);rug(0,0,.34,1.5,0x4a3a2a,0x7a6a48);break}
  case 'moot_uha8':{attic();dustballs(44);for(const [x,y,z] of[[-.7,.48,-.75],[.7,.5,-.75],[-.75,.45,.6]])web(x,y,z);S('box',0x6a4a2a,-.84,.25,0,.04,.5,.34);S('ball',GOLD,-.81,.24,.11,.032,.032,.032);
    for(let i=0;i<30;i++)S('box',0x7a5a3a,pick([-.835,.835]),R(.05,.5),R(-.75,.75),.008,R(.02,.09),R(.01,.04),R(-.6,.6),0,0);S('cyl',0x6a4a28,.72,.2,-.55,.022,.42,.022,0,0,-.25);S('cone',0xc8b070,.77,.04,-.55,.09,.1,.09,PI,0,0);S('cyl',0x6a6a72,.66,.06,-.35,.13,.12,.13);lamp(0,0,.46,.82);break}
  case 'moot_uha9':{attic();for(let x=-.75;x<.8;x+=.15)S('box',0xa87848,x,.28,-.835,.14,.48,.012);S('box',0x6a4020,0,.54,-.83,1.7,.04,.02);
    // the heavier door to the southwest
    S('box',0x4a2c14,-.66,.28,.66,.4,.56,.09,0,-PI/4,0);for(const y of[.12,.3,.48])S('box',IRON,-.62,y,.62,.38,.04,.02,0,-PI/4,0);S('ring',IRON,-.55,.29,.66,.08,.08,.9,0,PI*.75,0);
    for(let i=0;i<4;i++)S('box',0x8a5a30,-.82+i*.08,.03-i*.006,-.1,.075,.04-i*.008,.42);lamp(.2,-.2,.46,.82);rug(.05,.05,1.3,.34,0x5a2a2a,0xc8a860);break}
  case 'moot_prac':{planks(0x9a6c40);walls(0x8a7a62,.66);
    // sound-dampening panels
    for(let i=0;i<6;i++){const x=-.68+i*.27;S('box',i%2?0xb8a880:0xa89870,x,.36,-.83,.24,.48,.02);for(const y of[.22,.36,.5])S('ball',0x6a5a40,x,y,-.816,.025,.025,.012)}for(let i=0;i<5;i++)S('box',i%2?0xb8a880:0xa89870,-.83,.34,-.62+i*.29,.02,.44,.26);
    // instruments on the wall: lute, fiddle, horn, drum
    const lute=(x,y,c,s)=>{S('ball',c,x,y,-.795,.13*s,.17*s,.045);S('disc',0x2a1a10,x,y,-.77,.038*s,.006,.038*s,H,0,0);S('box',DARK,x,y+.15*s,-.79,.028,.18*s,.02);S('box',DARK,x+.012,y+.25*s,-.79,.055,.04,.02,0,0,-.5);for(const e of[-.01,.01])S('box',PAPER,x+e,y+.07*s,-.765,.002,.24*s,.002)};
    lute(-.52,.32,0xb87830,1);lute(-.26,.34,0x8a3a20,.75);S('ring',GOLD,.12,.38,-.79,.2,.2,1.1);S('cone',GOLD,.23,.38,-.79,.11,.12,.11,0,0,-H);S('cyl',0x8a2a2a,.5,.32,-.76,.2,.09,.2,H,0,0);S('disc',PAPER,.5,.32,-.712,.17,.006,.17,H,0,0);
    const stand=(x,z)=>{S('cyl',IRON,x,.14,z,.015,.28,.015);for(let i=0;i<3;i++){const a=i*2.1;S('cyl',IRON,x+Math.cos(a)*.04,.025,z+Math.sin(a)*.04,.01,.1,.01,Math.sin(a)*1.1,0,-Math.cos(a)*1.1)}S('box',IRON,x,.3,z,.16,.11,.012,-.4,0,0);S('box',PAPER,x,.305,z+.009,.14,.095,.004,-.4,0,0);for(let i=0;i<4;i++)S('box',0x22222a,x,.33-i*.019,z+.002+i*.0078,.12,.003,.003,-.4,0,0);for(let i=0;i<5;i++)S('ball',0x14141a,x-.05+i*.025,.3+R(-.025,.03),z+.016,.012,.012,.012)};
    stand(-.45,-.1);stand(.0,-.2);stand(.42,.0);chair(-.45,.18,PI);chair(.42,.3,PI);
    S('cyl',0x8a3a2a,.0,.09,.3,.22,.18,.22);S('disc',PAPER,.0,.183,.3,.2,.008,.2);S('ring',GOLD,.0,.17,.3,.225,.225,.4,H,0,0);for(const e of[-.04,.04])S('cyl',PALE,e,.2,.3,.012,.19,.012,H,0,e*9);lamp(0,0,.56);break}
  case 'moot_lib1':case 'moot_lib2':{planks(0x7a5230);
    // a circular room lined with bookcases almost to the ceiling
    for(let i=0;i<14;i++){const a=i*PI/7,cx=Math.cos(a)*.8,cz=Math.sin(a)*.8;const deg=(a*180/PI+360)%360;
      const gone=[['n',270],['s',90],['e',0],['w',180],['ne',315],['nw',225],['se',45],['sw',135]].some(([d,v])=>ex.has(d)&&Math.min(Math.abs(deg-v),360-Math.abs(deg-v))<20);if(gone)continue;
      const h=Math.sin(a)>.5?.2:.68,rot=-a-H,c=Math.cos(rot),s=Math.sin(rot);S('box',0x4a2c14,cx*1.04,h/2,cz*1.04,.33,h,.03,0,rot,0);for(const e of[-.165,.165])S('box',DARK,cx+c*e,h/2,cz-s*e,.025,h,.11,0,rot,0);
      for(let y=.03;y<h-.1;y+=.16){S('box',WOOD,cx,y,cz,.33,.016,.11,0,rot,0);let u=-.14;while(u<.13){const t=R(.022,.04),bh=R(.08,.125);S('box',pick(BOOKS),cx+c*(u+t/2),y+.008+bh/2,cz-s*(u+t/2),t,bh,.075,0,rot,0);u+=t+.005}}S('box',DARK,cx,h,cz,.34,.025,.12,0,rot,0)}
    // the warm metal cylinder with seats around it
    S('cyl',0x4a4a56,0,.04,0,.34,.08,.34);S('cyl',0x6a6e7c,0,.27,0,.26,.42,.26);for(const y of[.12,.3,.46])S('cyl',0xb08040,0,y,0,.275,.025,.275);S('dome',0x6a6e7c,0,.48,0,.26,.14,.26);S('cyl',0x4a4a56,0,.7,0,.06,.36,.06);
    for(let i=0;i<5;i++)Gl('box',0xff7020,-.05+i*.025,.19,.131,.012,.07,.006);flames.push([0,TOP+.2,.15,0xff7030]);for(let i=0;i<6;i++){const a=i*PI/3+.5;S('box',0x6a2a2a,Math.cos(a)*.27,.1,Math.sin(a)*.27,.13,.03,.11,0,-a+H,0);S('box',DARK,Math.cos(a)*.27,.045,Math.sin(a)*.27,.035,.09,.035)}
    lamp(-.42,-.3,.56,.82);lamp(.42,.25,.56,.82);if(id==='moot_lib2'){for(let i=0;i<7;i++)scroll(R(.3,.52)*pick([-1,1]),.012,R(-.45,.45));table(-.4,.3,.24,.18,.17);scroll(-.4,.19,.3,1.2);book(-.36,.188,.33,0x2a4a7a)}else{book(.42,.012,-.12,0x8a2a2a,.4);book(.44,.04,-.1,0x2f6a4a,-.2);book(-.46,.012,.05,0x2a4a7a,1)}break}
  case 'moot_dres':{planks(0x9a6a44);walls(0xc8a878,.62);rug(0,0,1.0,.9,0xa02828,GOLD);
    // bed on the west wall, half hidden by a cloth screen
    S('box',DARK,-.62,.1,-.35,.4,.16,.72);S('box',0xf4f0e8,-.62,.2,-.32,.38,.06,.66);S('box',0xb83030,-.62,.235,-.22,.4,.02,.44);S('box',0xffffff,-.62,.25,-.6,.28,.06,.13);S('box',DARK,-.62,.26,-.73,.42,.36,.04);
    for(let i=0;i<3;i++){const x=-.36+(i===1?.03:0),z=-.55+i*.24;S('box',DARK,x,.26,z,.03,.5,.24,0,i===1?-.35:.35,0);S('box',[0xf0e8d8,0xd0a830,0xf0e8d8][i],x+.018,.27,z,.006,.42,.2,0,i===1?-.35:.35,0)}
    S('box',DARK,.3,.56,-.79,.9,.022,.03);for(let i=0;i<9;i++){const x=-.1+i*.1,c=[0xf4f4f4,0xd8a830,0xb02828][i%3];S('cone',c,x,.34,-.79,.11,.4,.06);S('box',c,x,.51,-.79,.075,.08,.04);S('box',GOLD,x,.45,-.758,.05,.012,.004)}
    table(.64,.1,.22,.42,.2);S('ring',GOLD,.72,.44,.1,.3,.38,.6,0,H,0);S('disc',0xc8e0f0,.72,.44,.1,.25,.012,.32,0,0,H);for(let i=0;i<5;i++)jar(.6,.218,-.03+i*.065,pick([0xd05070,0xe0a040,0x80a0d0]));stool(.44,.1,0xa02828);
    for(let i=0;i<8;i++)S('box',pick([0xf4f4f4,0xd8a830,0xb02828,0x6a2a6a]),R(-.2,.5),.03,R(.3,.7),R(.08,.2),.02,R(.06,.14),0,R(0,3),0);S('box',0x7a4a24,-.55,.1,.45,.3,.2,.2);S('box',0xd8a830,-.55,.215,.45,.24,.03,.15,0,.3,0);
    for(const [x,z] of[[-.72,.2],[.68,-.55],[-.15,.66]]){S('cyl',GOLD,x,.17,z,.018,.34,.018);S('disc',GOLD,x,.01,z,.1,.02,.1);candle(x,.34,z,.07)}lamp(-.2,-.2,.5);lamp(.25,.2,.5);break}
  case 'moot_urm1':{planks(0x8a6238);walls(0x9a7a54,.6);
    for(const x of[-.55,-.05]){table(x,-.66,.44,.24);S('box',WOOD,x,.245,-.66,.44,.03,.24)}for(const [x,z] of[[.4,-.66],[.62,-.66]])for(let k=0;k<4;k++){S('disc',0x6a4020,x+R(-.02,.02),.06+k*.11,z,.14,.03,.14);for(const e of[-.04,.04])S('cyl',DARK,x+e,.025+k*.11,z,.02,.07,.02)}
    // statue facing the wall, picture upside down on the east wall
    S('box',0x6a6a70,.62,.05,.45,.22,.1,.22);S('taper',0xa8acb4,.62,.32,.45,.18,.44,.13);S('ball',0xa8acb4,.62,.6,.45,.12,.13,.12);S('ball',0x80848c,.66,.6,.45,.1,.12,.11);S('cyl',0xa8acb4,.66,.38,.37,.04,.22,.04,0,0,.3);
    S('box',GOLD,.835,.38,-.2,.02,.28,.36,.14,0,0);S('box',0x8ab8e0,.822,.33,-.2,.006,.1,.3,.14,0,0);S('box',0x5a8a4a,.822,.43,-.2,.006,.1,.3,.14,0,0);S('cone',0xf0f0f0,.816,.37,-.24,.004,.09,.1,.14+PI,0,0);
    for(let i=0;i<20;i++){const a=R(0,6.3),d=R(.05,.45);S('box',0x6a4020,Math.cos(a)*d,.0135,Math.sin(a)*d,.09,.002,.008,0,-a-H,0)}lamp(0,0,.54);break}
  case 'moot_urm2':{planks(0x6e5034);walls(0x8a7a5c,.58);
    S('box',DARK,-.5,.09,-.4,.5,.14,.76);S('box',0x9a9070,-.5,.18,-.4,.48,.06,.72);for(let i=0;i<6;i++)S('ball',0x6a6a8a,-.5+R(-.16,.18),.23,-.35+R(-.2,.25),R(.2,.34),R(.06,.11),R(.18,.3),0,R(0,3),0);S('box',0xc8c0a0,-.38,.25,-.68,.26,.07,.15,0,.6,.1);
    for(let i=0;i<6;i++)S('box',pick([0x6a4a6a,0x4a6a5a,0x8a6a40,0x8a3a2a,0x3a4a6a]),-.5+R(-.2,.24),.29,-.4+R(-.25,.3),R(.08,.2),.025,R(.06,.14),0,R(0,3),R(-.2,.2));
    for(let i=0;i<20;i++)S('box',pick([0x6a4a6a,0x4a6a5a,0x8a6a40,0x8a3a2a,0x3a4a6a,0xd0c8b0]),R(-.35,.7),.025+R(0,.02),R(-.15,.7),R(.07,.2),R(.012,.035),R(.05,.14),0,R(0,3),0);
    // the remains of a meal on the night stand
    table(.02,-.68,.3,.22);S('disc',0xd8d0c0,-.04,.222,-.68,.14,.012,.14);bone(-.04,-.68);S('ball',0xc8903a,-.08,.25,-.64,.06,.04,.05);mug(.1,.218,-.7);S('cyl',0x3a7a40,.16,.232,-.62,.04,.1,.04,H,0,.6);for(let i=0;i<8;i++)S('ball',0x8a6a30,R(-.12,.18),.222,-.68+R(-.09,.09),.014,.008,.014);
    chair(.55,-.45,-.8);S('box',0x6a4a6a,.53,.25,-.47,.14,.12,.03,.3,-.8,.2);for(let i=0;i<4;i++)bottle(.6+R(-.12,.12),0,.2+R(-.1,.1),pick([0x3a7a40,0x8a5a20]));mist.push([0,TOP+.2,0,1,'#908040',.16,7]);break}
  case 'moot_urm3':{planks(0xa87c50);walls(0xd0c4a8,.58);
    S('box',DARK,-.48,.09,-.42,.46,.14,.72);S('box',0xf4f2ec,-.48,.185,-.42,.45,.065,.7);S('box',0x7a9ac0,-.48,.225,-.32,.455,.014,.48);S('box',0xffffff,-.48,.245,-.67,.3,.055,.14);S('box',0xffffff,-.48,.234,-.545,.455,.012,.05);S('box',DARK,-.48,.2,-.8,.5,.32,.03);
    // night stand with a book, everything aligned
    table(-.08,-.68,.2,.2);book(-.08,.218,-.68,0x6a2a2a,0);candle(-.01,.218,-.74,.06);
    for(let j=0;j<4;j++)S('box',[0xf0ece0,0x9ab0c8,0xc8b8a0,0x9ab0c8][j],.5,.024+j*.03,-.66,.22,.028,.18);for(let i=0;i<4;i++){const x=.24+i*.13;S('box',0x8a9ab0,x,.34,-.82,.09,.2,.018);S('box',DARK,x,.45,-.82,.11,.012,.025)}S('box',DARK,.435,.47,-.82,.56,.018,.02);
    shelves(.66,.3,1,-.79,(x,y,z)=>{for(let i=0;i<4;i++)bottle(x-.1+i*.065,y,z,0x70a0b0)},.54,.18);for(let i=0;i<3;i++){S('box',0x6a4a2a,.3+i*.11,.03,.45,.07,.06,.15);S('box',0x140c08,.3+i*.11,.062,.47,.045,.006,.06)}
    table(.55,0,.3,.24);for(let i=0;i<6;i++)bottle(.44+(i%3)*.08,.218,-.04+(i/3|0)*.09,0x5aa0a0);chair(.3,.0,H);rug(-.02,.25,.5,.34,0x6a8a9a,0xf0ece0);break}
  case 'moot_urm4':{planks(0x8a6238);walls(0x8a7458,.62);for(let i=0;i<16;i++)S('box',0x5a3e22,R(-.7,.7),.0135,R(-.7,.7),R(.08,.3),.002,.007,0,R(0,3),0);for(const x of[-.5,.1,.6])S('box',0xa08660,x,.0135,R(-.4,.4),.18,.002,.34);dustballs(12);
    window_(-.45,.36,-.84,false,null,0x9ac0f0);window_(.35,.36,-.84,false,null,0x9ac0f0);S('box',0xffe8b0,-.35,.015,-.4,.24,.002,.5,0,.2,0);break}
  case 'moot_stor':{attic();for(let i=0;i<12;i++){const x=pick([-1,1])*R(.34,.68),z=R(-.6,.6),s=R(.13,.24);crate(x,z,s);if(i%3===0)crate(x,z,s*.7,s)}
    for(const [x,z] of[[-.3,-.6],[.34,.5]])barrel(x,z,.85);S('box',0xb8b0a0,.0,.22,.2,.4,.02,.3);S('box',0xb8b0a0,.0,.12,.2,.42,.22,.32,0,.2,0);for(let i=0;i<5;i++)sack(R(-.5,.5),R(-.1,.6),0x9a8a68);
    // the dark line of dust filling a crack between the panels
    for(const x of[-.3,0,.3])S('box',0x8a6a48,x,.27,-.832,.27,.5,.012);S('box',0x0e0a06,.15,.27,-.822,.012,.5,.006);for(let i=0;i<14;i++)S('ball',0x5a544a,.15+R(-.02,.02),.015+R(0,.01),-.79+R(-.03,.03),.035,.018,.03);
    for(const [x,y,z] of[[-.72,.5,-.75],[.72,.48,-.75],[.0,.6,-.82],[-.75,.4,.6]])web(x,y,z);dustballs(34);lamp(0,0,.46,.82);break}
  default: flags()}

  function rockpile(x,z){for(let i=0;i<5;i++)S('ball',0x7a766f,x+R(-.1,.1),.22+R(0,.03),z+R(-.1,.1),R(.06,.12),.06,R(.06,.1))}
  function stoneMarker(x,z){S('box',0x8b93a0,x,.11,z,.14,.22,.05,0,0,.08);S('cyl',0x8b93a0,x-.009,.22,z,.14,.05,.14,H,0,0);S('ball',SNOW,x-.01,.25,z,.14,.035,.07)}
  function antlers(x,y,z){S('box',0x8a6a48,x,y,z,.08,.09,.02);for(const e of[-1,1]){S('cyl',0xd8ccb0,x+e*.07,y+.05,z+.02,.018,.15,.018,0,0,-e*.8);S('cyl',0xd8ccb0,x+e*.13,y+.11,z+.02,.014,.11,.014,0,0,-e*.2);S('cyl',0xd8ccb0,x+e*.085,y+.11,z+.02,.012,.08,.012,0,0,e*.3)}}
  function bone(x,z){const a=R(0,3);S('cyl',0xd8d2bd,x,.03,z,.025,.15,.025,0,a,H);for(const e of[-.075,.075])S('ball',0xd8d2bd,x+Math.cos(a)*e,.03,z-Math.sin(a)*e,.042,.042,.042)}
  function fog2(c){mist.push([0,TOP+.2,0,1.5,c,.2,8])}
}
