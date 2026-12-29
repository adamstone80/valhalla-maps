// Low-poly scenery for each room, chosen from its region and name. All drawn in code.
import * as THREE from 'three';
import {udgaard} from './udgaard.js';
import {mtchen} from './mtchen.js';
import {yamato} from './yamato.js';
import {haon} from './haon.js';
import {around} from './around.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const BOX=1.9, TOP=.15;
function rng(s){let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619);
  return (a=0,b=1)=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return a+(h>>>0)/4294967296*(b-a)}}
const P={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,7),cone:new THREE.ConeGeometry(.5,1,6),
  taper:new THREE.CylinderGeometry(.25,.5,1,6),ball:new THREE.IcosahedronGeometry(.5,0),dome:new THREE.SphereGeometry(.5,9,5,0,Math.PI*2,0,Math.PI/2),
  disc:new THREE.CylinderGeometry(.5,.5,1,14),arch:new THREE.TorusGeometry(.5,.09,5,10,Math.PI),ring:new THREE.TorusGeometry(.5,.07,5,16)};
for(const k in P){P[k]=P[k].index?P[k].toNonIndexed():P[k];P[k].deleteAttribute('uv')}
const M=new THREE.Matrix4(), Q=new THREE.Quaternion(), Eu=new THREE.Euler();

export function scenery(r){
  const R=rng(r.id), solid=[], glow=[], water=[], mist=[], flames=[];
  const put=(list,kind,color,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{
    const g=P[kind].clone(); M.compose(new THREE.Vector3(x,TOP+y,z),Q.setFromEuler(Eu.set(rx,ry,rz)),new THREE.Vector3(sx,sy,sz)); g.applyMatrix4(M);
    const c=new THREE.Color(color), n=g.attributes.position.count, a=new Float32Array(n*3); for(let i=0;i<n;i++)c.toArray(a,i*3);
    g.setAttribute('color',new THREE.BufferAttribute(a,3)); list.push(g)};
  const S=(...a)=>put(solid,...a), Gl=(...a)=>put(glow,...a), W=(...a)=>put(water,...a);
  const ex=new Set([...Object.keys(r.ex),...Object.keys(r.out)]), name=r.name.toLowerCase();
  const corners=[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]];
  const spot=i=>{const [x,z]=corners[i%4];return [x+R(-.12,.12),z+R(-.12,.12)]};
  const flame=(x,y,z,c=0xffa040)=>{S('cyl',0x3a2a20,x,y/2,z,.05,y,.05);Gl('cone',c,x,y+.09,z,.11,.2,.11);flames.push([x,TOP+y+.09,z,c])};
  const candle=(x,z)=>{S('cyl',0xe8dfc8,x,.07,z,.05,.14,.05);Gl('ball',0xffd070,x,.18,z,.06,.09,.06)};
  const rock=(x,z,s,c=0x55535c)=>S('ball',c,x,s*.3,z,s*R(.8,1.4),s*R(.6,1),s,R(0,3),R(0,3),0);
  const bone=(x,z)=>{const a=R(0,3);S('cyl',0xd8d2bd,x,.03,z,.04,.26,.04,0,a,Math.PI/2);for(const e of[-.13,.13])S('ball',0xd8d2bd,x+Math.cos(a)*e,.03,z-Math.sin(a)*e,.07,.07,.07)};
  const skull=(x,z)=>{S('ball',0xddd6c0,x,.08,z,.15,.14,.16);for(const e of[-.03,.03])S('box',0x15121a,x+e,.09,z+.075,.03,.03,.01)};
  const deadTree=(x,z,h,c=0x4a4258)=>{S('taper',c,x,h/2,z,.17,h,.17,0,0,R(-.1,.1));
    for(let i=0;i<4;i++){const a=R(0,6.3),y=h*R(.5,.92),l=h*R(.22,.42);S('taper',c,x+Math.cos(a)*l*.35,y+l*.25,z+Math.sin(a)*l*.35,.06,l,.06,Math.sin(a)*.9,0,-Math.cos(a)*.9)}};
  const stone=(x,z,fallen)=>{const c=[0x8b93a0,0x767d88,0x9aa0a8][R(0,3)|0];
    if(fallen){S('box',c,x,.04,z,.19,.06,.3,0,R(0,3),0);return}
    const tilt=R(-.22,.22),h=R(.2,.34);
    if(R()<.25){S('box',c,x,h*.7,z,.06,h*1.4,.06,0,0,tilt);S('box',c,x-Math.sin(tilt)*h*.25,h,z,.2,.06,.06,0,0,tilt)}
    else{S('box',c,x,h/2,z,.2,h,.07,0,0,tilt);S('cyl',c,x-Math.sin(tilt)*h/2,h,z,.2,.07,.2,Math.PI/2,0,0)}};
  const pillar=(x,z,h,c=0x9a92a8)=>{S('box',c,x,.04,z,.22,.08,.22);S('cyl',c,x,h/2,z,.13,h,.13);if(h>.6)S('box',c,x,h+.03,z,.2,.07,.2);else rock(x+.14,z+.1,.12,c)};
  // walls on the sides with no exit; a doorway on sides with one
  const walls=(c,h,all=false)=>{for(const [d,x,z,ry] of [['n',0,-.89,0],['s',0,.89,0],['e',.89,0,Math.PI/2],['w',-.89,0,Math.PI/2]]){
      const hh=d==='s'?h*.4:h;  // keep the near wall low so you can see in
      if(!ex.has(d)) S('box',c,x,hh/2,z,1.86,hh,.11,0,ry,0);
      else for(const e of[-.66,.66]) S('box',c,x+(ry?0:e),hh/2,z+(ry?e:0),.54,hh,.11,0,ry,0)}};
  const reeds=n=>{for(let i=0;i<n;i++){const [x,z]=spot(i);for(let k=0;k<4;k++){const a=x+R(-.13,.13),b=z+R(-.13,.13),h=R(.18,.4);S('cyl',0x5f7a3a,a,h/2,b,.022,h,.022,R(-.2,.2),0,R(-.2,.2));if(k<2)S('cyl',0x4a3522,a,h,b,.05,.11,.05)}}};
  const pool=(x,z,s,c)=>{W('disc',c,x,.012,z,s,.02,s*R(.75,1))};
  const fog=(n,c,o=.22)=>{for(let i=0;i<n;i++)mist.push([R(-.6,.6),TOP+R(.15,.4),R(-.6,.6),R(.9,1.6),c,o,R(0,6.3)])};

  switch(r.region){
  case 'The Marsh':
    pool(R(-.35,.35),R(-.35,.35),R(.8,1.2),0x14302c); pool(...spot(R(0,4)|0),.6,0x0c1c1c); reeds(3); fog(2,'#7fe0c4',.2);
    for(let i=0;i<3;i++)Gl('ball',0x8effc0,R(-.6,.6),R(.12,.5),R(-.6,.6),.035,.035,.035);
    if(name.includes('monument')){S('box',0x777d84,0,.07,0,.5,.14,.5);S('taper',0x8c949c,0,.72,0,.24,1.2,.24,0,Math.PI/4,0);Gl('cone',0xb8ffe0,0,1.41,0,.13,.18,.13)}
    if(name.includes('black pool'))pool(0,0,1.6,0x050507);
    if(name.includes('reaper')){Gl('cone',0xc4122c,0,.55,0,.36,.8,.36);Gl('ball',0xff3048,0,1.02,0,.17,.19,.17);S('cyl',0x8a8a90,.28,.55,0,.035,1.05,.035,0,0,-.2);S('box',0xc0c0c8,.3,1.08,0,.36,.06,.03,0,0,.25);skull(-.5,.4);bone(.4,.5);bone(-.35,-.5);fog(2,'#ff4050',.3)}
    break;
  case 'The Graveyard':{
    const crypt=(c,w,h)=>{S('box',c,0,h/2,-.3,w,h,.62);S('cone',0x4a4f5a,0,h+.17,-.3,w*1.32,.34,.82,0,Math.PI/4,0);S('box',0x0b0a10,0,h*.36,.02,w*.3,h*.72,.03);S('arch',0xb4bac4,0,h*.72,.03,w*.34,w*.34,.5)};
    if(name.includes('gates')){for(let i=-8;i<=8;i++){if(Math.abs(i)<3)continue;S('cyl',0x1c1c22,i*.1,.34,-.6,.028,.68,.028);S('cone',0x1c1c22,i*.1,.72,-.6,.06,.1,.06)}
      S('arch',0x26262e,0,.62,-.6,.62,.62,1);for(const x of[-.31,.31])pillar(x,-.6,.66,0x5b5f68);stone(...spot(2));stone(...spot(3))}
    else if(name.includes('mausoleum')){crypt(0xa7a9b0,1.05,.7);for(const x of[-.42,-.22,.22,.42])S('cyl',0xc8cad0,x,.32,.12,.09,.64,.09);flame(-.7,.4,.45,0x70e0ff);flame(.7,.4,.45,0x70e0ff)}
    else if(name.includes('crypt')){crypt(0x747a86,.82,.52);flame(.66,.36,.4,0x70e0ff);stone(...spot(2))}
    else if(name.includes('pool')){pool(0,0,1.25,0x5a0a12);for(let i=0;i<9;i++){const a=i*.7;rock(Math.cos(a)*.7,Math.sin(a)*.6,.14)}deadTree(...spot(0),.8,0x2a2028)}
    else{for(const x of[-.66,-.34,.34,.66])for(const z of[-.62,-.28,.36,.66])if(R()<.62)stone(x+R(-.05,.05),z,name.includes('overturned')||R()<.12);if(R()<.35)deadTree(...spot(R(0,4)|0),R(.7,1),0x241e26)}
    fog(1,'#aab8d0',.14); break}
  case 'The Black Woods & Shore':
    if(/shore|beach|outcropping/.test(name)){W('box',0x071018,-.62,.012,0,.6,.02,1.84);for(let i=0;i<5;i++)S('ball',0x8fa6b8,-.33+R(-.04,.04),.02,-.75+i*.37,.09,.03,.22);fog(2,'#8d9db0',.2);
      if(name.includes('along')){bone(.3,.55);skull(.6,-.5);bone(.55,.1);for(let i=0;i<4;i++)S('box',0x4a3424,-.6,.12,-.35+i*.14,.04,R(.18,.3),.04,0,0,R(-.6,.6));S('box',0x3c2a1c,-.6,.09,-.14,.12,.12,.55,0,0,.3)}
      if(name.includes('rocky'))for(let i=0;i<6;i++)rock(R(.1,.7),R(-.7,-.2),R(.25,.5),0x3c3a44)}
    else if(name.includes('clearing')){S('disc',0x050506,0,.01,0,1.55,.02,1.55);Gl('ring',0x6a4cff,0,.035,0,1.55,1.55,.3,Math.PI/2,0,0);for(const [x,z] of corners)deadTree(x*1.25,z*1.25,R(.8,1.1))}
    else if(name.includes('darkness')){walls(0x14101a,.75);S('box',0x2c1c24,0,.12,-.25,.55,.24,.3);S('box',0x2c1c24,0,.44,-.39,.55,.5,.08);for(let i=0;i<5;i++)skull(R(-.6,.6),R(.2,.65));flame(-.62,.5,-.55,0xff2838);flame(.62,.5,-.55,0xff2838);fog(2,'#701028',.3)}
    else if(name.includes('waterfall')){S('box',0x2a2630,0,.55,-.72,1.3,1.1,.3);W('box',0x9a0f1c,0,.55,-.55,.5,1.1,.05);pool(0,-.25,1,0x7a0c16);rock(-.55,-.35,.35);rock(.55,-.35,.3);fog(3,'#ff3a48',.28)}
    else if(name.includes('arborway')){for(const z of[-.55,0,.55]){for(const x of[-.55,.55])S('taper',0x4c465a,x,.34,z,.17,.72,.17);S('arch',0x4c465a,0,.68,z,1.1,.8,1.1)}deadTree(...spot(0),.9)}
    else{for(let i=0;i<4;i++)deadTree(...spot(i),R(.65,1.25));if(name.includes('inside'))deadTree(R(-.8,-.4),R(-.2,.2),.9);for(let i=0;i<2;i++)Gl('ball',0xff4030,.6+i*.07,.3,-.66,.028,.028,.028);fog(1,'#3a3450',.3)}
    break;
  case 'The Cathedral':
    if(name.includes('study')){walls(0x6a4a30,.55);for(let k=0;k<3;k++){const x=-.55+k*.55;S('box',0x5a3418,x,.34,-.74,.45,.66,.16);for(let j=0;j<12;j++)S('box',[0x8a2a2a,0x2a4a7a,0x6a6a2a,0x3a6a4a][R(0,4)|0],x-.17+(j%4)*.11,.14+(j/4|0)*.21,-.65,.08,.15,.04)}
      S('box',0x9a6a30,.1,.2,.2,.55,.05,.34);for(const x of[-.13,.33])S('box',0x7a4a20,x,.09,.2,.05,.18,.28);candle(.28,.2);S('ring',0xd0a84a,-.58,.34,.2,.42,.66,1,0,.6,0);Gl('disc',0xbfe8ff,-.58,.34,.2,.33,.01,.55,Math.PI/2,0,-.6)}
    else if(name.includes('stairs')){walls(0x6e6680,.6);for(let i=0;i<9;i++){const a=i*.62;S('box',0x8c849c,Math.cos(a)*.5,.04+i*.085,Math.sin(a)*.5,.4,.08,.2,0,-a,0)}S('cyl',0x7a7290,0,.42,0,.24,.84,.24)}
    else if(name.includes('square')){S('box',0x7a7290,0,.55,-.66,1.2,1.1,.2);S('cone',0x524a66,0,1.3,-.66,.9,.4,.35);for(const x of[-.7,.7]){S('box',0x6e6684,x,.65,-.66,.3,1.3,.3);S('cone',0x4a4260,x,1.55,-.66,.36,.5,.36)}
      S('box',0x0c0a12,0,.3,-.55,.3,.6,.03);S('arch',0xc0b8d0,0,.6,-.54,.34,.5,1);Gl('disc',0xc070ff,0,.92,-.54,.24,.02,.24,Math.PI/2,0,0)}
    else{walls(0x6e6680,.42);for(const x of[-.66,.66])for(const z of[-.5,.5])pillar(x,z,R()<.4?R(.3,.5):.95);
      if(name.includes('altar')){S('box',0xb0a8bc,0,.17,-.45,.66,.34,.3);S('box',0x6a1830,0,.35,-.45,.7,.025,.32);candle(-.24,-.45);candle(.24,-.45);for(const [x,c] of[[-.3,0x3060c0],[0,0xc03050],[.3,0xd0a030]]){Gl('box',c,x,.66,-.82,.16,.34,.02);Gl('disc',c,x,.83,-.82,.16,.02,.16,Math.PI/2,0,0)}}
      else if(name.includes('nave'))for(const x of[-.36,.36])for(const z of[-.45,-.1,.25,.6]){const a=R(-.3,.3);S('box',0x5a3c28,x,.08,z,.42,.05,.11,0,a,R(-.12,.12));S('box',0x4a3020,x,.15,z+.06,.42,.15,.03,0,a,0)}
      else for(let i=0;i<14;i++)S('box',0xd8ceb0,R(-.6,.6),.008+i*.001,R(-.6,.6),.14,.008,.1,0,R(0,3),0)}
    break;
  case 'The Ancient Burial Ground':
    if(name.includes('barrow')&&r.z<0){walls(0x4a3c30,.5);for(const x of[-.55,.55]){S('box',0x6a5c4c,x,.09,-.3,.3,.18,.62);S('box',0x857562,x,.2,-.3+R(-.08,.08),.33,.05,.66,0,R(-.25,.25),0)}skull(0,-.55);bone(.1,.45);flame(-.7,.34,.55,0x80ff90);fog(1,'#80d090',.2)}
    else if(name.includes('entrance')){for(const x of[-.66,.66]){S('dome',0x5a4632,x,0,-.1,.75,.8,1.5);bone(x,.7)}S('cyl',0x3a2c20,-.28,.3,-.1,.07,.6,.07);S('cyl',0x3a2c20,.28,.3,-.1,.07,.6,.07);S('box',0x3a2c20,0,.6,-.1,.68,.07,.08);skull(0,-.1);fog(2,'#a8b090',.22)}
    else if(name.includes('burial mound')){S('dome',0x6a5a40,0,0,-.05,1.45,1.25,1.3);S('box',0x0a0806,0,.14,.58,.26,.28,.06);for(const x of[-.18,.18])S('box',0x8a8278,x,.17,.62,.09,.34,.1);S('box',0x9a9288,0,.37,.62,.5,.09,.12);for(let i=0;i<10;i++)rock(R(-.6,.6),R(-.6,.5),.07,0x2a2018);fog(2,'#b0b890',.2)}
    else{const torn=!/entrance|peaceful/.test(name)&&r.short!=='rn_0079';for(let i=0;i<4;i++){const [x,z]=spot(i);S('dome',0x6e5236,x,0,z,.5,.34,.4,0,R(0,3),0);if(torn){S('disc',0x0c0806,x,.17,z,.2,.02,.16);for(let k=0;k<3;k++)rock(x+R(-.26,.26),z+R(-.22,.22),.09,0x4a3422)}}bone(R(-.3,.3),R(.2,.5));skull(R(-.4,.4),R(-.5,-.2));
      if(name.includes('fresh'))for(let k=0;k<3;k++)S('box',0x2a1408,-.1+k*.1,.01,.3,.025,.01,.36,0,.5,0);fog(2,'#b8c0a0',.24)}
    break;
  case 'The Barren Path':
    if(name.includes('bridge')){W('box',0x04080a,0,.012,0,1.86,.02,1.86);const ns=ex.has('n')||ex.has('s');for(let i=-6;i<=6;i++)if(i!==3)S('box',0x6a4a2c,ns?0:i*.14,.09,ns?i*.14:0,ns?.62:.11,.05,ns?.11:.62,0,R(-.08,.08),0);for(const e of[-.34,.34])for(let i=-2;i<=2;i++)S('cyl',0x4a3420,ns?e:i*.38,.2,ns?i*.38:e,.05,.3,.05,0,0,R(-.15,.15));fog(2,'#506850',.25)}
    else{for(let i=0;i<7;i++){const [x,z]=spot(i);rock(x+R(-.15,.15),z+R(-.15,.15),R(.06,.2),0x7a5a40)}
      if(name.includes('four corners'))for(const a of[Math.PI/4,-Math.PI/4]){S('cyl',0xe0d8c0,0,.04,0,.07,1.7,.07,0,a,Math.PI/2);for(const e of[-.85,.85])S('ball',0xe0d8c0,Math.cos(a)*e,.05,-Math.sin(a)*e,.15,.12,.15)}
      if(name.includes('dead end')){for(let i=0;i<5;i++)rock(-.6+i*.3,-.62,R(.3,.5),0x6a4a36);skull(.1,-.3)}
      if(R()<.3)bone(R(-.6,.6),R(.4,.7))}
    break;
  case 'The Shrouded Path':
    for(let i=0;i<4;i++){const [x,z]=spot(i);for(let k=0;k<3;k++)S('ball',0x1c2c1c,x+R(-.14,.14),R(.08,.2),z+R(-.14,.14),R(.2,.34),R(.2,.34),R(.2,.34),R(0,3),R(0,3),0);for(let k=0;k<3;k++){const a=x*.65+R(-.1,.1),b=z*.65+R(-.1,.1);S('cyl',0x302830,a,.05,b,.025,.1,.025);S('dome',0x0e0a12,a,.09,b,.11,.1,.11)}}
    deadTree(...spot(R(0,4)|0),R(.7,.95));fog(3,'#c8d4e8',.2); break;
  case 'The Landing & Main Street':
    if(name.includes('landing')){W('box',0x0a1418,-.68,.012,0,.5,.02,1.84);for(let i=0;i<8;i++)S('box',0x7a5a34,-.82+i*.14,.09,.42,.11,.05,.42);for(const x of[-.82,-.34])for(const z of[.2,.64])S('cyl',0x4a3420,x,.09,z,.07,.22,.07);
      S('cyl',0x4a3420,.45,.26,-.5,.06,.52,.06);S('box',0xa8844c,.45,.46,-.5,.46,.26,.05);S('dome',0x5a3a22,-.62,.09,-.35,.36,.26,.7,Math.PI,0,0);deadTree(...spot(3),.7)}
    else if(name.includes('circular stone')){for(let i=0;i<10;i++){const a=i*Math.PI/5;S('box',0x8a847a,Math.cos(a)*.68,.05,Math.sin(a)*.68,.3,.1,.16,0,-a+Math.PI/2,0);S('cyl',0x1a1a20,Math.cos(a)*.6,.28,Math.sin(a)*.6,.025,.5,.025)}S('ring',0x1a1a20,0,.5,0,1.2,1.2,.4,Math.PI/2,0,0)}
    else if(name.includes('entryway')){walls(0x7a7468,.6);for(let i=0;i<8;i++){const a=i*.7;S('box',0xe8e0c8,Math.cos(a)*.26,.3-i*.033,Math.sin(a)*.26,.3,.04,.12,0,-a,0)}S('cyl',0xe8e0c8,0,.24,0,.08,.5,.08);flame(-.66,.42,-.62)}
    else{for(const [x,z] of corners){if(R()<.7){const h=R(.18,.6),c=0x8a7458;S('box',c,x,h/2,z+Math.sign(z)*.12,.46,h,.09);S('box',c,x+Math.sign(x)*.2,h*.35,z,.09,h*.7,.3);rock(x-Math.sign(x)*.12,z,.14,0x756350)}}
      if(r.short==='rn_0006'){bone(.3,.45);bone(-.35,.4);skull(.5,-.4);skull(-.45,-.45);skull(.15,.55)}
      if(R()<.5)deadTree(...spot(R(0,4)|0),.6,0x2c2018)}
    break;
  case 'Sanctuary (underground)':
    if(name.includes('lake')){W('box',0x2a78a8,0,.012,-.25,1.84,.02,1.3);W('box',0xa8e0ff,0,.42,-.82,.6,.8,.05);for(const x of[-.6,.6])rock(x,-.7,.55,0x4a4660);for(let i=0;i<5;i++)rock(R(-.8,.8),R(.45,.75),.12);fog(1,'#a0d8ff',.2);break}
    walls(0x5c5470,.5);
    for(let i=0;i<6;i++)Gl('ball',0x80ffc8,R(-.8,.8),R(.3,.52),-.8,.06,.04,.05);
    if(name.includes('armory')){S('box',0x3a3438,-.45,.22,-.5,.55,.44,.45);Gl('box',0xff7020,-.45,.18,-.265,.26,.18,.02);flames.push([-.45,TOP+.25,-.2,0xff7020]);S('box',0x50555e,.35,.2,.1,.36,.09,.16);S('box',0x40444c,.35,.09,.1,.13,.18,.11);for(let i=0;i<4;i++){S('box',0xc8ced8,.2+i*.16,.38,-.78,.035,.46,.02);S('box',0x8a6a30,.2+i*.16,.17,-.78,.12,.035,.04)}}
    else if(name.includes('store')){for(const y of[.14,.3,.46]){S('box',0x6a4628,0,y,-.72,1.3,.03,.2);for(let i=0;i<8;i++)S('cyl',[0x60c0e0,0xe06080,0x80d060,0xe0c060][R(0,4)|0],-.55+i*.155,y+.06,-.72,.07,.1,.07)}S('box',0x7a5030,0,.14,.1,.8,.28,.2);for(const x of[-.6,.6]){S('cyl',0x8a6238,x,.14,.5,.22,.28,.22)}}
    else if(name.includes('hut')){S('box',0xc8a850,-.45,.07,-.45,.6,.13,.4);S('box',0x2a2a30,.5,.18,-.5,.3,.36,.3);Gl('box',0xff9030,.5,.14,-.345,.13,.11,.02);S('box',0x6a4628,.55,.27,.35,.25,.54,.2)}
    else if(name.includes('chapel')){for(const x of[-.55,0,.55]){S('box',[0x8a2838,0x284a8a,0x8a7428][x<0?0:x>0?2:1],x,.3,-.82,.3,.42,.02);Gl('disc',0xffe0a0,x,.36,-.8,.09,.01,.09,Math.PI/2,0,0)}S('box',0xb8b0a0,0,.14,-.45,.5,.28,.22);candle(-.17,-.45);candle(.17,-.45);for(const z of[.05,.4])for(const x of[-.4,.4])S('box',0x5a3c28,x,.08,z,.4,.14,.1)}
    else if(name.includes('crematorium')){S('box',0x3a302c,0,.25,-.55,.7,.5,.4);Gl('box',0xff5018,0,.17,-.34,.34,.24,.02);flames.push([0,TOP+.25,-.28,0xff5018]);for(const x of[-.66,.66])for(const y of[.14,.34])S('box',0x14101a,x,y,-.8,.25,.14,.04)}
    else if(name.includes('catacomb')){for(const x of[-.55,.55]){S('box',0x7a7060,x,.1,-.4,.3,.2,.65,0,R(-.4,.4),0);S('box',0x8a8070,x+.1,.22,-.2,.3,.05,.4,.3,R(0,3),.2)}skull(0,-.5);bone(.15,.4);bone(-.3,.3);fog(1,'#90a070',.2)}
    else if(name.includes('gates')){S('box',0x2a2632,0,.4,.8,.66,.8,.12);S('arch',0xb0a8c0,0,.8,.8,.68,.5,1);for(let i=0;i<7;i++)S('box',0xf0e8d0,-.5+i*.02,.03+i*.07,-.6+i*.08,.42,.05,.14);flame(-.66,.44,.5);flame(.66,.44,.5)}
    else if(name.includes('barracks')){for(const x of[-.55,0,.55]){S('box',0x6a4628,x,.08,-.45,.32,.16,.62);S('box',0xa8a0b8,x,.18,-.45,.28,.05,.56)}flame(.7,.4,.5)}
    else if(name.includes('jail')){for(let i=-7;i<=7;i++)S('cyl',0x22222a,i*.11,.28,-.1,.03,.56,.03);S('box',0x22222a,0,.56,-.1,1.6,.04,.04)}
    else{flame(-.66,.42,-.62);flame(.66,.42,-.62);for(const x of[-.7,.7])pillar(x,.55,.5,0x7a7290)}
    break;
  case 'Town Streets':{
    const ns=ex.has('n')||ex.has('s');
    for(const e of[-.72,.72]){const h=R(.3,.6),c=[0xd8c8a8,0xb89878,0xc8b8a0][R(0,3)|0];
      if(!(ex.has('e')||ex.has('w'))){S('box',c,e,h/2,R(-.3,.3),.3,h,.7);S('cone',0x8a4a32,e,h+.14,0,.55,.28,.8,0,Math.PI/4,0)}}
    for(let i=0;i<3;i++){const [x,z]=spot(i);S('ball',0x5a8a4a,x,.09,z,.2,.18,.2)}
    if(R()<.6)flame(.66,.42,.66,0xffd070); break}
  case 'Shops and Houses':
    walls(0x9a7a54,.55);
    if(name.includes('silversmith')){S('box',0x3a3438,-.45,.22,-.5,.55,.44,.45);Gl('box',0xff7020,-.45,.18,-.265,.26,.18,.02);flames.push([-.45,TOP+.25,-.2,0xff7020]);S('box',0x50555e,.35,.2,.1,.36,.09,.16);S('box',0x40444c,.35,.09,.1,.13,.18,.11)}
    else if(name.includes('baker')||name.includes('kitchen')){S('dome',0xa86a48,-.45,0,-.5,.7,.8,.6);Gl('box',0xff8030,-.45,.14,-.2,.2,.16,.03);S('box',0x8a5a34,.25,.2,.1,.6,.06,.36);for(let i=0;i<4;i++)S('ball',0xd8a050,.05+i*.14,.28,.1,.12,.09,.12)}
    else if(name.includes('bank')){S('box',0x6a4628,0,.18,.05,1.2,.36,.18);for(let i=0;i<6;i++)S('cyl',0xe8c040,-.4+i*.16,.39,.05,.09,R(.03,.1),.09);S('box',0x50555e,.5,.25,-.6,.4,.5,.3)}
    else if(name.includes('post')){for(const y of[.16,.32,.46])for(let i=0;i<8;i++)S('box',0xe8e0c8,-.55+i*.155,y,-.74,.11,.08,.06);S('box',0x6a4628,0,.17,.1,.8,.34,.24)}
    else if(name.includes('carpenter')){for(let i=0;i<5;i++)S('box',0xc89a60,-.3,.04+i*.05,-.45,.9,.04,.12,0,R(-.15,.15),0);S('cyl',0x8a6238,.5,.12,.3,.3,.24,.3)}
    else if(name.includes('mortician')){for(const x of[-.4,.3])S('box',0x2a1c18,x,.12,-.2,.3,.22,.8,0,R(-.2,.2),0);candle(.65,.4)}
    else if(name.includes('alchemist')){S('box',0x6a4628,0,.18,-.5,1.1,.36,.25);for(let i=0;i<7;i++)Gl('ball',[0x60e0c0,0xe060a0,0x80e060,0xe0c060][R(0,4)|0],-.45+i*.15,.43,-.5,.1,.13,.1)}
    else if(name.includes('restaurant')||name.includes('grimy')){for(const [x,z] of[[-.4,-.3],[.35,.25]]){S('disc',0x8a5a34,x,.2,z,.4,.04,.4);S('cyl',0x5a3820,x,.1,z,.08,.2,.08);candle(x,z)}}
    else{S('box',0x7a5030,-.3,.1,-.45,.7,.18,.4);rock(.5,.4,.12,0x6a5a4a);S('ring',0xd0d0d0,.6,.45,-.75,.3,.3,.2)}
    break;
  case 'Underwood Inn':
    walls(0x7a4a34,.55);
    if(name.includes('bedroom')){S('box',0x8a3038,-.35,.14,-.3,.45,.12,.8);S('box',0xe8e0d0,-.35,.23,-.6,.36,.08,.18);S('box',0x6a4628,.55,.2,-.55,.3,.4,.25)}
    else if(name.includes('cellar')){for(const x of[-.55,0,.55])S('cyl',0x8a5a34,x,.18,-.55,.34,.36,.34);for(let i=0;i<6;i++)S('cyl',0x2a5a3a,-.5+i*.2,.12,.3,.08,.22,.08);flame(.7,.4,.6)}
    else if(name.includes('stairs')){for(let i=0;i<6;i++)S('box',0x8a5a34,-.4+i*.15,.04+i*.07,-.3,.15,.08,.6);flame(.66,.42,.5)}
    else if(name.includes('hallway')){S('box',0x8a3038,0,.01,0,1.5,.02,.45);candle(-.6,-.6);candle(.6,-.6)}
    else{S('box',0x6a4020,0,.19,-.45,1.2,.38,.2);for(const x of[-.4,0,.4])S('cyl',0x8a6238,x,.1,.05,.18,.2,.18);for(let i=0;i<5;i++)S('cyl',0xc8a050,-.45+i*.22,.43,-.45,.08,.1,.08);flame(-.7,.42,.55)}
    break;
  case 'Rough Tunnel':
    for(const [x,z] of corners){rock(x*1.15,z*1.15,R(.35,.6),0x6a5c50);rock(x*.8,z*1.2,R(.15,.3),0x584c44)}
    if(R()<.5)flame(.62,.36,-.55); fog(1,'#a09080',.18); break;
  case 'Old Road':
    if(name.includes('clearing')){for(const [x,z] of corners)deadTree(x*1.2,z*1.2,R(.6,.9),0x5a4a30)}
    else{for(let i=0;i<9;i++)S('box',0x9a8a6a,R(-.3,.3),.01+i*.001,R(-.7,.7),R(.12,.28),.01,R(.1,.2),0,R(-.4,.4),0);
      for(let i=0;i<4;i++){const [x,z]=spot(i);S('ball',0x4a7a3a,x,.1,z,R(.18,.3),R(.16,.24),R(.18,.3),R(0,3),R(0,3),0)}if(R()<.3)deadTree(...spot(R(0,4)|0),.6,0x5a4a30)}
    break;
  case 'Beach and Waves':
    if(name.includes('beachhead')){W('box',0x1a5070,0,.012,.55,1.84,.02,.7);for(let i=0;i<5;i++)rock(R(-.7,.7),R(-.7,-.2),R(.12,.3),0x8a8070);deadTree(-.6,-.5,.7)}
    else{W('box',0x1c5478,0,.012,0,1.86,.02,1.86);for(let i=0;i<7;i++)S('arch',0xa8d8f0,R(-.65,.65),.01,R(-.7,.7),R(.25,.5),R(.12,.24),.25);fog(2,'#a0c8e0',.2)}
    break;
  case 'Cemetery Path':
    for(const e of[-.55,.55])for(let i=-3;i<=3;i++){S('cyl',0x20222a,e,.17,i*.24,.03,.34,.03);S('cone',0x20222a,e,.37,i*.24,.06,.08,.06)}
    for(let i=0;i<2;i++)stone(R()<.5?-.78:.78,R(-.6,.6),false); if(R()<.4)deadTree(.75,R(-.6,.6),.7,0x241e26); fog(1,'#b0c0a0',.18); break;
  case 'Tower Rooms':
    walls(0x6e6690,.7);
    if(name.includes('antechamber')){Gl('ring',0xa070ff,0,.04,0,1.1,1.1,.3,Math.PI/2,0,0);fog(3,'#b090ff',.3)}
    else{for(let i=0;i<8;i++){const a=i*.7;S('box',0x8c849c,Math.cos(a)*.45,.04+i*.08,Math.sin(a)*.45,.36,.08,.18,0,-a,0)}flame(-.66,.5,-.62,0x70e0ff)}
    break;
  case 'Beyond: Isle of the Dead':
    if(name.includes('study')){walls(0x6a4a30,.55);for(let k=0;k<3;k++)S('box',0x5a3418,-.55+k*.55,.34,-.74,.45,.66,.16);S('box',0x9a6a30,.1,.2,.2,.55,.05,.34);candle(.28,.2);skull(-.5,.3)}
    else if(name.includes('chaste')){walls(0x5c5470,.5);for(let i=0;i<6;i++)Gl('ball',0x80ffc8,R(-.8,.8),R(.3,.52),-.8,.06,.04,.05);flame(-.66,.42,-.62);flame(.66,.42,-.62)}
    else if(name.includes('landing')){W('box',0x0a1418,-.68,.012,0,.5,.02,1.84);for(let i=0;i<8;i++)S('box',0x7a5a34,-.82+i*.14,.09,.42,.11,.05,.42);deadTree(...spot(3),.7)}
    else if(name.includes('stairs')){walls(0x6e6680,.6);for(let i=0;i<9;i++){const a=i*.62;S('box',0x8c849c,Math.cos(a)*.5,.04+i*.085,Math.sin(a)*.5,.4,.08,.2,0,-a,0)}}
    else{for(const [x,z] of corners){const h=R(.18,.55);S('box',0x8a7458,x,h/2,z,.4,h,.09)}bone(.3,.45);skull(.5,-.4);deadTree(...spot(0),.6,0x2c2018)}
    break;
  case 'Beyond: Cemetery':
    for(let i=-8;i<=8;i++){if(Math.abs(i)<3)continue;S('cyl',0x1c1c22,i*.1,.34,-.6,.028,.68,.028);S('cone',0x1c1c22,i*.1,.72,-.6,.06,.1,.06)}
    S('arch',0x26262e,0,.62,-.6,.62,.62,1);for(const x of[-.31,.31])pillar(x,-.6,.66,0x5b5f68);stone(...spot(2));stone(...spot(3));break;
  case "Beyond: Thieves' Forest":
    for(const [x,z] of corners){S('taper',0x8a6238,x,.4,z,.14,.8,.14);for(let k=0;k<6;k++){const a=k*1.05;S('box',0x3a8a3a,x+Math.cos(a)*.18,.8,z+Math.sin(a)*.18,.36,.03,.09,0,-a,-.35)}S('ball',0xc89a30,x,.72,z,.14,.14,.14)}
    for(let i=0;i<6;i++)S('box',0xd8b880,R(-.25,.25),.01+i*.001,-.75+i*.3,.4,.01,.26);break;
  case 'Beyond: The Pit':
    walls(0x6a3a34,.55);for(const x of[-.6,.6])pillar(x,-.55,.6,0x8a5a50);Gl('ball',0xff4030,-.12,.25,-.3,.06,.06,.06);Gl('ball',0xff4030,.12,.25,-.3,.06,.06,.06);flame(.66,.42,.5,0xff5030);fog(2,'#ff7050',.2);break;
  case 'Beyond: Sanctuary End':
    if(name.includes('waves')){W('box',0x1c5478,0,.012,0,1.86,.02,1.86);for(let i=0;i<7;i++)S('arch',0xa8d8f0,R(-.65,.65),.01,R(-.7,.7),R(.25,.5),R(.12,.24),.25);fog(2,'#a0c8e0',.2)}
    else if(name.includes('narrow path')){for(const e of[-.55,.55])for(let i=-3;i<=3;i++){S('cyl',0x20222a,e,.17,i*.24,.03,.34,.03);S('cone',0x20222a,e,.37,i*.24,.06,.08,.06)}stone(-.78,.2);fog(1,'#b0c0a0',.18)}
    else if(name.includes('tower')){walls(0x6e6690,.7);for(let i=0;i<8;i++){const a=i*.7;S('box',0x8c849c,Math.cos(a)*.45,.04+i*.08,Math.sin(a)*.45,.36,.08,.18,0,-a,0)}flame(-.66,.5,-.62,0x70e0ff)}
    else{for(let i=0;i<3;i++){const [x,z]=spot(i);S('ball',0x5a8a4a,x,.09,z,.2,.18,.2)}flame(.66,.42,.66,0xffd070);for(const e of[-.72,.72])if(!(ex.has('e')||ex.has('w'))){S('box',0xd8c8a8,e,.22,0,.3,.44,.7);S('cone',0x8a4a32,e,.58,0,.55,.28,.8,0,Math.PI/4,0)}}
    break;
  case 'Upper Tunnels': case 'Round & Shattered Tunnels':
    if(name.includes('great gate')){  // a granite ring of wardings round a stair going down, in rune-cut white marble
      // marble floor and walls, open to the south
      S('box',0xd8d6de,0,.004,0,1.78,.008,1.78);
      for(let i=0;i<9;i++)S('box',0xa8a6b4,R(-.75,.75),.01,R(-.75,.75),R(.12,.4),.002,.008,0,R(0,3),0);
      walls(0xeceaf0,.8);
      // a rune: two to four glowing strokes on a wall face; side walls run along z
      const rune=(px,py,pz,side)=>{const n=2+(R(0,3)|0);for(let k=0;k<n;k++){const du=R(-.035,.035),dv=R(-.045,.045),t=[0,Math.PI/2,.7,-.7][R(0,4)|0];
        side?Gl('box',0x5aa8e0,px,py+dv,pz+du,.008,.09,.014,t,0,0):Gl('box',0x5aa8e0,px+du,py+dv,pz,.014,.09,.008,0,0,t)}};
      for(let i=0;i<8;i++){const u=-.7+i*.2;rune(u,.55,-.828,false);rune(-.828,.55,u,true);rune(.828,.55,u,true)}
      for(const y of[.4,.7]){Gl('box',0x3a6a98,0,y,-.83,1.6,.012,.006);for(const x of[-.832,.832])Gl('box',0x3a6a98,x,y,0,.006,.012,1.6)}
      // corner columns with capitals
      for(const [x,z] of[[-.74,-.74],[.74,-.74]]){S('box',0xf4f2f8,x,.04,z,.22,.08,.22);S('cyl',0xf4f2f8,x,.45,z,.13,.82,.13);S('box',0xf4f2f8,x,.88,z,.21,.06,.21);Gl('ball',0x90d0ff,x,.97,z,.09,.11,.09)}
      // the stairwell: black shaft, then steps that wind from the lip of the ring down into the dark
      S('disc',0x050408,0,.014,0,.98,.01,.98);
      for(let i=0;i<13;i++){const a=Math.PI/2+i*.44,h=.17*(1-i/13)+.008,v=Math.round(190*(1-i/13))+25,c=(v<<16)|(v<<8)|Math.min(255,v+14);
        S('box',c,Math.cos(a)*.3,h/2+.012,Math.sin(a)*.3,.34,h,.15,0,-a,0)}
      S('cyl',0x26222e,0,.09,0,.12,.18,.12);Gl('disc',0x7a40d0,0,.022,0,.24,.006,.24);
      // the granite ring: speckled blocks, each cut with its own symbol
      for(let i=0;i<20;i++){const a=i*Math.PI/10,x=Math.cos(a)*.57,z=Math.sin(a)*.57,south=Math.abs(a-Math.PI/2)<.2;
        const h=south?.05:.2; S('box',[0x6e6a70,0x7c7880,0x625e66][i%3],x,h/2,z,.17,h,.185,0,-a,0);
        for(let k=0;k<3;k++)S('box',0xb8b0b4,x+R(-.05,.05),h+.002,z+R(-.05,.05),.018,.004,.018);
        if(!south&&i%2===0){const n=2+(R(0,2)|0);for(let k=0;k<n;k++)Gl('box',0xffc050,x+R(-.025,.025),h+.008,z+R(-.025,.025),.075,.008,.014,0,-a+[0,Math.PI/2,.8,-.8][R(0,4)|0],0)}}
      // wardings: two faint circles and sparks hanging over the way down
      for(const [rad,y,c,n] of[[.48,.3,0x70c8ff,28],[.36,.42,0xb080ff,20]])for(let i=0;i<n;i++){const a=i*Math.PI*2/n;
        Gl('box',c,Math.cos(a)*rad,y,Math.sin(a)*rad,.012,.008,rad*3.4/n,0,-a,0)}
      for(let i=0;i<8;i++){const a=i*Math.PI/4;Gl('ball',0xa0e0ff,Math.cos(a)*.42,.36,Math.sin(a)*.42,.022,.045,.022)}
      flames.push([0,TOP+.12,0,0x6050d0]);break}
    walls(0x6a5c50,.5);
    if(name.includes('shattered'))for(let i=0;i<5;i++){const [x,z]=spot(i);rock(x+R(-.1,.1),z,R(.1,.28),0x5a5058)}
    if(name.includes('warden')){S('box',0x6a4628,0,.18,-.45,.7,.36,.3);candle(.25,-.45)}
    else flame(-.66,.4,-.62,0xff9040); break;
  case 'Burial Passages':{
    const sand=0x9a825c;
    const torch=(x,z)=>{S('box',0x4a4038,x,.3,z,.1,.04,.1);S('cyl',0x2a1c12,x,.4,z,.045,.22,.045,R(-.2,.2),0,R(-.2,.2))};
    const web=(x,z)=>{for(let k=0;k<4;k++)S('box',0xc8c8c0,x,.5-k*.06,z,.28-k*.06,.006,.006,0,k%2?.8:-.8,0)};
    const casket=c=>{S('box',0xb8ac90,0,.06,-.2,.9,.12,.62);S('box',c,0,.24,-.2,.68,.24,.36);S('box',c,0,.4,-.2,.72,.08,.4);S('ball',0xd0a840,-.2,.46,-.2,.14,.09,.14)};
    if(name.includes('grand hall')){S('box',0xeeeae0,0,.004,0,1.78,.008,1.78);walls(sand,.75);
      for(let i=0;i<40;i++)Gl('ball',[0xff4060,0xe0f4ff][i%2],R(-.8,.8),R(.3,.7),-.82,.03,.03,.02);
      for(const [x,z] of corners){S('box',0x6a4020,x,.09,z,.28,.18,.2);S('box',0xd0a840,x,.19,z,.3,.03,.22);for(let k=0;k<5;k++)Gl('ball',0xffd040,x+R(-.12,.12),.22,z+R(-.08,.08),.05,.04,.05)}}
    else{walls(sand,.6);
      for(let i=0;i<10;i++)Gl('box',0x8a7048,-.75+i*.17,.2,-.83,.09,.02,.005);
      if(name.includes('chamber')){casket(0xc0b498);for(let i=0;i<14;i++)S('box',[0x8a2a2a,0x2a4a7a,0xc09030][i%3],-.72+i*.11,.42,-.83,.07,.11,.01);
        for(let i=0;i<14;i++)Gl('ball',0xc0e8ff,R(-.6,.6),R(.75,.95),R(-.6,.4),.025,.04,.025)}
      else{torch(-.78,-.5);torch(.78,.5);web(-.6,-.6);web(.6,-.6);for(let i=0;i<8;i++)S('box',0x6a5638,R(-.7,.7),.008,R(-.7,.7),R(.1,.3),.004,.008,0,R(0,3),0)}
      if(name.includes('junction')){S('box',0x6a6a70,0,.08,-.6,.36,.16,.3);S('taper',0x9a9aa2,0,.42,-.6,.26,.52,.2);S('ball',0x9a9aa2,0,.76,-.6,.16,.18,.16);Gl('cone',0xffd040,0,.9,-.6,.19,.12,.19);S('box',0xc8c8d0,.2,.5,-.55,.035,.8,.03,0,0,-.12);S('box',0xc8c8d0,.17,.3,-.55,.18,.035,.035)}
      if(ex.size===1&&!name.includes('chamber')){S('box',0x8a96a4,.8,.36,0,.06,.72,1.5);for(let i=0;i<8;i++)S('ball',0xc8d0d8,.76,.1+(i%2)*.45,-.6+(i>>1)*.4,.04,.05,.05)}}
    break}
  case 'Dank Catacombs':{
    const end=name.includes('chamber'), n=+(r.id.match(/pass(\d)/)||[0,0])[1], deep=[.02,.08,.17,.17,.15,.1][n]||.02;
    walls(0x4a5446,.65);
    for(const x of[-.55,0,.55]){S('box',0x141a12,x,.3,-.83,.28,.14,.02);bone(x,-.8)}
    for(let i=0;i<8;i++)Gl('ball',0x7a9a30,R(-.82,.82),R(.45,.62),-.82,.07,.05,.04);
    if(end){S('box',0x9adcf0,0,.05,-.2,.82,.1,.52);S('box',0xc8f0ff,0,.13,-.2,.66,.07,.4);S('box',0x6a6a60,0,.28,-.2,.56,.22,.3);S('box',0x7a7a70,0,.42,-.2,.6,.07,.34)}
    else{W('box',0x24402c,0,deep/2,0,1.76,deep,1.76);
      for(let i=0;i<4;i++)bone(R(-.6,.6),R(-.5,.6));
      for(let i=0;i<3;i++)S('box',0x5a5240,R(-.6,.6),deep+.01,R(-.5,.6),R(.12,.25),.01,R(.08,.18),0,R(0,3),0);
      for(let i=0;i<3;i++)skull(R(-.6,.6),R(-.4,.6))}
    fog(n>=4?3:2,n===4?'#f0f8ff':'#8aa888',n===4?.34:.2); break}
  case 'Massive Tower':{
    const blk=0x6e6a78;
    const candela=(x,z)=>{S('cyl',0x22222a,x,.24,z,.03,.48,.03);S('box',0x22222a,x,.47,z,.22,.02,.02);for(const e of[-.1,0,.1]){S('cyl',0xe8dfc8,x+e,.53,z,.035,.1,.035);Gl('ball',0xffc050,x+e,.61,z,.04,.07,.04)}};
    const spiral=()=>{S('cyl',0x4a4654,0,.45,0,.2,.9,.2);for(let i=0;i<11;i++){const a=Math.PI/2+i*.55,x=Math.cos(a)*.45,z=Math.sin(a)*.45;S('box',0x8a8494,x,.04+i*.075,z,.42,.07,.2,0,-a,0);S('cyl',0x2a2a32,x*1.45,.16+i*.075,z*1.45,.025,.24,.025)}};
    if(name.includes('library')){walls(0x5a5248,.8);for(let k=0;k<3;k++){const x=-.56+k*.56;S('box',0x5a3418,x,.36,-.74,.48,.72,.16);for(let j=0;j<15;j++)S('box',[0x8a2a2a,0x2a4a7a,0x6a6a2a,0xd8c8a0][R(0,4)|0],x-.18+(j%5)*.09,.13+(j/5|0)*.22,-.65,.065,.16,.04)}
      S('box',0x3a2a20,0,.24,.1,.8,.07,.4);for(const x of[-.34,.34])S('box',0x2a1c14,x,.11,.1,.08,.22,.34);for(const x of[-.22,.24]){S('box',0x6a3030,x,.2,.5,.24,.08,.22);S('box',0x6a3030,x,.36,.6,.24,.28,.05)}candle(.3,.05)}
    else if(name.includes('top of')){walls(blk,.34,true);S('disc',0x3a3644,0,.008,0,1.5,.012,1.5);
      for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.8,b=a+Math.PI*.8,p=[Math.cos(a)*.66,Math.sin(a)*.66],q=[Math.cos(b)*.66,Math.sin(b)*.66],dx=q[0]-p[0],dz=q[1]-p[1];Gl('box',0xd04070,(p[0]+q[0])/2,.024,(p[1]+q[1])/2,Math.hypot(dx,dz),.008,.02,0,-Math.atan2(dz,dx),0)}
      Gl('ring',0xd04070,0,.024,0,1.34,1.34,.15,Math.PI/2,0,0);S('cyl',0x5a5266,0,.2,0,.16,.4,.16);S('box',0x6a3020,0,.43,0,.34,.07,.24);Gl('box',0xfff0c0,0,.475,0,.3,.008,.2);
      for(const x of[-.62,.62]){S('box',0x6a4a30,x,.2,-.45,.3,.05,.6);for(let k=0;k<3;k++){S('cyl',0x8a8a90,x,.25,-.65+k*.2,.05,.06,.05);Gl('ball',[0x50ff80,0x60a0ff,0xff60c0][k],x,.33,-.65+k*.2,.11,.13,.11)}}}
    else if(name.includes('corridor')){walls(0x26242e,.72);for(const x of[-.5,0,.5])for(const z of[-.42,.42])S('box',0x3a3844,x,.36,z,.1,.72,.1);S('box',0x1a181e,0,.004,0,1.78,.008,.7)}
    else if(name.includes('stairs')||name.includes('second')||name.includes('in the tower')){walls(blk,.55);spiral();candle(-.68,-.68);candle(.68,-.68);
      if(name.includes('in the tower')){Gl('ring',0xfff0b0,0,1,0,.55,.55,.6,Math.PI/2,0,0);for(const x of[-.66,.66])Gl('ball',0xc0e0ff,x,.55,.3,.09,.11,.09)}}
    else if(name.includes('massive')&&r.id.startsWith('first')){walls(blk,.8);for(let y=.2;y<.8;y+=.2)S('box',0x2a2832,0,y,-.832,1.7,.012,.005);candela(-.62,-.6);candela(.62,-.6);for(const x of[-.7,.7])for(let k=0;k<4;k++)S('box',0xd0d0d0,x,.68-k*.05,-.74,.3-k*.06,.005,.005,0,k%2?.8:-.8,0)}
    else if(name.includes('massive')||name.includes('beside')){const tx=name.includes('beside')?0:0,tz=-.45;
      S('cyl',0x6e6a78,tx,.75,tz,.66,1.5,.66);for(let y=.2;y<1.5;y+=.22)S('cyl',0x54505e,tx,y,tz,.68,.02,.68);S('cone',0x3a3648,tx,1.7,tz,.8,.42,.8);
      S('box',0x14101a,tx,.18,tz+.33,.2,.36,.03);S('arch',0xa8a0b0,tx,.36,tz+.34,.22,.22,.5);for(const y of[.75,1.15])Gl('box',0xffc050,tx,y,tz+.335,.06,.12,.01);
      for(let i=0;i<5;i++)rock(R(-.8,.8),R(.2,.75),R(.1,.24),0x3c3438);for(const x of[-.82,.82])S('box',0x2e2a30,x,.55,-.4,.16,1.1,.8)}
    else if(name.includes('passage')){walls(0x342a2c,.55);for(let i=0;i<8;i++)rock(i%2?-.68:.68,-.7+i*.2,R(.18,.3),0x3a3034);Gl('ball',0xa0e8d0,0,.5,-.7,.08,.08,.08);fog(1,'#90d0c0',.18)}
    else{for(let i=0;i<10;i++)rock(R(-.75,.75),R(-.75,.75),R(.1,.3),0x3c3438);for(const [x,z] of[[-.8,-.7],[.8,-.7]])S('box',0x2e2a30,x,.55,z,.2,1.1,.4);fog(1,'#806070',.16)}
    break}
  case 'Caverns of Doom':{  // grisly room text, shown with symbols rather than gore
    for(let i=0;i<4;i++){const [x,z]=spot(i);rock(x*1.2,z*1.2,R(.16,.3),0x3a3034)}
    pool(0,0,1.5,0x3a1418); fog(2,'#8a3038',.2);
    const n=+(r.id.match(/doom(\d*)/)[1]||0);
    if(n===1){S('cyl',0x3a2a24,0,.04,-.2,.8,.08,.8);S('box',0x4a3020,0,.55,-.2,.08,1,.08);S('box',0x4a3020,0,.8,-.2,.52,.08,.08)}
    else if(n===3){for(let i=0;i<6;i++)S('ring',0x7a3a44,R(-.2,.2),.05+i*.05,R(-.3,.1),.7-i*.09,.7-i*.09,1.2,Math.PI/2+R(-.2,.2),R(-.2,.2),0)}
    else if(n===4){for(let i=0;i<14;i++){const x=R(-.55,.55),z=R(-.55,.55);S('ball',0xe8e4d8,x,.05,z,.08,.08,.08);S('ball',0x1a2a30,x,.09,z,.03,.02,.03)}}
    else if(n===5){for(let i=0;i<15;i++){const a=i*.42,x=Math.cos(a)*.34,z=Math.sin(a)*.34-.1;S('cyl',0x6a5030,x*.55,.34,z*.6-.04,.025,.8,.025,-Math.sin(a)*.5,0,Math.cos(a)*.5)}S('cone',0x5a3a34,0,.3,-.1,.62,.5,.62)}
    else if(n===6){for(let i=0;i<30;i++)S('cyl',0xb89080,R(-.6,.6),.03,R(-.6,.6),.025,.1,.025,0,R(0,3),Math.PI/2)}
    else if(n===7){for(let i=0;i<7;i++)skull(R(-.6,.6),R(-.55,.55))}
    else if(n===8){S('box',0x14121a,0,.08,-.3,.8,.16,.45);S('box',0x1e1a26,0,.42,-.35,.55,.55,.22);S('cone',0x14121a,0,.82,-.35,.6,.28,.3);for(let i=0;i<9;i++)Gl('box',0xc02030,-.16+(i%3)*.16,.28+(i/3|0)*.14,-.235,.08,.025,.006,0,0,R(-1,1));candle(-.55,-.2);candle(.55,-.2)}
    else if(n===9){for(let i=0;i<14;i++){const y=.08+i*.085,w=.4-i*.024;S('cyl',0xd8d2bd,R(-.04,.04),y,-.2,.04,w+.1,.04,0,R(0,3),R(1,1.57))}S('cyl',0xd8d2bd,0,.65,-.2,.05,1.3,.05);skull(0,-.2)}
    else if(n===10){S('box',0x5a3a24,0,.24,-.3,.6,.46,.4);S('cone',0x4a2e1c,0,.6,-.3,.86,.28,.6,0,Math.PI/4,0);S('box',0x100a08,0,.16,-.09,.18,.3,.02);for(let i=0;i<8;i++)S('box',0x8a8a90,-.24+(i%4)*.16,.14+(i/4|0)*.22,-.085,.018,.018,.04)}
    else if(n===11||n===12){S('box',0x2a2630,0,1,-.35,1.3,.07,.07);for(let k=0;k<5;k++){const x=-.52+k*.26,l=R(.3,.55);for(let y=0;y<l;y+=.08)S('ring',0x6a6a72,x,.95-y,-.35,.08,.08,.6,0,(y/.08)%2?1.57:0,0);S('arch',0x9a9aa2,x,.93-l,-.35,.1,.1,1,Math.PI,0,0)}}
    else if(n===13){pool(0,0,1.2,0x2a1c0c);for(let i=0;i<8;i++)rock(R(-.4,.4),R(-.4,.4),R(.08,.16),0x3a2a14);fog(1,'#806830',.22)}
    else{for(let i=0;i<9;i++)bone(R(-.65,.65),R(-.65,.65));skull(R(-.4,.4),R(-.4,.4))}
    break}
  case 'Torture Chambers':{
    const wood=0x6a4628, iron=0x55555e;
    if(name.includes('blue')){walls(0x3a5a9a,.65);S('box',0x1c3a7a,0,.008,0,1.7,.012,1.7);for(let i=0;i<30;i++)S('box',0x3a6ac0,R(-.8,.8),.016,R(-.8,.8),.07,.004,.07);
      S('box',0x6a3a8a,0,.12,-.55,.8,.18,.3);S('box',0x6a3a8a,0,.34,-.68,.8,.3,.08);S('box',0x8ac0e8,0,.17,-.14,.48,.05,.26);for(const x of[-.2,.2])S('box',0x5a90c0,x,.07,-.14,.05,.14,.2)}
    else if(name.includes('oak')){walls(0x5a2a1c,.7);S('box',0x9a6a34,0,.006,0,1.76,.01,1.76);for(const x of[-.55,0,.55])S('box',0x6a4420,x,.75,0,.09,.07,1.76);S('box',0x7a4a22,0,.22,-.2,.7,.06,.4);for(const x of[-.28,.28])S('box',0x5a3418,x,.1,-.2,.07,.2,.32);for(const x of[-.62,.62])candle(x,-.62)}
    else if(name.includes('rack')){walls(0x4a4448,.6);for(const x of[-.2,.2])S('box',wood,x,.22,0,.08,.08,1.1);for(const z of[-.52,.52]){S('cyl',wood,0,.26,z,.11,.54,.11,0,0,Math.PI/2);for(const x of[-.26,.26])S('box',wood,x,.11,z,.09,.22,.12)}for(const x of[-.1,.1])for(const z of[-.36,.36]){S('cyl',0xc8b080,x,.26,z*.95,.02,.3,.02,Math.PI/2,0,0);S('ring',iron,x,.26,z*.55,.09,.09,1.4,Math.PI/2,0,0)}S('ring',iron,.36,.26,-.52,.34,.34,1,0,Math.PI/2,0)}
    else if(name.includes('guillotine')){walls(0x4a3030,.6);for(const x of[-.22,.22])S('box',wood,x,.55,-.15,.09,1.1,.1);S('box',wood,0,1.12,-.15,.56,.09,.12);S('box',0xc8ccd4,0,.86,-.15,.34,.2,.03);S('box',0xc8ccd4,0,.75,-.15,.36,.08,.031,0,0,.28);S('box',wood,0,.3,-.15,.44,.14,.14);S('box',wood,0,.14,.25,.36,.1,.6);pool(.1,.3,.7,0x4a0a10);S('cyl',0x6a5030,.5,.1,.1,.3,.2,.3)}
    else if(name.includes('gallows')){walls(0x3a3438,.45);S('box',wood,0,.06,-.3,1.2,.12,.5);for(const x of[-.55,.55])S('box',wood,x,.6,-.3,.09,1.15,.09);S('box',wood,0,1.16,-.3,1.24,.09,.09);for(const x of[-.3,0,.3]){S('cyl',0xc8b080,x,.95,-.3,.018,.34,.018);S('ring',0xc8b080,x,.72,-.3,.13,.15,1.2)}for(const x of[-.4,.42]){S('ball',0x14121a,x,1.25,-.3,.11,.09,.15);S('cone',0xc89030,x,1.25,-.2,.03,.07,.03,Math.PI/2,0,0)}}
    else if(name.includes('pendulum')){walls(0x3a3440,.7);S('disc',0x050406,0,.012,0,.95,.012,.95);Gl('ring',0x702028,0,.028,0,.98,.98,.2,Math.PI/2,0,0);S('cyl',iron,.2,.8,0,.03,.8,.03,0,0,.5);S('arch',0xc8ccd4,.4,.45,0,.55,.45,1.6,Math.PI,0,.5)}
    else{walls(0x3a2c28,.6);S('box',0x4a4248,-.45,.25,-.55,.55,.5,.4);Gl('box',0xff6020,-.45,.24,-.345,.3,.18,.01);S('cone',0x3a3438,-.45,.72,-.55,.55,.45,.4);flames.push([-.45,TOP+.3,-.3,0xff6020]);S('box',iron,.3,.2,0,.34,.1,.16);S('box',0x3a2a20,.3,.08,0,.18,.16,.14);for(let i=0;i<6;i++)S('cyl',iron,-.55+i*.22,.45,-.82,.025,R(.2,.36),.025)}
    break}
  case 'Fire Tunnels':{
    const lava=(x,z,w,d)=>{Gl('box',0xff5a10,x,.02,z,w,.012,d);for(let i=0;i<6;i++)Gl('box',0xffc030,x+R(-w*.4,w*.4),.029,z+R(-d*.4,d*.4),R(.05,.14),.008,R(.03,.08),0,R(0,3),0);flames.push([x,TOP+.1,z,0xff6020])};
    const rocks=(c,n)=>{for(let i=0;i<n;i++){const [x,z]=spot(i);rock(x*1.15,z*1.15,R(.16,.32),c)}};
    const t=r.id.split('@')[0];
    if(t.startsWith('branch_')&&t!=='branch_7'&&t!=='branch_1'){walls(0x1e2430,.7);for(let i=0;i<12;i++)Gl('box',0x5a80a8,-.75+R(0,1.5),R(.15,.6),-.83,.012,R(.08,.22),.006,0,0,R(-.3,.3));S('box',0x14181f,0,.006,0,1.76,.01,1.76)}
    else if(t==='ent_1'){walls(0x8a6a4a,1.1);rocks(0x7a5a3c,4);Gl('disc',0xbfe0ff,0,1.35,0,.5,.01,.5)}
    else if(t==='ent_2'){walls(0x6a3a2a,.7);rocks(0x5a3426,4);fog(2,'#ff8040',.24)}
    else if(t==='ent_3'){walls(0x5a3024,.55);S('box',0x3a2620,0,.05,.4,1.6,.1,.8);lava(0,-.45,1.7,.7);S('box',0xff7a20,.55,.5,-.82,.2,.9,.04);Gl('box',0xff7a20,.55,.5,-.8,.14,.9,.01)}
    else if(t==='bridge'){lava(0,0,1.8,1.0);for(let i=0;i<9;i++){const z=-.8+i*.2,y=.06+.2*Math.sin(Math.PI*i/8);S('box',i%2?0x5a4a44:0x4c3e3a,0,y,z,.5,.09,.22)}fog(2,'#ff6030',.22)}
    else if(t.startsWith('path_')){const e=t==='path_1'||t==='path_2'?[0,.45,1.8,.8]:[t==='path_3'?.45:-.45,0,.8,1.8];lava(...e);rocks(0x4a2e28,4);if(t==='path_1')for(let i=0;i<5;i++)S('box',0x6a4a3a,-.5+i*.2,.3-i*.055,-.45,.22,.07,.4)}
    else if(t==='tunnel_3'){walls(0x4a241c,.55);for(let i=0;i<4;i++)Gl('ring',[0xff4010,0xff7a20,0xffa030,0xffd040][i],R(-.04,.04),.03+i*.004,0,1.2-i*.3,1.2-i*.3,.2,Math.PI/2,0,0);Gl('disc',0x200804,0,.03,0,.2,.01,.2);flames.push([0,TOP+.1,0,0xff6020])}
    else if(t==='tunnel_1'||t==='tunnel_2'){walls(0x4a241c,.55);lava(0,-.42,1.74,.6);for(let i=0;i<5;i++)Gl('box',0xff6a18,R(-.8,.8),R(.1,.4),-.83,.02,R(.12,.3),.006,0,0,R(-.6,.6))}
    else if(t==='tunnel_4'||t==='tunnel_5'||t==='tunnel_6'){walls(0x4a4a50,.6);rocks(0x55555c,4);for(let i=0;i<4;i++){const x=R(-.5,.5),z=R(-.4,.5);pool(x,z,.3,0x60a0b0);S('cone',0xd8f0ff,x,.2,z,.08,.4,.08)}fog(t==='tunnel_4'?3:5,'#e8f4ff',.26);if(t==='tunnel_4')Gl('box',0xff7a20,0,.2,-.82,.5,.4,.008)}
    else{walls(0x4a2c24,.6);rocks(0x3c2c2a,4);Gl('box',0xff7a20,t==='branch_7'?0:.3,.02,-.5,.7,.008,.5);flames.push([0,TOP+.3,-.6,0xff6020])}
    break}
  case "Udgaard Streets":
  case "Watchtowers":
  case "Udgaard Shops":
  case "Udgaard Temple":
  case "Guards & Jail":
  case "The Chicken's Rest":
  case "Udgaard Market":
  case "River & Outskirts":
  case "The Moot Hall":
  case "Moot Upstairs":
  case "Beyond: Udgaard":
    udgaard({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case 'Imperial Highway':
  case 'Imperial Forest':
  case 'Temple of the Celestial Dragon':
  case 'Halls of the Seasons':
  case 'The Wheel of Time':
  case 'Beyond: Mt Chen':
    mtchen({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Prairie & Forest":
  case "Great Bay Docks":
  case "Celestial City Streets":
  case "Gates & Market":
  case "Shops of Yamato":
  case "Imperial Palace":
  case "Imperial Suite":
  case "Training Hall & Dungeons":
  case "Old Trail & Temple":
  case "Beyond: Yamato":
  case "Ruined Roads":
  case "Square & Shrines":
  case "Shops of Old Yamato":
  case "Houses & Bunkhouses":
  case "Path of Evil":
  case "Forest Path & Ruins":
  case "Beyond: Yamato Ruins":
    yamato({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "The River":
  case "Light Forest":
  case "Dense Forest":
  case "Deep, Dark Forest":
  case "Clearing & Cabin":
  case "Caves, Hill & Tower":
  case "Spider Webs":
  case "Beyond: Haon Dor":
    haon({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Woods & Clearing":
  case "Mouse Holes":
  case "The Giant House":
  case "The Toy Shelves":
  case "Heating Pipes":
  case "The Stream":
  case "Pixie Clearing":
  case "Beyond: The Toy Maker's":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Secret Rooms":
  case "Hall of Heroes":
  case "Beyond: Hall of Heroes":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "The Killing Fields":
  case "Beyond: The Killing Fields":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "The Ogre Tunnels":
  case "Beyond: The Ogre Tunnels":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Elfdom":
  case "Beyond: Elfdom":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Halfling Town":
  case "Beyond: Halfling Town":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "White Grove":
  case "Black Grove":
  case "White Moat":
  case "Black Moat":
  case "Beyond: The Forest Moats":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Moochan Tandor":
  case "The Slave Pit":
  case "The Fungus Farm":
  case "Beyond: Ogre Lands":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "White Gatehouse":
  case "White Walls":
  case "White Keep":
  case "White Gardens":
  case "White Yards":
  case "White Dungeon":
  case "Beyond: The White Castle":
  case "Secret Rooms":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Black Gatehouse":
  case "Black Walls":
  case "Black Keep":
  case "Black Gardens":
  case "Black Yards":
  case "Black Dungeon":
  case "Beyond: The Black Castle":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Forest Path":
  case "Warntz Forest":
  case "Lakeshore & Forest Edge":
  case "The Burrow Store":
  case "Zendar Hills":
  case "Tarceanian Mountains":
  case "Beyond: Warntz":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "The Lake Shore":
  case "Below the Surface":
  case "The Lake Depths":
  case "Underwater Caves":
  case "Terantis Village":
  case "Merfolk Mines":
  case "Guard Barracks":
  case "Merfolk Castle":
  case "Castle Dungeon":
  case "The Black Tower":
  case "Beyond: Neptune":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "City Walls & Gates":
  case "Streets & Squares":
  case "River & Wharves":
  case "Cathedral of Midgaard":
  case "School of Magic":
  case "Shops & Trades":
  case "Inns & Taverns":
  case "Guard & Civic":
  case "Stables":
  case "City Park":
  case "Colosseum":
  case "The Rainbow":
  case "Beyond: Mage Guild":
  case "Beyond: Midgaard Walls":
  case "Beyond: Midgaard Houses":
  case "Beyond: Midgaard Sewers":
  case "Beyond: Asgaard":
  case "Beyond: The King's Castle":
  case "Beyond: Paladin Guild":
  case "Beyond: Cleric Guild":
  case "Beyond: Tor's Bay":
  case "Beyond: Cypress Forest":
  case "Beyond: Fighter Guild":
  case "Beyond: The Moor":
  case "Beyond: The Arena":
  case "Beyond: Etznab":
  case "Beyond: The Ratlands":
  case "Beyond: Sorcerer's Guild":
  case "Beyond: The Academy":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Woodland Trail":
  case "Grain & Corn":
  case "Vegetable Fields":
  case "Berry & Melon Patches":
  case "Orchards":
  case "Farm Land":
  case "Farmhouse & Road":
  case "Barn, Stable & Pens":
  case "Pastures":
  case "Dirt Paths":
  case "Meadows & Grassland":
  case "The Pond":
  case "Pond Banks":
  case "Beyond: Tor's Bay Road":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "Cypress Woods":
  case "Cypress Trail & West Gate":
  case "Cypress Stable Yard":
  case "Cypress Clearings":
  case "Cypress Hidden Hollows":
  case "Cypress River":
  case "Cypress Tree Circle":
  case "Etz-Nab Northern Edge":
  case "Etz-Nab Northern Woods":
  case "Etz-Nab Central Trail":
  case "Etz-Nab Main Woods":
  case "Etz-Nab Deep Woods":
  case "Etz-Nab Dark Woods":
  case "Etz-Nab Creek & Waterfall":
  case "Etz-Nab Ancient Tree":
  case "Beyond: Midgaard":
  case "Beyond: Nymgaard":
  case "Beyond: Goblin Caves":
  case "Beyond: Barnham's Farm":
  case "Beyond: Haunted":
  case "Beyond: Youth":
  case "Beyond: Knights of Honor Hall":
  case "Beyond: A Clan Hall":
  case "Beyond: Seren":
  case "Beyond: Research Lab":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case "I: The First Plane":
  case "I: Bridge and Caverns":
  case "I: Marble Courts":
  case "I: Rocky Tunnel":
  case "Beyond: a clan hall":
  case "Beyond: the Volcano":
  case "II: Dwellings and Oddities":
  case "II: Molting Cave":
  case "II: Tar Pits":
  case "III: Ananta's Lair":
  case "III: Fire Pits":
  case "III: The Third Plane":
  case "Beyond: Hades IV":
  case "IV: Gates and Castle":
  case "IV: Maze of Shadows":
  case "IV: The Shadow Plane":
  case "Beyond: Hades III":
  case "Beyond: Hades V":
  case "V: Illusions":
  case "V: The Lake Shore":
  case "V: Graveyard and Underground":
  case "V: Throne and Lair":
  case "V: Under the Fire Lake":
  case "Beyond: Hades VI":
  case "VI: Deep in the Abyss":
  case "VI: Bridge and Platform":
  case "VI: Edge of the Abyss":
  case "VI: Bottom of the Abyss":
  case "VI: Edge of Infinity":
  case "VI: Clinging to the Edge":
  case "Beyond: Hades VII":
  case "Beyond: the Nether Realm":
  case "VII: Torment of the Infidel":
  case "VII: Torment of the Avaricious":
  case "VII: Paths of the Worldly":
  case "VII: Torment of the Glutton":
  case "VII: Soul-Sellers":
  case "VII: Torment of the Lustful":
  case "VII: Torment of the Proud":
  case "VII: Torment of the Vain":
  case "Beyond: Hades VIII":
  case "VIII: Paths of the Wicked":
  case "VIII: Death Trap":
  case "VIII: Torment of the Deceiver":
  case "VIII: Torment of the Murderer":
  case "VIII: Soul-Sellers":
  case "VIII: Torment of the Slanderous":
  case "VIII: Torment of the Suicide":
  case "VIII: Torment of the Thief":
  case "VIII: Torment of the Treacherous":
    around({r,R,S,Gl,W,flames,mist,ex,TOP});break;
  case 'The Lower Domain':
    walls(0x7a6a44,.55);
    if(name.includes('portal room')){  // an upright ring gate with a rippling surface and rune stones
      const y=.82, z=.05;
      S('box',0x4a4e5a,0,.04,z,1.35,.08,.55); S('box',0x5a5f6c,0,.1,z,1.05,.06,.4); S('box',0x5a5f6c,0,.05,z+.36,.7,.07,.2);
      for(const x of[-.5,.5])S('box',0x6a6f7c,x,.2,z,.24,.2,.3);
      S('ring',0x7c828f,0,y,z,1.3,1.3,2.4); S('ring',0x3c404c,0,y,z,1.14,1.14,2.6);
      Gl('disc',0x1c58b8,0,y,z,1.08,.03,1.08,Math.PI/2,0,0);
      for(const [w,c] of[[.86,0x3a8ae0],[.58,0x6cc0f8],[.3,0xc8f0ff]])for(const e of[-.03,.03])Gl('ring',c,R(-.02,.02),y+R(-.02,.02),z+e,w,w,.25);
      for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/10,x=Math.cos(a)*.655,h=y+Math.sin(a)*.655;
        S('box',0x2c303a,x,h,z,.11,.11,.2,0,0,a+Math.PI/4); for(const e of[-.11,.11])Gl('box',0xffc860,x,h,z+e,.05,.05,.02,0,0,a+Math.PI/4)}
      for(const x of[-.065,.065])Gl('ring',0xffe0a0,x,y+.77,z,.14,.11,.5);  // the infinity sign carved on the portal
      flames.push([0,TOP+y,z+.12,0x50a8ff]); flames.push([0,TOP+y,z-.12,0x50a8ff]); fog(2,'#70b0ff',.22)}
    else if(name.includes('gold')||name.includes('silver')||name.includes('platinum')){const c=name.includes('gold')?0xe8c040:name.includes('silver')?0xc8d0d8:0xe0e8f0;S('box',c,0,.01,0,1.6,.02,1.6);for(const x of[-.66,.66])pillar(x,-.55,.8,c);S('box',c,0,.16,-.4,.5,.32,.24)}
    else if(name.includes('prison')){for(let i=-7;i<=7;i++)S('cyl',0x22222a,i*.11,.28,.1,.03,.56,.03);Gl('cone',0x8030c0,0,.4,-.4,.3,.6,.3)}
    else if(name.includes('bed')){S('box',0x6a1830,-.3,.14,-.3,.45,.12,.8);S('box',0xe8e0d0,-.3,.23,-.6,.36,.08,.18)}
    else if(name.includes('mirror')){Gl('box',0xbfe8ff,0,.4,-.8,.7,.6,.03)}
    else if(name.includes('dining')){S('box',0x6a4628,0,.2,0,1.1,.06,.4);for(const x of[-.3,.3])candle(x,0)}
    else{for(const x of[-.66,.66])pillar(x,-.55,.85,0x6a9a70);flame(0,.45,-.6,0x80ffb0)}
    break;
  case 'Harnack Caverns':
    for(const [x,z] of corners){rock(x*1.15,z*1.15,R(.35,.65),0x585c68);rock(x*.8,z*1.2,R(.15,.3),0x40444e)}
    if(name.includes('granite'))for(let i=0;i<3;i++)rock(R(-.4,.4),R(-.4,.4),R(.08,.18),0x8a8890); fog(1,'#708090',.2); break;
  case 'Ageless Chambers':
    walls(0x3a5a50,.45);for(let i=0;i<5;i++)Gl('ball',0x60ffc0,R(-.7,.7),R(.15,.5),R(-.7,.7),.04,.05,.04);
    if(name.includes('chamber'))for(const x of[-.6,.6])pillar(x,-.55,.7,0x5a7a70);else pool(R(-.3,.3),R(-.3,.3),.8,0x123028); fog(2,'#60c0a0',.18); break;
  case 'Endless Stair':
    for(let i=0;i<10;i++){const a=i*.63;S('box',0x8c7cac,Math.cos(a)*.52,.03+i*.08,Math.sin(a)*.52,.4,.07,.2,0,-a,0)}S('cyl',0x5a4a7a,0,.45,0,.22,.9,.22); flame(-.66,.4,-.66,0xb080ff); break;
  case 'Ancient Temple':
    for(const x of[-.66,.66])for(const z of[-.5,.5])pillar(x,z,R()<.3?R(.3,.5):.9,0x8a6a6a);
    if(name.includes('lair')){Gl('cone',0xff3020,0,.55,-.2,.4,.9,.4);skull(-.4,.4);skull(.4,.45);bone(0,.5);fog(3,'#ff5040',.28)}
    else{flame(0,.4,-.6,0xff5040);fog(1,'#804060',.2)} break;
  case 'Beyond: Lower Pits':
    walls(0x3a2a40,.55);if(name.includes('tunnel'))flame(0,.4,-.5,0xff5030);else if(name.includes('blue'))Gl('ball',0x4080ff,0,.35,0,.22,.22,.22);else{skull(-.3,.3);bone(.3,-.2)}fog(2,'#9060a0',.22);break;
  default: // a region with no theme yet: scattered rocks, to be replaced by a themed case
    for(let i=0;i<4;i++){const [x,z]=spot(i);rock(x,z,R(.08,.2))}
  }
  const join=a=>a.length?mergeGeometries(a):null, out={solid:join(solid),glow:join(glow),water:join(water),mist,flames};
  for(const a of[solid,glow,water])a.forEach(g=>g.dispose());
  return out;
}

// speckled ground for each region
const GROUND={"I: The First Plane":["#261109", ["#261109", "#3f1c0f", "#602c18"], "crack"],"I: Bridge and Caverns":["#281f10", ["#281f10", "#42331a", "#654f28"], "crack"],"I: Marble Courts":["#2f2d2a", ["#2f2d2a", "#4d4a45", "#767269"], "crack"],"I: Rocky Tunnel":["#1a130f", ["#1a130f", "#2b2019", "#433127"], "crack"],"Beyond: a clan hall":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"Beyond: the Volcano":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"II: Dwellings and Oddities":["#2c240e", ["#2c240e", "#483c17", "#6e5c23"], "crack"],"II: Molting Cave":["#2d1308", ["#2d1308", "#4a200e", "#723116"], "crack"],"II: Tar Pits":["#100e0d", ["#100e0d", "#1a1815", "#282521"], "crack"],"III: Ananta's Lair":["#0e2318", ["#0e2318", "#173928", "#23583d"], "crack"],"III: Fire Pits":["#311607", ["#311607", "#50250b", "#7b3911"], "crack"],"III: The Third Plane":["#21100a", ["#21100a", "#371a11", "#54281a"], "crack"],"Beyond: Hades IV":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"IV: Gates and Castle":["#26152a", ["#26152a", "#3f2245", "#603469"], "crack"],"IV: Maze of Shadows":["#171323", ["#171323", "#262039", "#3a3158"], "crack"],"IV: The Shadow Plane":["#1e1e23", ["#1e1e23", "#313139", "#4b4b58"], "crack"],"Beyond: Hades III":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"Beyond: Hades V":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"V: Illusions":["#15232a", ["#15232a", "#223945", "#345869"], "crack"],"V: The Lake Shore":["#31130a", ["#31130a", "#501f11", "#7b301a"], "crack"],"V: Graveyard and Underground":["#17211a", ["#17211a", "#26372b", "#3a5442"], "crack"],"V: Throne and Lair":["#2f260e", ["#2f260e", "#4d3f17", "#766023"], "crack"],"V: Under the Fire Lake":["#341d0a", ["#341d0a", "#563011", "#844a1a"], "crack"],"Beyond: Hades VI":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"VI: Deep in the Abyss":["#10151e", ["#10151e", "#1a2231", "#28344b"], "crack"],"VI: Bridge and Platform":["#262a31", ["#262a31", "#3f4550", "#60697b"], "crack"],"VI: Edge of the Abyss":["#1a1a1f", ["#1a1a1f", "#2b2b33", "#43434f"], "crack"],"VI: Bottom of the Abyss":["#101c23", ["#101c23", "#1a2e39", "#284658"], "crack"],"VI: Edge of Infinity":["#131021", ["#131021", "#201a37", "#312854"], "crack"],"VI: Clinging to the Edge":["#171a21", ["#171a21", "#262b37", "#3a4354"], "crack"],"Beyond: Hades VII":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"Beyond: the Nether Realm":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"VII: Torment of the Infidel":["#332f1f", ["#332f1f", "#534d33", "#7f764f"], "crack"],"VII: Torment of the Avaricious":["#1e1e0e", ["#1e1e0e", "#313117", "#4b4b23"], "crack"],"VII: Paths of the Worldly":["#231a13", ["#231a13", "#392b1f", "#584230"], "crack"],"VII: Torment of the Glutton":["#2c1d0c", ["#2c1d0c", "#483014", "#6e4a1e"], "crack"],"VII: Soul-Sellers":["#1a1324", ["#1a1324", "#2b203c", "#43315c"], "crack"],"VII: Torment of the Lustful":["#281518", ["#281518", "#422228", "#65343d"], "crack"],"VII: Torment of the Proud":["#2a2823", ["#2a2823", "#454239", "#696558"], "crack"],"VII: Torment of the Vain":["#1c282d", ["#1c282d", "#2e424a", "#466572"], "crack"],"Beyond: Hades VIII":["#1a1a1e", ["#1a1a1e", "#2b2b31", "#43434b"], "crack"],"VIII: Paths of the Wicked":["#1e1715", ["#1e1715", "#312622", "#4b3a34"], "crack"],"VIII: Death Trap":["#310707", ["#310707", "#500b0b", "#7b1111"], "crack"],"VIII: Torment of the Deceiver":["#1e1708", ["#1e1708", "#31260e", "#4b3a16"], "crack"],"VIII: Torment of the Murderer":["#341507", ["#341507", "#56220b", "#843411"], "crack"],"VIII: Soul-Sellers":["#1a1021", ["#1a1021", "#2b1a36", "#432853"], "crack"],"VIII: Torment of the Slanderous":["#230808", ["#230808", "#390e0e", "#581616"], "crack"],"VIII: Torment of the Suicide":["#15181f", ["#15181f", "#222833", "#343d4f"], "crack"],"VIII: Torment of the Thief":["#261f0e", ["#261f0e", "#3f3317", "#604f23"], "crack"],"VIII: Torment of the Treacherous":["#18242c", ["#18242c", "#283c48", "#3d5c6e"], "crack"],"Cypress Woods":["#24381e", ["#24381e", "#35502a", "#5a4a30"], "blot"],"Cypress Trail & West Gate":["#4a5a2c", ["#4a5a2c", "#6a6a3a", "#9a7c54"], "blot"],"Cypress Stable Yard":["#5a3e24", ["#5a3e24", "#7a5a38", "#8a8a5a"], "blot"],"Cypress Clearings":["#4a7a2c", ["#4a7a2c", "#6a9a3a", "#c0b060"], "blot"],"Cypress Hidden Hollows":["#2e2418", ["#2e2418", "#46382a", "#5a6a34"], "blot"],"Cypress River":["#1e4a60", ["#1e4a60", "#2e6880", "#8a8260"], "blot"],"Cypress Tree Circle":["#1e3a2a", ["#1e3a2a", "#2e5a3a", "#60a070"], "blot"],"Etz-Nab Northern Edge":["#4a5a2c", ["#4a5a2c", "#6a7a3a", "#9a7c54"], "blot"],"Etz-Nab Northern Woods":["#34502a", ["#34502a", "#486a30", "#6a5a34"], "blot"],"Etz-Nab Central Trail":["#4a3e24", ["#4a3e24", "#6a5a34", "#b09060"], "blot"],"Etz-Nab Main Woods":["#243e1c", ["#243e1c", "#365828", "#5a4a2c"], "blot"],"Etz-Nab Deep Woods":["#14261a", ["#14261a", "#1e3a26", "#3a3424"], "blot"],"Etz-Nab Dark Woods":["#10141c", ["#10141c", "#1c2430", "#2a2a28"], "blot"],"Etz-Nab Creek & Waterfall":["#1e4a5a", ["#1e4a5a", "#386a70", "#70705a"], "blot"],"Etz-Nab Ancient Tree":["#3e2e1c", ["#3e2e1c", "#4a5a2c", "#6a5a3a"], "blot"],"Beyond: Midgaard":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Nymgaard":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Goblin Caves":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Barnham's Farm":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Haunted":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Youth":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Knights of Honor Hall":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: A Clan Hall":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Seren":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Beyond: Research Lab":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "blot"],"Woodland Trail":["#2e4a22", ["#2e4a22", "#4a6a34", "#6a5034"], "blot"],"Grain & Corn":["#6a5028", ["#6a5028", "#8a6e38", "#c8a840"], "blot"],"Vegetable Fields":["#4a3420", ["#4a3420", "#6a4a2a", "#3a6a2c"], "blot"],"Berry & Melon Patches":["#4a3420", ["#4a3420", "#6a4a2a", "#8a3a68"], "blot"],"Orchards":["#3e5c24", ["#3e5c24", "#5a7c34", "#8a3a2a"], "blot"],"Farm Land":["#5a3a20", ["#5a3a20", "#7a5630", "#4a6a2c"], "blot"],"Farmhouse & Road":["#7a6040", ["#7a6040", "#9a7c54", "#5a7a34"], "crack"],"Barn, Stable & Pens":["#5a3e24", ["#5a3e24", "#7a5a38", "#c0a050"], "blot"],"Pastures":["#4a7a28", ["#4a7a28", "#6a9a3a", "#c8c040"], "blot"],"Dirt Paths":["#7a5e3c", ["#7a5e3c", "#9a7c54", "#5a7a34"], "crack"],"Meadows & Grassland":["#4e8a2c", ["#4e8a2c", "#72aa40", "#e0d040"], "blot"],"The Pond":["#24586e", ["#24586e", "#3a7890", "#8a8260"], "blot"],"Pond Banks":["#4a5a30", ["#4a5a30", "#6a5030", "#3a6a80"], "blot"],"Beyond: Tor's Bay Road":["#3a3a42", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"City Walls & Gates":["#6a665e", ["#5a564e", "#7a766e", "#4a463e"], "crack"],"Streets & Squares":["#7a6e5e", ["#6a5e4e", "#8a7e6e", "#5a5044"], "crack"],"River & Wharves":["#5a6258", ["#4a5248", "#6a7268", "#2a5a70"], "blot"],"Cathedral of Midgaard":["#8a7e80", ["#7a6e70", "#9a8e90", "#6a5a60"], "crack"],"School of Magic":["#4a4458", ["#3a3448", "#5a5468", "#6a4a8a"], "blot"],"Shops & Trades":["#7a6448", ["#6a5438", "#8a7458", "#5a4430"], "blot"],"Inns & Taverns":["#5a3e2e", ["#4a2e1e", "#6a4e3e", "#3a2418"], "blot"],"Guard & Civic":["#6a665e", ["#5a564e", "#7a766e", "#8a2a2a"], "crack"],"Stables":["#8a6e40", ["#7a5e30", "#9a7e50", "#c0a050"], "blot"],"City Park":["#4e7a30", ["#3e6a24", "#5e8a3c", "#8aa850"], "blot"],"Colosseum":["#9a8a68", ["#8a7a58", "#aa9a78", "#c0b090"], "crack"],"The Rainbow":["#7a90c8", ["#8aa0d8", "#c8d0f0", "#6a80b8"], "blot"],"Beyond: Mage Guild":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Midgaard Walls":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Midgaard Houses":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Midgaard Sewers":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Asgaard":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: The King's Castle":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Paladin Guild":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Cleric Guild":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Tor's Bay":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Cypress Forest":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Fighter Guild":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: The Moor":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: The Arena":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Etznab":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: The Ratlands":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: Sorcerer's Guild":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"Beyond: The Academy":["#4a4a52", ["#3a3a42", "#5a5a62", "#6a6a50"], "crack"],"The Lake Shore":["#6a6a54", ["#5a5a46", "#7a7a62", "#2a5a70"], "blot"],"Below the Surface":["#24485c", ["#1c3c50", "#2e566a", "#6a7a58"], "blot"],"The Lake Depths":["#2c1414", ["#200e10", "#40201c", "#301818"], "blot"],"Underwater Caves":["#1e2830", ["#161e26", "#2c3a42", "#222c36"], "crack"],"Terantis Village":["#5a6a60", ["#4a5a52", "#6a7a6c", "#7a7a60"], "blot"],"Merfolk Mines":["#34302c", ["#2a2624", "#44403a", "#504a40"], "crack"],"Guard Barracks":["#3a4c52", ["#30424a", "#46585e", "#526468"], "blot"],"Merfolk Castle":["#3a585c", ["#30484c", "#46686a", "#527476"], "blot"],"Castle Dungeon":["#182224", ["#10181a", "#242e30", "#1c282a"], "crack"],"The Black Tower":["#141018", ["#0e0a12", "#221c28", "#1a1420"], "crack"],"Beyond: Neptune":["#4a4a4a", ["#3a3a3a", "#5a5a5a", "#444444"], "blot"],"Forest Path":["#3a4a26", ["#2e3c1e", "#54482e", "#46562c"], "blot"],"Warntz Forest":["#1e2c16", ["#16220f", "#34402a", "#3a2e1e"], "blot"],"Lakeshore & Forest Edge":["#5a6a32", ["#4a5a28", "#7a7a50", "#6a5a3a"], "blot"],"The Burrow Store":["#4a3220", ["#3a2618", "#5a4028", "#6a4c30"], "blot"],"Zendar Hills":["#7a7260", ["#6a6250", "#8a826c", "#5a6a3a"], "crack"],"Tarceanian Mountains":["#686470", ["#5a5662", "#7a7682", "#8a8690"], "crack"],"Beyond: Warntz":["#4a4a4a", ["#3a3a3a", "#5a5a5a", "#444444"], "blot"],"Black Gatehouse":["#2c2834", ["#2c2834", "#2c2834", "#2c2834"], "blot"],"Black Walls":["#24202c", ["#24202c", "#24202c", "#24202c"], "blot"],"Black Keep":["#2a1810", ["#2a1810", "#2a1810", "#2a1810"], "blot"],"Black Gardens":["#242c1c", ["#242c1c", "#242c1c", "#242c1c"], "blot"],"Black Yards":["#2a2630", ["#2a2630", "#2a2630", "#2a2630"], "blot"],"Black Dungeon":["#1a1a20", ["#1a1a20", "#1a1a20", "#1a1a20"], "blot"],"Beyond: The Black Castle":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"White Gatehouse":["#8a867a", ["#8a867a", "#8a867a", "#8a867a"], "blot"],"White Walls":["#7a766a", ["#7a766a", "#7a766a", "#7a766a"], "blot"],"White Keep":["#6a3a24", ["#6a3a24", "#6a3a24", "#6a3a24"], "blot"],"White Gardens":["#46582e", ["#46582e", "#46582e", "#46582e"], "blot"],"White Yards":["#9a9284", ["#9a9284", "#9a9284", "#9a9284"], "blot"],"White Dungeon":["#3a3a34", ["#3a3a34", "#3a3a34", "#3a3a34"], "blot"],"Beyond: The White Castle":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Secret Rooms":["#4a2040", ["#5a2a50", "#3a1830", "#6a3460"], "blot"],"Moochan Tandor":["#4a3c30", ["#584a3c", "#38302a", "#665848"], "blot"],"The Slave Pit":["#8a7048", ["#9a8058", "#6a5838", "#aa9068"], "blot"],"The Fungus Farm":["#1e3a28", ["#284a34", "#142a1c", "#305a40"], "blot"],"Beyond: Ogre Lands":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"White Grove":["#56683a", ["#667a46", "#46582e", "#78884e"], "blot"],"Black Grove":["#2a2a20", ["#343428", "#1e1e16", "#3e3e30"], "blot"],"White Moat":["#46582e", ["#56683a", "#36481e", "#667a46"], "blot"],"Black Moat":["#2a2a20", ["#343428", "#1e1e16", "#3e3e30"], "blot"],"Beyond: The Forest Moats":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Halfling Town":["#4a5a2a", ["#586a30", "#384820", "#687a3a"], "blot"],"Beyond: Halfling Town":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Elfdom":["#2e4a2a", ["#385830", "#1e3420", "#446a38"], "blot"],"Beyond: Elfdom":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Secret Rooms":["#2c2838",["#38304a","#1c1a26","#463c58"],"blot"],"The Ogre Tunnels":["#3a4430", ["#48543a", "#2a3224", "#566244"], "blot"],"Beyond: The Ogre Tunnels":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"The Killing Fields":["#2a2420", ["#383028", "#1a1614", "#463a30"], "crack"],"Beyond: The Killing Fields":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Hall of Heroes":["#4a2a20", ["#5c342a", "#36201a", "#6a4034"], "flag"],"Beyond: Hall of Heroes":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Woods & Clearing":["#58782e", ["#6a8c3a", "#425c22", "#7a9c48"], "blot"],"Mouse Holes":["#4a3624", ["#5a442e", "#34261a", "#6a5238"], "blot"],"The Giant House":["#5e4430", ["#70523a", "#483424", "#7e5e44"], "flag"],"The Toy Shelves":["#2a1e1c", ["#382a26", "#1c1412", "#46342e"], "flag"],"Heating Pipes":["#24140f", ["#341e16", "#180c08", "#44281c"], "crack"],"The Stream":["#1e5070", ["#2a6488", "#143c58", "#347098"], "blot"],"Pixie Clearing":["#4a6a30", ["#5a7e3a", "#385222", "#6a8e46"], "blot"],"Beyond: The Toy Maker's":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"The River":["#2a5466",['#34667a', '#1e4454', '#3e768a'],"blot"],"Light Forest":["#4e6a34",['#5e7c3e', '#3e5428', '#70904a'],"blot"],"Dense Forest":["#33482a",['#3f5834', '#24341e', '#4a663c'],"blot"],"Deep, Dark Forest":["#1e2a22",['#27362c', '#141e18', '#324438'],"blot"],"Clearing & Cabin":["#5e5434",['#70643e', '#463e26', '#80744a'],"blot"],"Caves, Hill & Tower":["#48423a",['#565046', '#302c26', '#645c50'],"crack"],"Spider Webs":["#343840",['#444a54', '#22262e', '#5a606a'],"crack"],"Beyond: Haon Dor":["#4a5434",['#5a6440', '#384028', '#6a744c'],"blot"],"Prairie & Forest":["#6a7038", ["#7a8044", "#58602e", "#8a8a4a"], "blot"],"Great Bay Docks":["#1e4a64", ["#2a5a76", "#143850", "#34667e"], "blot"],"Celestial City Streets":["#6a645a", ["#7a7468", "#585248", "#868070"], "cobble"],"Gates & Market":["#746a58", ["#867c68", "#60584a", "#928870"], "cobble"],"Shops of Yamato":["#5c4430", ["#6e5238", "#483424", "#7a5c40"], "flag"],"Imperial Palace":["#5e3428", ["#72402e", "#4a281e", "#824a34"], "flag"],"Imperial Suite":["#60281c", ["#743224", "#4c1e14", "#823a2a"], "flag"],"Training Hall & Dungeons":["#3c3e36", ["#4a4c42", "#2c2e28", "#56584c"], "flag"],"Old Trail & Temple":["#4a5e32", ["#5a703e", "#3a4a26", "#688046"], "blot"],"Beyond: Yamato":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Ruined Roads":["#57503f", ["#676048", "#444032", "#736c56"], "crack"],"Square & Shrines":["#6a6052", ["#7c7260", "#565046", "#8a806c"], "flag"],"Shops of Old Yamato":["#4c3a2c", ["#5c4634", "#3a2c22", "#6a523e"], "flag"],"Houses & Bunkhouses":["#50402e", ["#604e38", "#3e3224", "#6e5a42"], "flag"],"Path of Evil":["#3a120e", ["#541a12", "#240a08", "#6a2414"], "crack"],"Forest Path & Ruins":["#3e4a2e", ["#4e5a3a", "#2e3822", "#5c6844"], "blot"],"Beyond: Yamato Ruins":["#4a5434", ["#5a6440", "#384028", "#6a744c"], "blot"],"Imperial Highway":["#4e5e34",["#5e6e40","#3e4c28","#6e7a48"],"blot"],"Imperial Forest":["#34482a",["#425a34","#243420","#4c6a3c"],"blot"],"Temple of the Celestial Dragon":["#544e56",["#666068","#403c44","#706a72"],"flag"],"Halls of the Seasons":["#5a5448",["#6c6658","#46423a","#767062"],"flag"],"The Wheel of Time":["#2c2630",["#3a3440","#1c1820","#46404c"],"blot"],"Beyond: Mt Chen":["#4a5434",["#5a6440","#384028","#6a744c"],"blot"],"Udgaard Streets":["#dfe6ee",["#c6ced8","#eef3f8","#c6ced8"],"blot"],"Watchtowers":["#5a6a3a",["#6e7e46","#465430","#6e7e46"],"blot"],"Udgaard Shops":["#6e5034",["#80603e","#57402a","#80603e"],"flag"],"Udgaard Temple":["#6a6668",["#7e7a7c","#545052","#7e7a7c"],"flag"],"Guards & Jail":["#4c4a54",["#5c5a66","#3a3842","#5c5a66"],"flag"],"The Chicken's Rest":["#5a3424",["#6e422c","#47291c","#6e422c"],"flag"],"Udgaard Market":["#7a7062",["#8e8474","#625a4e","#8e8474"],"cobble"],"River & Outskirts":["#44583a",["#566e48","#33422c","#566e48"],"blot"],"The Moot Hall":["#5c3c24",["#6e4a2e","#48301c","#6e4a2e"],"flag"],"Moot Upstairs":["#64482c",["#765636","#503a22","#765636"],"flag"],"Beyond: Udgaard":["#3a4a38",["#4a5c46","#2a362a","#4a5c46"],"blot"],'Burial Passages':['#7a6440',['#8e764e','#645232','#9a845a'],'flag'],'Dank Catacombs':['#33402c',['#404e36','#222c1e','#4c5a40'],'blot'],'Massive Tower':['#44404c',['#54505e','#343038','#605c6a'],'flag'],'Caverns of Doom':['#3c2628',['#4a2e30','#281a1c','#583438'],'blot'],'Torture Chambers':['#48403c',['#584e48','#332c2a','#645a52'],'flag'],'Fire Tunnels':['#3a2420',['#4c2e26','#241614','#5c342a'],'crack'],'Upper Tunnels':['#5c4c3a',['#6e5c46','#443829','#7a6a52'],'blot'],'Round & Shattered Tunnels':['#4c4644',['#5e5654','#383432','#6a625e'],'crack'],
  'The Lower Domain':['#5c5236',['#6e6442','#463e28','#7c724e'],'flag'],'Harnack Caverns':['#3c404a',['#4c505c','#2a2e36','#5a5e6a'],'blot'],
  'Ageless Chambers':['#24423a',['#305248','#18302a','#3a6054'],'cobble'],'Endless Stair':['#3c3454',['#4a4266','#2c2640','#584e78'],'flag'],
  'Ancient Temple':['#4a2c2c',['#5c3836','#361e1e','#6a4440'],'flag'],'Beyond: Lower Pits':['#342a3c',['#44384e','#241c2a','#524460'],'cobble'],
  'Beyond: Sanctuary End':['#5a5464',['#6e6878','#464050','#787284'],'cobble'],'Town Streets':['#6a6458',['#7e786a','#524e44','#8a8474'],'cobble'],'Shops and Houses':['#6e5034',['#80603e','#57402a','#8e6c48'],'flag'],
  'Underwood Inn':['#5a3424',['#6e422c','#47291c','#7a4c34'],'flag'],'Rough Tunnel':['#4a4038',['#5c5046','#362e28','#685a4e'],'blot'],
  'Old Road':['#6e5e3e',['#82704a','#54472e','#4a6a34'],'blot'],'Beach and Waves':['#9a8660',['#ae9a72','#7e6c4c','#c0ac80'],'blot'],
  'Cemetery Path':['#3a4034',['#4c5442','#2a2e26','#5a5a48'],'blot'],'Tower Rooms':['#46405e',['#585074','#363048','#686088'],'flag'],
  'Beyond: Isle of the Dead':['#3a2c38',['#4c3a4a','#281e28','#5a4658'],'blot'],'Beyond: Cemetery':['#2c332e',['#3f4a3c','#22261f','#515a50'],'blot'],
  "Beyond: Thieves' Forest":['#7a6a3a',['#8e7c46','#62562e','#4a7a30'],'blot'],'Beyond: The Pit':['#4a2a26',['#5e3630','#361e1c','#703e36'],'cobble'],
  'The Marsh':['#1d2b22',['#2f4630','#14201c','#3a4a2a'],'blot'],'The Graveyard':['#2c332e',['#3f4a3c','#22261f','#515a50'],'blot'],
  'The Black Woods & Shore':['#27222f',['#352e40','#19161f','#433a4e'],'blot'],'The Cathedral':['#4a4458',['#5c566c','#3c3648','#696278'],'flag'],
  'The Ancient Burial Ground':['#3a2c20',['#4e3c2a','#2a1f16','#5a4a34'],'blot'],'The Barren Path':['#8a6444',['#9c7450','#6e4c32','#b08a60'],'crack'],
  'The Shrouded Path':['#1f2a26',['#2c3a30','#141c18','#38443a'],'blot'],'The Landing & Main Street':['#5a4c38',['#6e5e46','#44392a','#2a2620'],'blot'],
  'Sanctuary (underground)':['#403a50',['#544c68','#322c40','#645c78'],'cobble']};
const cache={};
export function ground(region,sand){
  const key=region+(sand?'s':''); if(cache[key])return cache[key];
  const [base,cols,style]=sand?['#17151a',['#242026','#0c0b0e','#322c32'],'blot']:GROUND[region]||['#3a3d48',['#484c5a','#2c2f38','#555a6a'],'blot'], R=rng(key);
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,128,128);
  if(style==='flag'||style==='cobble'){const n=style==='flag'?4:7,s=128/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=cols[R(0,3)|0];x.beginPath();x.roundRect(i*s+1.5+(style==='cobble'&&j%2?s/3:0),j*s+1.5,s-3,s-3,style==='cobble'?s/2.5:3);x.fill()}}
  else{for(let i=0;i<420;i++){x.fillStyle=cols[R(0,3)|0];x.globalAlpha=R(.3,.9);x.beginPath();x.ellipse(R(0,128),R(0,128),R(1,6),R(1,4),R(0,3),0,7);x.fill()}
    x.globalAlpha=1;if(style==='crack'){x.strokeStyle='#4a3020';x.lineWidth=1.4;for(let i=0;i<9;i++){let a=R(0,128),b=R(0,128);x.beginPath();x.moveTo(a,b);for(let k=0;k<5;k++)x.lineTo(a+=R(-18,18),b+=R(-18,18));x.stroke()}}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return cache[key]=t;
}
export const MOOD={"I: The First Plane":"Fiery caverns","I: Bridge and Caverns":"Rope bridge and lit caves","I: Marble Courts":"Pale marble","I: Rocky Tunnel":"A side tunnel","Beyond: a clan hall":"Past the zone","Beyond: the Volcano":"Past the zone","II: Dwellings and Oddities":"Minotaurs, magic and lemonade","II: Molting Cave":"Glowing walls","II: Tar Pits":"Black tar","III: Ananta's Lair":"The serpent","III: Fire Pits":"Pits of flame","III: The Third Plane":"Corpses and ash","Beyond: Hades IV":"Past the zone","IV: Gates and Castle":"Black arches","IV: Maze of Shadows":"Half out of this world","IV: The Shadow Plane":"Grey fog","Beyond: Hades III":"Past the zone","Beyond: Hades V":"Past the zone","V: Illusions":"Places that are not there","V: The Lake Shore":"Round the lake of fire","V: Graveyard and Underground":"Mist and open graves","V: Throne and Lair":"Throne and lair","V: Under the Fire Lake":"Fire overhead","Beyond: Hades VI":"Past the zone","VI: Deep in the Abyss":"Icy rock","VI: Bridge and Platform":"Above the Abyss","VI: Edge of the Abyss":"Looking down","VI: Bottom of the Abyss":"Cold black stone","VI: Edge of Infinity":"Endless dark","VI: Clinging to the Edge":"Holding on","Beyond: Hades VII":"Past the zone","Beyond: the Nether Realm":"Past the zone","VII: Torment of the Infidel":"Heaven out of reach","VII: Torment of the Avaricious":"Clouds of insects","VII: Paths of the Worldly":"Paths between torments","VII: Torment of the Glutton":"The endless table","VII: Soul-Sellers":"Black obsidian","VII: Torment of the Lustful":"Chains","VII: Torment of the Proud":"Like a monastery","VII: Torment of the Vain":"Mirrors","Beyond: Hades VIII":"Past the zone","VIII: Paths of the Wicked":"Shadowed paths","VIII: Death Trap":"Do not enter","VIII: Torment of the Deceiver":"Manure","VIII: Torment of the Murderer":"Flames","VIII: Soul-Sellers":"Black onyx","VIII: Torment of the Slanderous":"Blood","VIII: Torment of the Suicide":"A cold, grey grief","VIII: Torment of the Thief":"Coin out of reach","VIII: Torment of the Treacherous":"Ice","Cypress Woods":"Cypress boughs overhead","Cypress Trail & West Gate":"Dust on the road","Cypress Stable Yard":"Hay and hammer blows","Cypress Clearings":"Light through the trees","Cypress Hidden Hollows":"Close and still","Cypress River":"Running water","Cypress Tree Circle":"A green shimmer","Etz-Nab Northern Edge":"The woods loom ahead","Etz-Nab Northern Woods":"Leaves and birdsong","Etz-Nab Central Trail":"An ancient path","Etz-Nab Main Woods":"Sun in the canopy","Etz-Nab Deep Woods":"Deep and quiet","Etz-Nab Dark Woods":"Shadows gather","Etz-Nab Creek & Waterfall":"Water over stone","Etz-Nab Ancient Tree":"Old living wood","Beyond: Midgaard":"Another land","Beyond: Nymgaard":"Another land","Beyond: Goblin Caves":"Another land","Beyond: Barnham's Farm":"Another land","Beyond: Haunted":"Another land","Beyond: Youth":"Another land","Beyond: Knights of Honor Hall":"Another land","Beyond: A Clan Hall":"Another land","Beyond: Seren":"Another land","Beyond: Research Lab":"Another land","Woodland Trail":"Birdsong under the pines","Grain & Corn":"Stalks rustling overhead","Vegetable Fields":"Rich, fertile soil","Berry & Melon Patches":"Sweetness in the air","Orchards":"Fruit on the branches","Farm Land":"Irrigated by the Midgaard River","Farmhouse & Road":"Home of the farmer","Barn, Stable & Pens":"Hay, mud and horses","Pastures":"Dandelions and tall grass","Dirt Paths":"Kicking up dust","Meadows & Grassland":"Bees and butterflies","The Pond":"Cool, clear water","Pond Banks":"A breeze off the water","Beyond: Tor's Bay Road":"Past the farm","City Walls & Gates":"Old stone and iron","Streets & Squares":"The bustle of Midgaard","River & Wharves":"Water under the bridges","Cathedral of Midgaard":"Bells and coloured glass","School of Magic":"Old stairs and chalk dust","Shops & Trades":"Forge, counter and sawdust","Inns & Taverns":"Smoke and candlelight","Guard & Civic":"Law, ledgers and mail","Stables":"Hay and saddle leather","City Park":"Gravel paths and birdsong","Colosseum":"Gravel and arches","The Rainbow":"Above the world","Beyond: Mage Guild":"Past the city limits","Beyond: Midgaard Walls":"Past the city limits","Beyond: Midgaard Houses":"Past the city limits","Beyond: Midgaard Sewers":"Past the city limits","Beyond: Asgaard":"Past the city limits","Beyond: The King's Castle":"Past the city limits","Beyond: Paladin Guild":"Past the city limits","Beyond: Cleric Guild":"Past the city limits","Beyond: Tor's Bay":"Past the city limits","Beyond: Cypress Forest":"Past the city limits","Beyond: Fighter Guild":"Past the city limits","Beyond: The Moor":"Past the city limits","Beyond: The Arena":"Past the city limits","Beyond: Etznab":"Past the city limits","Beyond: The Ratlands":"Past the city limits","Beyond: Sorcerer's Guild":"Past the city limits","Beyond: The Academy":"Past the city limits","The Lake Shore":"The path into the water","Below the Surface":"Cold, clear water","The Lake Depths":"Dark red water","Underwater Caves":"Black water and old bones","Terantis Village":"A merfolk town, lit by stones","Merfolk Mines":"Narrow tunnels","Guard Barracks":"Spears and sponge beds","Merfolk Castle":"Halls of the merfolk","Castle Dungeon":"No circulation down here","The Black Tower":"Older than the merfolk","Beyond: Neptune":"The next zone","Forest Path":"Under the owl bears\u2019 forest","Warntz Forest":"Dark, dense and watchful","Lakeshore & Forest Edge":"Out of the trees at last","The Burrow Store":"A warm burrow","Zendar Hills":"Bare, rocky ridges","Tarceanian Mountains":"Thin air above the clouds","Beyond: Warntz":"The next zone","Black Gatehouse":"The courtyard, gate towers and entrance.","Black Walls":"Passages inside the walls and the walk on top of them.","Black Keep":"The royal rooms and halls of the castle.","Black Gardens":"Paths, fountain and gardens around the keep.","Black Yards":"The square, stables, bunk houses and shops.","Black Dungeon":"Cells and dark passages below and inside the walls.","Beyond: The Black Castle":"Next zone: the first room through each exit.","White Gatehouse":"The courtyard, gate towers and entrance.","White Walls":"Passages inside the walls and the walk on top of them.","White Keep":"The royal rooms and halls of the castle.","White Gardens":"Paths, fountain and gardens around the keep.","White Yards":"The square, stables, bunk houses and shops.","White Dungeon":"Cells and dark passages below and inside the walls.","Beyond: The White Castle":"Next zone: the first room through each exit.","Secret Rooms":"Rooms behind hidden exits; the way in is not drawn.","Moochan Tandor":"The city of the ogres: Mooch Square, its lanes and the black crystal tunnels.","The Slave Pit":"Sandstone corridors of cells where the ogres keep their slaves.","The Fungus Farm":"A vast cavern of glowing fungus, watched from two ledges.","Beyond: Ogre Lands":"Next zone: the first room through each exit.","White Grove":"Pale, crowded birch-like trees around the white castle.","Black Grove":"A dark, crowded forest around the black castle.","White Moat":"Blood-red water under the white castle wall. A raft is needed.","Black Moat":"Blood-red water under the black castle wall. A raft is needed.","Beyond: The Forest Moats":"Next zone: the first room through each exit.","Halfling Town":"Tassel Grove: a fire pit, burrows, an inn, farms, vineyards and a windmill.","Beyond: Halfling Town":"Next zone: the first room through each exit.","Elfdom":"An elven kingdom: forest paths, a fast river and a village high in the cypress trees.","Beyond: Elfdom":"Next zone: the first room through each exit.","Secret Rooms":"Hidden places, set apart: the game does not show the way in.","The Ogre Tunnels":"Tandor Marsh above, the fungus-lit tunnels of Moochan Tandor below.","Beyond: The Ogre Tunnels":"Next zone: the first room through each exit.","The Killing Fields":"A burnt battlefield between a white castle and a black one, their armies still at war.","Beyond: The Killing Fields":"Next zone: the first room through each exit.","Hall of Heroes":"A samurai clan hall of white walls, lanterns and stone guardians. Clan members only.","Beyond: Hall of Heroes":"Next zone: the first room through each exit.","Woods & Clearing":"A cottage, a garden and a clearing full of flowers by the stream.","Mouse Holes":"Shrunk down to mouse size, in tunnels under a giant house.","The Giant House":"Everything here was built for someone a hundred feet tall.","The Toy Shelves":"Shelf after shelf of toys with a life of their own.","Heating Pipes":"Red clay pipes, dust and dust bunnies.","The Stream":"From calm water to white water and back.","Pixie Clearing":"The sprites are painting the world, one patch at a time.","Beyond: The Toy Maker's":"Next zone: the first room through each exit.","The River":"Light river to the east, dark river under the old trees to the west.","Light Forest":"Tall, slender trees and narrow paths.","Dense Forest":"Old crowns leave an unreal twilight below.","Deep, Dark Forest":"Enormous grey trunks, utter darkness and not a sound.","Clearing & Cabin":"Stumps, stacked logs and a one-room cabin.","Caves, Hill & Tower":"Orcs, a green dragon, a green hill and a white tower.","Spider Webs":"Sticky ropes, cocoons and the Queen.","Beyond: Haon Dor":"Next zone: the first room through each exit.","Prairie & Forest":"Old farmland gone back to grass, running north to the forest of Hoshisai.","Great Bay Docks":"Sagging piers on the Great Bay, and few ships to fill them.","Celestial City Streets":"A once great city, its avenues going quiet.","Gates & Market":"Carts, stalls and the four gates of the walls.","Shops of Yamato":"Forges, inns, the bank and the stables.","Imperial Palace":"Vaulted halls, lacquer and tapestry.","Imperial Suite":"Up the stair, where the floor is made to creak.","Training Hall & Dungeons":"Bamboo mats above, wet cells below.","Old Trail & Temple":"Bamboo, a small hill and the Temple of the Ancestors.","Beyond: Yamato":"Next zone: the first room through each exit.","Ruined Roads":"The grid of broken streets in Old Yamato.","Square & Shrines":"The village square, the temple and its three shrines.","Shops of Old Yamato":"Shops still tended by souls.","Houses & Bunkhouses":"Where the citizens and samurai slept.","Path of Evil":"Hot red rock that seems to go on for ever.","Forest Path & Ruins":"The way in from the Imperial Forest.","Beyond: Yamato Ruins":"Next zone: the first room through each exit.","Imperial Highway": "A broken pilgrim road, lost to weeds.", "Imperial Forest": "Tigers, briars and trees in every direction.", "Temple of the Celestial Dragon": "Great pillars climbing into the dark.", "Halls of the Seasons": "Painted walls and silent, jewelled statues.", "The Wheel of Time": "An endless wind scours the circling stone.", "Beyond: Mt Chen": "The first room over the boundary.","Udgaard Streets":"A snowy village dressed for Yule.","Watchtowers":"Wooden towers watching forest and fields.","Udgaard Shops":"Counters, signs and patient shopkeepers.","Udgaard Temple":"Stone, candlelight and the statue of Odin.","Guards & Jail":"The captain keeps a close eye here.","The Chicken's Rest":"A cosy bar, stale beer and teachers in the back.","Udgaard Market":"A few stalls of herbs, tobacco and odds and ends.","River & Outskirts":"The boat bridge and the slow river.","The Moot Hall":"The Hall of Broken Arms around its great fire.","Moot Upstairs":"Lamp-lit halls, libraries and lodgers.","Beyond: Udgaard":"The first room over the village boundary.",'Burial Passages':'Cracked brick, dead torches and ancient spices.','Dank Catacombs':'Black water, alcoves of the dead and a white mist.','Massive Tower':'A spiral stair climbs a tower of immense blocks.','Caverns of Doom':'Filth, foul air and grim monuments.','Torture Chambers':'Fine rooms that give way to the machinery of pain.','Fire Tunnels':'Magma, steam and tunnels of volcanic glass.','Upper Tunnels':'Smooth warm walls, then square cut tunnels and hounds.','Round & Shattered Tunnels':'Polished bores that end in broken stone.',
  'The Lower Domain':'Jade stairs, mithril inlay and the work of the ancient ones.','Harnack Caverns':'Black rock and the pawing of harnacks.',
  'Ageless Chambers':'Damp, dismal halls where time seems to have stopped.','Endless Stair':'Flight after flight, down and down.',
  'Ancient Temple':'Things lope across the void between the aisles.','Beyond: Lower Pits':'The first room of the lower pits.',
  'Beyond: Sanctuary End':'The first room over the boundary, in Sanctuary End.','Town Streets':'Small houses, wood trim and quiet lanes under glimmering moss.','Shops and Houses':'Warm light, tools of the trade and someone behind the counter.',
  'Underwood Inn':'Creaking boards, casks and a fire kept low.','Rough Tunnel':'Rough hewn rock leading down towards the pit.',
  'Old Road':'An old, overgrown road winding down to the sea.','Beach and Waves':'Murky water, churning swell and an island cloaked in murk.',
  'Cemetery Path':'A narrow path towards a rusted iron gate.','Tower Rooms':"Isildur's private stairs and the space above his study.",
  'Beyond: Isle of the Dead':'The first room you reach on the Isle of the Dead.','Beyond: Cemetery':'A large rusted iron gate: the cemetery begins here.',
  "Beyond: Thieves' Forest":'A tended date grove where the Trade Road enters Khorsabad.','Beyond: The Pit':'Smooth warm walls below the pit. A daemon hound watches.',
  'The Marsh':'Black water, rank gas and reeds that pull at your boots.','The Graveyard':'Toppled headstones and cold crypts under a black sky.',
  'The Black Woods & Shore':'Petrified ebony trees, black sand and wrecks in the mist.','The Cathedral':'A shattered Gothic hulk: broken pews, blasted stone, dead glass.',
  'The Ancient Burial Ground':'Burst barrows, old bones and vapour that hides the ground.','The Barren Path':'A dry track hanging in absolute nothingness.',
  'The Shrouded Path':'Thorns, black mushrooms and pale moonlight.','The Landing & Main Street':'Black sand, the ferry jetty and a town fallen to ruin.',
  'Sanctuary (underground)':'Vaulted stone, glimmering moss and torchlight far below.'};
