const $=s=>document.querySelector(s),main=$('main'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const lib='santa pup cup sleep bird charlie bow gift star wreath cane cookie snow sock bell flake lights tree pine'.split(' '),themes=['red','night','paper','pink'],url=n=>window.media?.[n]||'assets/'+n+'.svg',img=n=>'<img alt="" src="'+url(n)+'">',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const sounds=[0,1,2].map(i=>new Audio(window.media?.[i]||'assets/'+i+'.mp3'))
sounds[0].loop=true;sounds[0].volume=.32
function play(i=0){if(i)sounds[i].currentTime=0;sounds[i].play().catch(()=>{})}
document.addEventListener('pointerdown',()=>play(),{once:true})
mute.onclick=()=>{sounds.forEach(a=>a.muted=!a.muted);mute.textContent=sounds[0].muted?'Sound off':'Sound on';play()}
const obj=(n,x,y,w,r=0,k='',extra='')=>`<div class="obj ${k}" style="left:${x}%;top:${y}%;width:${typeof w=='number'?w+'%':w};rotate:${r}deg;${extra}">${img(n)}</div>`
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
let seed=3;function rand(){return (seed=seed*16807%2147483647)/2147483647}
function pattern(){
let size=Math.min(640,Math.max(345,Math.min(innerWidth*1.02,innerHeight*.68))),s=''
for(let x=-Math.ceil(innerWidth/size/2);x<=Math.ceil(innerWidth/size/2);x++)for(let y=-Math.ceil(innerHeight/size/2);y<=Math.ceil(innerHeight/size/2);y++){
let pieces=[['pup',18,18,32,-10],['bird',47,23,23,9],['tree',80,14,30,8],['lights',42,1,35,-7],['cane',5,43,20,-25],['gift',33,48,24,13],['sleep',72,42,38,6],['bird',12,77,26,-9],['tree',39,79,29,-8],['santa',75,79,33,6],['heart',58,34,5,-12],['heart',24,85,6,10],['star',57,59,9,-6],['flake',97,60,12],['flake',58,12,11],['flake',23,61,10],['flake',95,91,9],['star',3,27,7],['star',55,88,7]]
s+=`<div class="center" style="width:${size}px;height:${size}px;margin-left:${x*size}px;margin-top:${(y+.07)*size}px">`+pieces.map(([n,a,b,w,r])=>obj(n,a,b,w,r,n=='flake'?'flake':['star','lights'].includes(n)?'glow':n=='bird'?'jump':'')).join('')+many(28,i=>`<i class=center style="left:${rand()*100}%;top:${rand()*100}%;background:#ffe1b7;width:${2+rand()*4}px;aspect-ratio:1;border-radius:50%"></i>`)+'</div>'
}return s
}
function intro(){
skip.hidden=false;skip.textContent='Skip Intro';skip.onclick=()=>finish()
seed=3;let pat=pattern(),edge=many(90,i=>(49+rand()*2)+'% '+i*100/89+'%')
main.innerHTML='<section id=wrap>'+[0,100].map(x=>`<div class="full half" style="clip-path:polygon(${x}% 0,${edge},${x}% 100%)"><div class="full red">${pat}</div><div class=strip></div></div>`).join('')+'<button class="center open"><div class=tag>A little Christmas<br>magic awaits...<small>Tap to unwrap</small></div>'+img('silk')+'</button></section>'
refreshResume();let b=$('.open'),start
b.onpointerdown=e=>{start=e.clientX;b.setPointerCapture(e.pointerId)}
b.onpointermove=e=>{if(start!=null&&Math.abs(e.clientX-start)>35)unwrap()}
b.onpointerup=()=>start=null;b.onclick=unwrap;document.querySelectorAll(".strip").forEach(el=>{el.onpointerdown=e=>{start=e.clientX;el.setPointerCapture(e.pointerId)};el.onpointermove=b.onpointermove;el.onpointerup=b.onpointerup;el.onclick=unwrap})
function unwrap(){let w=$('#wrap');if(!w||w.className)return;play(1);w.className='out';main.insertAdjacentHTML('afterbegin',night());$('.focus').onclick=wish;setTimeout(()=>w.remove(),reduce?1:1900)}
}
function sky(n){return many(n,i=>{
let x=rand()*100,y=rand()*95
if(x>15&&x<85&&y>15&&y<35)return ''
return obj(i%5?'spark':'star',x,y,6+rand()*18+'px',rand()*26,'twinkle','--delay:-'+rand()*5+'s;opacity:'+(.25+rand()*.6))})}
function night(){
let forest=(k)=>'<div class="layer forest'+k+'">'+many(17,i=>obj('fir',i*8-12,0,(k==1?18:25)*(rand()*.6+.72)+'vmin',rand()*10-5,'fir'))+'</div>'
return '<section class=night>'+sky(105)+forest(1)+forest(2)+'<div class=bank></div><div class=pair><i></i><i></i>'+obj('charlie',34,100,'48%',0,'walk')+obj('walker',67,100,'39%',0,'walk','scale:-1 1')+'</div>'+many(50,i=>obj('flake',rand()*105,-5,3+rand()*9+'px',0,'','opacity:.6;animation:fall '+(8+rand()*10)+'s -'+rand()*14+'s infinite linear'))+'<div class=caption style="animation-delay:1.4s">Somewhere beneath the Christmas stars,<br>a little surprise is waiting for you.</div><button aria-label="Touch the star" class="center focus glow">'+img('star')+'</button><div id=meteor></div></section>'
}
const frame=()=>[['bow',9,14,17,-22],['bow',92,82,18,19],['gold',7,74,13,-12],['gold',90,15,14,12],['bow',75,6,13,23],['bow',8,88,12,8]].map(([n,x,y,w,r])=>obj(n,x,y,w+'vmin',r,'float',n=='pine'?'filter:sepia(1);opacity:.38':'')).join('')
function wish(){
play(2);$('.focus').disabled=true;let from=$('.focus').getBoundingClientRect()
main.insertAdjacentHTML('beforeend',`<section class=paper id=wish>${frame()+sky(33)}
<svg class=wish viewBox="0 0 600 100" stroke="#682321" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
<path pathLength="1" d="M4 76Q33 -12 36 22L33 68Q77 -14 67 24T61 74Q69 83 85 58C106 29 66 53 81 70Q95 82 106 47L104 70Q117 37 124 54Q132 62 138 46L135 69Q149 39 154 54Q163 64 169 47Q159 93 189 49C185 79 168 111 161 93Q158 82 205 61 M270 29C287 -9 240 6 228 50S265 72 282 51Q321 -12 295 14L274 72Q303 28 296 60T317 47L314 70Q329 40 335 54Q341 65 350 46Q338 94 372 46Q379 38 381 46Q367 46 378 63Q385 84 363 68Q398 69 411 21L395 59Q388 90 426 47L421 71Q444 31 439 64Q462 31 453 63Q455 80 474 53Q485 40 490 53C486 35 455 88 484 65L493 49Q482 94 524 14Q531 0 522 37L505 69Q530 32 524 62Q524 81 550 49Q564 38 562 48Q549 48 560 65Q565 81 545 69Q577 68 594 54M389 41L424 37M355 32L356 30"/>
</svg>
<div class=island>${obj('tree',68,53,57,0,'wishTree')+obj('cup',33,63,49)+obj('heart',48,35,6,12)+obj('bird',31,32,19,0,'jump')+obj('gift',83,82,16)+obj('spark',64,70,9,0,'guide')}<svg style="position:absolute;top:52%;left:40%;width:10%;animation:steam 2.8s infinite" viewBox="0 0 40 50"><path d="M15 50Q26 38 14 25T15 1M30 50Q40 38 30 24" fill="none" stroke="#995c43" stroke-width="2"/></svg><button class="center present float">${img('gift')}<span class=name>${esc(data.name)}</span></button></div><div class=center style="top:94%;width:100%">Made with love, just for you.</div></section>`)
let el=$('#wish'),poly=r=>'polygon('+many(10,i=>{let t=i*Math.PI/5,x=r*(i%2?.44:1);return (i?',':'')+(50+x*Math.sin(t))+'% '+(45-x*Math.cos(t))+'%'} )+')'
el.animate([{clipPath:poly(0)},{clipPath:poly(180)}],{duration:reduce?1:1450,easing:'ease-in-out'}).finished.then(()=>el.previousElementSibling?.remove())
let topStar=$('.wishTree').getBoundingClientRect()
let flying=document.createElement('div');flying.className='obj glow';flying.innerHTML=img('star');el.append(flying)
if(!reduce)flying.animate([{left:from.x+from.width/2+'px',top:'45%',width:from.width+'px'},{left:'48%',top:'32%',width:'9vmin',offset:.5},{left:topStar.x+topStar.width*.5+'px',top:topStar.y+topStar.width*.135+'px',width:topStar.width*.29+'px'}],{duration:2100,easing:'ease-in-out',fill:'both'}).finished.then(()=>flying.remove());else flying.remove()
$('.present').onclick=e=>{e.currentTarget.disabled=true;play(1);let rect=e.currentTarget.getBoundingClientRect();el.style.transformOrigin=(rect.x+rect.width/2)+'px '+(rect.y+rect.height/2)+'px';el.animate([{transform:'scale(1)'},{transform:'scale(5)',opacity:.15}],{duration:reduce?1:900,fill:'forwards'}).finished.then(()=>{if(el.isConnected)surprise()})}
}
function surprise(){
main.innerHTML='<section class=pink><div class=wash></div><div class=snowbank></div>'+sky(54)+obj('wreath',50,16,'min(28vmin,20vh)',0,'float')+obj('cookie',83,31,'16vmin',15,'float')+obj('cane',14,27,'18vmin',-15)+obj('tree',21,61,'min(58vmin,44vh)',0,'wintertree')+obj('snow',88,73,'22vmin')+obj('gift',13,77,'21vmin',-7)+obj('sock',77,87,'15vmin',16)+obj('bell',12,87,'16vmin',15,'float')+obj('santa',51,68,'min(42vmin,34vh)',0,'','margin-top:calc(min(42vmin,34vh)*-.46 - min(6vw,4vh))')+'<button aria-label="Open gift" class="box center"><div class=face></div><div class=lid></div><div class=tail style="left:38%;--x:-300%"></div><div class=tail style="left:50%;--x:300%"></div><div class=knot>'+img('silk')+'</div></button><div class=center style="top:94%;width:100%">Untie the bow</div></section>'
$('.box').onclick=e=>{e.currentTarget.disabled=true;play(1);let s=$('section');s.lastChild.remove();s.classList.add('unbox');s.insertAdjacentHTML('beforeend','<div class="center book closed" ></div>');render();let b=$('.book');if(!reduce)for(let i=-2;i<=2;i++){let spark=document.createElement('div');spark.className='center';spark.style.cssText='width:4vmin;top:64%;pointer-events:none';spark.innerHTML=img('star');s.insertBefore(spark,b);spark.animate([{transform:'scale(.1)',opacity:0},{opacity:1,offset:.32},{transform:'translate('+i*10+'vmin,-28vh) rotate(38deg)',opacity:0}],{duration:1700,delay:1100+Math.abs(i)*130,fill:'both'})}b.offsetWidth;b.className='center book rise';setTimeout(()=>{if(b.isConnected){play(2);b.insertAdjacentHTML('beforebegin',sky(14))}},reduce?1:1600);setTimeout(()=>{if(b.isConnected)controls()},reduce?5:4500)}
}
const item=(n,x=50,y=50,w=28)=>({n,x,y,w,r:0})
let data=window.card||{theme:2,name:'You',msg:'May your days be merry and bright,\nand all your Christmases be white.',items:[item('tree',64,54,70),item('cup',31,67,56),item('bird',29,38,23),item('bow',24,16,30),item('gift',77,79,25),{...item('star',65,48,13),secret:'A little extra love for you!'}]},edit=false,selected=-1
// Only local records use this key. Shared payloads never contain draft ids.
const pagesHost=location.hostname==='emichen1703.github.io'
const apiRoot=pagesHost?'https://little-christmas-post-7m42.cycemily.chatgpt.site':''
const sourceId=new URLSearchParams(location.search).get('card')
const scope=sourceId?'shared/'+sourceId:window.card?'export/'+location.pathname:'home'
let db,draftId,dirty=false,revision=0,timer,saveText='草稿仅保存在本浏览器'
function statusText(text){
 saveText=text
 const line=$('#draftStatus')
 if(line)line.textContent=text
}
function openDrafts(){
 try{
  const request=indexedDB.open('christmas-keepsakes',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('cards',{keyPath:'id'}).createIndex('scope','scope')
  request.onsuccess=()=>{
   db=request.result
   if(dirty)flushDraft()
   refreshResume()
  }
  request.onerror=()=>statusText('自动保存不可用，请导出备份')
 }catch{statusText('自动保存不可用，请导出备份')}
}
function legacy(){
 try{return scope==='home'&&localStorage.getItem('xmas')}catch{return null}
}
function refreshResume(){
 if(!db||scope!=='home'||!$('#wrap'))return
 const q=db.transaction('cards').objectStore('cards').index('scope').count(scope)
 q.onsuccess=()=>{
  if(!$('#wrap')||$('#resume')||(!q.result&&!legacy()))return
  $('#wrap').insertAdjacentHTML('beforeend','<button id="resume" onclick="draftList()">继续本机草稿</button>')
 }
}
function changed(){
 dirty=true;revision++
 statusText('正在保存…')
 clearTimeout(timer)
 timer=setTimeout(flushDraft,300)
}
function flushDraft(){
 clearTimeout(timer)
 if(!dirty||!db)return
 const v=revision
 const failed=()=>{if(v===revision){dirty=true;statusText('保存失败，请导出备份')}}
 try{
  if(!draftId)draftId=crypto.randomUUID()
  const tx=db.transaction('cards','readwrite')
  tx.onabort=failed
  tx.oncomplete=()=>{if(v===revision)statusText('已自动保存到本浏览器')}
  tx.objectStore('cards').put({scope,id:draftId,time:Date.now(),card:data})
  dirty=false
 }catch{failed()}
}
function draftList(){
 if(!db)return popup('本机存储不可用，请导出备份。')
 flushDraft()
 const req=db.transaction('cards').objectStore('cards').index('scope').getAll(scope)
 req.onsuccess=()=>{
  const rows=req.result.sort((a,b)=>b.time-a.time)
  if(legacy())try{rows.push({card:JSON.parse(legacy())})}catch{}
  if(!rows.length)return popup('此页面在本浏览器还没有草稿。')
  popup('<strong>本机草稿</strong><div id="entries"></div>')
  for(const row of rows){
   const line=document.createElement('div'),open=document.createElement('button'),del=document.createElement('button')
   open.textContent=row.time?new Date(row.time).toLocaleString():'旧版手动草稿'
   open.onclick=()=>{
    if(dirty)return alert('当前草稿尚未保存，请先导出备份。')
    revision++;draftId=row.id;data=row.card
    pop.close();statusText('已打开本机草稿');editor()
   }
   del.textContent='删除'
   del.onclick=()=>{
    if(!confirm('删除这份本机草稿？已分享的链接不受影响。'))return
    if(row.id){
     const tx=db.transaction('cards','readwrite')
     tx.objectStore('cards').delete(row.id)
     tx.oncomplete=()=>{
      if(draftId===row.id){draftId=undefined;revision++;statusText('草稿已删除，继续编辑将另存')}
      line.remove()
     }
    }else{localStorage.removeItem('xmas');line.remove()}
    $('#resume')?.remove()
   }
   line.append(open,del);$('#entries').append(line)
  }
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushDraft()})
window.addEventListener('pagehide',flushDraft)
openDrafts()

const current=()=>data.items[selected]
function popup(html){pop.innerHTML=html+'<br><button onclick="pop.close()">Close</button>';pop.showModal()}
const photo=v=>typeof v=='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)
function border(){
let motifs=[['flake','cane','lights'],['star','star','pine'],['gold','bow','gold'],['star','bell','star']][data.theme]
return '<div class="full" style="pointer-events:none;opacity:.42">'+motifs.map((n,i)=>obj(n,[80,9,79][i],[12,40,92][i],[15,12,19][i],i==1?-17:10)).join('')+'</div>'
}
function separatePhotos(){
 if(!Array.isArray(data.memories))data.memories=[]
 data.memories=data.memories.filter(photo)
 data.items=data.items.filter(o=>{
  if(!photo(o.n))return true
  data.memories.push(o.n)
  if(o.secret){o.n='star';o.w=14;return true}
  return false
 })
}
function albumHTML(manage){
 return data.memories.map((v,i)=>'<figure><button class="print" aria-label="查看回忆照片 '+(i+1)+'" onclick="viewMemory('+i+')"><img class="memory" alt="回忆照片 '+(i+1)+'" src="'+v+'"></button>'+(manage?'<button onclick="removeMemory('+i+')">移除</button>':'')+'</figure>').join('')
}
function viewMemory(i){popup('<img class="largePhoto" alt="回忆照片" src="'+data.memories[i]+'">')}
function removeMemory(i){data.memories.splice(i,1);editAlbum();changed()}
function editAlbum(){$('#photos').innerHTML=albumHTML(true)}
function showAlbum(){
 if(!data.memories.length)return
 const book=$('.book'),spread=document.createElement('div')
 spread.className='spread'
 book.before(spread);spread.append(book)
 spread.insertAdjacentHTML('beforeend','<aside class="album"><h2>Our Christmas Memories</h2>'+albumHTML(false)+'</aside>')
 const jump=document.createElement('button')
 jump.id='jump';jump.textContent='回忆照片 ↓'
 jump.onclick=()=>spread.scrollTo({top:spread.scrollTop>spread.clientHeight*.45?0:$('.album').offsetTop-10,behavior:reduce?'instant':'smooth'})
 spread.onscroll=()=>jump.textContent=spread.scrollTop>spread.clientHeight*.45?'返回贺卡 ↑':'回忆照片 ↓'
 $('footer').prepend(jump)
}
function render(modified=false){
if(modified)changed()
separatePhotos()
let b=$('.book');b.innerHTML='<div class="page right"><div style="font:5.2cqw d">Merry Christmas</div><div style="margin:4% 0">'+esc(data.name)+'</div><div style="font: '+(data.msg.length>80?2.65:3.5)+'cqw c;max-width:100%">'+esc(data.msg.replace(/([。！？]) +(?=[A-Za-z])/g,'$1\n'))+'</div>'+img('bow').replace('<img','<img style="width:22%"')+'</div><div class="page left '+themes[data.theme]+'">'+border()+data.items.map((o,i)=>`<div class="item ${edit&&i==selected?'selected':''} ${o.secret?'secret':''}" style="left:${+o.x}%;top:${+o.y}%;width:${+o.w}%;rotate:${+o.r}deg;font-size:calc(${o.w/6}cqw * var(--textScale,1))">${lib.includes(o.n)?img(o.n):esc(o.text)}</div>`).join('')+'</div>'
const letter=b.querySelector('.right'),han=/\p{Script=Han}/u.test(data.name+data.msg)
letter.classList.toggle('han',han)
letter.classList.toggle('long',data.msg.length>65||data.name.length>14||(han&&data.msg.length>38))
b.querySelectorAll('.item').forEach((el,i)=>{
let o=data.items[i]
if(!edit){if(o.secret)el.onclick=()=>{play(2);popup(photo(o.secret)?'<img src="'+o.secret+'">':esc(o.secret))};return}
el.onpointerdown=e=>{e.preventDefault();selected=i;$('.selected')?.classList.remove('selected');el.classList.add('selected');sync();el.setPointerCapture(e.pointerId);let rect=el.parentNode.getBoundingClientRect(),x=o.x,y=o.y
el.onpointermove=f=>{o.x=Math.max(0,Math.min(100,x+(f.clientX-e.clientX)*100/rect.width));o.y=Math.max(0,Math.min(100,y+(f.clientY-e.clientY)*100/rect.height));el.style.left=o.x+'%';el.style.top=o.y+'%';changed()}
el.onlostpointercapture=()=>{el.onpointermove=null;flushDraft()}}
})
}
function controls(){
skip.hidden=true
main.insertAdjacentHTML('beforeend','<footer><button onclick="intro()">Replay</button><button class="upload" onclick="upload(false)">添加回忆照片</button><button onclick="editor()">DIY Card</button>'+(data.items.some(o=>o.secret)?'<span style="color:#73252a;font-size:17px">Tap a glowing ornament</span>':'')+'</footer>')
showAlbum()
}
function finish(){flushDraft();edit=false;main.innerHTML='<section class=pink>'+frame()+'<div class="center book"></div></section>';render();controls()}
function sync(){if(current()){sizeInput.value=current().w;angle.value=current().r}}
function add(o){data.items.push(o);selected=data.items.length-1;render(true);sync()}
function editor(){
separatePhotos()
edit=true;selected=data.items.length-1;skip.hidden=false;skip.textContent='Preview';skip.onclick=finish
main.innerHTML=`<section class="pink edit"><div class="center book"></div></section><div id=panel>
<div class="quick"><button class="upload" onclick="upload(false)">添加回忆照片</button><button id=share>分享 Share</button><div id=draftStatus role=status></div></div><div id=photos></div><select id=theme>${['Classic Christmas Red','Under the Stars','Christmas Ribbons','Watercolour Christmas'].map((t,i)=>'<option '+(i==data.theme?'selected':'')+'>'+t+'</option>').join('')}</select>
<input id=recipient maxlength=22 placeholder="To" value="${esc(data.name)}"><input id=message size=35 maxlength=120 placeholder="Your wish" value="${esc(data.msg)}">
<button id=save>Save</button><button id=restore>本机草稿</button><button id=download>Export HTML</button><br>
Size <input id=sizeInput type=range min=6 max=110> Rotate <input id=angle type=range min=-180 max=180>
<button id=copyBtn>Duplicate</button><button id=removeBtn>Delete</button><button onclick="layer(1)">Forward</button><button onclick="layer(-1)">Back</button>
<br><button id=words>+ Text</button><button id=secret>Hide note</button><button onclick="upload(true)">Hide photo</button><button id=clearBtn>Clear secret</button><br>
${lib.map(n=>'<button aria-label="'+n+'" onclick="add(item(\''+n+'\'))">'+img(n)+'</button>').join('')}</div>`
render();sync();editAlbum()
theme.onchange=()=>{data.theme=theme.selectedIndex;render(true)}
recipient.oninput=()=>{data.name=recipient.value;render(true)}
message.oninput=()=>{data.msg=message.value;render(true)}
sizeInput.oninput=()=>change('w',+sizeInput.value);angle.oninput=()=>change('r',+angle.value)
copyBtn.onclick=()=>{if(current())add({...current(),x:(current().x+7)%100})}
removeBtn.onclick=()=>{if(current()){data.items.splice(selected,1);selected=data.items.length-1;render(true);sync()}}
words.onclick=()=>{let t=prompt('Your text');if(t)add({...item('text'),text:t})}
secret.onclick=()=>{let t=prompt('Hidden message',current()?.secret&&!photo(current().secret)?current().secret:'');if(t)hide(t)}
clearBtn.onclick=()=>change('secret','')
statusText(saveText)
save.onclick=()=>{changed();flushDraft();if(!db)statusText('保存不可用，请导出备份')}
restore.onclick=draftList
share.onclick=shareCard;download.onclick=exportCard
}
function change(key,v){if(current()){current()[key]=v;render(true)}}
function layer(d){let i=selected+d;if(!data.items[i]||!current())return;data.items.splice(i,0,data.items.splice(selected,1)[0]);selected=i;render(true)}
function hide(v){if(!current()||['tree','pine'].includes(current().n))add(item('star',current()?.x||50,current()?.y||50,14));change('secret',v)}
function upload(secret){let f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=async()=>{try{if(!f.files.length)return;let im=new Image();im.src=URL.createObjectURL(f.files[0]);try{await im.decode()}finally{URL.revokeObjectURL(im.src)}let c=document.createElement('canvas'),z=Math.min(1,1600/Math.max(im.width,im.height));c.width=im.width*z;c.height=im.height*z;let ctx=c.getContext('2d');ctx.fillStyle='ivory';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);let v=c.toDataURL('image/jpeg',.86);if(secret)hide(v);else{if(!edit)editor();data.memories.push(v);editAlbum();changed();$("#photos").scrollLeft=$("#photos").scrollWidth;$('#panel').scrollTop=0}}catch{popup('无法读取这张照片，请选择 JPG 或 PNG 图片。')}};f.click()}
async function shareCard(){
try{let r=await fetch(apiRoot+'/cards',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(r.status===413)return popup('照片过多，请减少照片后再分享。');if(!r.ok)throw Error();let id=await r.text();if(!/^[a-f0-9]{32}$/.test(id))throw Error();let u=location.origin+(pagesHost?'/snoopy-christmas-card/':'/')+'?card='+id;popup('专属链接已生成。拿到链接的人都能查看贺卡和照片。<br><input readonly id=linkBox><button id=clip>复制链接</button>');linkBox.value=u;if(navigator.share){let b=document.createElement('button');b.textContent='发送给朋友';b.onclick=()=>navigator.share({url:u,title:'A little Christmas magic'}).catch(()=>{});clip.after(b)};clip.onclick=async()=>{linkBox.select();try{await navigator.clipboard.writeText(u);clip.textContent='Copied'}catch{document.execCommand('copy')}}}catch{popup('分享未成功，请检查网络后重试。离线文件请使用 Export HTML。')}}
function exportCard(){
if(!window.media)return popup('Open Christmas.html to export.')
let html='<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+$('style').textContent+'</style><main></main><nav><button id=mute>Sound on</button><button id=skip>Skip Intro</button></nav><dialog id=pop></dialog><script>window.media='+JSON.stringify(media)+';window.card='+JSON.stringify(data).replaceAll('<','\\u003c')+';<\/script><script>'+$('#code').textContent+'<\/script>'
html=html.replace('<script>'+$('#code').textContent.slice(0,10),'<script id=code>'+$('#code').textContent.slice(0,10))
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='Christmas.html';a.click()
}
async function start(){skip.hidden=true;let id=new URLSearchParams(location.search).get('card');if(id)try{main.innerHTML='<section class=red><div class=center style="width:100px">'+img('gift')+'</div></section>';let res=await fetch(apiRoot+'/cards/'+encodeURIComponent(id));if(!res.ok)throw Error();data=await res.json()}catch{main.innerHTML='<button class=center onclick=location.reload()>贺卡加载失败，点此重试</button>';skip.hidden=true;return};intro()}
start()
