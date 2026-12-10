"use strict";

/* ---------- Instrument catalog (defaults in cm: width × depth) ---------- */
const CAT = {
  Blechbläser: [
    {type:"dir",  label:"Dirigent",   w:70,  d:60,  color:"--c-dir"},
    {type:"horn", label:"Horn",       w:80,  d:90,  color:"--c-horn"},
    {type:"trp",  label:"Trompete",   w:70,  d:80,  color:"--c-trp"},
    {type:"pos",  label:"Posaune",    w:80,  d:110, color:"--c-pos"},
    {type:"ten",  label:"Tenorhorn",  w:75,  d:85,  color:"--c-low"},
    {type:"tuba", label:"Tuba",       w:95,  d:100, color:"--c-low"},
  ],
  "Pauken & Trommeln":[
    {type:"pauk", label:"Pauken (5)",          w:340, d:170, color:"--c-perc"},
    {type:"gtr",  label:"Gr. Trommel + Becken",w:100, d:90,  color:"--c-perc"},
    {type:"ktr",  label:"Kl. Trommel",         w:45,  d:45,  color:"--c-perc"},
    {type:"becken",label:"Becken (a2)",        w:90,  d:70,  color:"--c-perc"},
    {type:"tam",  label:"Tamtam",              w:110, d:60,  color:"--c-perc"},
    {type:"drum", label:"Drumset",             w:170, d:170, color:"--c-perc"},
  ],
  "Stabspiele":[
    {type:"glsp", label:"Glockenspiel",      w:75,  d:55, color:"--c-mallet"},
    {type:"xyl",  label:"Xylophon",          w:160, d:90, color:"--c-mallet"},
    {type:"vib",  label:"Vibraphon (3 Okt.)",w:155, d:95, color:"--c-mallet"},
    {type:"mar",  label:"Marimba (5 Okt.)",  w:300, d:95, color:"--c-mallet"},
    {type:"chimes",label:"Röhrenglocken",    w:110, d:55, color:"--c-mallet"},
    {type:"crot", label:"Crotales",          w:60,  d:30, color:"--c-mallet"},
  ],
  "Kleines Schlagwerk":[
    {type:"tri",  label:"Triangel",      w:25, d:20, color:"--c-perc"},
    {type:"tamb", label:"Tamburin",      w:30, d:30, color:"--c-perc"},
    {type:"schell",label:"Schellenkranz",w:30, d:25, color:"--c-perc"},
    {type:"wood", label:"Wood Block",    w:25, d:18, color:"--c-perc"},
    {type:"temp", label:"Templeblocks",  w:55, d:28, color:"--c-perc"},
    {type:"hang", label:"Hängebecken",   w:45, d:45, color:"--c-perc"},
    {type:"kuh",  label:"Kuhglocke",     w:20, d:16, color:"--c-perc"},
    {type:"peit", label:"Peitsche",      w:40, d:16, color:"--c-perc"},
    {type:"rat",  label:"Ratsche",       w:26, d:20, color:"--c-perc"},
    {type:"guiro",label:"Guiro",         w:36, d:16, color:"--c-perc"},
    {type:"clav", label:"Claves",        w:18, d:12, color:"--c-perc"},
    {type:"mara", label:"Maracas",       w:22, d:16, color:"--c-perc"},
  ],
  Sonstiges:[
    {type:"perc", label:"Percussion-Tisch", w:150, d:80, color:"--c-misc"},
    {type:"pult", label:"Notenpult",        w:50,  d:40, color:"--c-misc"},
    {type:"stuhl",label:"Stuhl",            w:45,  d:45, color:"--c-misc"},
    {type:"hock", label:"Hocker",           w:40,  d:40, color:"--c-misc"},
  ],
};
const CATALOG = {};
Object.values(CAT).flat().forEach(c => CATALOG[c.type] = c);
function cssColor(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim();}

/* ---------- Instrument graphics (SVG, used on screen AND in PDF) ---------- */
const GRAPHIC = new Set(["pauk","mar","xyl","vib","glsp","ktr","gtr","tam","becken","drum","chimes","crot","hang"]);
function f(n){ return Math.round(n*10)/10; }
function circ(cx,cy,r,fill,stroke,sw){
  return '<circle cx="'+f(cx)+'" cy="'+f(cy)+'" r="'+f(Math.max(0,r))+'" fill="'+fill+'"'+
    (stroke?' stroke="'+stroke+'" stroke-width="'+f(sw||1)+'"':'')+'/>';
}
function rrect(x,y,w,h,r,fill,stroke,sw){
  return '<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(Math.max(0,w))+'" height="'+f(Math.max(0,h))+
    '" rx="'+f(r)+'" ry="'+f(r)+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+f(sw||1)+'"':'')+'/>';
}
function gMallet(w,d,wood,motor){
  const frame = wood? "#7a5328":"#6f7884";
  const bar   = wood? "#cfa257":"#cdd6df";
  const edge  = wood? "#9c7637":"#9aa6b2";
  let s = rrect(0.5,0.5,w-1,d-1,Math.min(7,d/6),frame,"#00000022",1);
  const pad=Math.max(3,w*0.025);
  const n=Math.max(8,Math.min(32,Math.round(w/(wood?16:13))));
  const usable=w-pad*2, slot=usable/n, bw=slot*0.66;
  for(let i=0;i<n;i++){
    const x=pad+i*slot+(slot-bw)/2;
    const natH=(d-pad*2)*0.58*(1-i/n*0.16);
    s+=rrect(x,d-pad-natH,bw,natH,bw*0.3,bar,edge,0.7);
    const pos=i%7;
    if(pos!==2 && pos!==6 && i<n-1){
      const shH=(d-pad*2)*0.34*(1-i/n*0.16);
      s+=rrect(x+slot*0.5,pad,bw,shH,bw*0.3,bar,edge,0.7);
    }
  }
  if(motor){ s+=rrect(w-pad-Math.min(20,w*0.07),d*0.46,Math.min(20,w*0.07),d*0.08,2,"#3a3a3a",null,0); }
  return s;
}
function gTimpani(w,d){
  const rel=[1,0.93,0.86,0.80,0.72], n=rel.length, pad=Math.max(4,w*0.02);
  const usable=w-pad*2, gap=usable*0.015, sum=rel.reduce((a,b)=>a+b,0);
  const unit=(usable-gap*(n-1))/sum, maxR=(d-pad*2)/2;
  let x=pad, s="";
  for(let i=0;i<n;i++){
    const dia=unit*rel[i], cx=x+dia/2, rr=Math.min(dia/2,maxR);
    const arc=Math.sin(i/(n-1)*Math.PI)*d*0.05;
    const cy=d/2+d*0.05-arc;
    s+=circ(cx,cy,rr,"#a9641f","#6f3f12",Math.max(1,rr*0.07));
    s+=circ(cx,cy,rr*0.84,"#cf8842",null,0);
    s+=circ(cx,cy,rr*0.70,"#ead0a4",null,0);
    s+=circ(cx,cy,rr*0.10,"#b98b50",null,0);
    x+=dia+gap;
  }
  return s;
}
function gSnare(w,d){
  const cx=w/2,cy=d/2,r=Math.min(w,d)/2-2;
  let s=circ(cx,cy,r,"#d7d1c2","#333",Math.max(1,r*0.09));
  s+=circ(cx,cy,r*0.82,"#efe9da",null,0);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;s+=circ(cx+Math.cos(a)*r,cy+Math.sin(a)*r,Math.max(1.1,r*0.1),"#555",null,0);}
  s+='<line x1="'+f(cx-r*0.7)+'" y1="'+f(cy)+'" x2="'+f(cx+r*0.7)+'" y2="'+f(cy)+'" stroke="#888" stroke-width="'+f(Math.max(1,r*0.07))+'"/>';
  return s;
}
function gBass(w,d){
  const r=Math.min(w*0.6,d)/2-2, cx=w*0.42, cy=d/2;
  let s=circ(cx,cy,r,"#c8a45c","#6e4a1f",Math.max(1,r*0.08));
  s+=circ(cx,cy,r*0.8,"#e7d3a6",null,0);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;s+=circ(cx+Math.cos(a)*r,cy+Math.sin(a)*r,Math.max(1.1,r*0.08),"#5a3c1a",null,0);}
  const cr=Math.min(w*0.2,d*0.42), ccx=w-cr-2, ccy=cr+2;
  s+=circ(ccx,ccy,cr,"#d9b24a","#9c7a23",1)+circ(ccx,ccy,cr*0.18,"#9c7a23",null,0);
  return s;
}
function gTamtam(w,d){
  const cx=w/2,cy=d/2,r=Math.min(w,d)/2-3;
  let s='<line x1="2" y1="'+f(cy)+'" x2="'+f(w-2)+'" y2="'+f(cy)+'" stroke="#4a4a4a" stroke-width="'+f(Math.max(1.5,d*0.05))+'"/>';
  s+=circ(cx,cy,r,"#caa94e","#8a6f2a",1)+circ(cx,cy,r*0.7,"#bd9a3f",null,0)+circ(cx,cy,r*0.4,"#caa94e",null,0);
  return s;
}
function gCymbals(w,d){
  const r=Math.min(w*0.5,d)/2-2;
  return circ(w*0.37,d/2,r,"#d9b24a","#9c7a23",1)+circ(w*0.37,d/2,r*0.18,"#9c7a23",null,0)+
         circ(w*0.63,d/2,r,"#e0bd5a","#9c7a23",1)+circ(w*0.63,d/2,r*0.18,"#9c7a23",null,0);
}
function gDrumset(w,d){
  const u=Math.min(w,d);
  let s=circ(w*0.5,d*0.62,u*0.22,"#c8a45c","#6e4a1f",1.2);
  s+=circ(w*0.34,d*0.5,u*0.12,"#ddd7c8","#444",1);
  s+=circ(w*0.5,d*0.32,u*0.1,"#c8a45c","#6e4a1f",1);
  s+=circ(w*0.64,d*0.4,u*0.1,"#c8a45c","#6e4a1f",1);
  s+=circ(w*0.2,d*0.3,u*0.13,"#d9b24a","#9c7a23",1);
  s+=circ(w*0.82,d*0.28,u*0.15,"#d9b24a","#9c7a23",1);
  return s;
}
function gChimes(w,d){
  const n=10, pad=w*0.05, slot=(w-pad*2)/n;
  let s=rrect(pad,d*0.06,w-pad*2,d*0.08,2,"#8a6f2a",null,0);
  for(let i=0;i<n;i++){const x=pad+i*slot+slot*0.2,h=d*0.74*(1-i/n*0.22);
    s+=rrect(x,d*0.15,slot*0.5,h,slot*0.2,"#cfae5a","#9c7a23",0.6);}
  return s;
}
function gCrot(w,d){
  const n=8,pad=w*0.06,slot=(w-pad*2)/n; let s="";
  for(let i=0;i<n;i++){s+=circ(pad+i*slot+slot/2,d*0.5,Math.min(slot*0.42,d*0.4),"#d9c06a","#9c7a23",0.6);}
  return s;
}
function gHang(w,d){const r=Math.min(w,d)/2-2;return circ(w/2,d/2,r,"#d9b24a","#9c7a23",1)+circ(w/2,d/2,r*0.18,"#9c7a23",null,0);}
function iconInner(type,w,d){
  switch(type){
    case "pauk": return gTimpani(w,d);
    case "mar":  return gMallet(w,d,true,false);
    case "xyl":  return gMallet(w,d,true,false);
    case "vib":  return gMallet(w,d,false,true);
    case "glsp": return gMallet(w,d,false,false);
    case "ktr":  return gSnare(w,d);
    case "gtr":  return gBass(w,d);
    case "tam":  return gTamtam(w,d);
    case "becken":return gCymbals(w,d);
    case "drum": return gDrumset(w,d);
    case "chimes":return gChimes(w,d);
    case "crot": return gCrot(w,d);
    case "hang": return gHang(w,d);
    default: return null;
  }
}
function svgWrap(w,d,inner,pxW,pxH){
  const size = pxW? ('width="'+Math.round(pxW)+'" height="'+Math.round(pxH)+'"') : 'width="100%" height="100%"';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+f(w)+' '+f(d)+'" '+size+
         ' preserveAspectRatio="xMidYMid meet">'+inner+'</svg>';
}
function svgToImage(svg){
  return new Promise(res=>{ const img=new Image();
    img.onload=()=>res(img); img.onerror=()=>res(null);
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); });
}

/* ---------- State & storage ---------- */
const LS_KEY = "buehnenplaner_v1";
let store = {programs:[], currentId:null};
let memFallback = false;

function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}

/* A8 (Härtungsplan): Alles, was aus der TPB-App, einer Datei oder dem Gerätespeicher kommt, wird beim Laden gesäubert:
   Texte bleiben Text (gekürzt), Zahlenfelder werden Zahlen, Farbe und Typ nur aus den bekannten Listen,
   Hintergrund nur als eingebettetes Bild. Angezeigt wird zusätzlich überall maskiert (escH bzw. textContent). */
function zahl(v,std,min,max){ v=+v; if(!isFinite(v)) v=std; return Math.min(max,Math.max(min,v)); }
function textFeld(v,std,max){ v=(typeof v==="string"||typeof v==="number")?String(v):""; v=v.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,max); return v||std; }
function kennung(v){ return (typeof v==="string"&&/^[A-Za-z0-9_-]{1,64}$/.test(v))?v:uid(); }
function saubereItems(arr){
  const ids=new Set();
  return (Array.isArray(arr)?arr:[]).filter(i=>i&&typeof i==="object").slice(0,500).map(i=>{
    const type=(typeof i.type==="string"&&(i.type==="custom"||Object.prototype.hasOwnProperty.call(CATALOG,i.type)))?i.type:"custom";
    let id=kennung(i.id); if(ids.has(id)) id=uid(); ids.add(id);
    return { id, type, label:textFeld(i.label,"Position",80),
      w:zahl(i.w,50,10,3000), d:zahl(i.d,40,10,3000), rot:zahl(i.rot,0,-360,360),
      color:(typeof i.color==="string"&&/^--c-[a-z0-9-]{1,24}$/.test(i.color))?i.color:"--c-misc",
      x:zahl(i.x,0,0,20000), y:zahl(i.y,0,0,20000) };
  });
}
function sauberesBild(v){ return (typeof v==="string"&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(v))?v:null; }
function sauberesProgramm(p){
  if(!p||typeof p!=="object") return null;
  const n={ id:kennung(p.id), name:textFeld(p.name,"Aufstellung",120),
    stageW:zahl(p.stageW,1400,100,20000), stageD:zahl(p.stageD,1000,100,20000),
    snap:p.snap!==false, items:saubereItems(p.items) };
  if(typeof p.showGrid==="boolean") n.showGrid=p.showGrid;
  const bild=p.bg&&typeof p.bg==="object"?sauberesBild(p.bg.data):null;
  if(bild) n.bg={data:bild, opacity:zahl(p.bg.opacity,1,0,1)};
  if(typeof p.cloudId==="string"&&/^[0-9a-f-]{36}$/i.test(p.cloudId)) n.cloudId=p.cloudId;
  if(typeof p.cloudProject==="string"&&/^[0-9a-f-]{36}$/i.test(p.cloudProject)) n.cloudProject=p.cloudProject;
  if(typeof p.cloudAt==="string") n.cloudAt=p.cloudAt.slice(0,40);
  return n;
}
function sauber(d){
  const progs=(d&&Array.isArray(d.programs)?d.programs:[]).map(sauberesProgramm).filter(Boolean).slice(0,200);
  const ids=new Set(); progs.forEach(p=>{ if(ids.has(p.id)) p.id=uid(); ids.add(p.id); });
  const cur=(d&&typeof d.currentId==="string"&&ids.has(d.currentId))?d.currentId:(progs[0]?progs[0].id:null);
  return {programs:progs, currentId:cur};
}

function loadStore(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(raw){ store = sauber(JSON.parse(raw)); if(store.programs.length) return; }
  }catch(e){ memFallback = true; }
  // first run / no storage
  newProgram("Aufstellung 1", true);
}
function saveStore(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(store)); memFallback=false; }
  catch(e){
    memFallback = true;
    if(e && (e.name==="QuotaExceededError" || /quota/i.test(e.message||""))){
      try{ toast("Speicher voll (großer Plan). Nutze „Sichern (Datei)“ als Backup."); }catch(_){}
    }
  }
}
function current(){ return store.programs.find(p=>p.id===store.currentId); }

function newProgram(name, silent){
  const p = {id:uid(), name:name||("Aufstellung "+(store.programs.length+1)),
             stageW:1400, stageD:1000, snap:true, items:[]};
  store.programs.push(p); store.currentId = p.id; saveStore();
  if(!silent){ renderAll(); toast("Neue Aufstellung erstellt"); }
}

/* ---------- Geometry / rendering ---------- */
const stageEl = document.getElementById("stage");
const wrapEl  = document.getElementById("stagewrap");
let ppc = 1; // pixels per cm

function fitStage(){
  const p = current(); if(!p) return;
  const pad = 16, labelSpace = 26;
  const availW = wrapEl.clientWidth - pad*2;
  const availH = wrapEl.clientHeight - pad*2 - labelSpace;
  ppc = Math.min(availW/p.stageW, availH/p.stageD);
  stageEl.style.width  = (p.stageW*ppc)+"px";
  stageEl.style.height = (p.stageD*ppc)+"px";
}

function renderStage(){
  const p = current(); if(!p) return;
  fitStage();
  stageEl.innerHTML = "";
  // background: imported plan or default wood floor
  if(p.bg && p.bg.data){
    stageEl.style.backgroundImage = "url("+p.bg.data+")";
    stageEl.style.backgroundSize = "100% 100%";
    stageEl.style.backgroundRepeat = "no-repeat";
    stageEl.style.backgroundColor = "#fff";
    stageEl.style.opacity = "";
    const ov = document.createElement("div");
    ov.style.cssText="position:absolute;inset:0;background:#fff;pointer-events:none;";
    ov.style.opacity = (1 - (p.bg.opacity!=null?p.bg.opacity:1)).toFixed(2);
    stageEl.appendChild(ov);
  } else {
    stageEl.style.backgroundImage = "";
    stageEl.style.backgroundColor = "";
  }
  const showGrid = p.bg && p.bg.data ? (p.showGrid===true) : (p.showGrid!==false);
  // grid lines per metre
  if(showGrid){
  for(let m=1; m*100 < p.stageW; m++){
    const g=document.createElement("div"); g.className="gridline";
    g.style.left=(m*100*ppc)+"px"; g.style.top=0; g.style.width="1px"; g.style.height="100%";
    stageEl.appendChild(g);
  }
  for(let m=1; m*100 < p.stageD; m++){
    const g=document.createElement("div"); g.className="gridline";
    g.style.top=(m*100*ppc)+"px"; g.style.left=0; g.style.height="1px"; g.style.width="100%";
    stageEl.appendChild(g);
  }
  }
  const fl=document.createElement("div"); fl.className="front-label";
  fl.textContent="◤ Vorne · Publikum ▶"; fl.textContent="▼  VORNE  ·  PUBLIKUM  ▼";
  stageEl.appendChild(fl);

  p.items.forEach(it=>{
    const el=document.createElement("div");
    el.dataset.id=it.id;
    const MINPX=30;
    const dw=Math.max(it.w*ppc, MINPX), dh=Math.max(it.d*ppc, MINPX);
    el.style.width=dw+"px"; el.style.height=dh+"px";
    el.style.left=(it.x*ppc)+"px";  el.style.top=(it.y*ppc)+"px";
    el.style.transform="rotate("+it.rot+"deg)";
    const inner = GRAPHIC.has(it.type) ? iconInner(it.type, it.w, it.d) : null;
    if(inner){
      el.className="item icon"+(it.id===selId?" sel":"");
      el.innerHTML = svgWrap(it.w, it.d, inner) +
        '<span class="cap">'+escH(it.label)+'</span>';
      el.querySelector(".cap").style.fontSize=Math.max(8,Math.min(11, dw/9))+"px";
    } else {
      el.className="item"+(it.id===selId?" sel":"");
      el.style.background=cssColor(it.color)||"#555";
      const big = Math.min(dw,dh) > 46;
      el.innerHTML = '<span class="ilabel">'+
        escH(it.label)+'</span>'+ (big? '<span class="dim">'+escH(it.w)+'×'+escH(it.d)+'</span>':'');
      el.querySelector(".ilabel").style.fontSize=Math.max(8,Math.min(12, dw/8))+"px";
    }
    stageEl.appendChild(el);
    attachDrag(el, it);
  });
  if(p.items.length===0){
    const e=document.createElement("div"); // handled by overlay instead
  }
  renderLegend();
  toggleEmptyHint();
}

function toggleEmptyHint(){
  const p=current();
  let h=document.getElementById("emptyHint");
  if(p && p.items.length===0){
    if(!h){
      h=document.createElement("div"); h.id="emptyHint"; h.className="empty";
      h.innerHTML="<b>Leere Bühne</b>Tippe auf „Ensemble laden“, um eure Standardbesetzung einzufügen — oder „＋ Instrument“ für einzelne Pulte. Dann frei verschieben.";
      h.style.position="absolute"; h.style.left="50%"; h.style.top="50%";
      h.style.transform="translate(-50%,-50%)"; h.style.pointerEvents="none";
      wrapEl.appendChild(h);
    }
  } else if(h){ h.remove(); }
}

function renderLegend(){
  const p=current(); const bar=document.getElementById("legend");
  if(!p || p.items.length===0){ bar.innerHTML='<span class="leer-hinweis">Noch keine Instrumente platziert</span>'; return; }
  const counts={};
  p.items.forEach(it=>{ const k=it.color; counts[k]=counts[k]||{}; });
  // build per-label list grouped, show coloured swatch by category color
  const seen={};
  let html="";
  const order=[];
  p.items.forEach(it=>{ if(!seen[it.label]){seen[it.label]={n:0,c:it.color};order.push(it.label);} seen[it.label].n++; });
  order.forEach(l=>{ html+='<span><i class="swatch"></i>'+seen[l].n+'× '+escH(l)+'</span>'; });
  bar.innerHTML=html;
  bar.querySelectorAll(".swatch").forEach((s,i)=>{ s.style.background=cssColor(seen[order[i]].c); });
}

/* ---------- Drag handling (pointer events) ---------- */
let selId=null;
function attachDrag(el, it){
  let startX, startY, ox, oy, moved=false, active=false;
  el.addEventListener("pointerdown",(e)=>{
    e.preventDefault(); e.stopPropagation();
    active=true; moved=false;
    startX=e.clientX; startY=e.clientY;
    const cur=current().items.find(i=>i.id===it.id); if(!cur){active=false;return;}
    ox=cur.x; oy=cur.y;
    // show selection WITHOUT rebuilding the stage (that was breaking the drag)
    if(selId!==it.id){
      const prev=stageEl.querySelector('.item.sel'); if(prev) prev.classList.remove('sel');
      selId=it.id; el.classList.add('sel');
    }
    el.style.zIndex="200";
    try{ el.setPointerCapture(e.pointerId); }catch(_){}
  });
  el.addEventListener("pointermove",(e)=>{
    if(!active) return;
    const p=current(); const cur=p.items.find(i=>i.id===it.id); if(!cur) return;
    const dx=(e.clientX-startX)/ppc, dy=(e.clientY-startY)/ppc;
    if(Math.abs(e.clientX-startX)>3||Math.abs(e.clientY-startY)>3) moved=true;
    let nx=ox+dx, ny=oy+dy;
    if(p.snap){ nx=Math.round(nx/25)*25; ny=Math.round(ny/25)*25; }
    nx=Math.max(0,Math.min(nx, p.stageW-cur.w));
    ny=Math.max(0,Math.min(ny, p.stageD-cur.d));
    cur.x=nx; cur.y=ny;
    el.style.left=(nx*ppc)+"px"; el.style.top=(ny*ppc)+"px";
  });
  function endDrag(e){
    if(!active) return; active=false;
    el.style.zIndex="";
    try{ el.releasePointerCapture(e.pointerId); }catch(_){}
    saveStore(); renderLegend();
    if(!moved) openProps(it.id);
  }
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);
}

/* ---------- Add / properties ---------- */
function addItem(type){
  const p=current(); const c=CATALOG[type]; if(!c) return;
  const it={id:uid(), type, label:c.label, w:c.w, d:c.d, rot:0, color:c.color,
            x:Math.max(0,(p.stageW-c.w)/2), y:Math.max(0,(p.stageD-c.d)/2)};
  p.items.push(it); selId=it.id; saveStore(); renderStage();
}
function addCustom(name){
  const p=current();
  const it={id:uid(), type:"custom", label:name, w:50, d:40, rot:0, color:"--c-misc",
            x:Math.max(0,(p.stageW-50)/2), y:Math.max(0,(p.stageD-40)/2)};
  p.items.push(it); selId=it.id; saveStore(); renderStage();
}

function openProps(id){
  selId=id; const it=current().items.find(i=>i.id===id); if(!it) return;
  document.getElementById("propTitle").textContent=it.label;
  document.getElementById("pName").value=it.label;
  document.getElementById("pW").value=it.w;
  document.getElementById("pD").value=it.d;
  document.getElementById("pRot").value=it.rot;
  document.getElementById("rotVal").textContent=it.rot+"°";
  openSheet("propSheet");
  renderStage();
}
function applyProps(){
  const it=current().items.find(i=>i.id===selId); if(!it) return;
  it.label=document.getElementById("pName").value||it.label;
  it.w=Math.max(10,+document.getElementById("pW").value||it.w);
  it.d=Math.max(10,+document.getElementById("pD").value||it.d);
  it.rot=+document.getElementById("pRot").value||0;
  saveStore(); renderStage();
}

/* ---------- Ensemble auto-layout ---------- */
function loadEnsemble(){
  const p=current();
  // group definition front(bottom) -> back(top). Audience at bottom (y = stageD).
  const groups=[
    {type:"dir",  n:1, fromBottom:90},
    {type:"trp",  n:6, fromBottom:230},
    {type:"horn", n:4, fromBottom:370},
    {type:"pos",  n:3, fromBottom:520, extra:[{type:"ten",n:1},{type:"tuba",n:2}]},
    {type:"mar",  n:1, fromBottom:700},
    {type:"vib",  n:1, fromBottom:700, side:"right"},
    {type:"xyl",  n:1, fromBottom:830},
    {type:"glsp", n:1, fromBottom:830, side:"right"},
    {type:"pauk", n:1, fromBottom:920},
    {type:"gtr",  n:1, fromBottom:920, side:"right"},
    {type:"drum", n:1, fromBottom:920, side:"left"},
    {type:"becken",n:1,fromBottom:840, side:"farleft"},
    {type:"ktr",  n:1, fromBottom:760, side:"farleft"},
    {type:"tam",  n:1, fromBottom:920, side:"farright"},
    {type:"perc", n:1, fromBottom:760, side:"farright"},
  ];
  // simpler robust approach: lay rows centered, then a back block for percussion
  p.items=[];
  const cx=p.stageW/2;
  function place(type,count,yCenter,centerX){
    const c=CATALOG[type]; const gap=20;
    const totalW=count*c.w+(count-1)*gap;
    let startX=(centerX!=null?centerX:cx)-totalW/2;
    for(let i=0;i<count;i++){
      p.items.push({id:uid(),type,label:c.label,w:c.w,d:c.d,rot:0,color:c.color,
        x:clamp(startX+i*(c.w+gap),0,p.stageW-c.w),
        y:clamp(p.stageD-yCenter-c.d/2,0,p.stageD-c.d)});
    }
  }
  function clamp(v,a,b){return Math.max(a,Math.min(v,b));}
  place("dir",1,90);
  place("trp",6,250);
  place("horn",4,400);
  place("pos",3,560, cx-260);
  place("ten",1,560, cx+170);
  place("tuba",2,560, cx+430);
  // mallet / percussion at the back, spread across
  place("mar",1,720, cx-330);
  place("vib",1,720, cx+90);
  place("xyl",1,720, cx+440);
  place("pauk",1,880, cx-60);
  place("drum",1,880, cx-430);
  place("gtr",1,880, cx+360);
  place("glsp",1,640, cx+520);
  place("ktr",1,640, cx-520);
  place("becken",1,1000, cx-470);
  place("tam",1,1000, cx+470);
  place("perc",1,1000, cx);
  selId=null; saveStore(); renderStage();
  toast("Ensemble eingefügt — jetzt frei verschieben");
}

/* ---------- Sheets ---------- */
const scrim=document.getElementById("scrim");
let openSheetId=null;
function openSheet(id){
  closeSheets();
  document.getElementById(id).classList.add("open");
  scrim.classList.add("open"); openSheetId=id;
  if(id==="paletteSheet") buildPalette();
  if(id==="stageSheet"){ const p=current();
    document.getElementById("sW").value=(p.stageW/100);
    document.getElementById("sD").value=(p.stageD/100);
    document.getElementById("snap").checked=!!p.snap;
    document.getElementById("showGrid").checked = p.bg&&p.bg.data ? (p.showGrid===true) : (p.showGrid!==false);
    updateBgUI(); }
  if(id==="progSheet"){ document.getElementById("progName").value=current().name; renderProgList(); }
}
function renderProgList(){
  const box=document.getElementById("progList"); box.innerHTML="";
  store.programs.forEach(p=>{
    const row=document.createElement("div");
    row.className="prog-row"+(p.id===store.currentId?" active":"");
    const name=document.createElement("div"); name.className="pn";
    name.textContent=p.name+" ";
    const pc=document.createElement("span"); pc.className="pc"; pc.textContent="· "+p.items.length+" Pos."; name.appendChild(pc);
    name.onclick=()=>{ store.currentId=p.id; selId=null; saveStore(); renderAll();
      document.getElementById("progName").value=p.name; renderProgList(); };
    const ren=document.createElement("button"); ren.className="mini"; ren.textContent="✎";
    ren.title="Umbenennen";
    ren.onclick=()=>{ const nn=prompt("Neuer Name der Aufstellung:",p.name);
      if(nn!==null){ p.name=nn.trim()||p.name; saveStore(); renderAll();
        if(p.id===store.currentId) document.getElementById("progName").value=p.name; renderProgList(); } };
    const del=document.createElement("button"); del.className="mini dl"; del.textContent="🗑";
    del.title="Löschen";
    del.onclick=()=>{
      if(store.programs.length<=1){ toast("Mindestens eine Aufstellung nötig"); return; }
      if(!confirm("Aufstellung „"+p.name+"“ löschen?")) return;
      store.programs=store.programs.filter(x=>x.id!==p.id);
      if(store.currentId===p.id) store.currentId=store.programs[0].id;
      selId=null; saveStore(); renderAll(); renderProgList(); };
    row.appendChild(name); row.appendChild(ren); row.appendChild(del);
    box.appendChild(row);
  });
}
function closeSheets(){
  document.querySelectorAll(".sheet").forEach(s=>s.classList.remove("open"));
  scrim.classList.remove("open"); openSheetId=null;
}
scrim.addEventListener("click",closeSheets);
document.querySelectorAll(".grab").forEach(g=>g.addEventListener("click",closeSheets));

function buildPalette(){
  const body=document.getElementById("paletteBody"); body.innerHTML="";
  const cust=document.createElement("button");
  cust.className="btn primary"; cust.style.width="100%"; cust.style.justifyContent="center";
  cust.style.marginBottom="4px"; cust.textContent="＋ Eigene Position (mit Namen)";
  cust.onclick=()=>{
    const nm=prompt("Name der Position (z. B. „Schlagwerk 1“, „Effekt-Tisch“):","");
    if(nm===null) return;
    addCustom(nm.trim()||"Position"); closeSheets(); openProps(selId);
  };
  body.appendChild(cust);
  for(const [cat,items] of Object.entries(CAT)){
    const h=document.createElement("div"); h.className="cat"; h.textContent=cat; body.appendChild(h);
    const grid=document.createElement("div"); grid.className="palette";
    items.forEach(c=>{
      const b=document.createElement("button"); b.className="pal-item";
      b.innerHTML='<span class="swatch"></span>'+
        '<span><span class="nm">'+c.label+'</span><br><span class="sz">'+c.w+' × '+c.d+' cm</span></span>';
      b.querySelector(".swatch").style.background=cssColor(c.color);
      b.onclick=()=>{ addItem(c.type); closeSheets(); openProps(selId); };
      grid.appendChild(b);
    });
    body.appendChild(grid);
  }
}

/* ---------- Program selector ---------- */
function renderProgSelect(){
  const sel=document.getElementById("progSel"); sel.innerHTML="";
  store.programs.forEach(p=>{
    const o=document.createElement("option"); o.value=p.id; o.textContent=p.name;
    if(p.id===store.currentId) o.selected=true; sel.appendChild(o);
  });
}
document.getElementById("progSel").onchange=e=>{
  store.currentId=e.target.value; selId=null; saveStore(); renderAll();
};

/* ---------- PDF export (canvas render + jsPDF vector text) ---------- */
function renderToCanvas(scale, bgImage, icons){
  const p=current();
  const cv=document.createElement("canvas");
  cv.width=Math.round(p.stageW*scale); cv.height=Math.round(p.stageD*scale);
  const ctx=cv.getContext("2d");
  const hasBg = p.bg && p.bg.data && bgImage;
  if(hasBg){
    ctx.fillStyle="#fff"; ctx.fillRect(0,0,cv.width,cv.height);
    ctx.drawImage(bgImage,0,0,cv.width,cv.height);
    const fade=1-(p.bg.opacity!=null?p.bg.opacity:1);
    if(fade>0){ ctx.fillStyle="rgba(255,255,255,"+fade.toFixed(2)+")"; ctx.fillRect(0,0,cv.width,cv.height); }
  } else {
    // floor
    ctx.fillStyle="#cda877"; ctx.fillRect(0,0,cv.width,cv.height);
  }
  const showGrid = hasBg ? (p.showGrid===true) : (p.showGrid!==false);
  if(showGrid){
    ctx.strokeStyle = hasBg ? "rgba(40,60,90,.30)" : "rgba(110,80,35,.28)";
    ctx.lineWidth=Math.max(1,scale*0.6);
    for(let m=1;m*100<p.stageW;m++){ ctx.beginPath();ctx.moveTo(m*100*scale,0);ctx.lineTo(m*100*scale,cv.height);ctx.stroke(); }
    for(let m=1;m*100<p.stageD;m++){ ctx.beginPath();ctx.moveTo(0,m*100*scale);ctx.lineTo(cv.width,m*100*scale);ctx.stroke(); }
  }
  // border
  ctx.strokeStyle = hasBg ? "#666" : "#7a5d34"; ctx.lineWidth=Math.max(2,scale*1.2);
  ctx.strokeRect(0,0,cv.width,cv.height);
  // items
  p.items.forEach(it=>{
    const cxp=(it.x+it.w/2)*scale, cyp=(it.y+it.d/2)*scale;
    const w=it.w*scale, h=it.d*scale;
    ctx.save(); ctx.translate(cxp,cyp); ctx.rotate(it.rot*Math.PI/180);
    const gimg = icons && icons[it.id];
    if(gimg){
      ctx.drawImage(gimg,-w/2,-h/2,w,h);
      const fs=Math.max(7,Math.min(13, w/(it.label.length*0.6)));
      ctx.font="700 "+fs+"px -apple-system,Helvetica,Arial,sans-serif";
      ctx.textAlign="center"; ctx.textBaseline="top";
      ctx.lineWidth=Math.max(2,fs*0.35); ctx.strokeStyle="rgba(255,255,255,.9)"; ctx.lineJoin="round";
      ctx.strokeText(it.label,0,h/2+2); ctx.fillStyle="#16181d"; ctx.fillText(it.label,0,h/2+2);
    } else {
      ctx.fillStyle=cssColor(it.color)||"#555";
      roundRect(ctx,-w/2,-h/2,w,h,Math.min(6*scale/4,8)); ctx.fill();
      ctx.strokeStyle="rgba(255,255,255,.35)"; ctx.lineWidth=1; ctx.stroke();
      ctx.fillStyle="#fff"; ctx.textAlign="center"; ctx.textBaseline="middle";
      const fs=Math.max(7, Math.min(13, w/ (it.label.length*0.62)));
      ctx.font="600 "+fs+"px -apple-system,Helvetica,Arial,sans-serif";
      ctx.fillText(it.label, 0, 0);
    }
    ctx.restore();
  });
  return cv;
}
function roundRect(ctx,x,y,w,h,r){
  r=Math.min(r,w/2,h/2);
  ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}

function loadImage(url){
  return new Promise((res)=>{ if(!url){res(null);return;}
    const im=new Image(); im.onload=()=>res(im); im.onerror=()=>res(null); im.src=url; });
}
async function exportPDF(){
  const p=current();
  if(!window.jspdf || !window.jspdf.jsPDF){ window.print(); return; }
  toast("PDF wird erstellt …");
  const bgImage = (p.bg && p.bg.data) ? await loadImage(p.bg.data) : null;
  const {jsPDF}=window.jspdf;
  const land = p.stageW>=p.stageD;
  const doc=new jsPDF({orientation:land?"landscape":"portrait", unit:"mm", format:"a4"});
  const pw=doc.internal.pageSize.getWidth(), ph=doc.internal.pageSize.getHeight();
  const margin=12;
  // Title block
  doc.setTextColor(30,33,40);
  doc.setFont("times","bold"); doc.setFontSize(18);
  doc.text(p.name, margin, margin+4);
  doc.setFont("helvetica","normal"); doc.setFontSize(9); doc.setTextColor(120);
  const d=new Date();
  const dstr=d.toLocaleDateString("de-DE",{day:"2-digit",month:"long",year:"numeric"});
  doc.text("Philharmonic Brass · Bühnenplan · "+dstr, margin, margin+9.5);
  // Stage image
  const topY=margin+14, botReserve=20;
  const availW=pw-margin*2, availH=ph-topY-botReserve;
  const ar=p.stageW/p.stageD;
  let iw=availW, ih=iw/ar;
  if(ih>availH){ ih=availH; iw=ih*ar; }
  const ix=(pw-iw)/2, iy=topY;
  const scale=Math.min(4, Math.max(1.2, 1600/p.stageW));
  // pre-render instrument graphics to images
  const icons={};
  for(const it of p.items){
    if(GRAPHIC.has(it.type)){
      const svg=svgWrap(it.w,it.d,iconInner(it.type,it.w,it.d),Math.round(it.w*scale),Math.round(it.d*scale));
      icons[it.id]=await svgToImage(svg);
    }
  }
  const cv=renderToCanvas(scale, bgImage, icons);
  doc.addImage(cv.toDataURL("image/png"),"PNG",ix,iy,iw,ih);
  // front label under stage
  doc.setFontSize(8); doc.setTextColor(120);
  doc.text("▼  VORNE · PUBLIKUM  ▼", pw/2, iy+ih+4, {align:"center"});
  // Stückliste
  const seen={}; const order=[];
  p.items.forEach(it=>{ if(!seen[it.label]){seen[it.label]=0;order.push(it.label);} seen[it.label]++; });
  const parts=order.map(l=>seen[l]+"× "+l);
  doc.setFontSize(8.5); doc.setTextColor(60);
  const liste="Stückliste:  "+(parts.join("   ·   ")||"—");
  const wrapped=doc.splitTextToSize(liste, pw-margin*2);
  doc.text(wrapped, margin, ph-botReserve+8);
  doc.save((p.name.replace(/[^\w\säöüÄÖÜß-]/g,"")||"Buehnenplan")+".pdf");
  toast("PDF erstellt");
}

/* ---------- JSON backup ---------- */
function exportJSON(){
  const blob=new Blob([JSON.stringify(store,null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download="buehnenplaene.json"; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  toast("Sicherung gespeichert");
}
document.getElementById("fileInput").addEventListener("change",e=>{
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=()=>{ try{ const d=JSON.parse(r.result);
    if(d&&Array.isArray(d.programs)&&d.programs.length){ store=sauber(d); saveStore(); selId=null; renderAll(); closeSheets(); toast("Geladen"); }
    else toast("Datei nicht erkannt");
  }catch(err){ toast("Fehler beim Laden"); } };
  r.readAsText(f); e.target.value="";
});

/* ---------- UI wiring ---------- */
document.getElementById("addBtn").onclick=()=>openSheet("paletteSheet");
document.getElementById("stageBtn").onclick=()=>openSheet("stageSheet");
document.getElementById("progBtn").onclick=()=>openSheet("progSheet");
document.getElementById("ensembleBtn").onclick=()=>{
  if(current().items.length && !confirm("Aktuelle Aufstellung ersetzen?")) return;
  loadEnsemble();
};
document.getElementById("pdfBtn").onclick=exportPDF;

["pName","pW","pD"].forEach(id=>document.getElementById(id).addEventListener("input",applyProps));
document.getElementById("pRot").addEventListener("input",e=>{
  document.getElementById("rotVal").textContent=e.target.value+"°"; applyProps();
});
document.getElementById("rot90").onclick=()=>{
  const r=document.getElementById("pRot"); r.value=(+r.value+90)%360;
  document.getElementById("rotVal").textContent=r.value+"°"; applyProps();
};
document.getElementById("dupItem").onclick=()=>{
  const it=current().items.find(i=>i.id===selId); if(!it) return;
  const n={...it,id:uid(),x:Math.min(it.x+30,current().stageW-it.w),y:Math.min(it.y+30,current().stageD-it.d)};
  current().items.push(n); selId=n.id; saveStore(); renderStage(); openProps(n.id);
};
document.getElementById("delItem").onclick=()=>{
  const p=current(); p.items=p.items.filter(i=>i.id!==selId); selId=null; saveStore(); renderStage(); closeSheets();
};
document.getElementById("sW").addEventListener("input",e=>{ current().stageW=Math.max(200,(+e.target.value||14)*100); saveStore(); renderStage(); });
document.getElementById("sD").addEventListener("input",e=>{ current().stageD=Math.max(200,(+e.target.value||10)*100); saveStore(); renderStage(); });
document.getElementById("snap").addEventListener("change",e=>{ current().snap=e.target.checked; saveStore(); });
document.getElementById("showGrid").addEventListener("change",e=>{ current().showGrid=e.target.checked; saveStore(); renderStage(); });
document.getElementById("closeStage").onclick=closeSheets;

/* ---------- Background plan import (PDF / image) ---------- */
if(window.pdfjsLib){
  pdfjsLib.GlobalWorkerOptions.workerSrc=new URL("bibliothek/pdf.worker-3.11.174.min.js",location.href).href;
}
function updateBgUI(){
  const p=current(); const has=!!(p.bg&&p.bg.data);
  document.getElementById("bgControls").style.display=has?"block":"none";
  document.getElementById("bgRemove").style.display=has?"inline-flex":"none";
  if(has){
    const o=Math.round((p.bg.opacity!=null?p.bg.opacity:1)*100);
    document.getElementById("bgOpacity").value=o;
    document.getElementById("bgOpacityVal").textContent=o+" %";
  }
}
function downscaleToDataURL(img, maxW, quality){
  let w=img.naturalWidth||img.width, h=img.naturalHeight||img.height;
  if(w>maxW){ h=Math.round(h*maxW/w); w=maxW; }
  const c=document.createElement("canvas"); c.width=w; c.height=h;
  const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,w,h);
  x.drawImage(img,0,0,w,h);
  return {url:c.toDataURL("image/jpeg",quality||0.82), w, h};
}
function setBackground(dataURL, imgW, imgH){
  const p=current();
  p.bg={data:dataURL, opacity:1};
  p.showGrid=false;
  // match stage proportions to the plan (keep current width, adjust depth)
  if(imgW&&imgH){ p.stageD=Math.max(200, Math.round(p.stageW*imgH/imgW)); }
  saveStore();
  document.getElementById("showGrid").checked=false;
  document.getElementById("sD").value=(p.stageD/100);
  updateBgUI(); renderStage();
  toast("Plan eingefügt – jetzt Aufbau darüber platzieren");
}
document.getElementById("bgImport").onclick=()=>document.getElementById("bgInput").click();
document.getElementById("bgInput").addEventListener("change",async e=>{
  const f=e.target.files[0]; e.target.value=""; if(!f) return;
  try{
    if(f.type==="application/pdf"||/\.pdf$/i.test(f.name)){
      if(!window.pdfjsLib){ toast("PDF-Funktion offline nicht verfügbar – nutze ein Bild (PNG/JPG)"); return; }
      toast("PDF wird geladen …");
      const buf=await f.arrayBuffer();
      const pdf=await pdfjsLib.getDocument({data:buf, isEvalSupported:false}).promise;
      let pageNo=1;
      if(pdf.numPages>1){
        const inp=prompt("Welche Seite einfügen? (1–"+pdf.numPages+")","1");
        if(inp===null) return;
        pageNo=Math.min(pdf.numPages,Math.max(1,parseInt(inp)||1));
      }
      const page=await pdf.getPage(pageNo);
      const base=page.getViewport({scale:1});
      const targetW=1600; const sc=Math.min(3, targetW/base.width);
      const vp=page.getViewport({scale:sc});
      const c=document.createElement("canvas"); c.width=Math.round(vp.width); c.height=Math.round(vp.height);
      await page.render({canvasContext:c.getContext("2d"), viewport:vp}).promise;
      const url=c.toDataURL("image/jpeg",0.82);
      setBackground(url, c.width, c.height);
    } else if(f.type.startsWith("image/")){
      const r=new FileReader();
      r.onload=()=>{ const im=new Image(); im.onload=()=>{
        const {url,w,h}=downscaleToDataURL(im,1600,0.85); setBackground(url,w,h);
      }; im.onerror=()=>toast("Bild konnte nicht geladen werden"); im.src=r.result; };
      r.readAsDataURL(f);
    } else { toast("Bitte PDF oder Bild wählen"); }
  }catch(err){ console.error(err); toast("Import fehlgeschlagen"); }
});
document.getElementById("bgRemove").onclick=()=>{
  const p=current(); if(!p.bg) return;
  if(!confirm("Hintergrund-Plan entfernen?")) return;
  delete p.bg; p.showGrid=true;
  document.getElementById("showGrid").checked=true;
  saveStore(); updateBgUI(); renderStage(); toast("Plan entfernt");
};
document.getElementById("bgOpacity").addEventListener("input",e=>{
  const p=current(); if(!p.bg) return;
  p.bg.opacity=(+e.target.value)/100;
  document.getElementById("bgOpacityVal").textContent=e.target.value+" %";
  saveStore(); renderStage();
});
document.getElementById("bgFit").onclick=async ()=>{
  const p=current(); if(!p.bg) return;
  const im=await loadImage(p.bg.data); if(!im) return;
  p.stageD=Math.max(200, Math.round(p.stageW*im.naturalHeight/im.naturalWidth));
  document.getElementById("sD").value=(p.stageD/100);
  saveStore(); renderStage(); toast("Bühne an Plan angepasst");
};

document.getElementById("progName").addEventListener("input",e=>{ current().name=e.target.value||"Aufstellung"; saveStore(); renderProgSelect(); renderProgList(); });
document.getElementById("newProg").onclick=()=>{ newProgram(); document.getElementById("progName").value=current().name; renderProgList(); };
document.getElementById("dupProg").onclick=()=>{ const p=current();
  const n={...JSON.parse(JSON.stringify(p)),id:uid(),name:p.name+" (Kopie)"}; delete n.cloudId; delete n.cloudAt;
  store.programs.push(n); store.currentId=n.id; saveStore(); renderAll();
  document.getElementById("progName").value=n.name; renderProgList(); };
document.getElementById("exportJson").onclick=exportJSON;
document.getElementById("importJson").onclick=()=>document.getElementById("fileInput").click();

let toastT;
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"),1900); }

function renderAll(){ renderProgSelect(); renderStage(); }
window.addEventListener("resize",()=>renderStage());
stageEl.addEventListener("pointerdown",e=>{ if(e.target===stageEl){ selId=null; renderStage(); }});

/* ---------- TPB-App: gemeinsame Aufstellungen (Supabase) ---------- */
const SB_URL="https://vibrpjzjwpzifpljjukp.supabase.co";
const SB_KEY="sb_publishable_lVHKTlObiihOnrm-724Wdg_oPmVxItB";
/* Härtungsplan C1: Bühnenplaner und App liegen immer an derselben Adresse nebeneinander (bisher in Leos Konto, ab dem
   Umzug in der Organisation thephilharmonicbrass); deshalb relativ. Dieselbe Adresse heißt auch dieselbe Anmeldung (tpb-auth). */
const APP_URL="../TPB-App/";
let sb=null;
const cloud={state:"aus", me:null, email:"", canEdit:false, plans:[], projects:[], login:{step:"email",email:"",msg:"",err:""}, busy:false, missing:false};
function escH(s){ return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function cloudErr(e){
  const m=(e&&(e.message||e.msg))||String(e||"");
  if(/stage_plans|relation .* does not exist|PGRST205|schema cache/i.test(m)) return "Die gemeinsame Ablage ist noch nicht eingerichtet.";
  if(/row-level security|permission denied|42501/i.test(m)) return "Dafür fehlen die Rechte (nur Leitung, Pauke und Schlagzeug).";
  if(/check constraint|too large|413|payload/i.test(m)) return "Die Aufstellung ist zu groß. Bitte den Hintergrund-Plan entfernen oder ein kleineres Bild nehmen.";
  if(/fetch|network|Load failed/i.test(m)) return "Keine Verbindung. Bitte später noch einmal versuchen.";
  return "Das hat nicht geklappt. Bitte später noch einmal versuchen.";
}
function fmtDate(s){ try{ return new Date(s).toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric"}); }catch(_){ return ""; } }
function planPayload(p){
  return { title:(p.name||"Aufstellung").trim().slice(0,120)||"Aufstellung",
    data:{ v:1, stageW:p.stageW, stageD:p.stageD, snap:!!p.snap, showGrid:p.showGrid,
      bgOpacity:(p.bg&&p.bg.opacity!=null)?p.bg.opacity:1, items:p.items },
    background:(p.bg&&p.bg.data)||null };
}
async function cloudInit(){
  if(!window.supabase||!window.supabase.createClient){ cloud.state="offline"; return; }
  sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:"tpb-auth"}});
  await cloudLoad();
  const params=new URLSearchParams(location.search);
  const want=params.get("plan");
  if(want){
    if(cloud.state==="ok") await cloudOpen(want,true);
    else { toast("Bitte zuerst in der TPB-App anmelden"); openSheet("cloudSheet"); }
  }
}
async function cloudLoad(){
  if(!sb) return;
  try{
    const u=await sb.auth.getUser();
    if(u.error||!u.data||!u.data.user){ cloud.state="login"; cloud.me=null; renderCloud(); return; }
    cloud.email=u.data.user.email||"";
    const r=await sb.from("members").select("id,name,register,is_leitung,active").eq("user_id",u.data.user.id).maybeSingle();
    if(r.error) throw r.error;
    if(!r.data||!r.data.active){ cloud.state="noaccess"; renderCloud(); return; }
    cloud.me=r.data;
    cloud.canEdit=!!(r.data.is_leitung||r.data.register==="Pauke"||r.data.register==="Schlagzeug");
    const [pl,pr]=await Promise.all([
      sb.from("stage_plans").select("id,title,project_id,updated_at").order("updated_at",{ascending:false}),
      sb.from("projects").select("id,title,start_date").order("start_date",{ascending:true,nullsFirst:false})
    ]);
    if(pr.error) throw pr.error;
    cloud.projects=pr.data||[];
    if(pl.error){ cloud.missing=/stage_plans|PGRST205|does not exist|schema cache/i.test(pl.error.message||""); if(!cloud.missing) throw pl.error; cloud.plans=[]; }
    else { cloud.missing=false; cloud.plans=pl.data||[]; }
    cloud.state="ok";
  }catch(e){ console.error(e); cloud.state="fehler"; cloud.errText=cloudErr(e); }
  renderCloud();
}
function projTitle(id){ const p=cloud.projects.find(x=>x.id===id); return p?p.title:""; }
function renderCloud(){
  const box=document.getElementById("cloudBody"); if(!box) return;
  const btn=document.getElementById("cloudBtn");
  if(btn) btn.classList.toggle("on", cloud.state==="ok");
  let h="";
  if(cloud.state==="offline"){
    h='<p class="cnote">Die Verbindung zur TPB-App konnte nicht geladen werden. Bitte Internet prüfen und den Bühnenplaner neu öffnen.</p>';
  } else if(cloud.state==="aus"){
    h='<p class="cnote">Verbinde …</p>';
  } else if(cloud.state==="login"){
    const L=cloud.login;
    h='<p class="cnote">Melde dich mit der Adresse an, mit der du in der TPB-App eingetragen bist. Du bekommst einen Code per E-Mail. Bist du in der TPB-App auf diesem Gerät schon angemeldet, öffne den Bühnenplaner am besten von dort.</p>';
    if(L.step==="email"){
      h+='<div class="field"><label for="cEmail">E-Mail-Adresse</label><input type="email" id="cEmail" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" value="'+escH(L.email)+'"></div>'+
        (L.err?'<p class="cerr">'+escH(L.err)+'</p>':'')+
        '<div class="sheet-actions"><button class="btn primary" data-c="code-req">Code anfordern</button></div>';
    } else {
      h+='<p class="cnote">Code an <b>'+escH(L.email)+'</b> geschickt (sonst im Spam-Ordner nachsehen).</p>'+
        '<div class="field"><label for="cCode">Code aus der E-Mail</label><input type="text" id="cCode" inputmode="numeric" autocomplete="one-time-code" maxlength="10"></div>'+
        (L.err?'<p class="cerr">'+escH(L.err)+'</p>':'')+
        '<div class="sheet-actions"><button class="btn primary" data-c="code-ok">Anmelden</button><button class="btn" data-c="code-back">Andere Adresse</button></div>';
    }
  } else if(cloud.state==="noaccess"){
    h='<p class="cnote">Angemeldet als <b>'+escH(cloud.email)+'</b>, aber dieses Konto ist nicht für die TPB-App freigeschaltet. Bitte an die Leitung wenden.</p><div class="sheet-actions"><button class="btn" data-c="logout">Abmelden</button></div>';
  } else if(cloud.state==="fehler"){
    h='<p class="cerr">'+escH(cloud.errText||"Fehler")+'</p><div class="sheet-actions"><button class="btn" data-c="reload">Erneut versuchen</button></div>';
  } else {
    const p=current();
    const linked=p.cloudId && cloud.plans.some(x=>x.id===p.cloudId);
    h='<p class="cnote">Angemeldet als <b>'+escH(cloud.me.name)+'</b>'+(cloud.canEdit?' · darf speichern':' · nur ansehen')+'</p>';
    if(cloud.missing){
      h+='<p class="cerr">Die gemeinsame Ablage ist noch nicht eingerichtet. Deine Aufstellungen bleiben bis dahin auf diesem Gerät.</p>';
    } else if(cloud.canEdit){
      const opts='<option value="">ohne Projekt</option>'+cloud.projects.map(x=>'<option value="'+escH(x.id)+'"'+(p.cloudProject===x.id?' selected':'')+'>'+escH(x.title)+'</option>').join("");
      h+='<div class="cat">Aktuelle Aufstellung: '+escH(p.name)+'</div>'+
        '<div class="field"><label for="cProj">Gehört zu Projekt</label><select id="cProj">'+opts+'</select></div>'+
        '<div class="sheet-actions">'+(linked
          ?'<button class="btn primary" data-c="save">Änderungen speichern</button><button class="btn" data-c="save-new">Als neue speichern</button>'
          :'<button class="btn primary" data-c="save-new">In TPB-App speichern</button>')+'</div>';
    }
    if(!cloud.missing){
      h+='<div class="cat">In der TPB-App ('+cloud.plans.length+') · tippen zum Öffnen</div>';
      h+= cloud.plans.length ? cloud.plans.map(x=>{
        const sub=[projTitle(x.project_id), "Stand "+fmtDate(x.updated_at)].filter(Boolean).join(" · ");
        return '<div class="prog-row'+(p.cloudId===x.id?' active':'')+'"><div class="pn" data-c="open" data-id="'+escH(x.id)+'">'+escH(x.title)+'<br><span class="pc">'+escH(sub)+'</span></div>'+
          (cloud.canEdit?'<button class="mini dl" data-c="del" data-id="'+escH(x.id)+'" title="Aus TPB-App löschen">🗑</button>':'')+'</div>';
      }).join("") : '<p class="cnote">Noch keine Aufstellung in der TPB-App.'+(cloud.canEdit?' Entwirf eine und tippe oben auf „In TPB-App speichern“.':'')+'</p>';
    }
    h+='<div class="sheet-actions"><button class="btn" data-c="reload">Aktualisieren</button><button class="btn" data-c="logout">Abmelden</button></div>';
  }
  box.innerHTML=h;
}
async function cloudOpen(id, fromLink){
  try{
    const r=await sb.from("stage_plans").select("id,title,project_id,data,background,updated_at").eq("id",id).maybeSingle();
    if(r.error) throw r.error;
    if(!r.data){ toast("Diese Aufstellung gibt es nicht mehr"); return; }
    const d=r.data.data||{};
    let p=store.programs.find(x=>x.cloudId===id);
    if(!p){ p={id:uid(), cloudId:id}; store.programs.push(p); }
    p.name=textFeld(r.data.title,"Aufstellung",120); p.cloudProject=r.data.project_id||null; p.cloudAt=r.data.updated_at;
    p.stageW=zahl(d.stageW,1400,100,20000); p.stageD=zahl(d.stageD,1000,100,20000); p.snap=d.snap!==false;
    p.items=saubereItems(d.items);
    const bild=sauberesBild(r.data.background);
    if(bild){ p.bg={data:bild, opacity:zahl(d.bgOpacity,1,0,1)}; p.showGrid=d.showGrid===true; }
    else { delete p.bg; p.showGrid=d.showGrid!==false; }
    store.currentId=p.id; selId=null; saveStore(); renderAll();
    if(!fromLink) closeSheets();
    toast("„"+p.name+"“ geöffnet");
    renderCloud();
  }catch(e){ console.error(e); toast(cloudErr(e)); }
}
async function cloudSave(asNew){
  if(cloud.busy) return; cloud.busy=true;
  const p=current(); const pay=planPayload(p); const update=!asNew && !!p.cloudId;
  const sel=document.getElementById("cProj"); pay.project_id=sel&&sel.value?sel.value:null;
  try{
    let r;
    if(update){ r=await sb.from("stage_plans").update(pay).eq("id",p.cloudId).select("id,updated_at").maybeSingle(); }
    else { r=await sb.from("stage_plans").insert(pay).select("id,updated_at").single(); }
    if(r.error) throw r.error;
    if(!r.data) throw new Error("permission denied");
    p.cloudId=r.data.id; p.cloudAt=r.data.updated_at; p.cloudProject=pay.project_id; saveStore();
    toast(update?"Änderungen gespeichert":"In TPB-App gespeichert");
    await cloudLoad();
  }catch(e){ console.error(e); toast(cloudErr(e)); }
  finally{ cloud.busy=false; }
}
async function cloudDelete(id){
  const x=cloud.plans.find(q=>q.id===id); if(!x) return;
  if(!confirm("„"+x.title+"“ aus der TPB-App löschen? Für alle Mitglieder weg; die Kopie auf diesem Gerät bleibt.")) return;
  try{
    const r=await sb.from("stage_plans").delete().eq("id",id).select("id");
    if(r.error) throw r.error;
    if(!r.data||!r.data.length) throw new Error("permission denied");
    store.programs.forEach(q=>{ if(q.cloudId===id){ delete q.cloudId; delete q.cloudAt; } }); saveStore();
    toast("Aus TPB-App gelöscht"); await cloudLoad();
  }catch(e){ console.error(e); toast(cloudErr(e)); }
}
document.getElementById("cloudBody").addEventListener("click", async e=>{
  const el=e.target.closest("[data-c]"); if(!el) return;
  const c=el.getAttribute("data-c"), L=cloud.login;
  if(c==="code-req"){
    const em=(document.getElementById("cEmail").value||"").trim().toLowerCase(); L.email=em; L.err="";
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ L.err="Bitte eine gültige E-Mail-Adresse eingeben."; renderCloud(); return; }
    const r=await sb.auth.signInWithOtp({email:em,options:{shouldCreateUser:true}});
    if(r.error){ const m=r.error.message||""; L.err=/rate|429|seconds/i.test(m)?"Bitte eine Minute warten und dann neu anfordern.":/freigeschaltet|Database error|not allowed|signups/i.test(m)?"Für diese Adresse ist kein Zugang freigeschaltet.":"Der Code konnte nicht verschickt werden."; }
    else L.step="code";
    renderCloud();
  } else if(c==="code-ok"){
    const code=(document.getElementById("cCode").value||"").replace(/\D/g,""); L.err="";
    if(code.length<6){ L.err="Bitte den Code aus der E-Mail eingeben."; renderCloud(); return; }
    const r=await sb.auth.verifyOtp({email:L.email,token:code,type:"email"});
    if(r.error){ L.err="Der Code stimmt nicht oder ist abgelaufen."; renderCloud(); return; }
    cloud.login={step:"email",email:"",err:""}; await cloudLoad();
  } else if(c==="code-back"){ L.step="email"; L.err=""; renderCloud(); }
  else if(c==="logout"){ await sb.auth.signOut(); cloud.state="login"; cloud.me=null; renderCloud(); }
  else if(c==="reload"){ await cloudLoad(); }
  else if(c==="save"){ cloudSave(false); }
  else if(c==="save-new"){ cloudSave(true); }
  else if(c==="open"){ cloudOpen(el.getAttribute("data-id")); }
  else if(c==="del"){ cloudDelete(el.getAttribute("data-id")); }
});
document.getElementById("cloudBtn").onclick=()=>{ openSheet("cloudSheet"); renderCloud(); if(sb && cloud.state!=="login") cloudLoad(); };

/* ---------- boot ---------- */
loadStore();
if(!current() && store.programs.length) store.currentId=store.programs[0].id;
if(!current()) newProgram("Aufstellung 1",true);
renderAll();
if(memFallback){ setTimeout(()=>toast("Hinweis: Speichern im Browser nicht möglich – nutze „Sichern (Datei)“"),800); }
cloudInit();
