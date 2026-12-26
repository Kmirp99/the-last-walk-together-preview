import {cueK,cancel,bindReplay} from './sound.js?v=studio4'
const $=q=>document.querySelector(q),en=document.documentElement.lang==='en',t=(a,b)=>en?b:a
const hero=$('#inicio'),intro=$('#inicio .intro'),art=$('.heroArt'),video=$('.heroArt video'),wrap=$('#inicio .hero')
const film=$('#pause'),modal=$('#light')
const motion=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:760px)')
const icon=(d,x='')=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/>'+x+'</svg>'
const down=icon('M12 4v16m-7-7 7 7 7-7'),again=icon('M3 11a9 9 0 1 1 2.64 7.36M3 4v7h7'),pause=icon('M9 5v14m6-14v14'),play=icon('M7 4v16l13-8Z')
const skip=icon('M4 5v14l11-7zM20 5v14')
const markSrc='monogram.png'
$('.brand').innerHTML='<img width="40" height="43" src="'+markSrc+'" alt="">Kmirp'
$('.brand').setAttribute('aria-label',t('Kmirp · Inicio de Camilo Robles','Kmirp · Camilo Robles home'))
hero.classList.add('premiere')
const fg=document.createElement('div')
fg.id='horizon'
fg.innerHTML='<img src="'+markSrc+'" alt=""><canvas aria-hidden="true"></canvas>'
hero.prepend(fg)
const canvas=fg.lastElementChild
const primary=$('.intro .actions a'), original=primary.innerHTML,project=primary.getAttribute('href')
const choices=document.createElement('div')
choices.className='edition'
choices.innerHTML='<div class="editionTabs"><button id="markScene" aria-pressed="true"><span>01</span> Kmirp</button><button id="playScene" aria-pressed="false"><span>02</span> The Last Walk Together</button></div><div class="markActions"><button id="rewind">'+again+'<span>'+t('Repetir entrada','Replay intro')+'</span></button><button id="still"></button></div>'
hero.append(choices);bindReplay()
const end=document.createElement('button')
end.id='bypass';end.innerHTML=t('Saltar','Skip')+skip;hero.append(end)
const word=document.createElement('div');word.id='signature';word.setAttribute('aria-hidden','true')
word.innerHTML='<b>Kmirp</b><span>3D &nbsp; / &nbsp; UNITY &nbsp; / &nbsp; '+t('ANIMACIÓN','ANIMATION')+'</span>';hero.append(word)
const handle=document.createElement('div');handle.id='handK';handle.setAttribute('aria-hidden','true');hero.append(handle)
const label=(el,txt)=>{el.title=txt;el.setAttribute('aria-label',txt)}
label($('#rewind'),t('Repetir entrada','Replay intro'))
const seen=()=>{try{return !!sessionStorage.getItem('kmirp-opening-v1')}catch{return false}}
const isHome=()=>!location.hash||location.hash==='#inicio'
let first=isHome()&&!motion.matches&&!navigator.connection?.saveData&&!seen()
let rolling=first,age=first?0:4,clock=0,frame=0,last=0,draw,busy=false,visible=false,inGame=false,drag,paused=motion.matches
let tx=0,ty=0,x=0,y=0,quality=1,slow=0
function controls(){
 const el=$('#still')
 el.innerHTML=paused?play:pause
 label(el,paused?t('Animar logo','Animate logo'):t('Pausar logo','Pause logo'))
}
function run(){
 if(!frame&&draw&&!document.hidden&&visible&&!inGame&&!modal.open)frame=requestAnimationFrame(loop)
}
function finish(){
 if(!rolling)return
 if(age<2.53)cancel()
 rolling=false;age=Math.max(2.62,age)
 hero.classList.remove('opening','forming');end.hidden=true;first=false
 try{sessionStorage.setItem('kmirp-opening-v1','1')}catch{}
 run()
}
let logoClock=null
function start(){
 logoClock=null;cancel()
 if(inGame)switchTo(false)
 if(!draw&&!first){load();return}
 tx=x=ty=y=0
 age=0;last=0;rolling=true;paused=false;controls()
 hero.classList.add('opening','forming');end.hidden=false
 run()
}
function loop(now){
 frame=0
 if(inGame||!visible||modal.open||document.hidden||!draw)return
 const dt=last?Math.min(.066,(now-last)/1000):0
 if(!paused&&last&&now-last>45)slow++
 if(slow>=10&&quality>.68){quality*=.8;slow=0}
 last=now
 if(!paused)clock+=dt
 if(rolling){
  if(logoClock===null){logoClock=performance.now();cueK()}
  age=(performance.now()-logoClock)*.001
  if(age>1.45)hero.classList.remove('forming')
  if(age>2.53)finish()
 }else if(!paused)age+=dt

 const fade=1-Math.exp(-Math.max(.016,dt)*9.4)
 x+=(tx-x)*fade;y+=(ty-y)*fade
 draw(clock,age,x,y,narrow.matches,quality)
 fg.classList.add('isReady')
 if(!paused||rolling||drag||Math.abs(tx-x)+Math.abs(ty-y)>.001)run()
}
async function load(){
 if(busy||draw||!visible)return
 busy=true
 try{
  const {makeK}=await import('./mark.js?v=k1')
  draw=await makeK(canvas,markSrc)
  if(!isHome())finish()
  handle.title=t('Arrastra para girar','Drag to rotate')
  last=0;run()
 }catch(err){
  finish()
  hero.classList.add('noGL')
  console.warn('Kmirp · WebGL',err.message)
 }
}
function switchTo(game){
 if(game){cancel();finish()}
 inGame=game
 hero.classList.toggle('gameScene',game)
 $('#markScene').setAttribute('aria-pressed',!game)
 $('#playScene').setAttribute('aria-pressed',game)
 primary.innerHTML=game?original:t('Explorar galería 3D','Explore 3D gallery')+down
 primary.href=game?project:'#characters'
 if(game&&!motion.matches&&(!video.src||video.paused))film.click()
 if(!game&&video.src&&!video.paused)film.click()
 if(!game){last=0;run()}
}
switchTo(false)
controls();end.hidden=!first
if(first){
 start()
 setTimeout(()=>{if(!draw&&rolling)finish()},2000)
}
$('#markScene').onclick=()=>switchTo(false)
$('#playScene').onclick=()=>switchTo(true)
$('#rewind').onclick=()=>{start();end.focus({preventScroll:true})}
end.onclick=()=>{finish();primary.focus({preventScroll:true})}
$('#still').onclick=()=>{paused=!paused;last=0;controls();run()}
motion.addEventListener('change',()=>{if(motion.matches)finish();paused=motion.matches;controls();run()})
addEventListener('keydown',e=>{if(rolling&&(e.key==='Escape'||e.key==='Tab'))finish()})
addEventListener('hashchange',()=>{if(!isHome())finish()})
addEventListener('scroll',()=>{if(scrollY>90)finish()},{passive:true})
intro.addEventListener('focusin',finish)
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting;last=0
 if(visible){if(isHome())load();else requestAnimationFrame(()=>{if(hero.getBoundingClientRect().bottom>0&&visible)load()});run()}
}).observe(hero)
new MutationObserver(()=>{last=0;run()}).observe(modal,{attributes:true,attributeFilter:['open']})
new ResizeObserver(run).observe(canvas)
document.addEventListener('visibilitychange',()=>{if(document.hidden)finish();last=0;run()})
handle.onpointerdown=e=>{
 if(rolling||e.button!==0)return
 handle.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,a:tx,b:ty};run()
}
handle.onpointermove=e=>{
 const b=handle.getBoundingClientRect()
 if(drag){
  tx=drag.a+(e.clientX-drag.x)*.011
  ty=Math.min(.92,Math.max(-.92,drag.b+(e.clientY-drag.y)*.007))
 }else if(!paused&&e.pointerType==='mouse'){
  tx=((e.clientX-b.left)/b.width-.5)*.49;ty=((e.clientY-b.top)/b.height-.5)*.34
 }
 run()
}
function reset(){
 if(Math.abs(x)>Math.PI)x-=Math.round(x/6.2831853)*6.2831853
 drag=null;tx=ty=0;run()
}
handle.onpointerleave=()=>{if(!drag)reset()}
handle.onlostpointercapture=reset
canvas.addEventListener('webglcontextlost',()=>{fg.classList.remove('isReady');finish()})
canvas.addEventListener('webglcontextrestored',run)
