import {frames,metrics} from './readings.js'
export function backstage(t,base,icon){
 const $=s=>document.querySelector(s)
 const all=s=>[...document.querySelectorAll(s)]
 const fmt=(n,d=1)=>n.toLocaleString(t('es-ES','en-US'),{minimumFractionDigits:d,maximumFractionDigits:d})
 const labels=t(['Patrulla','Ruido','Contacto visual','Alerta','Persecución'],['Patrol','Noise','Visual contact','Alert','Chase'])
 const note=t([
 'La bestia sigue su ronda. La línea azul marca el camino que Unity ha calculado por el pasillo.',
 'Un ruido cambia el destino. La bestia se acerca al punto de emisión sin haber visto todavía al objetivo.',
 'El objetivo entra en su campo visual. La detección aumenta mientras la bestia comprueba la línea de visión.',
 'La detección llega al 100 %. La bestia se detiene antes de lanzarse a la carrera.',
 'El agente vuelve a moverse. Unos instantes después, el Animator mezcla la marcha con la carrera.'
 ],[
 'The beast follows its patrol route. The blue line traces the path Unity calculated down the corridor.',
 'A noise changes the destination. The beast moves towards the source before it has seen the target.',
 'The target enters the field of view. Awareness rises as the beast checks its line of sight.',
 'Awareness reaches 100%. The beast stops briefly before breaking into a run.',
 'The agent starts moving again. A moment later, the Animator blends the walk into a run.'
 ])
 const stops=[0,...[x=>x.sound,x=>x.visible,x=>x.state==='Alert',x=>x.state==='Chase'].map(fn=>frames.findIndex(fn))]
 const last=frames.length-1
 const stamp=i=>fmt(frames[i].ms/1000,2)+' s'
 const fields=(pairs)=>pairs.map(([label,id])=>`<div><dt>${label}</dt><dd id="${id}"></dd></div>`).join('')
 const behind=`<section class="study wrap" id="behind">
 <div class="kicker">${t('Captura de Unity · El Anexo','Unity capture · The Annex')}</div>
 <div class="studyHead"><h2>Behind <i>the Game.</i></h2>
 <div class="switches" role="group" aria-label="${t('Vista de la captura','Capture view')}">${['Gameplay',t('Percepción','Perception'),'Animator'].map((a,i)=>`<button data-monitor="${i}" aria-pressed="${i===1}">${a}</button>`).join('')}</div></div>
 <p class="btIntro">${t('¿Qué hace que la bestia deje de patrullar? Cambia de vista para seguir el ruido, la detección y el paso de la marcha a la carrera en una misma toma de Unity.','What makes the beast break patrol? Switch views to follow a noise, the moment of detection and the transition from walking to running in one Unity take.')}</p>
 <div class="monitor" data-view="1">
 <div class="btStage"><video id="btFilm" playsinline muted preload="none" poster="${base}signal.webp" aria-label="${t('La bestia investiga un ruido en el pasillo','The beast investigates a noise in the corridor')}"></video><button class="btScreen" aria-label="${t('Reproducir o pausar','Play or pause')}"><span>${icon('play')}</span></button>
 <div class="btTag"><b>●</b> UNITY 6 &nbsp; / &nbsp; <span id="btState"></span></div></div>
 <aside class="btPanel">
 <div id="perception"><small>NAVMESH &nbsp; / &nbsp; ${t('Sensores','Sensors')}</small>
 <svg id="radar" viewBox="0 0 320 140" role="img" aria-label="${t('Visión teórica, ruido y ruta del agente','Sight sector, noise and agent path')}">
 <defs><pattern id="gridB" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="#90c4c0" opacity=".14"/></pattern></defs>
 <rect width="320" height="140" fill="url(#gridB)"/><g id="btArc"><path d="M0 0 L69 -100.4 A121.8 121.8 0 0 1 69 100.4Z" fill="#ffbf691c" stroke="#ffbf6988" stroke-dasharray="3 4"/></g>
 <path id="btPath" fill="none" stroke="#84ded6" stroke-width="2.5"/><path id="btAgent" d="M9 0L-6 6L-3 0L-6 -6Z" fill="#ffbf69"/>
 <g id="btNoise" fill="none" stroke="#ffbf69"><circle r="5"/><circle r="11" opacity=".5"/><circle r="17" opacity=".25"/></g>
 <path id="btGoal" d="M0 -7L7 0L0 7L-7 0Z" fill="#f3f6e5" stroke="#050806"/>
 </svg>
 <div class="btKey"><span>◯ ${t('Ruido','Noise')}</span><span>◆ ${t('Objetivo','Target')}</span><span>━ ${t('Ruta','Path')}</span></div>
 <dl>${fields([[t('Visión directa','Line of sight'),'btSight'],[t('Ruta restante','Path left'),'btLeft'],[t('Detección','Awareness'),'btAwareness']])}</dl>
 <div class="btMeter"><i id="btFill"></i></div></div>
 <div id="animator" hidden><small>ANIMATOR &nbsp; / &nbsp; LAYER 0</small>
 <div class="btChain"><b>Walk2</b> → <b>Run</b></div>
 <div class="btMeter mix"><i id="btMix"></i></div>
 <dl>${fields([['Walk2','btWalk'],['Run','btRun'],[t('Velocidad','Velocity'),'btSpeed']])}</dl>
 <button class="link" id="btJump">${t('Ver la transición','Inspect transition')} ↗</button></div>
 <p id="btCopy"></p></aside></div>
 <div class="btDeck"><button id="btPlay" aria-label="${t('Reproducir','Play')}">▶</button>
 <button id="btPrev" aria-label="${t('Fotograma anterior','Previous frame')}">❮</button>
 <button id="btNext" aria-label="${t('Fotograma siguiente','Next frame')}">❯</button>
 <input id="btSeek" type="range" min="0" max="${last}" value="0" aria-label="${t('Fotograma de Unity','Unity frame')}">
 <output id="btTime"></output><select id="btRate" aria-label="${t('Velocidad','Speed')}"><option value=".25">0.25×</option><option value=".5" selected>0.5×</option><option value="1">1×</option></select></div>
 <div class="btStops">${stops.map((n,i)=>`<button data-stop="${n}"><small>${stamp(n)}</small>${labels[i]}</button>`).join('')}</div>
 <details><summary>${t('Cómo se grabó la prueba','How I recorded the test')}</summary>
 <p>${t('Aislé una copia de la bestia en el Anexo de Unity. Primero envié un ruido a HearNoise. Después coloqué un objetivo de prueba delante de ella. La respuesta la decide AnnexLabyrinthBeast. Cada uno de los 66 fotogramas conserva su tiempo en el juego.','I isolated a copy of the beast inside the Unity Annex. First I sent a noise to HearNoise, then placed a test target in front of it. AnnexLabyrinthBeast determines the response. Each of the 66 frames retains its original game time.')}</p>
 <p>${t('El sector representa el alcance de pie, 111° y 11,6 m, sin descontar obstáculos. La lectura de visión sí comprueba las colisiones. La ruta procede de NavMeshAgent.path y los porcentajes son los pesos de los clips del Animator.','The sector shows the standing range of 111° and 11.6 m before occlusion. The line-of-sight result includes collision checks. The route comes from NavMeshAgent.path and percentages reflect Animator clip weights.')}</p></details>
 </section>`
 const mean=k=>metrics.reduce((v,r)=>v+r[k],0)/metrics.length
 const p95=metrics.map(r=>r[1]).sort((a,b)=>a-b)[Math.ceil(.95*metrics.length)-1]
 const report=`<section class="study wrap" id="sample">
 <div class="kicker">ProfilerRecorder &nbsp; / &nbsp; 1280 × 720 &nbsp; / &nbsp; DX12</div>
 <div class="studyHead"><h2>${t('Una escena, <i>360 fotogramas.</i>','One scene, <i>360 frames.</i>')}</h2>
 <button class="link" id="rawFrames">${t('Descargar datos','Download data')} · CSV ↓</button></div>
 <div class="btReport"><div><img src="${base}frame-cost.webp" alt="${t('Entrada de la estación en Unity','Station entrance in Unity')}" loading="lazy">
 <small>${t('Refugio · Cámara fija','Shelter · Fixed camera')}</small></div><div>
 <div class="btFigures">${[['FPS',fmt(1e6/mean(1))],['P95',fmt(p95/1000)+' ms'],['Draw calls',fmt(mean(2),0)],[t('Memoria','Memory'),fmt(mean(3)/2**30,2)+' GiB']].map(([key,v])=>`<div><small>${key}</small><strong>${v}</strong></div>`).join('')}</div>
 <div class="btGraph"><svg viewBox="0 0 720 120" preserveAspectRatio="none" aria-hidden="true"><path fill="#f3b04d24" stroke="#ffbf69" stroke-width="1.5" d="M0,120 ${metrics.map((r,i)=>'L'+(2*i+1)+','+(120-r[1]/465).toFixed(2)).join(' ')} L720,120"/><path stroke="#bce9df" stroke-dasharray="4 5" d="M0,${120-p95/465}h720"/><path stroke="white" stroke-width="2" id="btCursor"/></svg>
 <input id="btSample" type="range" min="0" max="359" value="0" aria-label="${t('Analizar fotograma','Inspect frame')}"></div>
 <output id="btStats"></output></div></div>
 <details><summary>${t('Qué miden estas cifras','What the numbers measure')}</summary><p>${t('Play Mode en el Editor de Unity 6000.7.0f1, RTX 4060 e i5-11400F. Tomé 360 muestras consecutivas tras descartar 30 de calentamiento. En esta toma el 95 % de los fotogramas tardó como máximo','Play Mode in Unity Editor 6000.7.0f1, RTX 4060 and i5-11400F. I recorded 360 consecutive samples after 30 warm-up frames. In this take 95% of frames completed within')} ${fmt(p95/1000)} ms.</p>
 <p>${t('Los FPS se calculan con el tiempo total de Time.unscaledDeltaTime. Draw Calls Count y Total Used Memory son medias de ProfilerRecorder. La memoria incluye el Editor. La escena estaba en segundo plano y sin captura de vídeo. El rendimiento de una compilación puede variar.','FPS uses the sum of Time.unscaledDeltaTime. Draw Calls Count and Total Used Memory are ProfilerRecorder averages. Memory includes the Editor. The scene ran in the background without video capture. A standalone build may perform differently.')}</p></details></section>`
 const fixes=`<section class="study wrap" id="fixes"><div class="kicker">${t('Pruebas de desarrollo · Unity','Development tests · Unity')}</div>
 <div class="studyHead"><h2>${t('Ajustar <i>el paso.</i>','Finding <i>the stride.</i>')}</h2>
 <div class="switches"><button data-stride="1" aria-pressed="true">1×</button><button data-stride=".25" aria-pressed="false">0.25×</button></div></div>
 <div class="btSplit"><span>${t('Antes','Before')} · ${fmt(1.22,2)} ${t('ciclos/s','cycles/s')}</span><span>${t('Ajuste','Adjusted')} · ${fmt(1.57,2)} ${t('ciclos/s','cycles/s')}</span></div>
 <video id="btPair" playsinline controls muted loop preload="none" src="${base}stride.mp4" poster="${base}stride.webp" aria-label="${t('Dos pruebas de carrera de Mateo en Unity','Two Unity runs with Mateo')}"></video>
 <div class="btText"><p>${t('Mateo avanzaba más rápido de lo que sugerían sus patas. Repetí la misma orden y el mismo recorrido en el escenario de pruebas de Unity. El cambio está en la frecuencia del ciclo de carrera.','Mateo covered more ground than his stride suggested. I repeated the same command along the same route in a Unity test scene. The change is in how often the run cycle repeats.')}</p>
 <p>${t('Mira las patas delanteras al pasar del trote a la carrera. Reproduce el último tramo a un cuarto de velocidad para comparar el contacto con el suelo.','Watch the front paws as the trot becomes a run. Play the final stretch at quarter speed to compare ground contact.')} <button class="link" id="btSprint">${t('Ir a la carrera','Jump to the run')} ↗</button></p></div></section>`
 function mount(){
 const film=$('#btFilm'),seek=$('#btSeek'),panel=$('.monitor'),play=$('#btPlay'),speed=$('#btRate')
 let ix=0,mode=1,token=0
 const draw=i=>{
 ix=i;panel.classList.toggle('inspecting',i>0&&i!==last)
 const f=frames[i],j=stops.findLastIndex(s=>s<=i)
 seek.value=i
 $('#btState').textContent=labels[j]
 $('#btSeek').setAttribute('aria-valuetext',labels[j]+' · '+stamp(i))
 $('#btTime').textContent=String(i+1).padStart(2,'0')+' / '+frames.length+' · '+stamp(i)
 $('#btCopy').textContent=mode===2?(f.run>0?t('La carrera gana peso mientras el ciclo de marcha se retira de la mezcla.','The run gains weight as the walk fades out of the blend.'):t('La velocidad de navegación y el clip de marcha son independientes. Salta a la transición para comparar sus tiempos.','Navigation speed and the walk clip are independent. Jump to the transition to compare their timing.')):note[j]
 all('[data-stop]').forEach((el,k)=>el.setAttribute('aria-current',k===j))
 const xy=([x,z])=>[34+(23-z)*10.5,72+(x-118.73)*10.5]
 const move=(id,v,angle=0)=>$(id).setAttribute('transform','translate('+xy(v).join(' ')+') rotate('+angle+')')
 move('#btAgent',f.pos,180-f.heading)
 move('#btArc',f.pos,180-f.heading)
 move('#btNoise',f.noise)
 $('#btNoise').style.display=f.sound&&j===1?'':'none'
 $('#btGoal').style.display=f.target?'':'none'
 if(f.target)move('#btGoal',f.target)
 $('#btPath').setAttribute('d',f.path.length?'M'+f.path.map(v=>xy(v).join(' ')).join(' L'):'')
 const length=f.path.slice(1).reduce((a,v,k)=>a+Math.hypot(v[0]-f.path[k][0],v[1]-f.path[k][1]),0)
 $('#btLeft').textContent=fmt(length,2)+' m'
 $('#btSight').textContent=f.visible?t('Sí','Yes'):t('No','No')
 $('#btFill').style.width=f.aware+'%'
 $('#btAwareness').textContent=f.aware+'%'
 $('#btMix').style.width=f.walk+'%'
 $('#btWalk').textContent=f.walk+'%'
 $('#btRun').textContent=f.run+'%'
 $('#btSpeed').textContent=fmt(f.speed,2)+' m/s'
 }
 function load(){if(!film.getAttribute('src')){film.preload='auto';film.src=base+'signal.mp4';film.load()}}
 function at(i){
  load();film.pause()
  i=Math.max(0,Math.min(last,i));draw(i)
  const pick=()=>{film.removeAttribute('poster');film.currentTime=(Math.round(frames[ix].ms*.06)+.32)/60};if(film.readyState)pick();else film.onloadedmetadata=pick
 }
 function view(i){
  mode=i;panel.dataset.view=i
  all('[data-monitor]').forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
  $('#perception').hidden=i!==1;$('#animator').hidden=i!==2;draw(ix)
 }
 all('[data-monitor]').forEach((el,i)=>el.onclick=()=>view(i))
 const sync=()=>{const t=film.currentTime*60+.001;const i=frames.findLastIndex(f=>Math.round(f.ms*.06)<=t);if(i!==ix&&i>=0)draw(i)}
 function loop(){if(film.paused)return;sync();token=requestAnimationFrame(loop)}
 function toggle(){
  if(!film.paused)return film.pause()
  load();if(ix===last){draw(0);film.currentTime=0}
  film.defaultPlaybackRate=film.playbackRate=Number(speed.value);film.play().catch(()=>{})
 }
 film.onplay=()=>{play.textContent='Ⅱ';play.setAttribute('aria-label',t('Pausar','Pause'));panel.classList.add('rolling');cancelAnimationFrame(token);loop()}
 film.onpause=()=>{play.textContent='▶';play.setAttribute('aria-label',t('Reproducir','Play'));panel.classList.remove('rolling');cancelAnimationFrame(token)}
 film.onended=()=>draw(last);film.onseeked=sync
 play.onclick=$('.btScreen').onclick=toggle
 $('#btJump').onclick=()=>at(frames.findIndex(f=>f.run>0))
 speed.onchange=()=>film.playbackRate=Number(speed.value)
 $('#btPrev').onclick=()=>at(ix-1);$('#btNext').onclick=()=>at(ix+1)
 seek.oninput=()=>at(+seek.value)
 all('[data-stop]').forEach(el=>el.onclick=()=>at(+el.dataset.stop))
 draw(0)
 const pair=$('#btPair')
 function pairSpeed(rate){
  all('[data-stride]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.stride===rate))
  pair.playbackRate=rate;pair.play().catch(()=>{})
 }
 all('[data-stride]').forEach(el=>el.onclick=()=>pairSpeed(+el.dataset.stride))
 $('#btSprint').onclick=()=>{const jump=()=>{pair.currentTime=6.2;pair.onloadedmetadata=null};if(pair.readyState)jump();else pair.onloadedmetadata=jump;pairSpeed(.25)}
 for(const video of [pair,film]){
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)video.pause()}).observe(video)
  new MutationObserver(()=>{if($('dialog[open]'))video.pause()}).observe($('dialog'),{attributes:true,attributeFilter:['open']})
 }
 const sample=$('#btSample')
 sample.oninput=()=>{
  const i=+sample.value,r=metrics[i],x=2*i+1
  $('#btCursor').setAttribute('d','M'+x+' 0v120')
  $('#btStats').textContent='#'+r[0]+'   ·   '+fmt(r[1]/1000,2)+' ms   ·   '+fmt(r[2],0)+' draw calls   ·   '+fmt(r[3]/2**30,2)+' GiB'
 }
 sample.value=metrics.findIndex(row=>row[1]===Math.max(...metrics.map(r=>r[1])))
 sample.oninput()
 $('#rawFrames').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['unity_frame,unscaled_delta_us,draw_calls,total_used_bytes,main_thread_ns\r\n'+metrics.map(x=>x.join(',')).join('\r\n')],{type:'text/csv'}))
  a.download='Unity-Refugio-720p.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 const wipe=$('#btLight')
 wipe.oninput=()=>{$('#compareLight').textContent=+wipe.value?t('Ver capa completa','View full pass'):t('Comparar','Compare');wipe.parentElement.style.setProperty('--pos',wipe.value+'%')}
 }
 return {behind,report,fixes,mount}
}
