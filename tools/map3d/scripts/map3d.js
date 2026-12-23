import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {make2D} from './map2d.js';
import {scenery,ground,MOOD,BOX,TOP} from './scenery.js';
const D=window.DATA, Z=window.ZONE, rooms=D.rooms, R={}; rooms.forEach(r=>R[r.id]=r);
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DIRN={n:"north",s:"south",e:"east",w:"west",u:"up",d:"down",ne:"northeast",nw:"northwest",se:"southeast",sw:"southwest"};
const LV=D.levels||[{z:1,name:"Above"},{z:0,name:"Surface"},{z:-1,name:"Below ground"}];  // deep zones list their own
const G=2.7; let gap=D.levels?6:10, showScene=true;  // deep zones start with the layers closer
const still=matchMedia('(prefers-reduced-motion: reduce)').matches, cache={};
const sceneMat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}), glowMat=new THREE.MeshBasicMaterial({vertexColors:true}), waterMat=new THREE.MeshPhongMaterial({vertexColors:true,shininess:90,specular:0x88aacc,transparent:true,opacity:.92});
let puffs=[], halos=[];
for(const m of [sceneMat,glowMat,waterMat])m.userData.shared=true;
function soft(color){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return soft.c[color]||=new THREE.CanvasTexture(c)}
soft.c={};const tex=c=>soft.c[c]||soft(c);
const wrap=$('mapwrap');
let noGL=false, renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})}
catch{noGL=true;renderer={domElement:document.createElement('canvas'),setPixelRatio(){},setSize(){},render(){}}}
// the address can say which view (#2d) and which room to open on (#room=id&2d)
const hashArgs=()=>new URLSearchParams(location.hash.slice(1)), startRoom=hashArgs().get('room');
let mode=noGL||hashArgs().has('2d')?'2d':'3d', map2;
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); wrap.prepend(renderer.domElement);
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(42,1,.5,2000);
scene.add(new THREE.HemisphereLight(0xffffff,0x4a5270,2.6));
const sun=new THREE.DirectionalLight(0xffffff,1.1); sun.position.set(30,60,20); scene.add(sun);
const ctl=new OrbitControls(cam,renderer.domElement);
ctl.enableDamping=true; ctl.dampingFactor=.09; ctl.minDistance=3.5; ctl.maxDistance=260; ctl.zoomToCursor=true;
ctl.maxPolarAngle=Math.PI*.95;
let dirty=true; const need=()=>dirty=true; ctl.addEventListener('change',need);
const xs=rooms.map(r=>r.x), ys=rooms.map(r=>r.y), zs=rooms.map(r=>r.z);
const cx=(Math.min(...xs)+Math.max(...xs))/2, cy=(Math.min(...ys)+Math.max(...ys))/2;
const pos=r=>new THREE.Vector3((r.x-cx)*G, r.z*gap, -(r.y-cy)*G);   // north = away
let tags=[];
function label(text,{size=44,color='#e9e4d6',bg='rgba(11,13,18,.72)',h=.55,font='IBM Plex Sans, sans-serif'}={}){
  const c=document.createElement('canvas'), x=c.getContext('2d'); x.font=`500 ${size}px ${font}`;
  c.width=Math.ceil(x.measureText(text).width)+20; c.height=size+18; x.font=`500 ${size}px ${font}`;
  x.fillStyle=bg; x.beginPath(); x.roundRect(0,0,c.width,c.height,12); x.fill(); x.fillStyle=color; x.textBaseline='middle'; x.fillText(text,10,c.height/2+2);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));
  s.scale.set(h*c.width/c.height,h,1); s.userData={w:s.scale.x,h}; tags.push(s); s.renderOrder=10; return s;
}
const boxGeo=new THREE.BoxGeometry(BOX,.3,BOX), edgeGeo=new THREE.EdgesGeometry(boxGeo), Y=new THREE.Vector3(0,1,0);
let world, meshes=[], names=[], sel=null, shown=Object.fromEntries(LV.map(l=>[l.z,true])), showNames=true, query='';
function tube(a,b,rad,col,op=1){const d=b.clone().sub(a), m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,d.length(),8),new THREE.MeshLambertMaterial({color:col,transparent:op<1,opacity:op}));
  m.position.copy(a).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(Y,d.normalize()); world.add(m); return m;}
function match(r){return !query||(r.name+' '+r.id+' '+r.region+' '+r.mobs.join(' ')+' '+r.guards.join(' ')+' '+r.desc).toLowerCase().includes(query)}
const best=()=>rooms.find(r=>(r.name+' '+r.region).toLowerCase().includes(query))||rooms.find(match);
function build(){
  if(world){scene.remove(world); world.traverse(o=>{if(o.userData.keep)return; for(const m of [o.material].flat().filter(Boolean)){if(!m.userData.shared){if(o.isSprite&&!m.userData.soft)m.map?.dispose();m.dispose()}} if(o.geometry&&o.geometry!==boxGeo&&o.geometry!==edgeGeo&&!o.isSprite)o.geometry.dispose()})}
  world=new THREE.Group(); scene.add(world); meshes=[]; names=[]; puffs=[]; halos=[]; tags=[];
  for(const l of LV){ if(!shown[l.z])continue; const L=rooms.filter(r=>r.z===l.z), P=L.map(pos);
    const x0=Math.min(...P.map(p=>p.x))-2, x1=Math.max(...P.map(p=>p.x))+2, z0=Math.min(...P.map(p=>p.z))-2, z1=Math.max(...P.map(p=>p.z))+2;
    const slab=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),new THREE.MeshBasicMaterial({color:l.z<0?0x5a4470:l.z>0?0x7aa6c8:0x39506a,transparent:true,opacity:.11,side:THREE.DoubleSide,depthWrite:false}));
    slab.rotation.x=-Math.PI/2; slab.position.set((x0+x1)/2,l.z*gap-.35,(z0+z1)/2); world.add(slab);
    const rim=new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry),new THREE.LineBasicMaterial({color:0x56648a,transparent:true,opacity:.6}));
    rim.rotation.copy(slab.rotation); rim.position.copy(slab.position); world.add(rim);
    const t=label(l.name,{color:'#f3e6c4',h:1.3}); t.position.set(x0+t.scale.x/2,l.z*gap+.4,z1+.6); world.add(t);
  }
  const done=new Set();
  for(const r of rooms){ if(!shown[r.z])continue; const a=pos(r), col=new THREE.Color(r.hidden?'#3a3f4c':(D.regions[r.region]?.c||'#888'));
    const hit=match(r), flat=new THREE.MeshLambertMaterial({color:col,transparent:!hit,opacity:hit?1:.12});
    let mat=flat;
    if(showScene&&hit){const top=new THREE.MeshLambertMaterial({map:ground(r.region,/shore|beach|landing$/i.test(r.name))}); if(r.hidden)top.color.set(0x666a74); mat=[flat,flat,top,flat,flat,flat]}
    const m=new THREE.Mesh(boxGeo,mat);
    m.position.copy(a); m.userData.id=r.id; world.add(m); meshes.push(m);
    const e=new THREE.LineSegments(edgeGeo,new THREE.LineBasicMaterial({color:r.id===sel?0xffffff:(r.flags.tele?col.getHex():0xff3b30),transparent:!hit,opacity:hit?1:.12})); e.position.copy(a); if(r.id===sel)e.scale.set(1.12,1.6,1.12); world.add(e);
    if(showScene&&hit&&!r.hidden){const k=cache[r.id]||=scenery(r);
      for(const [g,mt] of [[k.solid,sceneMat],[k.glow,glowMat],[k.water,waterMat]]) if(g){const o=new THREE.Mesh(g,mt);o.position.copy(a);o.userData.keep=true;world.add(o)}
      for(const [x,y,z,size,c,op,ph] of k.mist){const sm=new THREE.SpriteMaterial({map:tex(c),transparent:true,opacity:op,depthWrite:false});sm.userData.soft=true;const p=new THREE.Sprite(sm);p.position.set(a.x+x,a.y+y,a.z+z);p.scale.set(size,size*.5,1);p.userData={x:a.x+x,ph};world.add(p);puffs.push(p)}
      for(const [x,y,z,c] of k.flames){const sm=new THREE.SpriteMaterial({map:tex('#'+new THREE.Color(c).getHexString()),transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending});sm.userData.soft=true;const p=new THREE.Sprite(sm);p.position.set(a.x+x,a.y+y,a.z+z);p.scale.set(.6,.6,1);p.userData={ph:a.x*7+a.z};world.add(p);halos.push(p)}}
    const mark=(r.boss?'☠':'')+(r.mobs.length?'⚔':'')+(r.guards.length?'⛨':'')+(r.dead?'✕':'')+(r.hidden?'?':'');
    if(r.sign&&hit){const s=label('→ '+r.sign,{color:'#ff8fe0',h:1.3}); s.userData.far=70; s.position.copy(a).y+=showScene?2.4:1.3; world.add(s)}
    if(mark&&hit){const s=label(mark,{color:'#ffdf6b',h:.5}); s.position.copy(a).y+=showScene?1.75:.65; world.add(s)}
    if(hit){const s=label(r.name,{h:.42}); s.position.copy(a).y-=.15; s.position.z+=BOX*.58; s.userData.p=a; s.userData.force=r.id===sel||!!query; world.add(s); names.push(s)}
    for(const [d,id] of Object.entries(r.ex)){ const o=R[id]; if(!o||!shown[o.z])continue; const k=[r.id,id].sort().join('|'); if(done.has(k))continue; done.add(k);
      const b=pos(o), two=Object.values(o.ex).includes(r.id), vert=d==='u'||d==='d', col=vert?0xe3c27a:two?0x8792ac:0xe0a85a;
      const straight=vert||Math.abs(a.x-b.x)<.01||Math.abs(a.z-b.z)<.01;
      if(straight) tube(a,b,vert?.17:.11,col,vert?.9:1);
      else{ const mid=a.clone().add(b).multiplyScalar(.5); mid.y+=2.2; const c=new THREE.QuadraticBezierCurve3(a,mid,b);
        world.add(new THREE.Mesh(new THREE.TubeGeometry(c,32,.09,8),new THREE.MeshLambertMaterial({color:col}))); }
      if(!two){const dir=b.clone().sub(a).normalize(), cone=new THREE.Mesh(new THREE.ConeGeometry(.28,.6,12),new THREE.MeshLambertMaterial({color:0xe0a85a}));
        const at=straight?a.clone().lerp(b,.6):a.clone().add(b).multiplyScalar(.5).add(new THREE.Vector3(0,1.1,0)); cone.position.copy(at); cone.quaternion.setFromUnitVectors(Y,dir); world.add(cone)}
    }
    for(const [d] of Object.entries(r.out)){ const v={n:[0,0,-1],s:[0,0,1],e:[1,0,0],w:[-1,0,0],u:[0,1,0],d:[0,-1,0]}[d]; if(!v)continue;
      const end=a.clone().addScaledVector(new THREE.Vector3(...v),d==='u'||d==='d'?2.2:1.45); tube(a,end,.07,0xff5fd2);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.32,.08,8,20),new THREE.MeshBasicMaterial({color:0xff5fd2})); ring.position.copy(end);
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(...v)); world.add(ring); }
  }
  need();
}
let fly=null;
function flyTo(target,offset){fly={t0:performance.now(),a:ctl.target.clone(),b:target.clone(),c:cam.position.clone().sub(ctl.target),d:offset||cam.position.clone().sub(ctl.target)};need()}
function home(top){const span=Math.max((Math.max(...xs)-Math.min(...xs))*G,(Math.max(...ys)-Math.min(...ys))*G, D.levels?(Math.max(...zs)-Math.min(...zs))*gap*1.1:0)+8;
  const mid=D.levels?(Math.max(...zs)+Math.min(...zs))/2*gap:0;
  const fit=span/2/Math.tan(21*Math.PI/180)/Math.min(1,Math.max(.55,cam.aspect));
  const dir=top?new THREE.Vector3(0,1,.0001):new THREE.Vector3(.25,.75,.85).normalize(); flyTo(new THREE.Vector3(0,mid,0),dir.multiplyScalar(fit*(top?1.05:1.15)))}
const panel=$('panel');
function chip(ok,yes,no){return `<span class="chip ${ok?'ok':'no'}">${ok?'✓':'✕'} ${ok?yes:no}</span>`}
// a room that belongs to a neighbouring map opens that map, on the same room and in the same view
const linkTo=r=>r.link+'#room='+encodeURIComponent(r.id)+(mode==='2d'?'&2d':'');
// other maps only sit beside this one on the maps site, not in a preview copy
const canLink=/github\.io$|^localhost$/.test(location.hostname);
const openRoom=id=>{if(!canLink||!R[id].link)return false; location.href=linkTo(R[id]); return true};
const linkHint=r=>canLink&&r.link?`<br><span style="color:#ff8fe0">Click to open the ${esc(r.sign)} map here</span>`:'';
function select(id,move=true){sel=id; const r=R[id]; if(!shown[r.z]){shown[r.z]=true; syncLevels()} build(); renderPanel(r);
  if(mode==='2d'){map2.goTo(r,move);return}
  if(move){const off=cam.position.clone().sub(ctl.target); off.setLength(Math.min(off.length(),20)); flyTo(pos(r),off)}}
function renderPanel(r){
  const f=r.flags, reg=D.regions[r.region]||{};
  const exits=Object.entries(r.ex).map(([d,t])=>`<li>${DIRN[d]||d} → <a class="ex" data-id="${t}">${esc(R[t]?R[t].name:t)}</a> <span class="rid">${t.split('@')[0]}</span></li>`).join('')
    +Object.entries(r.out).map(([d,t])=>`<li>${DIRN[d]||d} → <span style="color:#ff8fe0">${esc(t)}</span> <span class="rid">leaves ${esc(Z.short)}</span></li>`).join('');
  const list=(h,a,i)=>a.length?`<div class="sec"><h3>${h}</h3><ul class="plain">${a.map(m=>`<li>${i}${esc(m)}</li>`).join('')}</ul></div>`:'';
  panel.innerHTML=`<h2>${esc(r.name)}</h2><div class="rid">${r.id}</div>
   ${r.link?(canLink?`<div class="sec"><a class="btn" href="${linkTo(r)}" style="display:inline-block;text-decoration:none">Open the ${esc(r.sign)} map here →</a></div>`:`<div class="sec hint">The link to the ${esc(r.sign)} map works on the Valhalla Maps site, not in this preview.</div>`):''}
   <div class="mood" style="--c:${reg.c}">${MOOD[r.region]||esc(reg.note||r.region)}</div>${mode==='3d'?'<button class="btn" id="closer">Look closer</button>':''}
   <div class="sec"><span class="chip info"><span class="sw" style="background:${reg.c}"></span>${r.region}</span><span class="chip info">${LV.find(l=>l.z===r.z).name}</span></div>
   ${r.desc?`<div class="sec"><h3>Description</h3><div class="desc">${esc(r.desc)}</div></div>`:(r.hidden?`<div class="sec hint">Reached by a hidden exit; not surveyed yet.</div>`:'')}
   <div class="sec"><h3>Magic</h3>${f.read?chip(f.tele,'Teleport works','No teleport')+chip(f.summon,'Summon works','No summon')+(f.sacred?'<span class="chip info">✦ Sacred</span>':'')+(f.nomob?'<span class="chip info">Monsters can’t wander in</span>':'')+(f.indoors?'<span class="chip info">Indoors</span>':''):'<span class="hint">Not read.</span>'}</div>
   ${r.boss?`<div class="sec"><span class="chip no">☠ Boss lair: ${esc(r.boss)}</span></div>`:''}
   ${r.dead?`<div class="sec"><span class="chip no">✕ Dead end: no way on from here</span></div>`:''}
   ${list('Monsters seen',r.mobs,'⚔ ')}${list('Sanctuarian guards (never attack)',r.guards,'⛨ ')}${list('Also here',r.items,'')}
   <div class="sec"><h3>Exits</h3><ul class="plain">${exits||'<li class="hint">none</li>'}</ul></div>
   <div class="sec"><h3>${esc(r.region)}</h3><div class="regionnote">${esc(reg.note||'')}</div></div>`;
  panel.querySelectorAll('a.ex').forEach(a=>a.onclick=()=>select(a.dataset.id)); panel.scrollTop=0; if($('closer'))$('closer').onclick=()=>{const az=ctl.getAzimuthalAngle();flyTo(pos(r).add(new THREE.Vector3(0,.4,0)),new THREE.Vector3(Math.sin(az),.62,Math.cos(az)).setLength(5.2))};
}
function intro(){panel.innerHTML=`<h2>About this map</h2><p class="hint" style="font-size:14px;line-height:1.5">${rooms.filter(r=>!r.sign).length} rooms surveyed${rooms.some(r=>r.sign)?`, plus ${rooms.filter(r=>r.sign).length} just over the boundary (pink signs${rooms.some(r=>r.link)?'; click one with a map to open it':''})`:''}. ${mode==='3d'?'The layers are stacked, and gold shafts are stairs.':'One level at a time: pick it with the tabs.'} Click a room for its details. The controls are listed under the map.</p>
 <div class="sec"><h3>Regions</h3><div class="legend">${Object.entries(D.regions).map(([k,v])=>`<span><span class="sw" style="background:${v.c}"></span>${k}</span>`).join('')}</div></div>
 <div class="sec"><h3>Symbols</h3><div class="legend"><span>⚔ monsters seen</span><span>⛨ Sanctuarian guards</span><span>☠ boss lair</span><span>✕ dead end</span><span>? not surveyed</span><span>▲ ▼ stairs up / down</span>
 <span><span class="sw" style="background:#e3c27a"></span>stairs</span><span><span class="sw" style="background:#ff5fd2"></span>exit to another zone</span><span><span class="sw" style="background:#e0a85a"></span>one-way exit</span><span><span class="sw" style="border:2px solid #ff6b5e"></span>no teleport</span></div></div>`}
function syncLevels(){document.querySelectorAll('.lv').forEach(c=>c.checked=shown[c.dataset.z])}
for(const l of LV){const e=document.createElement('label');e.className='toggle';e.innerHTML=`<input type="checkbox" class="lv" data-z="${l.z}" checked>${l.name} (${rooms.filter(r=>r.z===l.z).length})`;
  e.querySelector('input').onchange=ev=>{shown[l.z]=ev.target.checked;build()}; $('levels').appendChild(e)}
if(D.levels)$('gap').value=gap;
$('gap').oninput=e=>{gap=+e.target.value;build()};
$('scene').onchange=e=>{showScene=e.target.checked;build()};
$('names').onchange=e=>{showNames=e.target.checked;need();if(mode==='2d')map2.redraw()};
function goSearch(m){ if(mode==='2d'){map2.goTo(m,false);return}
  if(!shown[m.z]){shown[m.z]=true;syncLevels();build()} const o=cam.position.clone().sub(ctl.target);o.setLength(Math.min(o.length(),45));flyTo(pos(m),o)}
$('search').oninput=e=>{query=e.target.value.toLowerCase().trim();build();if(mode==='2d')map2.mark();const m=query&&best();if(m)goSearch(m)};
$('search').onkeydown=e=>{if(e.key==='Enter'){const m=query&&best();if(m)select(m.id)}};
$('home').onclick=()=>home(false); $('top').onclick=()=>home(true);
const zoomBy=f=>{const o=cam.position.clone().sub(ctl.target).multiplyScalar(f);o.clampLength(ctl.minDistance,ctl.maxDistance);cam.position.copy(ctl.target).add(o);need()};
$('zin').onclick=()=>mode==='2d'?map2.zoom(1/1.25):zoomBy(1/1.25); $('zout').onclick=()=>mode==='2d'?map2.zoom(1.25):zoomBy(1.25); $('zfit').onclick=()=>map2.fit();
map2=make2D({D,svg:$('map2'),tabs:$('tabs'),onSelect:id=>openRoom(id)||select(id,false)||map2.mark(),getSel:()=>sel,match,names:()=>showNames,
  tip:{el:$('tip'),show(e,r){const b=wrap.getBoundingClientRect(),t=$('tip');t.style.display='block';t.style.left=e.clientX-b.left+14+'px';t.style.top=e.clientY-b.top+12+'px';
    t.innerHTML=`<b>${esc(r.name)}</b><br>${esc(r.region)}`+(r.mobs.length?`<br>⚔ ${esc(r.mobs.join(', '))}`:'')+(r.guards.length?`<br>⛨ ${esc(r.guards.join(', '))}`:'')+linkHint(r)}}});
function setMode(m){mode=m==='3d'&&!noGL?'3d':'2d'; document.body.classList.toggle('m2',mode==='2d');
  for(const b of document.querySelectorAll('[data-mode]')){const on=b.dataset.mode===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}
  $('tip').style.display='none'; try{history.replaceState(null,'',mode==='2d'?'#2d':location.pathname+location.search)}catch{}
  if(mode==='2d'){map2.show(); if(sel)map2.goTo(R[sel],true);else if(R[D.focus])map2.focus(R[D.focus])}else{resize();build()}
  if(sel)renderPanel(R[sel]);else intro()}
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>setMode(b.dataset.mode);
if(noGL){const b=document.querySelector('[data-mode="3d"]');b.disabled=true;b.title='3D needs WebGL, which this browser does not offer'}
addEventListener('hashchange',()=>{const h=hashArgs(),id=h.get('room'); setMode(h.has('2d')?'2d':'3d'); if(R[id])showRoom(id)});
addEventListener('resize',()=>{if(mode==='2d')map2.fit()});
const ray=new THREE.Raycaster(), tip=$('tip'); let down=null;
function pick(e){const b=renderer.domElement.getBoundingClientRect(); ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:-(e.clientY-b.top)/b.height*2+1},cam); const h=ray.intersectObjects(meshes)[0]; return h&&{r:R[h.object.userData.id],x:e.clientX-b.left,y:e.clientY-b.top}}
const el=renderer.domElement;
el.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];fly=null});
el.addEventListener('pointerup',e=>{if(down&&e.button===0&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<5){const h=pick(e);if(h&&!openRoom(h.r.id))select(h.r.id,false)}down=null});
el.addEventListener('pointermove',e=>{const h=!down&&pick(e); el.style.cursor=h?'pointer':'grab'; tip.style.display=h?'block':'none'; if(h){tip.style.left=h.x+14+'px';tip.style.top=h.y+12+'px';tip.innerHTML=`<b>${esc(h.r.name)}</b><br>${esc(h.r.region)}`+(h.r.mobs.length?`<br>⚔ ${esc(h.r.mobs.join(', '))}`:'')+linkHint(h.r)}});
function resize(){const w=wrap.clientWidth,h=wrap.clientHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();need()}
new ResizeObserver(resize).observe(wrap);
let last=0;
function frame(now=0){requestAnimationFrame(frame);
  if(showScene&&!still&&now-last>50){last=now;for(const p of puffs)p.position.x=p.userData.x+Math.sin(now/2600+p.userData.ph)*.22;for(const p of halos){const k=.6+Math.sin(now/110+p.userData.ph)*.05+Math.sin(now/47+p.userData.ph)*.04;p.scale.set(k,k,1)}if(puffs.length||halos.length)dirty=true}
  if(fly){const k=Math.min(1,(performance.now()-fly.t0)/600),s=k*k*(3-2*k);ctl.target.lerpVectors(fly.a,fly.b,s);cam.position.copy(ctl.target).add(fly.c.clone().lerp(fly.d,s));dirty=true;if(k>=1)fly=null}
  if(mode!=='3d')return; ctl.update(); if(!dirty)return; dirty=false;
  const far=cam.position.distanceTo(ctl.target);
  for(const s of names){const d=cam.position.distanceTo(s.userData.p);s.visible=s.userData.force||(showNames&&d<26&&s.userData.p.distanceTo(ctl.target)<Math.max(3.5,far*.75))}
  // keep labels a steady size on screen when the camera comes close
  for(const s of tags){const k=Math.min(1,cam.position.distanceTo(s.position)/(s.userData.far||17));s.scale.set(s.userData.w*k,s.userData.h*k,1)}
  renderer.render(scene,cam); $('needle').style.transform=`rotate(${ctl.getAzimuthalAngle()}rad)`;}
function showRoom(id){select(id,true); if(mode==='2d')map2.zoom(.45)}
resize(); build(); setMode(mode); cam.position.set(20,60,70); home(false); fly.t0=-1e9; frame();
if(!R[startRoom]&&R[D.focus]){ if(mode==='2d')map2.focus(R[D.focus]); else{const p=pos(R[D.focus]);ctl.target.copy(p);cam.position.copy(p).add(new THREE.Vector3(.25,.75,.85).setLength(15));fly=null;need()} }
if(R[startRoom]){showRoom(startRoom); $('mapwrap').scrollIntoView({block:'nearest'})}
