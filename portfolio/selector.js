// The WebGL canvas and actual hit targets belong to the viewer.
const gallery=document.querySelector('#gallery')
if(gallery){
 const stage=gallery.querySelector('#castStage'),rail=gallery.querySelector('#portraits')
 const line=(d)=>'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
 const shapes={peopleKey:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',propsKey:'M12 2 2.8 7v10l9.2 5 9.2-5V7L12 2Zm0 10 9.2-5M12 12 2.8 7M12 12v10'}
 for(const [id,d]of Object.entries(shapes)){
  const b=document.getElementById(id)
  if(b&&!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',line(d))
 }
 const hover=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
 const glow=document.createElement('i');glow.className='castGlow';glow.setAttribute('aria-hidden','true');stage.prepend(glow)
 let key=null,mark=null
 const stop=()=>{glow.classList.remove('lit');mark?.classList.remove('peeking');key=mark=null}
 function beam(target){
   const b=target?.closest('[data-pick]')
   if(!b||stage.parentElement.classList.contains('detail')){stop();return}
   if(key===b.dataset.pick)return
   stop();key=b.dataset.pick
   const collider=stage.querySelector('[data-actor="'+key+'"]')
   if(!collider?.style.left)return
   const face=rail.querySelector('[data-pick="'+key+'"]')
   if(face)face.classList.add('peeking')
   mark=face
   glow.style.left=collider.style.left
   glow.style.top=collider.style.top
   glow.style.height=collider.style.height
   glow.style.setProperty('--beam',collider.style.getPropertyValue('--hue'))
   glow.classList.add('lit')
 }
 gallery.addEventListener('pointerover',e=>{if(hover.matches)beam(e.target)})
 gallery.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))beam(e.target)})
 gallery.addEventListener('focusout',stop)
 gallery.addEventListener('pointerleave',stop)
 gallery.addEventListener('click',stop,true)
 let handle=0,x=0,y=0,tile=null
 gallery.querySelector('#tiles').addEventListener('pointermove',ev=>{
   if(!hover.matches)return
   tile=ev.target.closest('button[data-model]')
   if(!tile)return
   x=ev.clientX;y=ev.clientY
   if(!handle)handle=requestAnimationFrame(()=>{
    handle=0
    if(!tile?.isConnected)return
    const box=tile.getBoundingClientRect()
    tile.style.setProperty('--mx',Math.round(x-box.left)+'px')
    tile.style.setProperty('--my',Math.round(y-box.top)+'px')
   })
 },{passive:true})
}
