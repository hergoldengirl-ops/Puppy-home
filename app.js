const $=s=>document.querySelector(s),KEY='puppyHome';
const fresh=()=>({stars:0,care:{Happiness:70,Energy:70,Playtime:50,Comfort:70,Friendship:20},wear:{},room:{bed:[8,66],bowls:[70,72]},wall:'sky',theme:'sky',sound:true,anim:true,diary:[],photos:[]});
// id:[name,category,stars needed,colour]
const I={bluebow:['Blue bow','Bows',0,'#7fbdea'],lilacbow:['Lilac bow','Bows',6,'#a890e0'],collar:['Cloud collar','Collars',0,'#8fc4ee'],lcollar:['Lavender collar','Collars',9,'#9f86da'],hat:['Sleep cap','Accessories',12,'#b5a4ea'],onesie:['Blue onesie','Outfits',3,'#a8d4f4'],jumper:['Lilac jumper','Outfits',18,'#c8b6f2'],bed:['Puppy bed','Decorations',0,'#b9a6e8'],bowls:['Food and water','Decorations',0,'#8cc5ec'],box:['Toy storage','Decorations',4,'#d8c3a5'],lamp:['Soft lamp','Decorations',8,'#ffe9a8'],blanket:['Blue blanket','Blankets',2,'#9fd0f2'],quilt:['Lilac blanket','Blankets',15,'#c3aff0'],ball:['Ball','Toys',0,'#7db8e8'],bone:['Bone','Toys',1,'#fff'],duck:['Duck','Toys',5,'#ffdf6e'],sky:['Sky wallpaper','Wallpapers',0,'#dcefff'],dream:['Dream wallpaper','Wallpapers',10,'#ded4f7'],snow:['Snow wallpaper','Wallpapers',20,'#f5f8fc']};
const svg=(b,c='',v='0 0 100 100')=>`<svg class="${c}" viewBox="${v}">${b}</svg>`;
function art(id){const c=I[id][3],k=I[id][1],s=`fill="${c}" stroke="#3f4a6b" stroke-width="2"`;
const shape={ball:`<circle ${s} cx="50" cy="50" r="32"/><path d="M20 45Q50 70 80 45" fill="none" stroke="#fff" stroke-width="7"/>`,bone:`<path ${s} d="M28 40H72a10 10 0 1 1 10 10a10 10 0 1 1-10 10H28a10 10 0 1 1-10-10a10 10 0 1 1 10-10Z"/>`,duck:`<ellipse ${s} cx="48" cy="65" rx="34" ry="22"/><circle ${s} cx="62" cy="36" r="19"/><path d="M78 36l18 6-18 7z" fill="#f4a25c"/><circle cx="66" cy="32" r="3"/>`,bed:`<ellipse ${s} cx="50" cy="65" rx="46" ry="26"/><ellipse cx="50" cy="60" rx="32" ry="14" fill="#fff"/>`,bowls:`<path ${s} d="M8 55h36l-6 28H14zM56 55h36l-6 28H62z"/>`,box:`<path ${s} d="M14 40h72v46H14zM8 28h84v14H8z"/>`,lamp:`<path ${s} d="M30 15h40l15 35H15z"/><path d="M47 50h6v35h15v7H32v-7h15z" fill="#8a93b5"/>`};
if(shape[id])return shape[id];
if(k=='Bows')return`<path ${s} d="M50 50L15 30v40zM50 50l35-20v40z"/><circle ${s} cx="50" cy="50" r="10"/>`;
if(k=='Collars')return`<path d="M15 35Q50 80 85 35" fill="none" stroke="${c}" stroke-width="12"/><circle cx="50" cy="66" r="9" fill="#ffdf6e"/>`;
if(k=='Blankets')return`<rect ${s} x="12" y="20" width="76" height="60" rx="14"/><path d="M12 45h76M45 20v60" stroke="#fff" stroke-width="5"/>`;
if(k=='Outfits')return`<path ${s} d="M30 20h40l22 20-14 14-8-8v38H30V46l-8 8L8 40z"/>`;
if(id=='hat')return`<path ${s} d="M20 75Q45 0 85 45L68 75z"/><circle cx="85" cy="47" r="9" fill="#fff"/>`;
return`<rect ${s} x="10" y="10" width="80" height="80" rx="18"/>`}
function pup(m='idle',w=S.wear,pose=0){
const eyes=m=='sleepy'?'<path d="M70 92q8 6 16 0M114 92q8 6 16 0" fill="none" stroke="#3f4a6b" stroke-width="4"/>':m=='happy'?'<path d="M70 94q8-12 16 0M114 94q8-12 16 0" fill="none" stroke="#3f4a6b" stroke-width="4"/>':'<g fill="#3f4a6b"><circle cx="78" cy="92" r="7"/><circle cx="122" cy="92" r="7"/></g><g fill="#fff"><circle cx="80" cy="90" r="2"/><circle cx="124" cy="90" r="2"/></g>';
const put=(id,x,y,z)=>id?`<g transform="translate(${x} ${y}) scale(${z})">${art(id)}</g>`:'';
return svg(`<g stroke="#8a93b5" stroke-width="3" fill="#fff"><ellipse cx="100" cy="170" rx="${pose?70:52}" ry="${pose?34:46}"/><ellipse cx="72" cy="208" rx="22" ry="13"/><ellipse cx="128" cy="208" rx="22" ry="13"/></g>${put(w.Outfits,45,120,1.1)}<g stroke="#8a93b5" stroke-width="3"><ellipse cx="100" cy="95" rx="66" ry="60" fill="#fff"/><path d="M50 50Q8 50 18 120Q35 140 52 90zM150 50q42 0 32 70q-17 20-34-30z" fill="#cdbfee"/></g>${eyes}<ellipse cx="100" cy="112" rx="11" ry="8" fill="#3f4a6b"/><path d="M84 124q8 10 16 0q8 10 16 0" fill="none" stroke="#3f4a6b" stroke-width="3"/>${m=='playful'?'<path d="M92 130q8 22 16 0z" fill="#f4a9bd"/>':''}${put(w.Collars,60,110,.8)}${put(w.Bows,120,25,.55)}${put(w.Accessories,50,-5,.9)}`,'pup','0 0 200 225')}
let S=fresh(),page='home',mood='idle',pose=0,G;
function load(d){const f=fresh();if(!d||typeof d.stars!='number'||!d.care)throw 1;for(const k in f)if(typeof d[k]==typeof f[k])f[k]=d[k];for(const k in f.care)f.care[k]=Math.max(0,Math.min(100,+f.care[k]||0));f.wear=Object.fromEntries(Object.entries(f.wear).filter(([k,v])=>I[v]&&I[v][1]==k));f.room=Object.fromEntries(Object.entries(f.room).filter(([k,v])=>I[k]&&Array.isArray(v)).map(([k,v])=>[k,[+v[0]||0,+v[1]||0]]));f.photos=f.photos.filter(p=>p&&p.w).map(p=>({w:Object.fromEntries(Object.entries(p.w).filter(([k,v])=>I[v]&&I[v][1]==k)),p:p.p?1:0}));if(!I[f.wall])f.wall='sky';return f}
try{S=load(JSON.parse(localStorage.getItem(KEY)))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{say('Could not save on this device')}};
let tt,ac;function say(x){$('#t').textContent=x;clearTimeout(tt);tt=setTimeout(()=>$('#t').textContent='',2200)}
function beep(f=520){if(!S.sound)return;ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.06;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.12)}
function care(o){for(const k in o)S.care[k]=Math.max(10,Math.min(100,S.care[k]+o[k]))}
function diary(x){S.diary.unshift(new Date().toLocaleDateString('en-GB')+': '+x);S.diary.length=Math.min(S.diary.length,30)}
function win(n){S.stars+=2;care({Happiness:10,Playtime:15,Friendship:5,Energy:-8});diary('We played '+n+'.');save();beep(880);mood='happy';G=null;go('play');say('Well done! +2 stars')}
const btn=(a,t,on)=>`<button data-a="${a}"${on?' class="on"':''}>${t}</button>`,nav=(p,t)=>`<button data-go="${p}">${t}</button>`,grid=(x,c='')=>`<div class="grid ${c}">${x}</div>`;
const paw='<g fill="#a890e0"><ellipse cx="50" cy="65" rx="22" ry="18"/><circle cx="20" cy="45" r="10"/><circle cx="38" cy="26" r="11"/><circle cx="62" cy="26" r="11"/><circle cx="80" cy="45" r="10"/></g>';
const V={
home:()=>`<div class="card ${mood}"><div class="clock" id="clock"></div><div id="date"></div>${pup(mood,S.wear,pose)}<p>Biscuit is ${S.care.Energy<35?'sleepy':S.care.Happiness>75?'very happy':'cosy'}. ${S.stars} stars</p></div>${grid(nav('puppy','Puppy')+nav('play','Playtime')+nav('collection','Collection')+nav('diary','Diary')+nav('gallery','Gallery')+nav('settings','Settings'),'big')}${grid([1,2,3].map(()=>svg(paw)).join(''),'items')}`,
puppy:()=>`<div class="card ${mood}"><h2>Biscuit</h2><p>A gentle pup who loves naps and ducks.</p><button data-a="pet" aria-label="Pet Biscuit">${pup(mood,S.wear,pose)}</button></div>${grid(btn('pet','Pet')+btn('feed','Feed')+btn('nap','Nap')+btn('toy','Give toy')+btn('pose','Change pose')+btn('photo','Take photo')+nav('collection','Dress up')+nav('room','Bedroom'))}<div class="card">${Object.entries(S.care).map(([k,v])=>`<label><span>${k}</span><meter max="100" value="${v}"></meter></label>`).join('')}</div>`,
play:()=>`<h2>Playtime</h2><p>Finish a game to earn 2 stars.</p>${grid(btn('g:paws','Catch the paws')+btn('g:memory','Memory match')+btn('g:tidy','Toy collection')+btn('g:puzzle','Number puzzle')+btn('g:treat','Hidden treats')+nav('collection','Puppy dress-up'),'big')}<div id="game">${G?game():''}</div>`,
room:()=>`<h2>Bedroom</h2><div class="room" style="background-color:${I[S.wall][3]}"><div class="win"></div>${Object.entries(S.room).map(([k,[x,y]])=>svg(art(k),'d" data-id="'+k,'0 0 100 100').replace('<svg',`<svg style="left:${x}%;top:${y}%"`)).join('')}</div><p>Tap to add or remove. Drag things to arrange them.</p>${items(['Decorations','Blankets','Toys'])}`,
collection:()=>`<h2>Collection</h2><p>${S.stars} stars. Stars unlock things and are never spent.</p><div class="card ${mood}">${pup(mood,S.wear,pose)}</div>${items(['Bows','Collars','Accessories','Outfits','Blankets','Toys','Decorations','Wallpapers'])}`,
diary:()=>`<h2>Diary</h2><div class="card">${S.diary.map(x=>`<p>${String(x).replace(/[<&]/g,'')}</p>`).join('')||'Play or care for Biscuit to write the first page.'}</div>`,
gallery:()=>`<h2>Gallery</h2>${S.photos.map(p=>`<div class="card">${pup('happy',p.w,p.p)}</div>`).join('<br>')||'<p>Take a photo from the Puppy screen.</p>'}`,
settings:()=>`<h2>Settings</h2>${grid(btn('sound','Sound '+(S.sound?'on':'off'))+btn('anim','Animation '+(S.anim?'on':'off'))+btn('save','Save now'))}<h3>Colour theme</h3>${grid(['sky','lavender','cloud'].map(t=>btn('th:'+t,t,S.theme==t)).join(''))}<h3>Background</h3>${items(['Wallpapers'])}<h3>Your progress</h3>${grid(btn('export','Export backup')+'<label class="file">Import backup<input type="file" id="imp" accept=".json" hidden></label>'+btn('reset','Reset game'))}`};
const items=cs=>cs.map(c=>`<h3>${c}</h3>`+grid(Object.entries(I).filter(([,v])=>v[1]==c).map(([id,[n,,need]])=>`<button data-a="i:${id}" ${S.stars<need?'disabled':''} class="${S.wear[c]==id||S.room[id]||S.wall==id?'on':''}">${svg(art(id))}${S.stars<need?n+', '+need+' stars':n}</button>`).join(''),'items')).join('');
const mix=a=>a.sort(()=>Math.random()-.5);
function start(n){G={n,hits:0,open:[],done:[]};if(n=='memory')G.cards=mix(['ball','bone','duck','bed','box','lamp'].flatMap(x=>[x,x]));if(n=='puzzle'){G.t=mix([1,2,3,4,5,6]);if(G.t.join('')=='123456')G.t.reverse()}if(n=='tidy'){G.order=mix(['ball','bone','duck']);G.show=mix([...G.order])}if(n=='treat')G.spot=Math.random()*9|0}
function game(){const n=G.n;
if(n=='paws')return`<p>Tap 8 paws. Caught ${G.hits}.</p><div class="field"><button data-a="m:0" style="left:${Math.random()*78}%;top:${Math.random()*80}%">🐾</button></div>`;
if(n=='memory')return`<p>Find the matching pairs.</p>${grid(G.cards.map((c,i)=>`<button data-a="m:${i}">${svg(G.open.includes(i)||G.done.includes(i)?art(c):paw)}</button>`).join(''),'items')}`;
if(n=='tidy')return`<p>Put away the ${I[G.order[G.hits]][0].toLowerCase()}.</p>${grid(G.show.map(c=>`<button data-a="m:${c}" ${G.done.includes(c)?'disabled':''}>${svg(art(c))}</button>`).join(''),'items')}`;
if(n=='puzzle')return`<p>Tap two tiles to swap them. Order them 1 to 6.</p>${grid(G.t.map((v,i)=>btn('m:'+i,v,G.open.includes(i))).join(''),'big')}`;
return`<p>One blanket hides a treat. Find it!</p>${grid([...Array(9).keys()].map(i=>`<button data-a="m:${i}" ${G.done.includes(i)?'disabled':''}>${svg(art('blanket'))}</button>`).join(''),'items')}`}
function move(v){const n=G.n,i=+v;beep();
if(n=='paws'){if(++G.hits>=8)return win('catch the paws')}
if(n=='tidy'){if(v!=G.order[G.hits])return say('Try another toy');G.done.push(v);if(++G.hits>2)return win('toy collection')}
if(n=='treat'){if(i==G.spot)return win('hidden treats');G.done.push(i);say('Not there, try again')}
if(n=='puzzle'){G.open.push(i);if(G.open.length==2){const[a,b]=G.open;[G.t[a],G.t[b]]=[G.t[b],G.t[a]];G.open=[];if(G.t.join('')=='123456')return win('the number puzzle')}}
if(n=='memory'){if(G.done.includes(i)||G.open.includes(i))return;if(G.open.length==2)G.open=[];G.open.push(i);const[a,b]=G.open;if(G.cards[a]==G.cards[b]){G.done.push(a,b);G.open=[];if(G.done.length==12)return win('memory match')}}
render()}
function render(){document.body.className=S.theme+(S.anim?'':' still');document.body.style.backgroundColor=S.wall=='sky'?'':I[S.wall]?I[S.wall][3]:'';$('#m').innerHTML=V[page]();document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.go==page));clock()}
function clock(){const d=new Date();if($('#clock')){$('#clock').textContent=d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});$('#date').textContent=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}}
function go(p){page=p;render();scrollTo(0,0)}
const acts={pet:['happy',{Happiness:8,Friendship:4},'Biscuit wags happily'],feed:['happy',{Energy:15,Comfort:5},'Yum!'],nap:['sleepy',{Energy:30,Comfort:10},'A cosy little nap'],toy:['playful',{Playtime:12,Happiness:6},'A toy! Zoomies!']};
document.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-a]');if(!t)return;if(t.dataset.go){G=null;mood='idle';beep(440);return go(t.dataset.go)}
const[a,v]=t.dataset.a.split(':');
if(a=='m')return move(v);
if(acts[a]){const[m,o,msg]=acts[a];mood=m;care(o);diary(msg);say(msg);beep(660)}
else if(a=='pose'){pose=1-pose}else if(a=='photo'){S.photos.unshift({w:{...S.wear},p:pose});S.photos.length=Math.min(S.photos.length,8);say('Added to Gallery')}
else if(a=='g'){start(v)}
else if(a=='i'){const c=I[v][1];if(c=='Wallpapers')S.wall=v;else if(['Decorations','Blankets','Toys'].includes(c)){S.room[v]?delete S.room[v]:S.room[v]=[40,60]}else S.wear[c]==v?delete S.wear[c]:S.wear[c]=v}
else if(a=='sound'||a=='anim')S[a]=!S[a];else if(a=='th')S.theme=v;else if(a=='save')say('Saved');
else if(a=='export'){const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));l.download='puppy-home-save.json';l.click()}
else if(a=='reset'){if(!confirm('Start again? This clears your progress.'))return;S=fresh()}
save();render()});
document.addEventListener('change',async e=>{if(e.target.id!='imp')return;try{S=load(JSON.parse(await e.target.files[0].text()));save();render();say('Backup imported')}catch{say('That is not a Puppy Home backup')}});
let drag;addEventListener('pointerdown',e=>{drag=e.target.closest('svg.d')});
addEventListener('pointermove',e=>{if(!drag)return;const r=drag.parentNode.getBoundingClientRect(),x=Math.max(0,Math.min(75,(e.clientX-r.left-44)/r.width*100)),y=Math.max(0,Math.min(76,(e.clientY-r.top-44)/r.height*100));drag.style.left=x+'%';drag.style.top=y+'%';S.room[drag.dataset.id]=[x,y]});
addEventListener('pointerup',()=>{if(drag)save();drag=null});addEventListener('pointercancel',()=>drag=null);
setInterval(clock,10000);render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('service-worker.js');
