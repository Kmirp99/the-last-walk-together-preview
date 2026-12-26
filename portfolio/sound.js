// Local menu foley. Keep selection transients separate from the logo tail.
const q=s=>document.querySelector(s), en=document.documentElement.lang==='en', t=(es,us)=>en?us:es
const key='kmirp-interface-audio', clips=new Map(), live=new Map()
const icons=['M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6','M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14']
let ctx,master,wake,muted=false,serial=0,opening=0,blocked=false
try{muted=localStorage.getItem(key)==='off'}catch{}
function decode(name){
 if(!clips.has(name)){
  const request=fetch(new URL('sfx/'+name+'.mp3',import.meta.url))
   .then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ctx.decodeAudioData(b))
   .catch(()=>{clips.delete(name);return null})
  clips.set(name,request)
 }
 return clips.get(name)
}
function ready(activate=false){
 if(muted)return
 if(!ctx){
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
   master=ctx.createGain();master.gain.value=.78;master.connect(ctx.destination)
  }catch{return}
 }
 if(activate&&ctx.state!=='running')wake=ctx.resume().catch(()=>{})
 return ctx
}
function halt(channel){
 const o=live.get(channel);if(!o)return
 const now=ctx.currentTime
 o.gain.gain.cancelScheduledValues(now)
 o.gain.gain.setTargetAtTime(0,now,.012);o.src.stop(now+.065);live.delete(channel)
}
function cancel(){
 opening++;halt('logo')
}
function mutePlaying(){
 serial++;cancel();halt('menu')
}
async function play(name,rate=1,vol=1,stamp=performance.now()){
 const logo=name==='prism',channel=logo?'logo':'menu'
 if(!ready()||document.hidden)return
 const token=logo?++opening:++serial
 const audio=await decode(name)
 if(ctx.state!=='running'&&wake)await wake
 if(!audio||muted||document.hidden||token!==(logo?opening:serial))return
 const elapsed=(performance.now()-stamp)*.001
 if(!logo&&elapsed>.48||logo&&elapsed>.9||ctx.state!=='running')return
 halt(channel)
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 gain.gain.value=vol;src.buffer=audio;src.playbackRate.value=rate
 src.connect(gain);gain.connect(master)
 live.set(channel,{src,gain})
 src.onended=()=>{if(live.get(channel)?.src===src)live.delete(channel);src.disconnect();gain.disconnect()}
 src.start(0,logo?elapsed:0)
}
let replay
export function bindReplay(){replay=q('#rewind');paint()}
function paint(){
 const label=muted?t('Activar efectos','Enable effects'):t('Silenciar efectos','Mute effects')
 for(const button of document.querySelectorAll('.fxKey')){
  button.title=label
  button.setAttribute('aria-label',t('Efectos de sonido','Sound effects'))
  button.setAttribute('aria-pressed',String(!muted))
  button.querySelector('path').setAttribute('d',icons[+!muted])
 }
 if(!replay)return
 const a=blocked&&!muted?t('Ver con sonido','Play with sound'):t('Repetir entrada','Replay intro')
 replay.title=a;replay.setAttribute('aria-label',a);replay.querySelector('span').textContent=a
 replay.classList.toggle('listen',blocked&&!muted)
}
function mount(parent){
 if(!parent||parent.querySelector('.fxKey'))return
 const b=document.createElement('button')
 b.type='button';b.className='fxKey'
 b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path/></svg>'
 b.onclick=()=>{
  muted=!muted
  try{localStorage.setItem(key,muted?'off':'on')}catch{}
  if(muted)mutePlaying()
  else if(ready(true)){
   if(q('#inicio.opening'))replay.click()
   else play('tick')
  }
  paint()
 }
 parent.insertBefore(b,parent.querySelector('#assetSteps')||parent.firstChild);paint()
}
mount(q('header .tools'))
mount(q('#light .line'))
const cinema=q('#castStage')
const observer=new MutationObserver(()=>{
 if(q('#camActions')){mount(q('#camActions'));observer.disconnect()}
})
if(q('#camActions'))mount(q('#camActions'));else observer.observe(cinema,{childList:true,subtree:true})
function arm(){
 if(!ready(true))return
 for(const name of ['cast','inspect','tick','return'])decode(name)
}
for(const ev of ['pointerdown','keydown','touchend'])addEventListener(ev,arm,{capture:true,passive:true})
if(!muted&&ready()){
 if(!location.hash||location.hash==='#inicio')decode('prism')
 for(const name of ['cast','inspect','tick','return'])decode(name)
}
export function cueK(){
 if(!ready()||muted||document.hidden)return
 if(ctx.state!=='running'&&!wake){
  blocked=true;paint();return
 }
 blocked=false;paint();play('prism')
}
export {cancel}
let last=0
function cue(name,id=0){
 if(!ready(true)||document.hidden)return
 const now=performance.now()
 if(name==='tick'&&now-last<45)return
 last=now
 cancel()
 const rate=name==='cast'?({16:1.04,17:.89,18:.84,19:1.09,20:1.13,8:1.17,4:1.12}[id]||1):name==='inspect'?.95+id%5*.026:1
 play(name,rate,name==='tick'?.66:name==='inspect'?.85:.91)
}
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('button,a')
 if(!btn||btn.disabled||btn.matches('.fxKey'))return
 if(btn===replay){
  cancel();arm();if(ctx)decode('prism');return
 }
 if(btn.matches('[data-pick],[data-step],#enterCast,#replayCast')){
  const id=btn.dataset.pick??q('#portraits [aria-pressed=true]')?.dataset.pick
  cue('cast',+id)
 }else if(btn.matches('#tiles [data-model]'))cue('inspect',+btn.dataset.model||0)
 else if(btn.matches('#toCast,#camClose,#close,#exitPlan,#bypass'))cue('return')
 else if(btn.matches('#peopleKey,#propsKey,#openTheatre,.propAction'))cue('inspect')
 else if(btn.matches('#camTabs button,#camKey,#centerCast,#layers button,#toggleClip,#motionCast,#atlasBtn,.macro,#content .inspect button,#rosterToggle,#menu a,#markScene,#playScene,#still,.intro .actions a,#toggle'))cue('tick')
 else if(btn.closest('.intro .actions')||btn.closest('#reels'))mutePlaying()
},true)
document.addEventListener('change',ev=>{
 if(ev.target.matches('#clipMenu,#infectedSkin,#islands,.inspect select'))cue('tick')
})
document.addEventListener('keydown',ev=>{
 if(ev.defaultPrevented&&ev.target.closest('#characters')&&/^(ArrowLeft|ArrowRight)$/.test(ev.key))cue('cast',Number(q('#portraits [aria-pressed=true]')?.dataset.pick))
 if(ev.key==='Escape'&&(q('#light[open],#characters.detail')||ev.target.closest('#characters')))cue('return')
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)mutePlaying()})
window.addEventListener('pagehide',mutePlaying)
