const watch=document.querySelector('#watch'), player=document.querySelector('dialog'), film=player.querySelector('video')
if(typeof player.showModal==='function'){
 watch.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  player.showModal()
  film.src=watch.href
  film.play().catch(()=>{})
 })
 player.querySelector('#close').addEventListener('click',()=>player.close())
 player.addEventListener('click',e=>{if(e.target===player)player.close()})
 player.addEventListener('close',()=>{film.pause();film.removeAttribute('src');film.load();watch.focus({preventScroll:true})})
}
const copy=document.querySelector('#copy'),feedback=document.querySelector('#feedback')
if(navigator.clipboard?.writeText){
 const address=copy.previousElementSibling.textContent.trim()
 const en=document.documentElement.lang==='en'
 let clear
 copy.hidden=false
 copy.addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(address)
   feedback.textContent=en?'Copied':'Copiado'
   copy.classList.add('done')
  }catch{
   const range=document.createRange()
   range.selectNodeContents(copy.previousElementSibling.querySelector('span'))
   const selection=window.getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   feedback.textContent=en?'Email selected':'Correo seleccionado'
  }
  clearTimeout(clear)
  clear=setTimeout(()=>{feedback.textContent='';copy.classList.remove('done')},1750)
 })
}
const choices=document.querySelector('#formats')
document.addEventListener('click',e=>{if(!choices.contains(e.target)||e.target.closest('a'))choices.open=false})
document.addEventListener('focusin',e=>{if(!choices.contains(e.target))choices.open=false})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&choices.open){choices.open=false;choices.querySelector('summary').focus()}
})
