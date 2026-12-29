// Flat 2D view: one level at a time, on the survey's own grid.
export function make2D({D,svg,tabs,onSelect,getSel,match,names,tip}){
const S=46, BOX=30, rooms=D.rooms, R={}; rooms.forEach(r=>R[r.id]=r);
const LEVELS=(D.levels||[{z:0,name:"Surface"},{z:-1,name:"Below ground"},{z:1,name:"Above"}]).filter(l=>rooms.some(r=>r.z===l.z));
let level=(LEVELS.find(l=>l.z===0)||LEVELS[0]).z, fitted=false, focused=false;
const NS="http://www.w3.org/2000/svg";
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
LEVELS.forEach(l=>{const b=document.createElement('button');b.className='tab';b.dataset.z=l.z;b.textContent=l.name+' ('+rooms.filter(r=>r.z===l.z).length+')';b.onclick=()=>setLevel(l.z);tabs.appendChild(b)});
function setLevel(z){level=z;draw();fit()}
const tipEl=tip.el;
// defs: patterns per region
const defs=el('defs',{},svg);
function pat(id,draw){const p=el('pattern',{id,width:24,height:24,patternUnits:'userSpaceOnUse'},defs);draw(p)}
pat('p-marsh',p=>{el('path',{d:'M0 12 q6 -5 12 0 t12 0',stroke:'#7fe0d4',fill:'none','stroke-opacity':.18,'stroke-width':1.2},p)});
pat('p-grave',p=>{el('path',{d:'M12 6 v12 M7 10 h10',stroke:'#dfe8f2','stroke-opacity':.13,'stroke-width':1.4},p)});
pat('p-wood',p=>{el('path',{d:'M12 4 l5 9 h-10 z M12 13 v6',stroke:'#9be0a8','stroke-opacity':.16,fill:'none','stroke-width':1.2},p)});
pat('p-bury',p=>{el('path',{d:'M4 18 q8 -10 16 0',stroke:'#ffb0a8','stroke-opacity':.16,fill:'none','stroke-width':1.3},p)});
pat('p-path',p=>{el('circle',{cx:6,cy:6,r:1.2,fill:'#ffd2a8','fill-opacity':.18},p);el('circle',{cx:18,cy:16,r:1,fill:'#ffd2a8','fill-opacity':.14},p)});
pat('p-mist',p=>{el('path',{d:'M0 8 h10 M14 16 h10',stroke:'#dfe8ea','stroke-opacity':.13,'stroke-width':2,'stroke-linecap':'round'},p)});
pat('p-holy',p=>{el('path',{d:'M12 5 v14 M6 10 h12',stroke:'#fff2b0','stroke-opacity':.14,'stroke-width':1.3},p)});
pat('p-sand',p=>{el('circle',{cx:4,cy:9,r:.9,fill:'#fff0cc','fill-opacity':.2},p);el('circle',{cx:15,cy:18,r:.9,fill:'#fff0cc','fill-opacity':.2},p);el('circle',{cx:20,cy:5,r:.9,fill:'#fff0cc','fill-opacity':.2},p)});
pat('p-cath',p=>{el('path',{d:'M6 20 v-8 a6 6 0 0 1 12 0 v8',stroke:'#e2ccff','stroke-opacity':.15,fill:'none','stroke-width':1.2},p)});
const PAT={"The Marsh":"p-marsh","The Graveyard":"p-grave","The Black Woods & Shore":"p-wood","The Ancient Burial Ground":"p-bury","The Barren Path":"p-path","The Shrouded Path":"p-mist","Sanctuary (underground)":"p-holy","The Landing & Main Street":"p-sand","The Cathedral":"p-cath"};
const glow=el('filter',{id:'glow',x:'-50%',y:'-50%',width:'200%',height:'200%'},defs);el('feGaussianBlur',{stdDeviation:3,result:'b'},glow);const fm=el('feMerge',{},glow);el('feMergeNode',{in:'b'},fm);el('feMergeNode',{in:'SourceGraphic'},fm);
const world=el('g',{},svg);
const X=r=>r.x2*S, Y=r=>-r.y2*S;
function draw(){
  [...tabs.children].forEach(c=>c.classList.toggle('on',+c.dataset.z===level));
  world.innerHTML='';
  const L=rooms.filter(r=>r.z===level);
  // region backdrops
  const groups={};L.forEach(r=>(groups[r.region]=groups[r.region]||[]).push(r));
  const gb=el('g',{},world);
  for(const [rg,list] of Object.entries(groups)){
    const c=D.regions[rg]?.c||'#888';
    // a padded blob per room, unioned visually
    const g=el('g',{},gb);
    list.forEach(r=>{el('rect',{x:X(r)-S*0.62,y:Y(r)-S*0.62,width:S*1.24,height:S*1.24,rx:18,fill:c,'fill-opacity':.22},g);el('rect',{x:X(r)-S*0.62,y:Y(r)-S*0.62,width:S*1.24,height:S*1.24,rx:18,fill:PAT[rg]?`url(#${PAT[rg]})`:'none'},g)});
    const mx=Math.min(...list.map(X)), my=Math.min(...list.map(Y));
    const t=el('text',{x:mx-S*0.55,y:my-S*0.72,class:'region-label'},gb);t.textContent=rg;
  }
  // exits
  const ge=el('g',{},world);
  const done=new Set();
  L.forEach(r=>{for(const [d,t] of Object.entries(r.ex)){const o=R[t];if(!o||o.z!==level||d==='u'||d==='d')continue;const k=[r.id,t].sort().join('|');if(done.has(k))continue;done.add(k);
    const back=o.ex && Object.values(o.ex).includes(r.id);
    el('line',{x1:X(r),y1:Y(r),x2:X(o),y2:Y(o),stroke:back?'#6f7a92':'#e0a85a','stroke-width':back?2.2:2,'stroke-dasharray':back?'':'5 4','stroke-linecap':'round'},ge)}});
  // rooms
  const gr=el('g',{},world);
  L.forEach(r=>{
    const c=D.regions[r.region]?.c||'#888';
    const g=el('g',{class:'room',transform:`translate(${X(r)},${Y(r)})`},gr); g.dataset.id=r.id;
    const fill=r.hidden?'#3a3f4c':c;
    const box=el('rect',{class:'box',x:-BOX/2,y:-BOX/2,width:BOX,height:BOX,rx:7,fill,stroke:r.flags.tele?'#0d0f14':'#ff6b5e','stroke-width':r.flags.tele?1.5:2.2,'stroke-dasharray':r.flags.tele?'':'3 2'},g);
    const lbl=el('text',{x:0,y:3,'text-anchor':'middle',class:'lbl'},g);const s_=r.short.replace('rn_00','').replace('rn_0','').replace('_room','');lbl.textContent=D.wrap2d&&s_.length>4?'':s_;
    // icons
    let ix=BOX/2-2;
    const icon=(ch,col)=>{const t=el('text',{x:ix,y:-BOX/2+1,'text-anchor':'middle','font-size':11,fill:col,'font-family':'sans-serif'},g);t.textContent=ch;ix-=10};
    if(r.mobs.length)icon('⚔','#ffdf6b');
    if(r.guards.length)icon('⛨','#fff4a8');
    if(r.boss)icon('☠','#ff8f8f');
    if(r.dead)icon('✕','#ff8f8f');
    if(r.hidden)icon('?','#cfd6e6');
    if(r.ex.u||r.out.u){const t=el('text',{x:-BOX/2+3,y:-BOX/2+1,'font-size':10,fill:'#bfe3ff'},g);t.textContent='▲'}
    if(r.ex.d){const t=el('text',{x:-BOX/2+3,y:BOX/2+9,'font-size':10,fill:'#bfe3ff'},g);t.textContent='▼'}
    for(const [d,dest] of Object.entries(r.out)){ if(d==='u')continue; const v={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}[d]; if(!v)continue;
      el('line',{x1:v[0]*BOX/2,y1:v[1]*BOX/2,x2:v[0]*S*0.5,y2:v[1]*S*0.5,stroke:'#ff5fd2','stroke-width':2.4,'stroke-dasharray':'3 3'},g);
      el('circle',{cx:v[0]*S*0.5,cy:v[1]*S*0.5,r:3.2,fill:'#ff5fd2'},g)}
    if(r.sign){const t=el('text',{x:0,y:-BOX/2-5,'text-anchor':'middle',class:'rname'},g);t.style.fill='#ff8fe0';t.textContent='→ '+r.sign}
    if(names()){if(D.wrap2d){const w=[''];for(const s of r.name.split(' ')){const l=w[w.length-1];if(l&&(l+' '+s).length>15)w.push(s);else w[w.length-1]=l?l+' '+s:s}  // packed grids: two short lines
        w.slice(0,2).forEach((s,i)=>{const t=el('text',{x:0,y:BOX/2+7+i*7,'text-anchor':'middle',class:'rname'},g);t.style.fontSize='6px';t.textContent=i===1&&w.length>2?s.slice(0,13)+'…':s})}
      else{const t=el('text',{x:0,y:BOX/2+9,'text-anchor':'middle',class:'rname'},g);t.textContent=r.name.length>22?r.name.slice(0,21)+'…':r.name}}
    g.addEventListener('click',e=>{e.stopPropagation();if(!dragged)onSelect(r.id)});
    g.addEventListener('mousemove',e=>tip.show(e,r));g.addEventListener('mouseleave',()=>tipEl.style.display='none');
  });
  mark();
}
// pan & zoom
let vb={x:0,y:0,w:100,h:100};
function setVB(){svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`)}
function fit(){const L=rooms.filter(r=>r.z===level);const xs=L.map(X),ys=L.map(Y);const pad=S*1.1;
  vb={x:Math.min(...xs)-pad,y:Math.min(...ys)-pad*1.2,w:Math.max(...xs)-Math.min(...xs)+pad*2,h:Math.max(...ys)-Math.min(...ys)+pad*2.2};
  const r=svg.clientWidth/svg.clientHeight||1.5; if(vb.w/vb.h<r){const nw=vb.h*r;vb.x-=(nw-vb.w)/2;vb.w=nw}else{const nh=vb.w/r;vb.y-=(nh-vb.h)/2;vb.h=nh} setVB()}
function zoom(f,cx,cy){cx=cx??vb.x+vb.w/2;cy=cy??vb.y+vb.h/2;vb.x=cx-(cx-vb.x)*f;vb.y=cy-(cy-vb.y)*f;vb.w*=f;vb.h*=f;setVB()}
svg.addEventListener('wheel',e=>{e.preventDefault();const p=pt(e);zoom(e.deltaY>0?1.12:1/1.12,p.x,p.y)},{passive:false});
function pt(e){const b=svg.getBoundingClientRect();return{x:vb.x+(e.clientX-b.left)/b.width*vb.w,y:vb.y+(e.clientY-b.top)/b.height*vb.h}}
let drag=null, dragged=false; const touches=new Map(); let pinch=0;
svg.addEventListener('pointerdown',e=>touches.set(e.pointerId,e));
for(const n of['pointerup','pointercancel'])window.addEventListener(n,e=>{touches.delete(e.pointerId);pinch=0});
svg.addEventListener('pointermove',e=>{if(!touches.has(e.pointerId))return;touches.set(e.pointerId,e);if(touches.size!==2)return;drag=null;const [p,q]=[...touches.values()],d=Math.hypot(p.clientX-q.clientX,p.clientY-q.clientY);if(pinch){const m=pt({clientX:(p.clientX+q.clientX)/2,clientY:(p.clientY+q.clientY)/2});zoom(pinch/d,m.x,m.y)}pinch=d});
svg.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,vx:vb.x,vy:vb.y,moved:false};svg.classList.add('drag')});
window.addEventListener('pointermove',e=>{if(!drag)return;const b=svg.getBoundingClientRect();const dx=(e.clientX-drag.x)/b.width*vb.w,dy=(e.clientY-drag.y)/b.height*vb.h;if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)>3)drag.moved=true;vb.x=drag.vx-dx;vb.y=drag.vy-dy;setVB()});
window.addEventListener('pointerup',()=>{dragged=!!drag?.moved;drag=null;svg.classList.remove('drag')});
function mark(){svg.querySelectorAll('.room').forEach(g=>{g.classList.toggle('sel',g.dataset.id===getSel());g.classList.toggle('dim',!match(R[g.dataset.id]))})}
return{
  show(){draw(); if(!fitted){fitted=true;fit()}},
  redraw:draw, mark, fit, zoom,
  // centre on one room, close enough to read its neighbours; only until the reader has moved the map
  focus(r){if(focused)return; focused=true; if(r.z!==level)setLevel(r.z); const k=svg.clientWidth/svg.clientHeight||1.5, w=S*(k<1?4.5:8.5); vb={x:X(r)-w/2,y:Y(r)-w/k/2,w,h:w/k}; setVB()},
  goTo(r,centre){if(r.z!==level){setLevel(r.z)}else mark(); if(centre){vb.x=X(r)-vb.w/2;vb.y=Y(r)-vb.h/2;setVB()}},
  reset(){fitted=false}
}}
