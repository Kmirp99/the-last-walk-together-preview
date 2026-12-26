// The editorial work and reel keep the portfolio's native links and video controls.
const one=(s,root=document)=>root.querySelector(s)
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls})
const txt=(es,en)=>document.documentElement.lang==='en'?en:es
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const wide=matchMedia('(min-width: 891px)')
const svg=(d)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const cube=svg('M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10')
const play=svg('M7 4v16l12-8z')
const arrow=svg('M5 19 19 5M6 5h13v13')
const work=one('#unity-projects')
if(work){
 const primary=one('.feature>a',work)
 const hoverVideo=el('video','edClip')
 hoverVideo.preload='none';hoverVideo.defaultMuted=true;hoverVideo.muted=true;hoverVideo.playsInline=true
 hoverVideo.setAttribute('aria-hidden','true');hoverVideo.disablePictureInPicture=true
 primary.append(hoverVideo)
 let delay=0,interested=false
 function preview(){
   if(reduced.matches||navigator.connection?.saveData||!matchMedia('(hover:hover)').matches)return
   interested=true;clearTimeout(delay)
   delay=setTimeout(()=>{
     if(!interested)return
     if(!hoverVideo.src)hoverVideo.src='../walk/pet.mp4'
     hoverVideo.play().catch(()=>{})
   },340)
 }
 function leave(){interested=false;clearTimeout(delay);hoverVideo.classList.remove('edPlaying');hoverVideo.pause()}
 hoverVideo.addEventListener('playing',()=>{if(interested)hoverVideo.classList.add('edPlaying');else leave()})
 hoverVideo.addEventListener('ended',leave)
 primary.addEventListener('pointerenter',preview)
 primary.addEventListener('pointerleave',leave)
 primary.addEventListener('focus',preview)
 primary.addEventListener('blur',leave)
 reduced.addEventListener('change',leave)
 document.addEventListener('visibilitychange',leave)
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)leave()}).observe(primary)
 for(const [id,icon]of [['art',cube],['motion',play]]){
  const button=one('#'+id+' .cover',work)
  const corner=el('span','edCorner');corner.innerHTML=icon;button.append(corner)
 }
}
const reel=one('#reels .reel')
if(reel){
 const player=one('video',reel),slot=el('div','edScreen'),caption=el('div','edNow')
 player.before(slot);slot.append(player,caption)
 const list=one(':scope>div:last-child',reel);list.classList.add('edList')
 const files=['Itonman 8k','Turnable_Run_','Turnable_Jump_','Turnable_Climb_','Walk','Animtion Acrobatic']
 const info=['00:05','00:05','00:04','00:07','00:26','00:14']
 const labels=[]
 const buttons=[...list.querySelectorAll('button[data-reel]')]
 for(const [i,b]of buttons.entries()){
  const label=el('span','edLabel'),im=el('img','edStill'),time=el('span','edTime')
  im.src='data/images/posters/'+files[i]+'.jpg';im.alt='';im.loading='lazy'
  time.textContent=info[i]
  for(const node of [...b.childNodes])if(node.nodeType===3)label.append(node)
  labels[i]=label.textContent.trim()
  one('.play',b).before(im,label,time)
 }
 function reflect(){
   const i=Math.max(0,buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'))
   const prefix=txt('Plano','Shot')+' 0'+(i+1)+' / 06'
   player.setAttribute('aria-label',prefix+' · '+labels[i])
   caption.replaceChildren()
   const num=el('small','edShot'),title=el('strong','edName'),counter=el('span','edCounter')
   num.textContent=prefix;title.textContent=labels[i];counter.textContent=info[i]
   caption.append(num,title,counter)
   list.dataset.selected=String(i)
 }
 reflect()
 const change=new MutationObserver(reflect)
 buttons.forEach(b=>change.observe(b,{attributes:true,attributeFilter:['aria-pressed']}))
}
const proofs=one('#skills .studies')
if(proofs){
 const links=[...proofs.querySelectorAll('a')]
 const display=el('a','edPreview')
 display.setAttribute('aria-hidden','true');display.tabIndex=-1
 const shots=links.map((link,i)=>{
   const img=one('img',link).cloneNode();img.alt='';img.loading='lazy'
   const cap=one('small',link)
   if(cap?.lastElementChild)cap.lastElementChild.innerHTML=arrow
   display.append(img)
   for(const event of ['pointerenter','focus'])link.addEventListener(event,()=>choose(i))
   return img
 })
 function choose(i){
   if(!shots[i])return
   links.forEach((l,n)=>{l.classList.toggle('edChosen',n===i);shots[n].classList.toggle('edChosen',n===i)})
   display.href=links[i].href
 }
 proofs.prepend(display);choose(0);proofs.classList.add('edTabs')
}
const email=one('#contacto .email a')
if(email){
 const title=one('#contacto h2'),link=el('a','edMail')
 link.href=email.href
 link.append(...title.childNodes)
 title.append(link)
 const up=one('#contacto .line a')
 if(up)up.classList.add('edReturn')
}
