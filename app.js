(() => {
'use strict';
const $=id=>document.getElementById(id),all=(s,root=document)=>[...root.querySelectorAll(s)],D=window.OSTEON,W=1024,H=1536;
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const regions=[
{id:'head',name:'Skull & head',title:'The <em>skull.</em>',mr:'कवटी व डोके',summary:'The cranium protects the brain. Facial bones shape the face and support the jaws.',bounds:[402,4,622,218],picks:['frontal','zygomatic','maxilla','mandible'],marks:[['frontal',511,52,'Frontal','right'],['zygomatic',462,126,'Zygomatic','left'],['maxilla',543,146,'Maxilla','right'],['mandible',512,179,'Mandible','left']],color:'#90e9e4',map:[512,77]},
{id:'spine',name:'Vertebral column',title:'The <em>spine.</em>',mr:'पाठीचा कणा',summary:'A flexible central column that carries the body, supports the head and protects the spinal cord.',bounds:[410,185,615,715],picks:['cervical','thoracic','lumbar','sacrum'],marks:[['cervical',512,225,'Cervical','right'],['thoracic',512,426,'Thoracic','left'],['lumbar',512,568,'Lumbar','right'],['sacrum',511,657,'Sacrum','left']],color:'#b1a1ff',map:[512,530]},
{id:'chest',name:'Thoracic cage',title:'The <em>rib cage.</em>',mr:'छातीचा पिंजरा',summary:'A protective cage of ribs and sternum surrounds vital organs and moves with breathing.',bounds:[354,238,673,545],picks:['ribs','sternum'],marks:[['sternum',512,350,'Sternum','left'],['ribs',611,415,'Ribs','right']],color:'#e9b7d8',map:[611,390]},
{id:'arm',name:'Shoulders & arms',title:'The <em>upper limb.</em>',mr:'खांदे व हात',summary:'The shoulder girdle anchors two mobile arms. Three long bones form each upper arm and forearm.',bounds:[184,220,477,725],picks:['clavicle','scapula','humerus','radius','ulna'],marks:[['clavicle',404,267,'Clavicle','right'],['scapula',384,305,'Scapula','right'],['humerus',324,414,'Humerus','left'],['radius',245,619,'Radius','left'],['ulna',271,580,'Ulna','right']],color:'#84e1ef',map:[327,412]},
{id:'hand',name:'Wrist & hand',title:'The <em>hand.</em>',mr:'मनगट व हाताची बोटे',summary:'Each hand has 27 bones that make precise motion, grip and touch possible.',bounds:[111,669,273,863],picks:['carpals','metacarpals','hand-phalanges'],marks:[['carpals',216,710,'Carpals','right'],['metacarpals',198,746,'Metacarpals','left'],['hand-phalanges',186,798,'Phalanges','right']],color:'#af9afa',map:[190,768]},
{id:'pelvis',name:'Pelvic girdle',title:'The <em>pelvis.</em>',mr:'श्रोणी',summary:'Two hip bones connect the trunk to the legs. The pelvis also includes the sacrum and coccyx, listed in the axial spine.',bounds:[350,570,673,773],picks:['hip'],marks:[['hip',431,631,'Hip bone','left'],['hip',596,632,'Hip bone','right']],color:'#f6c7a1',map:[598,660]},
{id:'leg',name:'Thigh & lower leg',title:'The <em>lower limb.</em>',mr:'मांडी व पाय',summary:'Long weight-bearing bones and the kneecap provide stability and mobility for walking and running.',bounds:[340,685,684,1355],picks:['femur','patella','tibia','fibula'],marks:[['femur',405,856,'Femur','left'],['patella',423,1010,'Patella','right'],['tibia',413,1154,'Tibia','right'],['fibula',389,1197,'Fibula','left']],color:'#8be8d6',map:[423,1010]},
{id:'foot',name:'Ankle & foot',title:'The <em>foot.</em>',mr:'घोटा व पायाचे पंजे',summary:'Each foot has 26 bones that help distribute weight, absorb forces and maintain balance.',bounds:[326,1317,458,1504],picks:['tarsals','metatarsals','foot-phalanges'],marks:[['tarsals',410,1368,'Tarsals','right'],['metatarsals',389,1410,'Metatarsals','left'],['foot-phalanges',381,1464,'Phalanges','right']],color:'#a3caff',map:[391,1433]}
];
const groupBy=id=>D.groups.find(g=>g.id===id),boneBy=id=>D.bones.find(b=>b.id===id),regionBy=id=>regions.find(r=>r.id===id),regionBones=id=>D.bones.filter(b=>b.region===id),count=id=>regionBones(id).length;
const imageSrc='assets/skeleton.png';
function regionMarkup(r,i){let titleTag=i===0?'h1':'h2';return '<section class="chapter" id="'+r.id+'" aria-label="'+esc(r.name)+'"><div class="chapter-header"><p class="eyebrow">'+(i===0?'HUMAN SKELETAL ATLAS':'EXPLORE · '+esc(r.mr))+'</p><'+titleTag+'>'+r.title+'</'+titleTag+'><p class="region-summary">'+esc(r.summary)+'</p></div><div class="stage" data-region="'+r.id+'" style="--region-color:'+r.color+'"><div class="halo"></div><div class="halo second"></div><img class="stage-img" src="'+imageSrc+'" alt="Illustrative anterior skeleton focused on '+esc(r.name)+'" '+(i>1?'loading="lazy"':'')+'><div class="scanlight"></div><div class="stage-label"><strong>'+esc(r.name)+'</strong><span>ANTERIOR VIEW</span></div><span class="stage-chip">TAP THE BONES</span><div class="markers">'+r.marks.map(([id,x,y,label,side])=>'<button class="hotspot '+side+'" data-group="'+id+'" data-x="'+x+'" data-y="'+y+'" aria-label="Learn about '+esc(label)+'"><span class="pin"></span><span class="hot-label">'+esc(label)+'</span></button>').join('')+'</div><div class="tap-note">Tap a glowing point to explore</div></div><div class="chapter-content glass"><div class="chapter-stat"><span class="count">'+count(r.id)+'</span><div><strong>'+esc(r.name)+'</strong><small>'+esc(r.mr)+'</small></div></div><div class="region-picks">'+r.picks.map(id=>{let g=groupBy(id);return '<button class="bone-button" data-group="'+id+'"><i></i>'+esc(g.name)+'</button>'}).join('')+'</div><button class="region-browse" data-region-list="'+r.id+'">View all '+count(r.id)+' bones <span aria-hidden="true">＋</span></button></div></section>'}
$('journey').innerHTML=regions.map(regionMarkup).join('');
const stages=all('.stage');let activeIndex=0;
function positionStage(stage){
 const r=regionBy(stage.dataset.region),[x1,y1,x2,y2]=r.bounds,w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const isMobile=innerWidth<=760,pad=isMobile?.90:.85;
 const scale=Math.min(w/(x2-x1),h/(y2-y1))*pad;
 const left=w/2-(x1+x2)/2*scale,top=h/2-(y1+y2)/2*scale;
 const img=stage.querySelector('.stage-img');Object.assign(img.style,{width:W*scale+'px',height:H*scale+'px',left:left+'px',top:top+'px'});
 stage.querySelectorAll('.hotspot').forEach(b=>{let px=left+Number(b.dataset.x)*scale,py=top+Number(b.dataset.y)*scale;Object.assign(b.style,{left:px+'px',top:py+'px'});let right=b.classList.contains('right');b.classList.toggle('compact',right?px>w-74:px<74)});
 stage._geometry={left,top,scale};stage.classList.add('ready');
}
function sizeAll(){stages.forEach(positionStage)}
// Tap the illustrated bone as well as the labelled hotspot. Zones are approximate front-view landmarks, not segmentation masks.
const hitZones={
head:[['frontal',466,20,556,84],['parietal',445,34,468,94],['parietal',556,34,578,94],['nasal',500,91,523,130],['zygomatic',450,112,480,140],['zygomatic',544,112,574,140],['maxilla',473,135,550,161],['mandible',466,160,556,193]],
spine:[['cervical',478,189,545,278],['thoracic',479,276,545,520],['lumbar',476,520,548,617],['sacrum',468,618,556,701],['coccyx',500,701,524,728]],
chest:[['sternum',487,273,535,411],['ribs',387,280,486,536],['ribs',536,280,638,536]],
arm:[['clavicle',362,252,496,280],['scapula',369,281,425,355],['humerus',293,292,365,520],['radius',206,523,276,704],['ulna',225,523,302,700]],
hand:[['carpals',190,689,241,727],['metacarpals',171,727,238,775],['hand-phalanges',140,770,237,842]],
pelvis:[['hip',383,578,491,751],['hip',531,578,640,751]],
leg:[['patella',395,986,452,1034],['femur',370,706,455,986],['fibula',379,1035,406,1342],['tibia',406,1035,446,1349]],
foot:[['tarsals',378,1337,440,1395],['metatarsals',356,1395,436,1445],['foot-phalanges',347,1445,435,1490]]
};
stages.forEach(stage=>stage.addEventListener('click',e=>{
 if(e.target.closest('button')||!stage._geometry)return;
 const r=stage.getBoundingClientRect(),{left,top,scale}=stage._geometry;
 let x=(e.clientX-r.left-left)/scale,y=(e.clientY-r.top-top)/scale;
 if(['arm','hand','leg','foot'].includes(stage.dataset.region)&&x>512)x=1024-x;
 const hit=hitZones[stage.dataset.region]?.find(([id,x1,y1,x2,y2])=>x>=x1&&x<=x2&&y>=y1&&y<=y2);
 if(hit)openGroup(hit[0]);
}));
sizeAll();window.addEventListener('resize',sizeAll,{passive:true});if('ResizeObserver'in window){const ro=new ResizeObserver(es=>es.forEach(e=>positionStage(e.target)));stages.forEach(s=>ro.observe(s))}
function updateDock(index){activeIndex=Math.max(0,Math.min(regions.length-1,index));let r=regions[activeIndex];$('regionName').textContent=r.name;$('regionCount').textContent=count(r.id)+' bones';$('previousRegion').disabled=activeIndex===0;$('nextRegion').disabled=false;$('regionDots').innerHTML=regions.map((r,i)=>'<i class="'+(i===activeIndex?'on':'')+'"></i>').join('');all('.chapter').forEach((el,i)=>el.classList.toggle('active',i===activeIndex))}
function goRegion(id){let r=regionBy(id);if(!r)return;closeSheet();const el=$(id);el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});updateDock(regions.indexOf(r))}
let scrollTick=false,lastScroll=0,velocity=0;
function onScroll(){if(scrollTick)return;scrollTick=true;requestAnimationFrame(()=>{let y=scrollY;velocity=Math.min(25,Math.abs(y-lastScroll));lastScroll=y;const max=document.documentElement.scrollHeight-innerHeight;$('scrollProgress').style.width=(max?Math.min(100,y/max*100):0)+'%';const target=innerHeight*.36;let best=0,dist=Infinity;regions.forEach((r,i)=>{const rect=$(r.id).getBoundingClientRect();const d=rect.top<=target&&rect.bottom>=target?0:Math.min(Math.abs(rect.top-target),Math.abs(rect.bottom-target));if(d<dist){dist=d;best=i}});if(best!==activeIndex)updateDock(best);scrollTick=false})}
window.addEventListener('scroll',onScroll,{passive:true});updateDock(0);onScroll();
$('previousRegion').onclick=()=>goRegion(regions[Math.max(activeIndex-1,0)].id);$('nextRegion').onclick=()=>{if(activeIndex<regions.length-1)goRegion(regions[activeIndex+1].id);else $('all').scrollIntoView({behavior:'smooth'})};
const sheet=$('sheet'),body=$('sheetBody');let stack=[],currentView=null;
function closeSheet(){if(sheet.open){if(typeof sheet.close==='function')sheet.close();else sheet.removeAttribute('open')}stack=[];currentView=null}
$('closeSheet').onclick=closeSheet;sheet.addEventListener('click',e=>{if(e.target===sheet)closeSheet()});sheet.addEventListener('close',()=>{stack=[];currentView=null});
function showSheet(kicker,html,state,push=true){
 if(push&&currentView)stack.push(currentView);currentView=state;
 $('sheetKicker').textContent=kicker;body.innerHTML=(stack.length?'<button class="back-link" data-back>Back</button>':'')+html;
 if(!sheet.open){if(typeof sheet.showModal==='function')sheet.showModal();else sheet.setAttribute('open','')}
 sheet.scrollTop=0;
}
function source(g){return '<a class="source-link" href="'+esc(g.source)+'" target="_blank" rel="noopener">Read anatomy reference · OpenStax</a>'}
function details(g,b=null){return '<div class="detail-grid"><div class="detail-box"><h3>Bone type</h3><p>'+esc(g.type)+'</p></div><div class="detail-box"><h3>Location</h3><p>'+esc(g.location)+'</p></div><div class="detail-box wide"><h3>Function</h3><p>'+esc(g.role)+'</p></div><div class="detail-box wide"><h3>Anatomical detail</h3><p>'+esc(g.detail)+'</p></div>'+(b?.note?'<div class="detail-box wide"><h3>Specific feature</h3><p>'+esc(b.note)+'</p></div>':'')+'</div>'}
function boneRow(b){const g=groupBy(b.group);return '<button class="sheet-item" data-bone="'+esc(b.id)+'"><span><strong>'+esc(b.label)+'</strong><small>'+esc(g.name)+'</small></span><span class="mini-count">Info</span></button>'}
function groupRow(g){return '<button class="sheet-item" data-group="'+g.id+'"><span><strong>'+esc(g.name)+'</strong><small>'+esc(g.mr)+'</small></span><span class="mini-count">'+g.bones.length+' '+(g.bones.length===1?'bone':'bones')+'</span></button>'}
function openGroup(id,push=true){const g=groupBy(id);if(!g)return;let r=regionBy(g.region);showSheet(r.name.toUpperCase(),'<div class="sheet-detail"><span class="badge">'+g.bones.length+' '+(g.bones.length===1?'bone':'bones')+' · '+(['head','spine','chest'].includes(g.region)?'Axial':'Appendicular')+'</span><h2 class="sheet-title">'+esc(g.name)+'</h2><p class="marathi">'+esc(g.mr)+'</p>'+details(g)+'<div class="sheet-list-title"><h3>Individual bones</h3><span>'+g.bones.length+' entries</span></div><div class="sheet-list">'+g.bones.map(boneRow).join('')+'</div>'+source(g)+'</div>',{type:'group',id},push)}
function openBone(id,push=true){let b=boneBy(id);if(!b)return;const g=groupBy(b.group),r=regionBy(g.region);showSheet(r.name.toUpperCase(),'<div class="sheet-detail"><span class="badge">'+esc(g.name)+'</span><h2 class="sheet-title">'+esc(b.label)+'</h2><p class="marathi">'+esc(g.mr)+'</p>'+details(g,b)+source(g)+'</div>',{type:'bone',id},push)}
function openRegion(id,push=true){let r=regionBy(id);if(!r)return;let gs=D.groups.filter(g=>g.region===id);showSheet('REGION INDEX','<h2 class="sheet-title">'+esc(r.name)+'</h2><p class="sheet-intro">'+count(id)+' individual bones, organized by anatomical group. Tap a name to learn more.</p><div class="sheet-list">'+gs.map(groupRow).join('')+'</div>',{type:'region',id},push)}
function searchResults(q=''){
 let query=q.trim().toLowerCase(),items=D.bones.filter(b=>{const g=groupBy(b.group);return (b.label+' '+g.name+' '+g.mr+' '+g.location+' '+regionBy(b.region).name).toLowerCase().includes(query)});
 $('resultCount').textContent=items.length+' '+(items.length===1?'bone':'bones');
 $('searchResults').innerHTML=items.length?items.map(boneRow).join(''):'<div class="empty">No matching bones. Try a different anatomical name.</div>';
 if(currentView?.type==='search')currentView.query=q
}
function openSearch(q='',push=true){showSheet('COMPLETE BONE INDEX','<h2 class="sheet-title">Search 206 bones</h2><p class="sheet-intro">Find a medical name, body region or common bone name.</p><label class="sheet-search"><span class="search-icon"></span><input id="boneSearch" type="search" placeholder="Femur, ulna, C1…" aria-label="Search bones" autocomplete="off" value="'+esc(q)+'"></label><div class="sheet-list-title"><h3>Results</h3><span id="resultCount"></span></div><div class="sheet-list" id="searchResults"></div>',{type:'search',query:q},push);searchResults(q);$('boneSearch').addEventListener('input',e=>searchResults(e.target.value))}
function regionPickMarkup(){return '<div class="region-select">'+regions.map(r=>'<button class="sheet-item" data-jump="'+r.id+'"><span><strong>'+esc(r.name)+'</strong><small>'+count(r.id)+' bones</small></span></button>').join('')+'</div>'}
function openRegionPicker(push=true){showSheet('BODY REGIONS','<h2 class="sheet-title">Explore by region</h2><p class="sheet-intro">Jump from the skull to the toes.</p>'+regionPickMarkup(),{type:'picker'},push)}
function openOverview(push=true){showSheet('HUMAN SKELETAL ATLAS','<h2 class="sheet-title">Full skeleton</h2><p class="sheet-intro">206 standard adult bones · select a body region.</p><div class="full-view" id="fullView"><img src="'+imageSrc+'" alt="Complete illustrative anterior human skeleton">'+regions.map((r,i)=>'<button class="full-pin" data-jump="'+r.id+'" data-x="'+r.map[0]+'" data-y="'+r.map[1]+'" aria-label="'+esc(r.name)+'">'+(i+1)+'</button>').join('')+'</div>'+regionPickMarkup(),{type:'overview'},push);requestAnimationFrame(placeFull)}
function placeFull(){const el=$('fullView');if(!el)return;const scale=Math.min(el.clientWidth/W,el.clientHeight/H),left=(el.clientWidth-W*scale)/2,top=(el.clientHeight-H*scale)/2;all('.full-pin',el).forEach(p=>{p.style.left=left+Number(p.dataset.x)*scale+'px';p.style.top=top+Number(p.dataset.y)*scale+'px'})}
window.addEventListener('resize',placeFull);
function back(){let s=stack.pop();if(!s)return;currentView=null;switch(s.type){case'group':openGroup(s.id,false);break;case'bone':openBone(s.id,false);break;case'region':openRegion(s.id,false);break;case'search':openSearch(s.query,false);break;case'picker':openRegionPicker(false);break;case'overview':openOverview(false);break}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;let d=b.dataset;if(d.group!==undefined)openGroup(d.group);else if(d.bone!==undefined)openBone(d.bone);else if(d.regionList!==undefined)openRegion(d.regionList);else if(d.jump!==undefined)goRegion(d.jump);else if(d.back!==undefined)back()});
$('openSearch').onclick=()=>openSearch();$('browseAll').onclick=()=>openSearch();$('overviewBtn').onclick=()=>openOverview();$('showFull').onclick=()=>openOverview();$('currentRegion').onclick=()=>openRegionPicker();
// Cinematic atmosphere: a light responsive particle field, iridescent light streaks.
const canvas=$('particles'),ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(ctx){let width=0,height=0,dpr=1,parts=[],palette=['#79d9da','#a595ed','#f6ca96','#9ccdea','#d1e4e9'];function resize(){width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio||1,1.7);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);parts=Array.from({length:width<760?65:115},()=>({x:Math.random()*width,y:Math.random()*height,z:.35+Math.random()*1.5,a:.1+Math.random()*.6,dx:(Math.random()-.5)*.22,dy:.13+Math.random()*.4,c:palette[Math.floor(Math.random()*palette.length)]}))}
 function draw(t=0){ctx.clearRect(0,0,width,height);let shift=velocity*.08;velocity*=.94;parts.forEach((p,i)=>{if(!reduce){p.y-=p.dy+shift;p.x+=p.dx+Math.sin(t*.0007+i)*.12;if(p.y<-8)p.y=height+8;if(p.x<-8)p.x=width+8;if(p.x>width+8)p.x=-8}ctx.globalAlpha=p.a*(.72+Math.sin(t*.0014+i)*.25);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.z,0,Math.PI*2);ctx.fill();if(shift>1&&i%7===0){ctx.strokeStyle=p.c;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.dx*9,p.y+shift*7);ctx.stroke()}});ctx.globalAlpha=1;if(!reduce&&!document.hidden)requestAnimationFrame(draw)}
 resize();draw();window.addEventListener('resize',()=>{resize();if(reduce)draw()},{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!reduce)requestAnimationFrame(draw)})}
})();
