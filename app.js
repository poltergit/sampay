const IMG=['images/sage-sweatshirt.jpg','images/black-tee.jpg','images/white-cropped-tee.jpg','images/mocha-hoodie.jpg','images/white-hoodie.jpg','images/white-oversized-tee.jpg','images/rose-tee.jpg'];
const P=[['Sage drop-shoulder sweatshirt','Hoodies and sweats',999,'Crew neck with a dropped shoulder seam and a roomy body.'],['Black crew tee','Tees',449,'Plain crew neck with short sleeves and a straight fit.'],['White cropped tee','Tees',429,'Boxy, cropped cut with rolled sleeves.'],['Mocha hoodie','Hoodies and sweats',1299,'Relaxed hoodie with a wide ribbed hem and cuffs.'],['White pullover hoodie','Hoodies and sweats',1199,'Classic hood, ribbed cuffs and hem.'],['White oversized tee','Tees',549,'Long, loose cut with a high crew neck.'],['Rose oversized tee','Tees',549,'Oversized with a dropped shoulder.']].map(([n,c,p,d],i)=>({n,c,p,d,i,src:IMG[i]}));
const $=id=>document.getElementById(id),peso=n=>'₱'+n.toLocaleString('en-PH'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

let bag=[];try{bag=(JSON.parse(localStorage.getItem('sampay-bag'))||[]).filter(l=>P[l.i])}catch(e){}
const count=()=>{$('bagbtn').textContent=`Bag (${bag.reduce((s,l)=>s+l.q,0)})`;try{localStorage.setItem('sampay-bag',JSON.stringify(bag))}catch(e){}};
function fly(img,host=$('dlg')){if(calm)return;const r=img.getBoundingClientRect(),to=$('bagbtn').getBoundingClientRect(),c=img.cloneNode();c.className='fly';c.style.left=r.left+'px';c.style.top=r.top+'px';host.append(c);
 c.animate([{transform:'none'},{transform:`translate(${to.left-r.left}px,${to.top-r.top}px) rotateY(540deg) scale(.15)`}],{duration:800,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>c.remove()}
function add(p,size){const l=bag.find(l=>l.i===p.i&&l.s===size);l?l.q++:bag.push({i:p.i,s:size,q:1});count()}
let tt;function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2400)}
const WIDTH={XS:50,S:53,M:56,L:59,XL:62};
const fit=cm=>Object.keys(WIDTH).find(k=>WIDTH[k]*2-cm>=10);
const myChest=()=>{try{return+localStorage.getItem('sampay-chest')||0}catch(e){return 0}};
function open(p){
 let size='';
 $('body').innerHTML=`<div class="pd"><div class="zoom"><img id="big" src="${p.src}" alt="${p.n}"></div><div><h2 style="font-size:2rem">${p.n}</h2><p><b>${peso(p.p)}</b></p><p>${p.d}</p><div class="sizes">${['XS','S','M','L','XL'].map(s=>`<button aria-pressed="false">${s}</button>`).join('')}</div><button class="solid" id="add">Add to bag</button><p id="msg" role="status"></p><h3 style="font-size:1rem;margin-top:1.5rem">More from the line</h3><div class="more">${P.filter(o=>o.c===p.c&&o!==p).slice(0,3).map(o=>`<button data-see="${o.i}" aria-label="View ${o.n}"><img src="${o.src}" alt=""></button>`).join("")}</div></div></div>`;
 const bs=[...$('body').querySelectorAll('.sizes button')];
 bs.forEach(b=>b.onclick=()=>{size=b.textContent;bs.forEach(o=>o.setAttribute('aria-pressed',o===b));$('msg').textContent=''});
 $('add').insertAdjacentHTML('beforebegin','<p class="finder"><label>Your chest<input id="cm" type="number" inputmode="numeric" min="60" max="140">cm</label></p><p id="rec" role="status"></p>');
 const suggest=()=>{const cm=+$('cm').value;if(cm<60||cm>140){$('rec').textContent='Enter 60 to 140 cm for a size suggestion.';return}
  try{localStorage.setItem('sampay-chest',cm)}catch(e){}
  const k=fit(cm);$('rec').textContent=k?`We suggest ${k}, based on the sample size chart.`:'Above our sample range. Check the size guide.';if(k)bs.find(b=>b.textContent===k).click()};
 $('cm').oninput=suggest;if(myChest()){$('cm').value=myChest();suggest()}
 $('big').parentNode.onpointermove=e=>{const r=e.currentTarget.getBoundingClientRect();$('big').style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};
 $('add').onclick=()=>{if(!size){$('msg').textContent='Choose a size first.';return}
  add(p,size);fly($('big'));$('msg').textContent='Added to bag.'};
 if(!$('dlg').open)$('dlg').showModal();
}
function cart(){
 const sum=bag.reduce((s,l)=>s+P[l.i].p*l.q,0);
 $('body').innerHTML='<h2 style="font-size:2rem">Your bag</h2>'+(sum?`<div class="mine" aria-hidden="true">${bag.map(l=>`<img src="${P[l.i].src}" alt="">`).join('')}</div>`+bag.map((l,k)=>`<div class="row"><img src="${P[l.i].src}" alt=""><span style="flex:1"><b>${P[l.i].n}</b><br>Size ${l.s}, quantity ${l.q}, ${peso(P[l.i].p*l.q)}</span><button data-k="${k}">Remove one</button></div>`).join('')+`<progress max="1500" value="${Math.min(sum,1500)}" aria-label="Progress to free delivery"></progress><p>${sum>=1500?"You have free delivery.":`Add ${peso(1500-sum)} more for free delivery.`}</p><p><b>Subtotal ${peso(sum)}</b></p><button class="solid" data-step="details">Check out</button>`:'<p>Your bag is empty. Close this and take something off the line.</p>');
 if(!$('dlg').open)$('dlg').showModal();
}
const total=()=>{const s=bag.reduce((t,l)=>t+P[l.i].p*l.q,0);return{s,f:s>=1500?0:120}};
function details(){const {s,f}=total();
 $('body').innerHTML=`<h2 style="font-size:2rem">Delivery details</h2><p>This is a demo, so use made-up details. Nothing is sent or saved.</p>
 <label class="field">Full name<input id="fn" autocomplete="off"></label><label class="field">Mobile number<input id="fm" inputmode="tel" autocomplete="off"></label><label class="field">Delivery address<input id="fa" autocomplete="off"></label>
 <label class="field">Payment<select id="fp"><option>Cash on delivery</option><option>GCash</option><option>Card</option></select></label>
 <p>Items ${peso(s)}, shipping ${f?peso(f):'free'}. <b>Total ${peso(s+f)}</b></p><p id="err" role="alert"></p><button class="solid" data-step="place">Place demo order</button>`}
function place(){
 const empty=['fn','fm','fa'].map($).find(i=>!i.value.trim());
 if(empty){$('err').textContent=`Enter your ${empty.parentNode.firstChild.textContent.toLowerCase()}.`;empty.focus();return}
 if($('fm').value.replace(/\D/g,'').length<10){$('err').textContent='Enter a mobile number with at least 10 digits.';$('fm').focus();return}
 const {s,f}=total(),pay=$('fp').value;history.unshift({date:new Date().toLocaleDateString('en-PH'),items:bag.map(l=>`${l.q} × ${P[l.i].n} (${l.s})`).join(', '),total:s+f});keep('sampay-orders',history.slice(0,10));bag=[];count();
 $('body').innerHTML=`<h2 style="font-size:2rem">That is a wrap.</h2><p>Demo order for ${peso(s+f)} by ${pay.toLowerCase()==='gcash'?'GCash':pay.toLowerCase()}. No order was placed and no payment was taken.</p>`}
$('body').onclick=e=>{const see=e.target.closest('[data-see]');if(see){open(P[see.dataset.see]);return}
 const step=e.target.dataset.step;if(step){step==='details'?details():place();return}
 const k=e.target.dataset.k;if(k===undefined)return;if(!--bag[k].q)bag.splice(k,1);count();cart()};
$('bagbtn').onclick=cart;$('x').onclick=()=>$('dlg').close();
count();
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let saved=load('sampay-saved'),history=load('sampay-orders'),cat='All';
function shop(){
 const q=$('q').value.trim().toLowerCase(),d=+$('sort').value;
 const list=P.filter(p=>(cat==='All'||(cat==='Saved'?saved.includes(p.i):p.c===cat))&&(p.n+' '+p.c).toLowerCase().includes(q));
 if(d)list.sort((a,b)=>(a.p-b.p)*d);
 $('grid').innerHTML=list.map(p=>`<div class="item"><button data-i="${p.i}"><img src="${p.src}" alt="${p.n}"><b>${p.n}</b>${peso(p.p)}</button><button class="heart" data-h="${p.i}" aria-label="Save ${p.n}" aria-pressed="${saved.includes(p.i)}">♥</button></div>`).join('')||`<p>${cat==='Saved'&&!q?'Nothing saved yet. Tap a heart to keep a piece here.':'No match. Try another word or filter.'}</p>`;
 [...$('cats').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat));
}
['All','Tees','Hoodies and sweats','Saved'].forEach(c=>{const b=document.createElement('button');b.textContent=c;b.onclick=()=>{cat=c;shop()};$('cats').append(b,' ')});
$('q').oninput=$('sort').onchange=shop;
$('grid').onclick=e=>{const h=e.target.closest('[data-h]'),b=e.target.closest('[data-i]');
 if(h){const i=+h.dataset.h;saved=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];keep('sampay-saved',saved);shop()}else if(b)open(P[b.dataset.i])};
$('savedlink').onclick=()=>{cat='Saved';shop();$('shop').scrollIntoView()};
$('orders').onclick=()=>{$('body').innerHTML='<h2 style="font-size:2rem">Your demo orders</h2>'+(history.map(o=>`<div class="row"><span><b>${o.date}</b><br>${o.items}</span><b>${peso(o.total)}</b></div>`).join('')||'<p>No orders yet. Check out from your bag to see one here.</p>')+'<p>Saved on this device only. Nothing is shipped.</p>';$('dlg').showModal()};
shop();

// weather and time decide the sky and the pick
let weather='sun',hour=11,pick=1,focus=1,pan=1;
const say={sun:['Hot out. Wear it light.',1,'The black crew tee is today’s pick.'],wind:['Breezy. Add a layer.',0,'The sage sweatshirt catches the chill, not the whole gust.'],rain:['Rain’s coming. Grab a hood.',3,'The mocha hoodie is up.'],night:['Night out. Go soft.',4,'The white pullover hoodie is easy to spot after dark.']};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const skies=[[6,[255,196,168]],[10,[166,214,255]],[15,[190,224,255]],[18,[255,170,140]],[19.5,[92,72,150]],[21,[18,24,70]]];
let sky=[190,224,255];
function mood(){
 const night=hour>=18.8,key=weather==='sun'&&night?'night':weather,[h,i,s]=say[key];
 let j=skies.findIndex(k=>k[0]>=hour);j=Math.max(1,j<0?skies.length-1:j);const A=skies[j-1],B=skies[j];
 sky=mix(A[1],B[1],Math.max(0,Math.min(1,(hour-A[0])/(B[0]-A[0]))));if(weather==='rain')sky=mix(sky,[78,92,122],.75);
 const dark=sky[0]*.3+sky[1]*.6+sky[2]*.1<135;
 $('yard').style.background=`linear-gradient(rgb(${sky}),rgb(${mix(sky,dark?[10,14,40]:[255,244,225],.45)}))`;$('yard').style.color=dark?'#fff':'#0d1550';
 $('head').textContent=h;$('sub').textContent=s+' Drag a piece into the basket, or tap its tag.';pick=i;$('show').textContent=`Show me the ${P[i].n.toLowerCase()}`;
 $('clock').textContent=`${Math.floor(hour)%12||12} ${hour>=12?'PM':'AM'}`;
 document.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===weather));
 $('time').value=hour;const k=(hour-6)/15,small=innerWidth<600,o=$('orb');
 o.style.left=(small?40+k*18:48+k*36)+'%';o.style.top=((small?44:150)-Math.sin(k*Math.PI)*(small?14:80))+'px';
 o.classList.toggle('moon',night);o.style.visibility=weather==='rain'?'hidden':'visible';$('stars').style.opacity=night&&weather!=='rain'?1:0;tune();
}
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{weather=b.dataset.w;mood();focus=pick});
$('time').oninput=e=>{hour=+e.target.value;mood();focus=pick};
$('show').onclick=()=>focus=pick;
$('left').onclick=()=>focus=Math.max(0,Math.round(focus)-1);$('right').onclick=()=>focus=Math.min(P.length-1,Math.round(focus)+1);
// sound is synthesised, and stays off until asked for
let ac,gain,filt;
function tune(){if(!ac)return;const on=$('sound').getAttribute('aria-pressed')==='true';
 gain.gain.setTargetAtTime(on?{sun:.015,wind:.09,rain:.12}[weather]:0,ac.currentTime,.3);filt.frequency.setTargetAtTime({sun:300,wind:520,rain:2600}[weather],ac.currentTime,.3)}
$('sound').onclick=e=>{if(!ac){ac=new AudioContext();const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const src=ac.createBufferSource();src.buffer=buf;src.loop=true;filt=ac.createBiquadFilter();gain=ac.createGain();gain.gain.value=0;src.connect(filt).connect(gain).connect(ac.destination);src.start()}
 const on=e.target.getAttribute('aria-pressed')!=='true';e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'Sound on':'Sound off';ac.resume();tune()};
const setHour=h=>{hour=Math.max(6,Math.min(21,h));mood();focus=pick};
let sunX=null;const orb=$('orb');
orb.onpointerdown=e=>{sunX=e.clientX;orb.setPointerCapture(e.pointerId)};
orb.onpointermove=e=>{if(sunX!==null){setHour(hour+(e.clientX-sunX)/innerWidth*36);sunX=e.clientX}};
orb.onpointerup=orb.onpointercancel=()=>sunX=null;
orb.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)setHour(hour+d)};
let tour;
function stop(){clearInterval(tour);tour=0;$('play').textContent='Play a day';$('play').setAttribute('aria-pressed',false)}
$('play').onclick=()=>{if(tour)return stop();$('play').textContent='Stop';$('play').setAttribute('aria-pressed',true);let t=6;
 tour=setInterval(()=>{t+=.25;weather=t<9.5?'sun':t<13?'wind':t<16.5?'rain':'sun';setHour(t);if(t>=21)stop()},250)};
['time','left','right'].forEach(i=>$(i).addEventListener('pointerdown',stop));
document.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',stop));
mood();
addEventListener('scroll',()=>document.querySelector('header').classList.toggle('stuck',scrollY>80),{passive:true});

// the yard: each photo is a sheet of cloth pegged to a line
(function(){
 const yard=$('yard'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){$('sub').textContent='3D is not available on this device. Everything is in the shop below.';return}
 R.setPixelRatio(Math.min(devicePixelRatio,2));yard.prepend(R.domElement);
 const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);
 const amb=new THREE.AmbientLight(0xffffff,.8),sun=new THREE.DirectionalLight(0xfff1d0,.35);sun.position.set(3,6,5);S.add(amb,sun);
 const NX=12,NY=15,W=2.4,H=3,GAP=3,TOP=1.2,PIN=[1,4,7,10],V=THREE.Vector3;
 const lineY=x=>TOP+Math.sin((x/GAP)*Math.PI)**2*-.08;
 const rope=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length:81},(_,i)=>{const x=-4+i*(GAP*(P.length-1)+8)/80;return new V(x,lineY(x),-.03)})),200,.025,6),new THREE.MeshLambertMaterial({color:0x3a2f4a}));S.add(rope);
 const pegG=new THREE.BoxGeometry(.11,.36,.14),pegM=new THREE.MeshLambertMaterial({color:0xffcb1f});
 const bulbs=new THREE.Group(),bg=new THREE.SphereGeometry(.07,10,10),halo=new THREE.SphereGeometry(.17,10,10);S.add(bulbs);
 for(let i=0;i<60;i++){const x=-2+i*.4,color=[0xffd66b,0xff8fa3,0x8fd3ff][i%3];
  const b=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color}));b.position.set(x,lineY(x)+.22+Math.sin(i*1.7)*.05,-.1);
  b.add(new THREE.Mesh(halo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.28,depthWrite:false})));bulbs.add(b)}
 let bolt=0;
 const cloths=P.map((p,c)=>{
  const g=new THREE.PlaneGeometry(W,H,NX-1,NY-1),tex=new THREE.TextureLoader().load(p.src);
  const mesh=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:tex,side:THREE.DoubleSide}));mesh.frustumCulled=false;S.add(mesh);
  const home=[],pos=[],old=[],links=[];
  for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const X=c*GAP+(x/(NX-1)-.5)*W,v=new V(X,lineY(X)-y/(NY-1)*H,0);home.push(v);pos.push(v.clone());old.push(v.clone())
   const i=y*NX+x,add=j=>links.push([i,j,0]);if(x)add(i-1);if(y)add(i-NX);if(x&&y){add(i-NX-1);links.push([i-1,i-NX,0])}if(x>1)add(i-2);if(y>1)add(i-2*NX)}
  links.forEach(l=>l[2]=home[l[0]].distanceTo(home[l[1]]));
  const pegs=[1,10].map(x=>{const m=new THREE.Mesh(pegG,pegM);m.position.set(home[x].x,home[x].y,.06);S.add(m);return m});
  const tag=document.createElement('button');tag.innerHTML=`${p.n} <span>${peso(p.p)}</span>`;tag.onclick=()=>open(p);tag.onfocus=()=>focus=c;$('tags').append(tag);
  return{p,g,mesh,home,pos,old,links,pegs,tag,loose:0};
 });
 function drop(i){const c=cloths[i];if(calm)return;c.loose=150;c.pegs.forEach(m=>m.visible=false)}
 const plainAdd=add;add=(p,s)=>{plainAdd(p,s);drop(p.i)};
 function step(c,t){
  if(c.loose&&!--c.loose){c.pos.forEach((v,i)=>{v.copy(c.home[i]);v.y+=1.5;c.old[i].copy(v)});c.pegs.forEach(m=>m.visible=true)}
  const wind=calm?0:{sun:.0007,wind:.004,rain:.0022}[weather];
  c.pos.forEach((v,i)=>{const o=c.old[i],vx=(v.x-o.x)*.97,vy=(v.y-o.y)*.97,vz=(v.z-o.z)*.97;o.copy(v);
   v.x+=vx;v.y+=vy-.0045;v.z+=vz+wind*(.5+Math.sin(t/650+v.x*1.3+v.y*2))});
  for(let k=0;k<6;k++){
   for(const [a,b,len] of c.links){const A=c.pos[a],B=c.pos[b],dx=B.x-A.x,dy=B.y-A.y,dz=B.z-A.z,d=Math.hypot(dx,dy,dz)||1,f=(d-len)/d*.5;A.x+=dx*f;A.y+=dy*f;A.z+=dz*f;B.x-=dx*f;B.y-=dy*f;B.z-=dz*f}
   if(!c.loose)PIN.forEach(x=>c.pos[x].copy(c.home[x]));
   if(grab&&grab.c===c)c.pos[grab.i].copy(grab.to);
  }
  const a=c.g.attributes.position;c.pos.forEach((v,i)=>a.setXYZ(i,v.x,v.y,v.z));a.needsUpdate=true;c.g.computeVertexNormals();
 }
 const basket=$('basket'),inBasket=e=>{const r=basket.getBoundingClientRect();return e.clientX>r.left-20&&e.clientX<r.right+20&&e.clientY>r.top-20&&e.clientY<r.bottom+20};
 const ray=new THREE.Raycaster(),m=new THREE.Vector2(),el=R.domElement;let grab=null,down=null;
 const aim=e=>{const r=el.getBoundingClientRect();m.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(m,cam)};
 el.onpointerdown=e=>{aim(e);el.setPointerCapture(e.pointerId);cloths.forEach(c=>c.g.computeBoundingSphere());
  const hit=ray.intersectObjects(cloths.map(c=>c.mesh))[0];down={x:e.clientX,y:e.clientY,pan:focus,c:null};
  if(hit){const c=cloths.find(c=>c.mesh===hit.object),f=hit.face;down.c=c;grab={c,i:f.a,to:hit.point.clone(),z:hit.point.z}}};
 el.onpointermove=e=>{if(!down)return;aim(e);
  if(grab){basket.classList.add('on');basket.classList.toggle('over',inBasket(e));const k=(grab.z+.5-ray.ray.origin.z)/ray.ray.direction.z;ray.ray.at(k,grab.to);const h=grab.c.home[grab.i];grab.to.sub(h).clampLength(0,1.3).add(h)}
  else focus=Math.max(0,Math.min(P.length-1,down.pan-(e.clientX-down.x)/el.clientWidth*3))};
 el.onpointerup=e=>{basket.classList.remove('on','over');
  if(grab&&inBasket(e)){const p=grab.c.p,k=myChest()&&fit(myChest());grab=down=null;
   if(k){add(p,k);toast(`${p.n}, size ${k}, in your bag`)}else open(p);return}if(down&&down.c&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<6)open(down.c.p);grab=down=null};
 el.onpointercancel=()=>{grab=down=null;basket.classList.remove('on','over')};
 const drops=700,rg=new THREE.BufferGeometry(),rp=new Float32Array(drops*6);
 for(let i=0;i<drops;i++){const x=Math.random()*16-8,y=Math.random()*9-4,z=Math.random()*5-2;rp.set([x,y,z,x-.03,y-.22,z],i*6)}
 rg.setAttribute('position',new THREE.BufferAttribute(rp,3));
 const rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0xdbe9ff,transparent:true,opacity:.6}));rain.frustumCulled=false;S.add(rain);
 let w=0,h=0,dist=8;const v=new V();
 (function frame(t){
  requestAnimationFrame(frame);
  if(yard.getBoundingClientRect().bottom<0)return;
  if(yard.clientWidth!==w||yard.clientHeight!==h){w=yard.clientWidth;h=yard.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();dist=Math.max(9.6,3.6/cam.aspect/.69)}
  pan+=(focus-pan)*.07;if(Math.abs(focus-pan)<.002)pan=focus;cam.position.set(pan*GAP,.35,dist);cam.lookAt(pan*GAP,.35,0);
  const lit=hour>18.8?.62:weather==='rain'?.7:.82;amb.intensity+=(lit-amb.intensity)*.05;
  cloths.forEach(c=>step(c,t||0));
  rain.visible=weather==='rain';rain.position.x=pan*GAP;
  if(rain.visible&&!calm){for(let i=0;i<drops;i++){let y=rp[i*6+1]-.16;if(y<-4)y+=9;rp[i*6+1]=y;rp[i*6+4]=y-.22}
   rg.attributes.position.needsUpdate=true}
  bulbs.visible=hour>=18;
  if(weather==='rain'&&!calm&&t>bolt){if(bolt)$('flash').animate([{opacity:0},{opacity:.35},{opacity:0}],{duration:500});bolt=t+7000+Math.random()*6000}
  R.render(S,cam);
  cloths.forEach((c,i)=>{v.copy(c.home[(NY-1)*NX+NX/2]);v.y-=.16;v.project(cam);const on=Math.abs(v.x)<.92&&!c.loose;c.tag.style.visibility=on?'visible':'hidden';
   c.tag.style.transform=`translate(${(v.x+1)/2*w}px,${Math.min((1-v.y)/2*h,document.querySelector(".dock").offsetTop-42)}px) translateX(-50%)`});
 })(0);
})();
