const tiles=document.querySelector('#tiles'),dialog=document.querySelector('#light')
const t=(es,en)=>document.documentElement.lang==='en'?en:es
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="17" height="17" aria-hidden="true"><path d="m3 7 9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5m-9 5v10"/></svg>'
const cards=()=>[...tiles.querySelectorAll('button[data-model]')]
const pad=i=>String(i).padStart(2,'0')
function arrange(){
 cards().forEach((el,k)=>{
   const face=el.firstElementChild
   if(face.querySelector('.plate'))return
   const label=document.createElement('span')
   label.className='plate';label.innerHTML=icon+pad(k+1)
   label.setAttribute('aria-hidden','true');face.append(label)
   el.setAttribute('aria-haspopup','dialog')
   el.querySelector('img').src='products/'+(el.dataset.piece||'base'+el.dataset.model)+'.webp?v=4'
 })
}
if(tiles){
 new MutationObserver(arrange).observe(tiles,{childList:true})
 arrange()
 const arrows=document.createElement('div')
 arrows.id='assetSteps'
 arrows.innerHTML='<button data-d="-1" aria-label="'+t('Objeto anterior','Previous model')+'">‹</button><span></span><button data-d="1" aria-label="'+t('Objeto siguiente','Next model')+'">›</button>'
 dialog.querySelector('#close').before(arrows)
 let cursor=-1,pending=false
 tiles.addEventListener('click',e=>{
   const button=e.target.closest('button[data-model]')
   if(!button)return
   const list=cards();cursor=list.indexOf(button)
   arrows.querySelector('span').textContent=pad(cursor+1)+' / '+pad(list.length)
 },true)
 const step=n=>{
   if(pending||!dialog.open||!dialog.querySelector('.inspect'))return
   const list=cards(),target=list[(cursor+n+list.length)%list.length]
   if(!target)return
   pending=true
   dialog.addEventListener('close',()=>{
    pending=false
    target.focus({preventScroll:true});target.click()
    arrows.querySelector('[data-d="'+n+'"]').focus({preventScroll:true})
   },{once:true})
   dialog.close()
 }
 arrows.onclick=e=>{if(e.target.dataset.d)step(Number(e.target.dataset.d))}
 dialog.addEventListener('keydown',e=>{
   if(!dialog.querySelector('.inspect')||e.target.matches('input,select')||e.altKey||e.ctrlKey||e.metaKey)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
 })
}
