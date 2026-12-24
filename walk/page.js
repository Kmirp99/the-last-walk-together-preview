import {backstage} from './behind.js'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const base='./walk/'
const url=new URL(location.href)
let preferred
try{preferred=localStorage.getItem('lang')}catch{}
const en=(url.searchParams.get('lang')||preferred||'es')==='en'
const t=(a,b)=>en?b:a
document.documentElement.lang=t('es','en')
if(en)$('meta[name=description]').content="A boy and his dog in a Unity 6 survival horror game. Explore the level design, game systems, 3D art and playtests behind The Last Walk Together."
const icon=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`
const num=n=>String(n).padStart(2,'0')
if(['en','es'].includes(url.searchParams.get('lang')))try{localStorage.setItem('lang',document.documentElement.lang)}catch{}
const chapters=[
 [t('Proyecto','Project'),'duo',[
  ['project',t('Resumen','Overview')],['production',t('Mi aportación','My contribution')]]],
 ['Behind the Game','signal',[
  ['behind',t('IA en acción','AI in action')],['making','Making of'],['audioLab',t('Sonido','Sound')]]],
 [t('Escenarios','Locations'),'park',[
  ['gallery',t('Recorrido','Tour')],['maps',t('Mapas','Maps')],['process',t('Proceso','Process')],['hours',t('Día y noche','Day and night')],['lighting',t('Iluminación','Lighting')]]],
 [t('Personajes','Characters'),'pet-shot',[
  ['model','Miguel & Mateo'],['enemies',t('Enemigos','Enemies')],['fixes',t('Locomoción','Locomotion')],['materials','PBR / LOD']]],
 [t('Sistemas','Systems'),'push',[
  ['mechanics',t('Mecánicas','Mechanics')],['systems',t('Código C#','C# code')],['architecture',t('Arquitectura','Architecture')]]],
 [t('Pruebas','Testing'),'tanks',[
  ['lab',t('Recorridos','Test runs')],['sample','Unity Profiler'],['performance',t('Rendimiento','Performance')]]]
]
const nav=chapters.map(([name,,pages])=>[pages[0][0],name])
const pages=chapters.flatMap(([chapter,,items],group)=>items.map(([id,label])=>({id,label,chapter,group})))
const pics=[
['touch',t('El paseo','The walk'),t('En esta toma me acerco a Mateo. Bajo la cámara a su altura para que el jugador vea cómo Miguel se arrodilla y el perro levanta la cabeza.','In this shot, I approach Mateo. I lower the camera to his height to show Miguel kneeling and the dog lifting his head.')],
['park',t('El parque','The park'),t('La fuente sirve de referencia cuando Miguel se aleja a buscar la pelota. El jugador aprende a seguir el rastro de Mateo en un lugar donde puede equivocarse sin peligro.','The fountain gives players a landmark while looking for the ball. They learn to follow Mateo’s scent trail somewhere it is safe to make mistakes.')],
['gap',t('La verja','The fence'),t('La cámara se acerca a la verja. Al otro lado hay espacio suficiente para Mateo. Es el primer ensayo de una regla que vuelve en el refugio.','The camera closes in on the fence. There is just enough room for Mateo. This introduces a rule that returns in the shelter.')],
['living',t('La casa','Home'),t('El sofá, el cuenco y la mesa sitúan a la familia en un espacio pequeño. Dar de comer a Mateo cambia el ritmo antes de que llegue la noche.','The sofa, the bowl and the table situate the family in a small space. Feeding Mateo slows the pace before night falls.')],
['night',t('La irrupción','The break-in'),t('El salón que hace un momento parecía seguro se convierte en un espacio de combate. La distancia al enemigo importa más que la fuerza del golpe.','The living room that felt safe moments ago becomes a combat space. Distance to the enemy matters more than the strength of the blow.')],
['escape',t('La huida','The escape'),t('Tras escapar por la ventana, Miguel tiene que cruzar el barrio a oscuras. El azul de la calle deja que las luces cálidas recorten el camino.','After escaping through a window, Miguel has to cross the neighbourhood in the dark. Warm pools of light mark a path through the blue streets.')],
['annex',t('Estación de bombeo','Pumping station'),t('La puerta principal no basta. El jugador lee el espacio entre depósitos, cajas y tuberías para encontrar otra entrada.','The main door is not enough. Players read the gaps between tanks, crates and pipes to find another way in.')],
['lever',t('El conducto','The duct'),t('Miguel despeja la entrada y deja una luz. Mateo puede cruzar hasta una palanca que el niño no alcanza.','Miguel clears the entrance and leaves a light. Mateo can cross to a lever the boy cannot reach.')],
['maze',t('El laberinto','The maze'),t('El encuadre elevado deja ver los cruces. Al pisar una zona de alarma, la luz roja avisa del peligro antes de que aparezca la bestia.','The high camera reveals intersections. When an alarm is triggered, red light signals danger before the beast appears.')],
['hide',t('La taquilla','The locker'),t('Dentro de la taquilla el campo de visión se reduce a unas rendijas. Para decidir cuándo salir hay que observar el pasillo y escuchar.','Inside a locker the view narrows to a few slits. To decide when to leave, players have to watch the corridor and listen.')],
['tanks',t('Generadores','Generators'),t('El cuadro eléctrico conecta un puzle de rotación con las puertas de la sala. El cambio de luz permite comprobar el resultado desde lejos.','The switchboard ties a rotation puzzle to the room’s doors. The change in lighting makes the result visible from a distance.')],
['pit',t('El foso','The pit'),t('La pasarela amarilla dibuja el recorrido sobre el agua. Las válvulas y el vapor marcan los puntos de interacción.','A yellow walkway traces the route over water. Valves and bursts of steam mark points of interaction.')],
['exit',t('La esclusa','The airlock'),t('El panel y la palanca devuelven el control al jugador antes de la carrera final. El hueco iluminado enmarca la salida.','The panel and lever give players control before the final run. The lit opening frames the exit.')],
['rest',t('El refugio','The shelter'),t('Después del ruido de la estación, la cámara vuelve a los dos protagonistas. El farol que resolvía un puzle ahora ilumina el descanso.','After the noise of the station, the camera returns to the pair. The lantern that solved a puzzle now lights their resting place.')]
]
const tech=[
['radial',t('Las órdenes de Mateo','Giving Mateo orders'),t('El jugador puede llamar a Mateo, pedirle que traiga la pelota o seguir su rastro. El olfato solo señala pistas que ya se descubrieron y siguen pendientes. Al resolverlas, dejan de competir por la atención.','Players can call Mateo, ask him to fetch the ball or follow his scent trail. Scent highlights only discovered, unresolved clues. Once a clue is solved, it stops competing for attention.'),'DogRecallController · ScentScanController · IScentHint',t('Menú radial en la escena de pruebas','Radial menu in the test scene')],
['night',t('Esquivar y responder','Dodge and counter'),t('El ataque del enemigo abre una ventana para esquivar. Una esquiva precisa da paso al contraataque. El barrido del arma comprueba el contacto durante el movimiento y el efecto de cámara subraya el impacto.','An incoming attack opens a dodge window. A precise dodge leads into a counter. A weapon sweep checks contact during the swing and a camera effect emphasises the hit.'),'PerfectDodgeFeedback · MeleeHitSweep · BatCinematicImpact',t('Combate en el salón','Living room combat')],
['alarm',t('Sigilo y sonido','Stealth and sound'),t('Una alarma cambia la lectura del pasillo. El jugador puede ocultarse y mirar por la rendija de una taquilla. Al reducir la información visual, las pisadas de la bestia pasan a guiar la decisión de salir.','An alarm changes how players read the corridor. They can hide and look through a locker slit. With less visual information, the beast’s footsteps guide the decision to leave.'),'AnnexLabyrinthFlow · AnnexLockerPeek',t('Alarma del pasillo','Corridor alarm')],
['grid',t('Inspección y controles','Inspection and controls'),t('Al abrir el cuadro eléctrico bloqueo el movimiento de Miguel. El mapa de acciones de inspección recibe la entrada y, al cerrar, se recupera el mapa anterior. Así, mover el cursor no desplaza al personaje.','When the switchboard opens, I lock Miguel’s movement. An inspection action map takes input and the previous map returns on exit. Moving the cursor leaves the character in place.'),'InputMapRouter · PlayerMovement · AnnexGeneratorPowerPuzzle',t('Interfaz de Unity','Unity interface')]
]
const films={
 'cut30':[t('Tráiler cinematográfico','Cinematic trailer'),'cover30','00:30'],
 'walk-reel':[t('Tráiler · Escenas en Unity','Trailer · Unity scenes'),'duo','00:42'],
 'play':[t('La bestia · Patrulla en el Anexo','The beast · Annex patrol'),'patrol','00:15'],
 'search':[t('Ciclo de marcha · Vista lateral','Walk cycle · Side view'),'search','00:08'],
 'pet':[t('Cámara y animación · La caricia','Camera and animation · Petting Mateo'),'pet-shot','00:07']
}
const movie=(id,label)=>`<button class="btn" data-film="${id}">${icon('play')}${label}<small>${films[id][2]}</small></button>`
const mark=(i,label)=>`<div class="eyebrow"><span>${num(i)}</span> / ${label}</div>`
const photo=(key,alt,cls='')=>`<img class="${cls}" loading="lazy" src="${base+key}.webp" alt="${alt}">`
const control=(id,label,svg)=>`<button class="round" id="${id}" aria-label="${label}">${icon(svg)}</button>`
const back=icon('arrow')
const route=(l)=>{let u=new URL(location.href);u.searchParams.set('lang',l);return u.pathname+u.search}
const tabs=(key,items)=>'<div class="switches">'+items.map((item,i)=>`<button data-${key}="${i}">${item}</button>`).join('')+'</div>'
const creditsLinks=`<div class="reach"><a href="mailto:juancamilorobles99@gmail.com">${t('Correo','Email')} ↗</a><a href="https://www.linkedin.com/in/kmirp99" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="./portfolio/data/docs/Camilo-Robles-${en?'en':'es'}.pdf" target="_blank" rel="noopener noreferrer">CV · ${en?'EN':'ES'} ↗</a></div>`
const chapters60=[
 [0,'Blender',t('Darles movimiento','Bringing them to life'),t('Preparé los personajes para Unity e integré sus ciclos de marcha. En Blender se ve cómo la malla de cada uno sigue a su esqueleto.','I prepared the characters for Unity and integrated their walk cycles. These Blender passes show how each mesh follows its skeleton.'),'model',t('Inspeccionar personajes','Inspect characters')],
 [12.5,'C# · Animator',t('La pelota cambia de dueño','Passing the ball'),t('La pelota sigue la mano hasta que Miguel la suelta. La física resuelve los rebotes y Mateo espera a poder recogerla.','The ball follows Miguel’s hand until release. Physics takes over the bounce, and Mateo waits until he can pick it up.'),'model',t('Ver el lanzamiento','See the throw')],
 [20,'Unity · URP',t('De día a noche','Day into night'),t('Monté e iluminé el parque. Al acercarse a casa baja la luz del sol y se encienden las farolas. El atardecer avanza aunque el jugador vuelva sobre sus pasos.','I assembled and lit the park. The sun dims and streetlamps come on as Miguel approaches home. Backtracking never turns the clock back.'),'hours',t('Comparar la luz','Compare lighting')],
 [30,'Unity · Animator',t('Cambiar de dirección','Changing direction'),t('Miguel frena, planta el pie y vuelve hacia Mateo. En la casa, el salto por la ventana enlaza la animación de interior con la caída al jardín.','Miguel brakes, plants his foot and turns back towards Mateo. At the house, the window vault carries him from the room into the garden.'),'mechanics',t('Ver las acciones','Inspect the actions')],
 [37,'C# · Gameplay',t('Recordar una pista','Recalling a clue'),t('Diseñé el olfato para recuperar el hilo de la exploración. Mateo señala pistas descubiertas y pendientes. Al resolver el objetivo, el rastro desaparece.','I designed tracking to help players pick up where they left off. Mateo marks known, unresolved clues. Completing the objective clears the trail.'),'mechanics',t('Ver las mecánicas','Explore mechanics')],
 [45,'Unity · IA',t('La bestia en marcha','The beast in motion'),t('El plano lateral deja ver cuándo se apoya cada garra. De frente se aprecia cómo el peso pasa de un hombro al otro en el pasillo del Anexo.','The side view shows when each claw meets the ground. From the front, watch the weight shift between the shoulders in the Annex corridor.'),'enemies',t('Conocer a la bestia','Inspect the beast')],
 [54.5,'Juan Camilo Robles',t('Miguel y Mateo','Miguel and Mateo'),t('Programación de gameplay, diseño de niveles y puesta en escena en Unity. El proyecto sigue en desarrollo para PC.','Gameplay programming, level design and staging in Unity. The game is in development for PC.'),'production',t('Ver responsabilidades','View responsibilities')]
]
if(en)chapters60[5][1]='Unity · AI'
const bt=backstage(t,base,icon)
const makingSection=`<section class="study wrap" id="making">
<div class="studyHead"><div><div class="kicker">Making of &nbsp; / &nbsp; 01:00</div><h2>${t('De la malla al <i>juego.</i>','From mesh to <i>game.</i>')}</h2></div>
<button class="btn" data-short="profile">${t('Para empresas','Recruiter view')} · 60 s ${icon('play')}</button></div>
<div class="cutLayout">
<button class="filmCover" data-short="movie" aria-label="${t('Reproducir el making of','Play the making of')}">
<video poster="${base}making.webp" playsinline muted loop preload="none" aria-hidden="true"></video><b>${icon('play')}</b>
<span>Blender &nbsp; / &nbsp; Unity 6</span></button>
<aside><p>${t('Miguel y Mateo comparten un paseo, pero sus pasos tienen ritmos distintos. Así pasan de dos mallas animadas en Blender a recorrer juntos el parque en Unity.','Miguel and Mateo walk together at different rhythms. Follow their journey from two animated meshes in Blender to the park in Unity.')}</p>
<div class="editList">${chapters60.map(([time,tool,label],i)=>`<button data-seek="${i}"><small>00:${num(Math.floor(time))}</small>${label}<em>↗</em></button>`).join('')}</div>
</aside></div>
<div class="movieDownloads"><a class="link" href="${base}making-${en?'en':'es'}.mp4" download>${t('Descargar el making of','Download the making of')} · MP4 ↓</a></div>
<details class="filmNotes"><summary>${t('Cómo se rodó','Behind the shots')}</summary><p>${t('Para este montaje volví a renderizar en Blender los modelos y los ciclos de marcha del juego con una cámara común. La peana y la guía de huesos son elementos del desglose. La cámara de la fuente recorre el parque real de Unity con los ajustes de luz de la escena. El resto son tomas del juego.','I rendered the game models and walk cycles in Blender with a matching camera for every pass. The plinth and bone guides are presentation aids. The fountain shot travels through the Unity park using the scene’s lighting settings. The remaining shots are game footage.')}</p><small>Before the First Frost · ${t('Música y efectos del juego','Game music and effects')}</small></details>
</section>`
const hoursSection=`<section class="study wrap" id="hours"><div class="kicker">${t('Dirección de arte','Art direction')} &nbsp; / &nbsp; HouseNightSequence</div>
<div class="studyHead"><h2>${t('Cae la <i>noche.</i>','As night <i>falls.</i>')}</h2>
${tabs('spot',t(['Fuente','Sendero'],['Fountain','Path']))}</div>
<div class="hourStage">${[0,1,2].map(i=>`<img loading="lazy" src="${base}hour0${i}.webp" alt="">`).join('')}<small id="hourName"></small></div>
<div class="hourBottom">${tabs('hour',t(['Día','Atardecer','Noche'],['Day','Dusk','Night']))}<p id="hourCopy"></p></div></section>`
const labSection=`<section class="study wrap" id="materials"><div class="kicker">3D &nbsp; / &nbsp; PBR + LOD</div>
<h2>${t('Materiales y <i>detalle.</i>','Materials and <i>detail.</i>')}</h2>
<div id="propStage"><p>${t('Preparando el visor…','Preparing viewer…')}</p></div></section>`
const caseNotes=[
 [t('¿Cómo evitar que Mateo resuelva el puzle?','How can Mateo help without spoiling a puzzle?'),t('Marcar todos los objetos desde el inicio revelaría la solución. Cada pista comprueba si Miguel ya la vio y si aún está pendiente. Solo entonces puede destacarla el olfato.','Marking every object from the outset would give away the solution. A clue checks whether Miguel has seen it and whether it is still pending. Only then can tracking highlight it.'),'mechanics'],
 [t('¿Qué pasa si el jugador vuelve al parque?','What happens if the player turns back?'),t('Si la luz dependiera solo de la distancia a casa, retroceder haría que volviera el día. Guardo el mayor avance del atardecer durante el trayecto y suavizo la transición.','Tying light directly to distance from home would bring back daylight when players turn around. I keep the furthest dusk progression reached during the walk and smooth the transition.'),'hours'],
 [t('¿Dónde merece la pena reducir geometría?','Where is less geometry enough?'),t('En dos mantas del dormitorio comparé la silueta a distancia y el coste en triángulos. La segunda versión de ambas suma 100.508 triángulos frente a 239.312. El visor permite comprobar una de ellas.','I compared silhouettes and triangle counts at a distance for two bedroom blankets. Their combined count fell from 239,312 to 100,508. Inspect one of them in the viewer.'),'materials']
]
const dossier=`<section class="study wrap" id="production"><div class="kicker">${t('Ficha de producción','Production notes')} &nbsp; / &nbsp; PC</div>
<h2>${t('Mi <i>aportación.</i>','My <i>contribution.</i>')}</h2>
<div class="record"><article><h3>Juan Camilo Robles</h3>
<p>${t('Dirección, historia y guion. Diseñé los niveles y programé los sistemas de juego en C#. También monté los escenarios, trabajé la iluminación e integré las animaciones de personajes.','Direction, story and script. I designed the levels and programmed gameplay systems in C#. I also assembled environments, worked on lighting and integrated character animations.')}</p>
${creditsLinks}
<dl>${[[t('Estado','Status'),t('En desarrollo','In development')],[t('Iteración documentada','Documented iteration'),t('10–24 dic. 2026','10–24 Dec 2026')],[t('Herramientas','Tools'),'Unity 6 · URP · C# · Blender'],[t('Plataforma','Platform'),t('PC · Teclado y mando','PC · Keyboard and controller')]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<a class="link" href="${base}folio-${en?'en':'es'}.pdf" download>${t('Ficha del proyecto','Project sheet')} · PDF ↓</a></article>
<article><h3>${t('Decisiones de diseño','Design decisions')}</h3>${caseNotes.map(([k,v,id])=>`<details><summary>${k}</summary><p>${v}</p><a class="link" href="#${id}">${t('Ver el desglose','See breakdown')} ↗</a></details>`).join('')}
<details><summary>${t('Recursos y adaptaciones','Assets and adaptations')}</summary><p>${t('El salón incluye modelos de Sketchfab y texturas de Poly Haven. Adapté UnityFurURP de hecomi para el pelo. El proyecto incorpora modelos de Tripo y código de Freeflow de Mix and Jam. Entre las fuentes de audio figuran ElevenLabs, Kenney, Mixkit y Nox_Sound.','The living room includes Sketchfab models and Poly Haven textures. I adapted hecomi’s UnityFurURP for hair. The project incorporates Tripo models and Freeflow code by Mix and Jam. Audio sources include ElevenLabs, Kenney, Mixkit and Nox_Sound.')}</p></details></article></div></section>`



const craft=`<section class="study wrap" id="lighting">
<div class="kicker">Unity 6 · URP · ${t('Parque','Park')}</div>
<div class="studyHead"><h2>${t('Capas de <i>luz.</i>','Layers of <i>light.</i>')}</h2>${tabs('pass',t(['Albedo','Luz','Niebla','Acabado'],['Albedo','Light','Fog','Final']))}</div>
<div class="passView">${photo('pass3',t('Fuente del parque','Park fountain'))}<img class="btBefore" loading="lazy" src="${base}pass0.webp" alt=""><i class="btLine"></i><input id="btLight" aria-label="${t('Comparar iluminación','Compare lighting')}" type="range" min="0" max="100" value="45"><button id="compareLight"></button></div>
<div class="btLabels"><span id="btBeforeLabel"></span><span id="btAfterLabel"></span></div>
<p id="passCopy" aria-live="polite"></p></section>
<section class="study wrap" id="audioLab"><div class="kicker">${t('Diseño sonoro','Sound design')}</div>
<h2>${t('Escuchar el <i>refugio.</i>','Inside the <i>soundscape.</i>')}</h2>
<div class="listen"><div>${tabs('stem',t(['Música','Bombas','Pasos','Zombi','Palanca'],['Music','Pumps','Pawsteps','Zombie','Lever']))}<h3 id="stemName"></h3><p id="stemCopy"></p><audio controls preload="none"></audio></div><div class="trackStill">${photo('forest','')}<canvas width="720" height="90" aria-hidden="true"></canvas></div></div></section>`
const anatomy=`<section id="mechanics" class="study wrap"><div class="kicker">Gameplay · Unity</div>
<div class="studyHead"><h2>${t('Anatomía de una <i>acción.</i>','Anatomy of an <i>action.</i>')}</h2>${tabs('clip',t(['Olfato','Caminata','Empuje','Giro','Salto','Combate','Foso'],['Scent','Gait','Push','Turn','Vault','Combat','Pit']))}</div>
<div class="compareGrid"><video id="analysisFilm" playsinline controls muted loop preload="none"></video><article><small id="mechanicNo"></small><h3 id="clipName"></h3><p id="clipText"></p><div id="beats"></div></article></div></section>`
const diagrams=`<section id="architecture" class="study wrap"><div class="kicker">${t('Arquitectura de juego','Gameplay architecture')}</div>
<div class="studyHead"><h2>${t('De la señal a la <i>respuesta.</i>','From signal to <i>response.</i>')}</h2>${tabs('flow',[t('IA','AI'),'Animator','Cinemachine','C#',t('Circuito','Circuit')])}</div>
<ol id="pipeline"></ol><p id="flowText"></p><code id="flowCode"></code></section>`
const milestones=`<div class="milestones">${[
[t('01 / Primer prototipo','01 / First prototype'),t('Trazar el recorrido','Plan the route'),'study-block',t('El anillo de la estación conecta las pasarelas alrededor del agua.','The station loop joins the walkways around the water.')],
[t('02 / Prueba aislada','02 / Isolated test'),t('Comprobar el gesto','Test the motion'),'study-seat',t('El banco gris permite revisar el contacto al sentarse sin el decorado del parque.','A grey bench isolates seated contact from the surrounding park scenery.')],
[t('03 / Nivel actual','03 / Current level'),t('Dirigir la mirada','Guide the eye'),'pit',t('La barandilla amarilla dibuja la ruta entre las tuberías y el vapor.','A yellow railing traces the route through pipes and steam.')]
].map(([n,h,key,p])=>`<article>${photo(key,h)}<small>${n}</small><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>`


const studies=[
 ['valve-before','valve-after',t('Válvula','Valve'),t('Leer el caudal','Reading the flow'),t('En el primer montaje, A +2 aparecía sobre una placa oscura. Añadí un marco, un nombre y una escala junto a la rueda. Así se puede identificar la entrada antes de girar la válvula.','The first version showed A +2 on a dark plate. I added a frame, a label and a scale beside the wheel so players could identify the inlet before turning the valve.')],
 ['study-block','pit',t('Estación','Station'),t('El foso de bombeo','The pumping pit'),t('En el bloque inicial ya se lee el anillo alrededor del agua. En el juego, la barandilla amarilla recorta ese recorrido entre vapor y tuberías.','The first blockout already defines a ring around the water. In the game, a yellow railing traces that same path through steam and pipes.')],
 ['study-seat','seat-now',t('Banco','Bench'),t('Sentarse juntos','Taking a seat'),t('En el laboratorio compruebo la altura del asiento y el giro de los dos personajes. En el parque, la cámara baja y deja a Mateo en primer plano.','The test scene isolates seat height and the way both characters turn. In the park, a lower camera brings Mateo into the foreground.')],
 ['study-duct','gap',t('Verja','Gate'),t('Una puerta para dos','A gate for two'),t('La prueba gris aísla la orden y la apertura. En el parque, la malla de la verja permite ver cómo Mateo alcanza el otro lado.','The greybox isolates the command and the opening mechanism. In the park, the fence mesh lets you follow Mateo to the other side.')],
 ['study-locker','hide',t('Taquilla','Locker'),t('Mirar por la rendija','Looking through the slit'),t('Las franjas del prototipo limitan el campo de visión. En el anexo, el metal, la oscuridad y el movimiento de la bestia convierten ese límite en una decisión.','The prototype uses slats to restrict the view. In the annex, metal, darkness and the movement of the beast turn that restriction into a decision.')]
]
const choices=(attr,names)=>`<div class="switches" role="group">${names.map((n,i)=>`<button data-${attr}="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div>`
const compare=`<section class="wrap study" id="process">
 <div class="kicker">${t('Desarrollo visual','Visual development')}</div>
 <div class="studyHead"><h2>${t('Del prototipo <i>al juego.</i>','From prototype <i>to game.</i>')}</h2>${choices('study',studies.map(s=>s[2]))}</div>
 <div class="compareGrid">
 <div id="wipe"><img alt="" loading="lazy"><img alt="" loading="lazy"><span>${t('Antes','Before')}</span><span>${t('Después','After')}</span><i aria-hidden="true"></i>
 <input id="reveal" type="range" min="0" max="100" value="47" aria-label="${t('Comparar prototipo y acabado','Compare prototype and finished art')}"></div>
 <article aria-live="polite"><small id="studySource"></small><h3 id="studyTitle"></h3><p id="studyCopy"></p><small class="tip">${t('Arrastra la línea para comparar','Drag the divider to compare')}</small></article>
 </div>${milestones}</section>`
const detection=`<div class="wrap study detection"><details id="aiRules"><summary>${t('Cómo detectan a Miguel los enemigos','How the enemies detect Miguel')}</summary>
 <div class="senseNotes"><div><h3>${t('La bestia','The beast')}</h3>
 <p>${t('En el laberinto, su campo visual abarca 111°. Agacharse reduce el alcance de 11,6 a 7,9 m. A menos de 2,6 m, si hay visión directa, la detección es inmediata.','In the maze, the beast sees a 111° arc. Crouching cuts its range from 11.6 to 7.9 m. Within 2.6 m, clear sight triggers instant detection.')}</p>
 <p>${t('En Unity, el oído comprueba la longitud del camino alrededor de obstáculos. Tras perder de vista a Miguel, la bestia busca su última posición.','In Unity, hearing checks the length of the path around obstacles. On losing sight of Miguel, the beast searches his last known position.')}</p></div>
 <div><h3>${t('El zombi','The zombie')}</h3><p>${t('El zombi comprueba la distancia, el ángulo frontal y los obstáculos entre sus ojos y Miguel. En el anexo, una orden a Mateo desvía su atención y deja libre la espalda durante unos segundos.','The zombie checks distance, its forward angle and obstacles between its eyes and Miguel. In the annex, a command to Mateo draws its attention away, exposing its back for a few seconds.')}</p></div></div></details></div>`
const performanceBlock=`<section class="wrap study" id="performance">
 <div class="kicker">${t('Prueba anterior · Entrada del tutorial','Earlier test · Tutorial entrance')}</div>
 <div class="studyHead"><h2>${t('El coste de <i>cada fotograma.</i>','The cost of <i>each frame.</i>')}</h2></div>
 <div class="metricsGrid"><div>
 ${choices('metric',['FPS','Draw calls',t('Triángulos','Triangles'),t('Tiempo P95','P95 time')])}
 <div id="benchmarks" aria-live="polite"></div>
 <p id="dataNote"></p></div>
 <article><small>Unity 6.7 · DX11 · 1080p · DLSS 4</small>
 <h3>${t('Luces y sombras','Lights and shadows')}</h3>
 <p>${t('Comparé la misma cámara en Play Mode con dos configuraciones de renderizado. La segunda combina oclusión, una cascada de sombras a 18 m, un atlas de 2048 y seis mapas de sombras locales.','I compared the same camera in Play Mode with two rendering configurations. The second combines occlusion, one shadow cascade at 18 m, a 2048 atlas and six local shadow maps.')}</p>
 <p>${t('El cambio es conjunto. La comparación no permite atribuir la mejora a una sola opción.','Several settings changed together, so the comparison cannot isolate the gain from one setting.')}</p></article></div>
 <details><summary>${t('Medición, repetición y prueba de detalle','Measurement, repeat run and detail test')}</summary>
 <p>${t('Stages8 · 170 fotogramas por fase. FPS calculados a partir del tiempo medio de fotograma. Para geometría y llamadas de dibujo uso la mediana. P95 indica el tiempo que no supera el 95 % de los fotogramas. Al repetir el control apareció un fotograma de 1.210 ms.','Stages8 · 170 frames per phase. FPS is derived from mean frame time. Geometry and draw calls use medians. P95 is the time within which 95% of frames completed. The repeat control included a 1,210 ms frame.')}</p>
 <p>${t('En una prueba aparte, con el límite de 72 FPS, la entrada mantuvo 71,3 FPS de media durante 2.200 fotogramas. Son pruebas del editor, no del juego completo compilado.','In a separate 72 FPS capped test, the entrance averaged 71.3 FPS over 2,200 frames. These are editor tests, not measurements of the full standalone game.')}</p>
 <p>${t('En el dormitorio, dos mantas pasan de 239.312 a 100.508 triángulos a distancia. A 16 m, la diferencia media de color en sus siluetas fue de 0,283 sobre 255.','In the bedroom, two blankets go from 239,312 to 100,508 triangles at distance. At 16 m, the average colour difference over their silhouettes was 0.283 out of 255.')}</p></details></section>`


$('#site').innerHTML=`
<header><div class="bar">
<a class="brand" href="./portfolio/?lang=${en?'en':'es'}#unity-projects" aria-label="Portfolio · Juan Camilo Robles">${back}<i>${icon('lamp')}</i>Camilo Robles</a>
<nav>${nav.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('')}</nav>
<div class="lang">${['es','en'].map(l=>`<a href="${route(l)}" lang="${l}" hreflang="${l}" ${document.documentElement.lang===l?'aria-current="true"':''}>${l.toUpperCase()}</a>`).join('<em>/</em>')}</div>
${control('menuButton',t('Menú','Menu'),'menu')}</div><div class="progress"></div></header>
<main>
<section class="hero" id="top">
<video id="forest" muted loop playsinline preload="none" poster="${base}forest.webp" aria-hidden="true"></video>
<div class="heroInner">
<h1><img src="${base}LastWalkTogether_Logo.png" alt="The Last Walk Together"></h1>
<p>${t('Survival horror · Unity 6 · PC','Survival horror · Unity 6 · PC')}</p>
<img class="scrollwork" src="${base}Menu_Filigree.png" alt="">
<div class="options">
<button data-film="cut30">${t('Ver tráiler','Watch trailer')} · 30 s</button>
<a href="#project">${t('Ver proyecto','Project overview')}</a>
<a href="#behind">Behind the Game</a>
<a href="#model">${t('Personajes 3D','3D characters')}</a>
<button id="openTour">${t('Modo presentación','Presentation mode')}</button>
</div></div>
<div class="heroFoot"><span><kbd>↑</kbd> <kbd>↓</kbd> ${t('Navegar','Navigate')} &nbsp;&nbsp; <kbd>Enter</kbd> ${t('Seleccionar','Select')}</span>
<div class="controls"><button id="sound" aria-pressed="false"><i>♪</i> ${t('Sonido','Sound')}</button><button id="motion"></button></div></div>
</section>
${bt.behind}
${makingSection}
<section id="project" class="wrap overview">
 <div class="opening"><div>
 <div class="kicker">Juan Camilo Robles · Unity 6 / C#</div>
 <h2>${t('El miedo a<br><i>separarse.</i>','The fear of<br><i>being apart.</i>')}</h2>
 <a href="#production" class="link">${t('Mi aportación y créditos','My contribution and credits')} ↗</a></div>
 <div><p class="lead">${t('Miguel huye de casa con su perro. En el parque, Mateo te devuelve la pelota. Más tarde, al otro lado de una puerta cerrada, es el único que puede abrirte el paso.','Miguel runs away from home with his dog. In the park, Mateo brings the ball back to you. Later, on the other side of a locked door, he’s the only one who can let you through.')}</p>
 <p>${t('Diseñé los niveles y programé en C# los sistemas de juego. En Unity trabajé la iluminación, monté los escenarios e integré las animaciones de Miguel y Mateo.','I designed the levels and wrote the gameplay systems in C#. In Unity, I built the environments, lit the scenes and integrated Miguel and Mateo’s animations.')}</p>
 <div class="actions"><button class="btn" data-short="profile">${icon('play')} ${t('Para empresas','Recruiter reel')} · 60 s</button>
 <a class="btn ghost" download href="${base}folio-${en?'en':'es'}.pdf">${t('Ficha','Overview')} PDF ↓</a></div></div></div>
 <div class="chapterDeck">
 <div class="reelWindow">
 ${chapters.slice(1).map(([,pic],i)=>`<img src="${base}${pic}.webp" alt="" loading="lazy" class="${!i?'picked':''}">`).join('')}
 <span class="reelStamp">Unity 6 &nbsp; / &nbsp; ${t('Captura del juego','Game capture')}</span>
 </div>
 <div class="directory">${chapters.slice(1).map(([name,pic,items],i)=>`<a href="#${items[0][0]}"><img loading="lazy" src="${base}${pic}.webp" alt=""><small>${num(i+2)}</small><span>${name}<b>${items.map(([,label])=>label).join(' · ')}</b></span>↗</a>`).join('')}</div>
 </div>
 <div class="extraFilms">${movie('walk-reel',t('Tráiler extendido','Extended trailer'))}${['play','pet'].map(id=>movie(id,films[id][0])).join('')}</div>
</section>

<section id="gallery" class="wrap">
${mark(3,t('Diseño de niveles','Level design'))}<div class="row"><h2>${t('Del parque <i>al refugio.</i>','From park <i>to shelter.</i>')}</h2>
<div class="controls"><small id="count"></small>${control('prev',t('Anterior','Previous'),'arrow')}${control('next',t('Siguiente','Next'),'arrow')}</div></div>
<div class="landscape"><button id="enlarge" aria-label="${t('Ampliar captura','Enlarge still')}"><img id="scene" alt="" loading="lazy"><i>${icon('expand')}</i></button>
<article aria-live="polite"><small id="level"></small><h3 id="place"></h3><p id="caption"></p></article></div>
<div class="thumbs">${pics.map(([key,title],i)=>`<button data-index="${i}" aria-label="${title}">${photo(key,'')}<small>${num(i+1)}</small></button>`).join('')}</div>
</section>
${compare}
${bt.fixes}
${hoursSection}
${craft}
<section id="maps" aria-labelledby="mapsTitle"><div class="wrap">
${mark(3,t('Diseño de niveles','Level design'))}
<h2 id="mapsTitle">${t('Mapas','Maps')}<i>.</i></h2>
<div class="plans">
 <figure><figcaption>${t('El barrio','The neighbourhood')}</figcaption><img loading="lazy" decoding="async" width="2880" height="2880" src="${base}level-1.webp" alt="${t('Vista aérea del barrio con el parque al este y el puente de salida al sur','Overhead view of the neighbourhood with the park to the east and the exit bridge to the south')}"></figure>
 <div>
  <figure><figcaption>${t('Estación de bombeo','Pumping station')}</figcaption><img loading="lazy" decoding="async" width="3060" height="1800" src="${base}level-2.webp" alt="${t('Planta de la estación con depósitos, foso circular y sala de generadores','Station floor plan with tanks, a circular pit and the generator room')}"></figure>
  <figure><figcaption>${t('El laberinto','The maze')}</figcaption><img loading="lazy" decoding="async" width="2964" height="1560" src="${base}level-3.webp" alt="${t('Pasillos entre estanterías y acceso al refugio en el extremo este','Aisles between shelves and the shelter entrance at the eastern end')}"></figure>
 </div>
</div>
</div></section>
<section id="model"><div class="wrap cast">
 <div class="castIntro">${mark(4,t('Personajes en 3D','3D characters'))}
  <h2>Miguel <i>${t('y','&')} Mateo.</i></h2>
 </div>
 <div class="castStage">
  <div class="castTabs" role="group" aria-label="${t('Personajes','Characters')}" hidden>
   <button data-actor="both" aria-pressed="true">${t('Juntos','Together')}</button>
   <button data-actor="miguel" aria-pressed="false">Miguel</button>
   <button data-actor="mateo" aria-pressed="false">Mateo</button>
  </div>
  <div id="viewer">
   <div id="fallback">${photo('duo',t('Miguel y Mateo en Unity','Miguel and Mateo in Unity'))}</div>
  </div>
  <div class="modelTools" hidden>
   <button id="wire" aria-pressed="false">${icon('cube')}${t('Esqueleto','Skeleton')}</button>
   <button id="castSound" class="round" aria-pressed="false" aria-label="${t('Sonido de personajes','Character sounds')}" title="${t('Sonido de personajes','Character sounds')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="off" d="M16 9l6 6m0-6-6 6"/><path class="on" d="M15 8q4 4 0 8M18 5q7 7 0 14"/></svg></button>
   ${control('resetCam',t('Centrar cámara','Reset camera'),'turn')}
  </div>
 </div>
 <div class="castBody">
  <div class="castDemo" hidden>
   <div role="group" class="gaits" aria-label="${t('Animación','Animation')}">
    <button data-gait="idle" aria-pressed="false">${t('Reposo','Idle')}</button>
    <button data-gait="walk" aria-pressed="true">${t('Caminar','Walk')}</button>
    <button data-gait="run" aria-pressed="false">${t('Correr','Run')}</button>
    <button data-gait="stealth" aria-pressed="false">${t('Sigilo','Sneak')}</button>
    <button data-gait="roll" aria-pressed="false">${t('Croqueta','Roll')}</button>
    <button id="freeze" aria-label="${t('Pausar','Pause')}">Ⅱ</button>
   </div>
   <div class="duetActions">
   <button data-duet="fetch" aria-pressed="false">${t('Lanzar pelota','Play fetch')}</button>
   <button data-duet="bench" aria-pressed="false">${t('Sentarse','Sit down')}</button>
   <button data-duet="pet" aria-pressed="false">${t('Acariciar','Pet Mateo')}</button>
   <button id="call">${icon('paw')}<span>${t('Llamar a Mateo','Call Mateo')}</span></button></div>
   <div class="duetTrack" hidden><input type="range" min="0" max="1000" step="1" value="0" aria-label="${t('Momento de la interacción','Interaction timeline')}"><output></output></div>
  </div>
  <div class="castInfo" aria-live="polite">
   <p class="lead" id="actorLead"></p>
   <p id="actorText"></p>
   <button class="castFilm" data-film="walk-reel" data-start="66">${icon('play')}<span></span></button>
  </div>
  <small id="modelHint" role="status">${t('Preparando personajes…','Loading characters…')}</small>
 </div>
</div></section>

<section id="enemies"><div class="wrap cast">
 <div class="castIntro">${mark(4,t('Enemigos','Enemies'))}<h2 id="foeName">${t('La <i>bestia.</i>','The <i>beast.</i>')}</h2></div>
 <div class="castStage">
  <div class="castTabs" role="group" aria-label="${t('Elegir enemigo','Choose enemy')}" hidden>
    <button data-foe="beast" aria-pressed="true">${t('Bestia del anexo','Annex beast')}</button>
    <button data-foe="infected" aria-pressed="false">${t('Zombi','Zombie')}</button>
  </div>
  <div id="foeView">${photo('alarm',t('Interior del anexo','Inside the annex'))}</div>
  <div class="modelTools" hidden>
   <button id="foeWire" aria-pressed="false">${icon('cube')}${t('Esqueleto','Skeleton')}</button>
   ${control('foeReset',t('Centrar cámara','Reset camera'),'turn')}
  </div>
 </div>
 <div class="castBody">
  <p class="lead" id="foeAbout"></p>
  <div class="foeMenu" hidden>
   <label id="foeLook"><small>${t('Apariencia','Appearance')}</small><select id="skin"></select></label>
   <label><small>${t('Animación','Animation')} <span id="clipNo"></span></small><select id="foeClips"></select></label>
   <div class="foeTransport">
    <button id="clipPrev" aria-label="${t('Animación anterior','Previous clip')}">‹</button>
    <button id="clipPause" aria-label="${t('Pausar','Pause')}">Ⅱ</button>
    <button id="clipNext" aria-label="${t('Siguiente animación','Next clip')}">›</button>
    <input id="clipTime" type="range" value="0" min="0" max="1000" step="1" aria-label="${t('Fotograma de la animación','Animation frame')}">
    <output id="foeTime"></output>
   </div>
  </div>
  <small id="foeHint" role="status">${t('Cargando enemigos…','Loading enemies…')}</small>
  <div class="patrolCuts" role="group" aria-label="${t('Vídeos de la bestia','Beast footage')}">
   ${movie('play',t('Patrulla en el Anexo','Annex patrol'))}
   ${movie('search',t('Caminata de perfil','Side view'))}
  </div>
 </div>
</div>${detection}</section>

${labSection}
${anatomy}
<section id="systems" class="wrap">
${mark(5,t('Programación de juego','Gameplay programming'))}<h2>${t('Bajo la <i>superficie.</i>','Beneath the <i>surface.</i>')}</h2>
<div class="split tech"><div id="techImage"></div><div>${tech.map(([key,title,copy,script],i)=>`<details name="tech" ${i?'':'open'}><summary><small>${num(i+1)}</small>${title}</summary><p>${copy}</p><code>${script}</code></details>`).join('')}</div></div>
</section>
${diagrams}
<section id="lab"><div class="wrap split">
<article>${mark(6,t('Pruebas en Unity','Unity playtests'))}<h2>${t('Diez recorridos.<br><i>29 reintentos.</i>','Ten runs.<br><i>29 retries.</i>')}</h2><p>${t('En diez partidas automatizadas en Play Mode, el agente completó los diez objetivos del Refugio, desde explorar la estación hasta descansar con Mateo. En dos recorridos necesitó siete reintentos. La compuerta sigue en revisión.','Across ten automated Play Mode runs, the agent reached all ten shelter objectives, from exploring the station to resting with Mateo. Two runs needed seven retries each. The gate is still under review.')}</p>
<p>${t('Estas pruebas comprueban que se puede terminar el nivel. Para valorar el miedo o la dificultad hacen falta jugadores.','These tests check that the level can be completed. Judging fear or difficulty takes human players.')}</p><a class="link" href="#performance">${t('Ver rendimiento','View performance')} ↗</a></article>
<div class="chart"><div class="row"><small>${t('Duración de la partida','Run time')}</small><small>16 / 12 / 2026</small></div><div id="bars"></div><output id="result"></output></div></div>
</section>
${bt.report}
${performanceBlock}
${dossier}
</main>
<footer><div class="wrap"><div class="kicker">Juan Camilo Robles</div><h2>${t('¿Hablamos?','Let’s talk.')}</h2>${creditsLinks}<div class="actions"><a class="btn" href="./portfolio/?lang=${en?'en':'es'}#contacto">${t('Contacto','Contact')} ${back}</a><a href="./portfolio/?lang=${en?'en':'es'}#unity-projects" class="btn ghost">${t('Volver al portfolio','Back to portfolio')}</a></div>
<p>${t('Menú, capturas y vídeos de Unity con música y efectos del juego. Los textos de la interfaz del prototipo están en español.','Menu, stills and footage from Unity with in-game music and effects. The prototype’s in-game UI is in Spanish.')}</p></div></footer>`

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const header=$('header')
const menuKey=$('#menuButton')
menuKey.innerHTML=icon('menu')+'<span>'+t('Índice','Index')+'</span>'
menuKey.setAttribute('aria-haspopup','dialog')
menuKey.setAttribute('aria-label',t('Índice','Index'))
document.body.insertAdjacentHTML('beforeend',`<dialog id="book" aria-labelledby="bookName">
 <div class="bookHead"><h3 id="bookName">${t('Índice','Index')}</h3>
 <button aria-label="${t('Cerrar','Close')}" autofocus>${icon('close')}</button></div>
 <div class="bookGrid">${chapters.map(([name,pic,items],i)=>`<div>
 <a href="#${items[0][0]}"><img loading="lazy" src="${base}${pic}.webp" alt=""><span><small>${num(i+1)}</small>${name}</span></a>
 ${items.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</div>`).join('')}</div>
 <a class="link" href="#top">↑ ${t('Menú del juego','Game menu')}</a>
 </dialog>`)
const book=$('#book')
menuKey.onclick=()=>{book.showModal();book.scrollTop=0;playMenu()
 const playing=$$('main section:not([hidden]) video,main section:not([hidden]) audio').filter(v=>!v.paused&&v.id!=='forest')
 playing.forEach(v=>v.pause())
 book.addEventListener('close',()=>playing.forEach(v=>{if(v.offsetHeight&&!v.closest('[hidden]'))v.play().catch(()=>{})}),{once:true})}
$('.bookHead button').onclick=()=>book.close()
book.addEventListener('click',e=>{
 const r=book.getBoundingClientRect()
 if(e.target===book&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))book.close()
})
book.addEventListener('close',()=>playMenu())
const stills=$$('.reelWindow img')
$$('.directory a').forEach((a,i)=>{
 a.onpointerenter=a.onfocus=()=>stills.forEach((img,j)=>img.classList.toggle('picked',i===j))
})
const main=$('main')
main.insertAdjacentHTML('afterbegin','<div class="wrap guide"></div>')
main.insertAdjacentHTML('beforeend','<div class="wrap leaf"></div>')
const guide=$('.guide'),leaf=$('.leaf')
const mainTitle=document.title
let currentId=''
function progress(){
 const y=scrollY,full=document.documentElement.scrollHeight-innerHeight
 header.classList.toggle('solid',y>35||!$('#top').offsetHeight)
 $('.progress').style.transform='scaleX('+Math.min(1,Math.max(0,y/Math.max(1,full)))+')'
}
function renderPage(id,focus=true){
 const idx=pages.findIndex(item=>item.id===id)
 const home=idx<1
 if(idx<0)id='top'
 const {group,chapter,label}=pages[Math.max(idx,0)]
 currentId=id
 const active=document.getElementById(id)
 for(const section of $$('main>section')){
  section.hidden=home?!['top','project'].includes(section.id):section!==active
  if(section.hidden)section.querySelectorAll('video,audio').forEach(v=>v.pause())
 }
 document.title=home?mainTitle:label+' · The Last Walk Together'
 const selected=(a,on)=>{a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
 $$('header nav a').forEach((a,i)=>selected(a,i===group))
 $$('#book a').forEach(a=>selected(a,a.hash==='#'+id))
 $$('.lang a').forEach(a=>a.hash=id)
 guide.hidden=home
 if(!home){
  guide.innerHTML=`<a class="chNum" href="#project">${num(group+1)} / 06 &nbsp; ${chapter}</a><div>${chapters[group][2].map(([key,title])=>`<a href="#${key}" ${key===id?'aria-current="page"':''}>${title}</a>`).join('')}</div>`
 }
 const step=(item,fw)=>`<a href="#${item.id}"><small>${fw?t('Siguiente','Next'):t('Anterior','Previous')}</small>${fw?'':'← '}${item.label}${fw?' →':''}</a>`
 leaf.hidden=home
 leaf.innerHTML=home?'':step(pages[idx-1],false)+`<button>${icon('menu')} ${t('Índice','Index')}</button>`+step(pages[idx+1]||{id:'top',label:t('Inicio','Home')},true)
 if(!home)leaf.querySelector('button').onclick=menuKey.onclick
 if(focus){
  const heading=active.querySelector('h2,h1')||active
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
  if(!reduced)active.animate([{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})
 }
 window.scrollTo({top:id==='project'?active.offsetTop-header.offsetHeight:0,behavior:'instant'})
 progress()
}
function navigate(id){
 if(book.open)book.close()
 if(location.hash!=='#'+id)history.pushState(null,'','#'+id)
 renderPage(id)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
 const id=a.hash.slice(1)
 if(id!=='top'&&!pages.some(p=>p.id===id))return
 e.preventDefault();navigate(id)
})
history.scrollRestoration='manual'
addEventListener('hashchange',()=>renderPage(location.hash.slice(1)))
addEventListener('scroll',progress,{passive:true})
addEventListener('resize',progress)
$$('.lang a').forEach(a=>a.onclick=()=>{
 try{localStorage.setItem('lang',a.lang)}catch{}
 if(currentId==='top'||currentId==='project')a.hash=scrollY>innerHeight*.6?'project':'top'
})
renderPage(location.hash.slice(1),false)

const dialog=$('#media'),frame=$('.frame')
for(const image of $$('.plans img')){
 const title=image.closest('figure').querySelector('figcaption').textContent
 const open=document.createElement('button')
 open.className='openPlan'
 open.setAttribute('aria-label',t('Ampliar mapa de ','Enlarge map of ')+title)
 open.setAttribute('aria-haspopup','dialog')
 image.replaceWith(open)
 open.append(image)
 open.onclick=()=>{
  show('<img class="fullPlan" draggable="false">',title)
  const full=$('.fullPlan')
  full.src=image.currentSrc||image.src
  full.alt=image.alt
  full.onclick=()=>dialog.close()
  if(document.fullscreenEnabled&&!document.fullscreenElement){
   frame.requestFullscreen().catch(()=>{ /* The dialog still fills the viewport. */ })
  }
 }
}
document.addEventListener('fullscreenchange',()=>{
 if(document.fullscreenElement===frame){
  if(!dialog.open)document.exitFullscreen().catch(()=>{})
 }else if(dialog.open&&$('.fullPlan'))dialog.close()
})
dialog.addEventListener('close',()=>{
 if(document.fullscreenElement===frame)document.exitFullscreen().catch(()=>{})
})
let currentPic=0
function shot(i,center=true){
 currentPic=(i+pics.length)%pics.length
 const [src,title,desc]=pics[currentPic]
 $('#scene').src=base+src+'.webp';$('#scene').alt=title
 $('#count').textContent=num(currentPic+1)+' / '+pics.length
 $('#level').textContent=(currentPic<6?t('Nivel 01','Level 01'):t('Nivel 02','Level 02'))+'   /   Unity 6'
 $('#place').textContent=title;$('#caption').textContent=desc
 $$('.thumbs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===currentPic))
 const rail=$('.thumbs'),b=rail.children[currentPic]
 if(center)rail.scrollTo({left:b.offsetLeft-(rail.clientWidth-b.clientWidth)/2,behavior:reduced?'instant':'smooth'})
 if(dialog.open&&$('.frame img:not(.fullPlan)')){ $('.frame img:not(.fullPlan)').src=$('#scene').src;$('.frame img:not(.fullPlan)').alt=title;$('.frame span').textContent=$('#count').textContent+'  ·  '+title }
}
shot(0,false)
$('#prev').onclick=()=>shot(currentPic-1);$('#next').onclick=()=>shot(currentPic+1)
$$('.thumbs button').forEach((b,i)=>b.onclick=()=>shot(i))
function show(content,label,canMove=false){
 frame.innerHTML=content+'<div class="row"><span>'+label+'</span><div class="controls">'+(canMove?control('left',t('Anterior','Previous'),'arrow')+control('right',t('Siguiente','Next'),'arrow'):'')+control('dismiss',t('Cerrar','Close'),'close')+'</div></div>'
 $('#dismiss').onclick=()=>dialog.close()
 if(canMove){$('#left').onclick=$('#prev').onclick;$('#right').onclick=$('#next').onclick}
 dialog.setAttribute('aria-label',label);dialog.showModal()
}
$('#enlarge').onclick=()=>show(`<img src="${$('#scene').src}" alt="${$('#scene').alt}">`,$('#count').textContent+'  ·  '+pics[currentPic][1],true)
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{frame.innerHTML=''}
document.addEventListener('keydown',e=>{
 if(book.open)return
 if((dialog.open&&$('.frame img:not(.fullPlan)'))||(!dialog.open&&e.target.closest('#gallery'))){
  if(e.key==='ArrowRight')shot(currentPic+1)
  if(e.key==='ArrowLeft')shot(currentPic-1)
 }
})
$$('[data-film]').forEach(b=>b.onclick=()=>{
 const id=b.dataset.film,[name,poster]=films[id]
 show(`<video controls playsinline poster="${id==='walk-reel'?'./trailer.jpg':base+poster+'.webp'}" src="${base+id}.mp4" aria-label="${name}"></video>`,name+" · "+films[id][2])
 const video=$('dialog video')
 if(id==='walk-reel')addChapters(video)
 if(b.dataset.start) video.currentTime=Number(b.dataset.start)/30
 video.play().catch(()=>{})
})
function addChapters(video){
 const chapters=[
  [0,t('Parque','Park')],
  [66,t('Pelota','Fetch')],
  [303,t('Banco','Bench')],
  [687,t('Caja','Crate')],
  [792,t('Rastro','Trail')],
  [960,t('Bestia','Beast')]
 ]
 const strip=document.createElement('div')
 strip.className='chapters'
 strip.setAttribute('role','group')
 strip.setAttribute('aria-label',t('Escenas del tráiler','Trailer scenes'))
 const buttons=chapters.map(([start,title])=>{
  const button=document.createElement('button')
  button.innerHTML='<small>00:'+num(Math.floor(start/30))+'</small>'+title
  button.onclick=()=>{
   video.currentTime=start/30
   video.play().catch(()=>{})
  }
  strip.append(button)
  return button
 })
 const mark=()=>{
  const current=chapters.findLastIndex(([start])=>start<=video.currentTime*30+.001)
  buttons.forEach((b,i)=>{
   if(i===current)b.setAttribute('aria-current','true')
   else b.removeAttribute('aria-current')
  })
 }
 video.addEventListener('timeupdate',mark)
 video.addEventListener('seeking',mark)
 video.after(strip)
 mark()
}
function renderTech(i){
 const [src,,, ,caption]=tech[i]
 $('#techImage').innerHTML=photo(src,caption)+'<small>'+caption+'</small>'
}
renderTech(0)
$$('.tech details').forEach((d,i)=>d.ontoggle=()=>{if(d.open)renderTech(i)})
const data=[[232.9,1],[358.8,4],[223.2,1],[229.2,1],[230.6,1],[442.4,7],[438,7],[268.5,2],[329.4,3],[277.3,2]]
data.forEach(([s,r],i)=>{
 const b=document.createElement('button')
 b.innerHTML=`<i style="height:${s/4.5}%"></i>${num(i+1)}`
 const msg=t('Partida ','Run ')+num(i+1)+'  /  '+Math.floor(s/60)+':'+num(Math.floor(s%60))+'  /  '+r+(r===1?t(' reintento',' retry'):t(' reintentos',' retries'))
 b.setAttribute('aria-label',msg)
 b.onmouseenter=b.onfocus=b.onclick=()=>{$$('#bars button').forEach(n=>n.classList.toggle('selected',n===b));$('#result').textContent=msg}
 $('#bars').append(b)
})
$('#bars').children[5].click()
function switchButtons(name,callback){
 const buttons=$$('[data-'+name+']')
 const select=i=>{buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));callback(i)}
 buttons.forEach((b,i)=>b.onclick=()=>select(i));select(name==='pass'?3:0)
}
const divider=$('#reveal')
divider.oninput=()=>{
 const tags=$$('#wipe span')
 tags[0].hidden=divider.value<25
 tags[1].hidden=divider.value>75
 $('#wipe').style.setProperty('--cut',divider.value+'%')
 divider.setAttribute('aria-valuetext',divider.value+'% '+t('prototipo','prototype'))
}
switchButtons('study',i=>{
 const [before,after,label,title,desc]=studies[i]
 $$('#wipe img').forEach((img,j)=>{img.src=base+(j?after:before)+'.webp';img.alt=label+' · '+(j?t('Después','After'):t('Antes','Before'))})
 $('#studyTitle').textContent=title;$('#studyCopy').textContent=desc
 $('#studySource').textContent=i===0?t('Revisión de materiales · Unity','Material revision · Unity'):i!==1?t('Laboratorio gris / Escena final','Greybox lab / Final scene'):t('Planta inicial / Vista en juego','Early floor plan / Gameplay')
 divider.value=47;divider.oninput()
})
const tests=[[64.81,2324,3763436,17.48],[71.52,1177,2201190,15.77],[42.75,2357,3718991,19.1]]
switchButtons('metric',i=>{
 const labels=t(['Control inicial','Ajuste de escena','Control repetido'],['Initial control','Scene settings','Repeat control'])
 const unit=[' FPS','','',' ms'][i],digits=[1,0,0,2][i]
 const fmt=n=>n.toLocaleString(t('es-ES','en-GB'),{minimumFractionDigits:digits,maximumFractionDigits:digits})
 const max=Math.max(...tests.map(v=>v[i]))
 $('#benchmarks').innerHTML=tests.map((v,j)=>`<div><div class="row"><span>${labels[j]}</span><b>${fmt(v[i])}${unit}</b></div><div class="gauge"><i style="width:${100*v[i]/max}%"></i></div></div>`).join('')
 $('#dataNote').textContent=t(['La media sube 6,7 FPS frente al control inicial. La repetición muestra el efecto de una pausa larga.','El ajuste ahorra 1.147 llamadas de dibujo por fotograma frente al control inicial.','El ajuste reduce un 41,5 % la geometría enviada a renderizar frente al control inicial.','El P95 baja de 17,48 a 15,77 ms. El 97,1 % de los fotogramas de la segunda fase entra en 16,67 ms.'],['Average frame rate rises by 6.7 FPS over the initial control. The repeat shows the impact of a long stall.','The adjusted scene saves 1,147 draw calls per frame compared with the initial control.','The adjusted scene submits 41.5% fewer triangles than the initial control.','P95 falls from 17.48 to 15.77 ms. In the second phase 97.1% of frames completed within 16.67 ms.'])[i]
})


const roles={
 bench:[t('Cada banco tiene un punto de apoyo.','Every bench has a seat contact point.'),
 t('Miguel se gira y ajusta la altura de la cadera al asiento. Mateo se orienta hacia el mismo lado antes de sentarse a su lado.','Miguel turns and lowers his hips to the seat. Mateo turns to face the same way before settling beside him.'),
 t('Ver el banco en el parque','Watch the park scene'),394],
 pet:[t('La mano sigue la cabeza de Mateo.','Miguel’s hand follows Mateo’s head.'),
 t('Cuando Mateo está sentado, Miguel se arrodilla para acariciarlo. La cinemática inversa ajusta el brazo a la posición del perro durante el gesto.','Once Mateo sits down, Miguel kneels to pet him. Inverse kinematics adjusts Miguel’s arm to the dog’s position throughout the gesture.'),
 t('Ver la caricia en el juego','Watch the moment in the game'),1233],
 both:[t('Uno lanza la pelota. El otro decide cuándo recogerla.','One throws the ball. The other decides when to pick it up.'),
 t('En Unity, Mateo sigue la pelota mientras rebota y espera a que pierda velocidad para atraparla. Al volver, busca a Miguel aunque el jugador se haya movido.','In Unity, Mateo tracks the bouncing ball and waits for it to slow down before picking it up. On the way back, he follows Miguel even if the player has moved.'),
 t('Ver la jugada en el parque','Watch them play fetch'),66],
 miguel:[t('La fuerza del lanzamiento se ve en el brazo de Miguel.','You can read the power of the throw in Miguel’s arm.'),
 t('Al cargar el tiro, la mano retrocede con la pelota. Al soltarla, el objeto se separa de la mano y la física de Unity se encarga del vuelo y los rebotes.','As the player charges a throw, Miguel draws his hand back with the ball. Once he releases it, Unity physics takes over the flight and bounces.'),
 t('Ver el lanzamiento','Watch the throw'),66],
 mateo:[t('Mateo también encuentra caminos.','Mateo can find a way through.'),
 t('En el anexo, la orden de rastrear hace que Mateo se adelante. El rastro señala una pista pendiente y deja de aparecer cuando el jugador la resuelve.','In the annex, the tracking command sends Mateo ahead. His trail points to an unresolved clue and disappears once the player solves it.'),
 t('Ver a Mateo rastrear','Watch Mateo track a scent'),792]
}
function describeActor(key){
 const [lead,body,link,frame]=roles[key]||roles.both
 $('#actorLead').textContent=lead
 $('#actorText').textContent=body
 $('.castFilm span').textContent=link
 $('.castFilm').dataset.start=frame
}
describeActor('both')
const lazy=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return
 lazy.disconnect()
 import('./viewer.js?v=current24').then(m=>m.mount($('#viewer'),t,reduced,describeActor)).catch(()=>{
  $('#modelHint').textContent=t('El visor necesita WebGL. Puedes ver a los personajes en el tráiler.','The viewer needs WebGL. Watch the characters in the trailer instead.')
 })
},{rootMargin:'650px'})
lazy.observe($('#viewer'))

const foeObserver=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return
 foeObserver.disconnect()
 import('./viewer.js?v=current24').then(m=>m.enemies($('#foeView'),t,reduced)).catch(()=>{
  $('#foeHint').textContent=t('No se pudo cargar el visor de enemigos. Comprueba WebGL y la conexión.','Cannot load the enemy viewer. Check WebGL and your connection.')
 })
},{rootMargin:'430px'})
foeObserver.observe($('#foeView'))


// Menu footage, sprites and audio from the MainMenu scene.
const forest=$('#forest'),motion=$('#motion'),sound=$('#sound')
const options=$$('.options > *')
let chosen=0,animated=!reduced,enabled=false,visible=false
function audio(name,volume){
 const a=new Audio()
 a.preload='none';a.volume=volume;a.src=base+name+'.mp3'
 return a
}
const music=audio('forest',.38),over=audio('PauseMenu_Navigate',.27),select=audio('PauseMenu_Confirm',.35),close=audio('Menu_Back',.32)
music.loop=true
function fx(a){
 if(enabled){a.currentTime=0;a.play().catch(()=>{})}
}
function playMenu(){
 const ready=visible&&!book.open&&!dialog.open&&!document.hidden
 if(ready&&enabled)music.play().catch(()=>{});else music.pause()
 if(ready&&animated){
  if(!forest.hasAttribute('src'))forest.src=base+'forest.mp4'
  forest.muted=true;forest.play().catch(()=>{})
 }else forest.pause()
 motion.textContent=animated?t('Ⅱ  Pausar','Ⅱ  Pause'):t('▷  Animar','▷  Animate')
 sound.setAttribute('aria-pressed',String(enabled))
}
function choose(n){
 const i=(n+options.length)%options.length
 if(chosen!==i)fx(over)
 chosen=i
 options.forEach((b,j)=>b.classList.toggle('chosen',i===j))
}
choose(0)
options.forEach((item,i)=>{
 item.onpointerenter=item.onfocus=()=>choose(i)
 item.addEventListener('click',()=>fx(select))
})
document.addEventListener('keydown',e=>{
 if(!visible||book.open||dialog.open||header.classList.contains('open')||e.ctrlKey||e.altKey||e.metaKey||!['ArrowDown','ArrowUp','Enter'].includes(e.key))return
 if(!options.includes(e.target)&&document.activeElement!==document.body)return
 if(e.key==='Enter'){if(document.activeElement===document.body){e.preventDefault();options[chosen].click()}return}
 e.preventDefault();choose(chosen+(e.key==='ArrowDown'?1:-1));options[chosen].focus({preventScroll:true})
})
sound.onclick=()=>{enabled=!enabled;if(!enabled)[over,select,close].forEach(a=>a.pause());playMenu();fx(select)}
motion.onclick=()=>{animated=!animated;playMenu()}
document.addEventListener('visibilitychange',playMenu)
new MutationObserver(playMenu).observe(dialog,{attributes:true,attributeFilter:['open']})
dialog.addEventListener('close',()=>fx(close))
new IntersectionObserver(([e])=>{visible=e.intersectionRatio>.38;playMenu()},{threshold:[0,.38,.4,1]}).observe($('.hero'))
playMenu()

const waves=[[0, 1, 5, 6, 5, 9, 10, 10, 12, 14, 12, 15, 15, 13, 15, 16, 16, 16, 17, 17, 17, 17, 18, 17, 18, 18, 17, 18, 16, 18, 15, 21, 21, 17, 19, 18, 22, 19, 21, 18, 17, 17, 20, 19, 17, 16, 14, 15, 15, 18, 16, 17, 20, 18, 17, 20, 18, 20, 15, 16, 15, 16, 18, 15, 14, 18, 16, 19, 18, 19, 19, 17, 17, 38, 37, 37, 35, 35, 28, 26, 30, 28, 36, 36, 34, 31, 31, 36, 34, 38, 36, 37, 29, 29, 28, 30, 37, 35, 38, 38, 31, 32, 34, 33, 34, 34, 33, 27, 28, 25, 40, 35, 33, 32, 24, 23, 22, 17, 14, 10], [27, 27, 30, 32, 34, 36, 33, 31, 35, 37, 33, 33, 35, 32, 35, 37, 32, 31, 39, 37, 40, 35, 33, 36, 35, 33, 37, 38, 32, 36, 32, 30, 33, 34, 34, 33, 31, 36, 30, 30, 36, 30, 30, 37, 30, 32, 34, 30, 31, 37, 35, 30, 36, 32, 32, 35, 36, 32, 36, 35, 34, 33, 32, 30, 33, 33, 34, 31, 29, 29, 32, 33, 31, 30, 29, 28, 29, 34, 26, 27, 30, 28, 28, 31, 27, 29, 31, 29, 28, 33, 30, 31, 27, 31, 29, 30, 28, 31, 31, 30, 31, 30, 30, 28, 28, 31, 29, 32, 31, 30, 31, 26, 28, 28, 32, 30, 32, 31, 26, 26], [16, 14, 14, 16, 15, 23, 22, 24, 19, 18, 25, 16, 14, 16, 15, 19, 20, 37, 21, 15, 19, 14, 13, 13, 14, 14, 15, 17, 21, 22, 22, 18, 17, 12, 14, 12, 15, 14, 16, 37, 24, 28, 15, 16, 14, 14, 14, 15, 23, 29, 40, 24, 17, 14, 11, 13, 14, 18, 16, 25, 29, 15, 14, 17, 15, 16, 13, 13, 14, 23, 39, 24, 16, 22, 17, 15, 14, 13, 13, 14, 17, 22, 20, 16, 15, 15, 14, 13, 13, 13, 13, 14, 21, 32, 17, 18, 21, 14, 16, 18, 19, 18, 16, 19, 38, 21, 15, 18, 20, 15, 16, 15, 15, 15, 15, 21, 20, 18, 21, 24], [25, 25, 25, 23, 26, 27, 26, 36, 27, 25, 17, 27, 27, 30, 30, 39, 34, 37, 34, 25, 25, 26, 27, 31, 37, 29, 33, 36, 38, 35, 27, 18, 26, 28, 40, 35, 24, 21, 19, 19, 18, 15, 18, 17, 15, 19, 18, 16, 18, 17, 12, 13, 15, 20, 22, 26, 22, 20, 23, 27, 29, 30, 29, 23, 26, 19, 18, 23, 22, 21, 18, 10, 12, 13, 15, 31, 32, 16, 15, 14, 19, 18, 18, 19, 18, 20, 21, 20, 20, 18, 16, 17, 16, 15, 16, 14, 15, 13, 11, 11, 11, 8, 6, 6, 4, 3, 2, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1], [23, 17, 23, 22, 23, 18, 15, 11, 13, 40, 37, 27, 25, 18, 18, 28, 35, 24, 21, 16, 15, 12, 11, 12, 11, 9, 18, 28, 24, 21, 19, 22, 26, 14, 17, 11, 12, 11, 14, 13, 10, 9, 11, 7, 7, 8, 9, 17, 32, 24, 21, 16, 13, 19, 24, 24, 21, 17, 11, 9, 8, 11, 9, 7, 7, 9, 8, 6, 6, 8, 6, 7, 7, 6, 6, 6, 5, 5, 5, 5, 4, 4, 4, 3, 2, 2, 1, 2, 2, 2, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1]]
const passImage=$('.passView img'),compareLight=$('#compareLight')
let passIndex=3
function refreshLight(){
 const i=passIndex, ref=i===0?3:0
 const names=t(['Albedo','Luz','Niebla','Acabado'],['Albedo','Light','Fog','Final'])
 passImage.src=base+'pass'+i+'.webp'
 $('.btBefore').src=base+'pass'+ref+'.webp'
 $('#btBeforeLabel').textContent=names[ref]
 $('#btAfterLabel').textContent=names[i]
 compareLight.textContent=t('Ver capa completa','View full pass')
 $('#btLight').value=45
 $('.passView').style.setProperty('--pos','45%')
 $('#passCopy').textContent=t([
 'Albedo · Vista de diagnóstico de URP sin sombreado. El agua y las partículas se ven blancas en este pase.',
 'Iluminación · Las sombras de los árboles encuadran el camino de tierra y la fuente.',
 'Niebla · El fondo pierde contraste. La distancia entre los árboles y la verja se hace más legible.',
 'Acabado · El postprocesado recupera el contraste del primer plano sin perder la profundidad de la niebla.'
 ],['Albedo · URP debug view without shading. Water and particles appear white in this pass.',
 'Lighting · Tree shadows frame the dirt path and fountain.',
 'Fog · Lower background contrast separates the trees from the fence.',
 'Final · Post-processing restores foreground contrast while preserving the depth of the fog.'])[i]
}
switchButtons('pass',i=>{passIndex=i;refreshLight()})
compareLight.onclick=()=>{
 const el=$('#btLight')
 el.value=+el.value?0:45;el.oninput()
}
const deck=$('#audioLab audio'),scope=$('.trackStill canvas'),pen=scope.getContext('2d')
let channel=-1
function waveform(){
 pen.clearRect(0,0,720,90)
 waves[channel].forEach((v,j)=>{pen.fillStyle=j/120<deck.currentTime/deck.duration?'#ffc36b':'#f9f4e3ba';pen.fillRect(j*6,44-v,3,2*v+2)})
}
switchButtons('stem',i=>{
 const listen=channel>=0
 channel=i
 deck.pause();deck.src=base+['forest','pumps','steps','groan','switch'][i]+'.mp3'
 const label=t(['Menú principal','Sala de bombas','Las patas de Mateo','El otro lado de la puerta','Contacto metálico'],['Main menu','Pump room','Mateo’s paws','Behind the door','Metal contact'])[i]
 $('#stemName').textContent=label;deck.setAttribute('aria-label',label)
 $('#stemCopy').textContent=t(['El tema que abre el juego y acompaña la presentación.','El zumbido continuo de las bombas sitúa al jugador bajo tierra.','Una cadencia de cuatro patas que se distingue de los pasos de Miguel.','Un gruñido anticipa la presencia del zombi fuera de plano.','El golpe corto confirma que la palanca ha cambiado de posición.'],['The theme that opens the game and accompanies the presentation.','The steady hum of the pumps places the player underground.','A four-legged gait that stands apart from Miguel’s footsteps.','A growl suggests a zombie just outside the frame.','A short impact confirms that the lever has moved.'])[i]
 $('.trackStill img').src=base+['forest','pit','duo','alarm','lever'][i]+'.webp'
 waveform()
 if(listen)deck.play().catch(()=>{})
})
deck.ontimeupdate=deck.onended=waveform
deck.onplay=()=>music.pause()
new IntersectionObserver(([e])=>{if(!e.isIntersecting)deck.pause()}).observe($('#audioLab'))
const film=$('#analysisFilm')
const cuts=[
 ['trace','trace',t("Seguir una pista","Following a lead"),t("Mateo recupera una pista que Miguel ya descubrió. La línea se ajusta al recorrido mientras avanzan por la estación.","Mateo picks up a clue Miguel has already found. The trail bends along the route as they move through the station."),[0, 1.5, 3.8],t(["El rastro", "Dirección", "Seguimiento"],["Trail", "Direction", "Tracking"])],
 ['search','search',t("La marcha de la bestia","The beast’s gait"),t("Dos tomas en Unity desde lados opuestos del pasillo. Fíjate en la garra que sostiene el peso cuando avanza el hombro contrario.","Two shots in Unity from opposite sides of the corridor. Watch the planted claw as the opposite shoulder moves forward."),[0, 1.7, 3.4],t(["Perfil", "Apoyo", "Contraplano"],["Profile", "Contact", "Reverse angle"])],
 ['push','push',t("El peso de la caja","The weight of the crate"),t("Miguel inclina el torso y acorta el paso. La caja se desplaza por la rejilla mientras las manos mantienen el contacto.","Miguel leans forward and takes shorter steps. His hands stay on the crate as it slides across the grating."),[0, 0.55, 1.35],t(["Postura", "Manos", "Desplazamiento"],["Stance", "Hands", "Movement"])],
 ['pivot','pivot',t("Media vuelta","Turning back"),t("Miguel cambia de sentido en mitad del pasillo. La cámara lateral permite seguir el pie de apoyo y el primer paso de regreso.","Miguel doubles back in the corridor. The side view shows the planted foot and the first step back."),[0, 2.95, 4],t(["Avance", "Giro", "Regreso"],["Approach", "Pivot", "Return"])],
 ['vault','vault',t("Por la ventana","Through the window"),t("El marco separa el dormitorio del jardín. La cámara cambia de lado cuando Miguel cruza el hueco y Mateo lo espera junto al muro.","The frame separates the bedroom from the garden. The camera cuts outside as Miguel climbs through, with Mateo waiting by the wall."),[0, 1.6, 3.9],t(["Ventana", "Caída", "Huida"],["Window", "Landing", "Escape"])],
 ['assist','assist',t("Una oportunidad para golpear","An opening to strike"),t("Mateo se lanza contra el zombi. Mientras lo mantiene ocupado, Miguel gana espacio para atacar con el bate.","Mateo lunges at the zombie. While he holds its attention, Miguel gets room to swing the bat."),[0, 1.8, 4.1],t(["Mateo interviene", "Bate", "Forcejeo"],["Mateo steps in", "Bat swing", "Struggle"])],
 ['pressure','pressure',t("Regular el foso","Controlling the pit"),t("Desde la pasarela se ven los mandos y el agua bajo la rejilla. Miguel regula el caudal mientras Mateo mantiene la placa pisada.","The walkway overlooks the controls and the water below the grating. Miguel adjusts the flow while Mateo holds down the pressure plate."),[0, 2.84, 5.47],t(["Mandos", "Pasarela", "Foso"],["Controls", "Walkway", "Pit"])]
]
let clip=-1
function beat(){
 const time=film.currentTime
 $$('#beats button').forEach((b,j)=>b.setAttribute('aria-current',String(time>=cuts[clip][4][j]&&time<(cuts[clip][4][j+1]??Infinity))))
}
switchButtons('clip',i=>{
 const start=clip>=0;clip=i
 const [file,poster,title,copy,times,names]=cuts[i]
 film.pause();film.poster=base+file+'.webp';film.src=base+file+'.mp4';film.setAttribute('aria-label',title)
 $('#mechanicNo').textContent='0'+(i+1)+' / '+num(cuts.length)
 $('#clipName').textContent=title;$('#clipText').textContent=copy
 $('#beats').replaceChildren(...times.map((sec,j)=>{const b=document.createElement('button');b.textContent=sec.toFixed(2)+' s   ·   '+names[j];b.onclick=()=>{film.currentTime=sec;film.play().catch(()=>{})};return b}))
 beat();if(start)film.play().catch(()=>{})
})
film.ontimeupdate=beat
new IntersectionObserver(([e])=>{if(!e.isIntersecting)film.pause()}).observe(film)
switchButtons('flow',i=>{
 const [nodes,desc,script]=[
 [t(['Ruido','Ruta acústica','Investigación','Contacto visual'],['Noise','Sound path','Investigation','Visual contact']),t('La bestia calcula cuánto debe recorrer para llegar al ruido. Si Miguel rompe la línea de visión, investiga su última posición conocida.','The beast checks the distance it must travel to a sound. When Miguel breaks line of sight, it investigates his last known position.'),'AnnexLabyrinthBeast'],
 [t(['Ruta de Mateo','Velocidad','Suavizado','Locomoción'],['Mateo’s path','Speed','Damping','Locomotion']),t('Al pivotar casi parado, Mateo aún mueve las patas. El parámetro de velocidad se suaviza antes de mezclar las animaciones.','Mateo still steps when pivoting almost in place. The speed parameter is damped before locomotion clips blend.'),'DogMovement · UpdateAnimator'],
 [t(['Palanca','Subir prioridad','Plano de puerta','Volver a Miguel'],['Lever','Raise priority','Door shot','Return to Miguel']),t('El plano de la puerta enseña el resultado de la acción. Al restaurar la prioridad de la cámara, el jugador recupera su punto de vista.','A cutaway shows what the lever changed. Restoring camera priority returns the view to the player.'),'AnnexLeverDoorReveal · CinemachineCamera'],
 [['IScentHint','HasScentHint','Highlighted','HUD'],t('Si el objeto aún ofrece una pista, Highlighted transmite la referencia y el tiempo durante el que debe destacarse.','If the object still offers a clue, Highlighted passes the reference and the duration of its highlight.'),'ScentHints.Highlight · ScentNearbyMarkersHUD'],
 [t(['Giro de pieza','Máscara de bits','Recorrido en anchura','Salida con corriente'],['Tile rotation','Bit mask','Breadth-first search','Powered output']),t('En el cuadro de generadores, cada giro modifica las conexiones de una pieza. La corriente solo cruza si las dos piezas comparten una conexión. El recorrido debe alcanzar la salida y conectar su borde derecho.','On the generator panel, rotating a tile changes its connections. Power only crosses a boundary if both tiles connect. The search must reach the output and find an open connection on its right edge.'),'AnnexGeneratorPowerPuzzle · IsSinkPowered']
 ][i]
 $('#pipeline').replaceChildren(...nodes.map((label,j)=>{const li=document.createElement('li');li.style.animationDelay=j*.23+'s';li.textContent=label;return li}))
 $('#flowText').textContent=desc;$('#flowCode').textContent=script
})


$('#openTour').onclick=()=>{
 deck.pause();film.pause();music.pause();forest.pause()
 show('<video id="feature" playsinline controls src="'+base+'tour.mp4"></video><span id="cue"></span>', 'The Last Walk Together')
 const feature=$('#feature')
 frame.requestFullscreen?.().catch(()=>{})
const subtitles=t(['La fuente','Tras la pelota','El banco','Giro de 180°','Abrir paso','El foso','La bestia','Miguel y Mateo'],['The fountain','Fetch','The bench','180° turn','Making way','The pit','The beast','Miguel and Mateo'])
const cueLabel=$("#cue")
function cue(){
 const i=Math.min(subtitles.length-1,Math.floor(feature.currentTime/4))
 cueLabel.textContent=String(i+1).padStart(2,'0')+'   /   '+subtitles[i]
}
 feature.ontimeupdate=cue;cue()
 feature.onended=()=>dialog.close()
 feature.play().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){deck.pause();$('#feature')?.pause();film.pause()}})

const preview=$('.filmCover video')
let previewVisible=false
function runPreview(){
 if(previewVisible&&!dialog.open&&animated&&!document.hidden&&!navigator.connection?.saveData){
  if(!preview.hasAttribute('src'))preview.src=base+'breakdown.mp4'
  preview.play().catch(()=>{})
 }else preview.pause()
}
new IntersectionObserver(([e])=>{previewVisible=e.isIntersecting;runPreview()},{threshold:.2}).observe(preview)
new MutationObserver(runPreview).observe(dialog,{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',runPreview)
motion.addEventListener('click',()=>{runPreview();document.body.classList.toggle('still',!animated)})
function startCut(profile=false,from=0){
 deck.pause();film.pause();preview.pause();music.pause();forest.pause()
 const name=profile?t('Para empresas','Recruiter view'):'Making of'
 show(`<div class="cinemaBody ${profile?'brief':''}"><div class="screen60">
 <video src="${base}making-${en?'en':'es'}.mp4" controls playsinline preload="auto" aria-label="${name}"></video>
 </div>
 <aside><div class="kicker">Camilo Robles · Unity 6</div><small></small><h3></h3><p></p><button class="link"></button>${creditsLinks}</aside></div>
 <div class="editTimeline">${chapters60.map(([time,,label],i)=>`<button title="${label}" aria-label="${label}" data-step="${i}">${num(i+1)}</button>`).join('')}<button id="switchView"></button></div>`,'The Last Walk Together  ·  Making of')
 const panel=$('.cinemaBody'),vid=$('.screen60 video'),buttons=$$('.editTimeline [data-step]'),swap=$('#switchView'),aside=$('.cinemaBody aside')
 const put=()=>{swap.textContent=panel.classList.contains('brief')?t('Solo vídeo','Film only'):t('Para empresas','Recruiter view')}
 put();swap.onclick=()=>{panel.classList.toggle('brief');put()}
 buttons.forEach((b,i)=>b.onclick=()=>{vid.currentTime=chapters60[i][0];vid.play().catch(()=>{})})
 let last=-1
 function sync(){
  const time=vid.currentTime,i=chapters60.findLastIndex(([sec])=>sec<=time)
  const [stamp,tool,caption,copy,target,label]=chapters60[i]
  if(i===last)return
  last=i
  buttons.forEach((b,k)=>b.setAttribute('aria-current',String(i===k)))
  aside.querySelector('small').textContent=num(i+1)+' / 07   ·   '+tool
  aside.querySelector('h3').textContent=caption
  aside.querySelector('p').textContent=copy
  const visit=aside.querySelector('button')
  visit.textContent=label+' ↗'
  visit.onclick=()=>{dialog.close();requestAnimationFrame(()=>{navigate(target)})}
  if(!reduced)aside.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:380})
 }
 vid.ontimeupdate=sync;vid.onseeked=sync
 vid.onended=()=>{if(panel.classList.contains("brief"))sync()}
 if(from)vid.currentTime=from
 sync();vid.play().catch(()=>{})
 frame.requestFullscreen?.().catch(()=>{})
}
$$('[data-short]').forEach(b=>b.onclick=()=>startCut(b.dataset.short==='profile'))
$$('[data-seek]').forEach(b=>b.onclick=()=>startCut(false,chapters60[Number(b.dataset.seek)][0]))
document.addEventListener('visibilitychange',()=>{if(document.hidden)$('.screen60 video')?.pause()})
let viewHour=0,viewSpot=0
function lightTick(){
 const hr=t(['Día','Atardecer','Noche'],['Day','Dusk','Night'])[viewHour]
 const spot=t(['Fuente','Sendero'],['Fountain','Path'])[viewSpot]
 $$('.hourStage img').forEach((img,i)=>{
  const path=base+'hour'+viewSpot+i+'.webp'
  if(img.getAttribute('src')!==path)img.src=path
  img.classList.toggle('showHour',i===viewHour)
  img.alt=i===viewHour?spot+' · '+hr:''
 })
 $('#hourName').textContent=spot+'   /   '+hr
 $('#hourCopy').textContent=t(['La sombra de cada árbol dibuja el camino hasta la fuente.','Las farolas empiezan a marcar el camino cuando baja el sol.','La luz cálida de las farolas recorta el sendero sobre la niebla azul.'],['Tree shadows trace the path to the fountain.','As the sun fades, streetlamps begin to mark the route.','Warm pools of lamplight mark the path through blue fog.'])[viewHour]
}
switchButtons('spot',i=>{viewSpot=i;lightTick()})
switchButtons('hour',i=>{viewHour=i;lightTick()})
const proofObserver=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return
 proofObserver.disconnect()
 const node=$('#propStage')
 async function loadProof(){
  try{node.replaceChildren();await (await import('./viewer.js?v=current24')).workshop(node,t,base)}
  catch(e){console.error(e);const b=document.createElement('button');b.textContent=t('El visor necesita WebGL · Reintentar','WebGL required · Retry');b.onclick=loadProof;node.replaceChildren(b)}
 }
 loadProof()
},{rootMargin:'320px'})
proofObserver.observe($('#propStage'))
if(!reduced){
 const dust=document.createElement('div')
 dust.className='air';dust.setAttribute('aria-hidden','true')
 $('#forest').after(dust)
 for(let i=1;i<=27;i++){
  const m=document.createElement('i');const n=i*17%6+4
  m.style.cssText='left:'+i*37%99+'%;top:'+i*23%91+'%;width:'+n+'px;height:'+n+'px;animation-duration:'+(9+i%9)+'s;animation-delay:-'+i*3%17+'s';dust.append(m)
 }
 const enter=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  enter.unobserve(e.target)
  if(animated)e.target.animate([{opacity:.46,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.15,.7,.25,1)'})
 }))
 $$('main section:not(#maps) h2, .milestones article, .filmCover, .record article').forEach(el=>enter.observe(el))
 const scrollDepth=()=>{if(scrollY<innerHeight*1.35)forest.style.transform=animated?'translateY('+Math.round(scrollY*.095)+'px) scale(1.015)':''}
 addEventListener('scroll',scrollDepth,{passive:true})
 motion.addEventListener('click',scrollDepth)
}

bt.mount()
