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
const nav=[['project',t('Proyecto','Project')],['gallery',t('Escenarios','Locations')],['maps',t('Mapas','Maps')],['model',t('Personajes','Characters')],['enemies',t('Enemigos','Enemies')],['training',t('Jugar','Play')],['systems',t('Sistemas','Systems')],['lab',t('Pruebas','Testing')]]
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
 'walk-reel':[t('Tráiler de juego','Gameplay trailer'),'duo','00:48'],
 'play':[t('En partida · Casa y estación','Gameplay · Home and station'),'sun','00:19'],
 'pet':[t('Cámara y animación · La caricia','Camera and animation · Petting Mateo'),'touch','00:07']
}
const movie=(id,label)=>`<button class="btn" data-film="${id}">${icon('play')}${label}<small>${films[id][2]}</small></button>`
const mark=(i,label)=>`<div class="eyebrow"><span>${num(i)}</span> / ${label}</div>`
const photo=(key,alt,cls='')=>`<img class="${cls}" loading="lazy" src="${base+key}.webp" alt="${alt}">`
const control=(id,label,svg)=>`<button class="round" id="${id}" aria-label="${label}">${icon(svg)}</button>`
const back=icon('arrow')
const route=(l)=>{let u=new URL(location.href);u.searchParams.set('lang',l);return u.pathname+u.search}
const studies=[
 ['study-block','pit',t('Estación','Station'),t('El foso de bombeo','The pumping pit'),t('En el bloque inicial ya se lee el anillo alrededor del agua. En el juego, la barandilla amarilla recorta ese recorrido entre vapor y tuberías.','The first blockout already defines a ring around the water. In the game, a yellow railing traces that same path through steam and pipes.')],
 ['study-seat','study-bench',t('Banco','Bench'),t('Sentarse juntos','Taking a seat'),t('En el laboratorio compruebo la altura del asiento y el giro de los dos personajes. En el parque, la cámara baja y deja a Mateo en primer plano.','The test scene isolates seat height and the way both characters turn. In the park, a lower camera brings Mateo into the foreground.')],
 ['study-duct','gap',t('Verja','Gate'),t('Una puerta para dos','A gate for two'),t('La prueba gris aísla la orden y la apertura. En el parque, la malla de la verja permite ver cómo Mateo alcanza el otro lado.','The greybox isolates the command and the opening mechanism. In the park, the fence mesh lets you follow Mateo to the other side.')],
 ['study-locker','hide',t('Taquilla','Locker'),t('Mirar por la rendija','Looking through the slit'),t('Las franjas del prototipo limitan el campo de visión. En el anexo, el metal, la oscuridad y el movimiento de la bestia convierten ese límite en una decisión.','The prototype uses slats to restrict the view. In the annex, metal, darkness and the movement of the beast turn that restriction into a decision.')]
]
const choices=(attr,names)=>`<div class="switches" role="group">${names.map((n,i)=>`<button data-${attr}="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div>`
const compare=`<section class="wrap study" id="process">
 <div class="kicker">${t('Desarrollo visual','Visual development')}</div>
 <div class="studyHead"><h2>${t('Del gris <i>al juego.</i>','From greybox <i>to game.</i>')}</h2>${choices('study',studies.map(s=>s[2]))}</div>
 <div class="compareGrid">
 <div id="wipe"><img alt="" loading="lazy"><img alt="" loading="lazy"><span>${t('Prototipo','Prototype')}</span><span>${t('En Unity','In Unity')}</span><i aria-hidden="true"></i>
 <input id="reveal" type="range" min="0" max="100" value="47" aria-label="${t('Comparar prototipo y acabado','Compare prototype and finished art')}"></div>
 <article aria-live="polite"><small id="studySource"></small><h3 id="studyTitle"></h3><p id="studyCopy"></p><small class="tip">${t('Arrastra la línea para comparar','Drag the divider to compare')}</small></article>
 </div></section>`
const training=`<section id="training" class="wrap study">
 <div class="kicker">${t('Demos jugables · Adaptaciones web','Playable demos · Web adaptations')}</div>
 <div class="studyHead"><h2>${t('Ponte a <i>prueba.</i>','Try it <i>yourself.</i>')}</h2>
 ${choices('trial',[t('Sigilo','Stealth'),t('El conducto','The duct')])}</div>
 <div id="testGrid">
 <div><div id="arena"><div id="gameHint" role="status">${t('Preparando la escena…','Preparing the scene…')}</div></div>
 <div class="gameBar"><div id="pad">${['←','↑','↓','→'].map((l,i)=>`<button data-step="${i}" aria-label="${t(['Izquierda','Arriba','Abajo','Derecha'],['Left','Up','Down','Right'])[i]}">${l}</button>`).join('')}</div>
 <button id="restart">${icon('turn')}${t('Reiniciar','Reset')}</button></div></div>
 <article><small id="testPhase"></small><h3 id="testTitle"></h3><p id="testCopy"></p>
 <div id="hearing"><div class="row"><small>${t('Sospecha','Suspicion')}</small><output id="suspicion">0%</output></div><div class="gauge"><i></i></div>
 ${choices('pace',[t('Agachado','Crouch'),t('Caminar','Walk'),t('Correr','Run')])}
 <div id="senses"></div></div>
 <button id="partner" class="btn"></button>
 <small class="tip">${t('Toca el suelo o usa las flechas · Espacio para la acción','Tap the floor or use arrow keys · Space for action')}</small></article></div>
 <details id="aiRules"><summary>${t('Cómo detectan a Miguel los enemigos','How the enemies detect Miguel')}</summary>
 <div class="senseNotes"><div><h3>${t('La bestia','The beast')}</h3>
 <p>${t('En el laberinto, su campo visual abarca 111°. Agacharse reduce el alcance de 11,6 a 7,9 m. A menos de 2,6 m, si hay visión directa, la detección es inmediata.','In the maze, the beast sees a 111° arc. Crouching cuts its range from 11.6 to 7.9 m. Within 2.6 m, clear sight triggers instant detection.')}</p>
 <p>${t('En Unity, el oído comprueba la longitud del camino alrededor de obstáculos. Tras perder de vista a Miguel, la bestia busca su última posición. La demo simplifica la navegación con una cuadrícula.','In Unity, hearing checks the length of the path around obstacles. On losing sight of Miguel, the beast searches his last known position. The demo uses a simplified grid for navigation.')}</p></div>
 <div><h3>${t('El zombi','The zombie')}</h3><p>${t('El zombi comprueba la distancia, el ángulo frontal y los obstáculos entre sus ojos y Miguel. En el anexo, una orden a Mateo desvía su atención y deja libre la espalda durante unos segundos.','The zombie checks distance, its forward angle and obstacles between its eyes and Miguel. In the annex, a command to Mateo draws its attention away, exposing its back for a few seconds.')}</p><a class="link" href="#enemies">${t('Ver sus animaciones','View animations')} ↑</a></div></div></details></section>`
const performanceBlock=`<section class="wrap study" id="performance">
 <div class="kicker">${t('Rendimiento · Entrada del tutorial','Performance · Tutorial entrance')}</div>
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
<a class="brand" href="https://kmirp99.netlify.app/#unity-projects" aria-label="Portfolio · Juan Camilo Robles">${back}<i>${icon('lamp')}</i>Camilo Robles</a>
<nav>${nav.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('')}</nav>
<div class="lang">${['es','en'].map(l=>`<a href="${route(l)}" lang="${l}" hreflang="${l}" ${document.documentElement.lang===l?'aria-current="true"':''}>${l.toUpperCase()}</a>`).join('<em>/</em>')}</div>
${control('menuButton',t('Menú','Menu'),'menu')}</div><div class="progress"></div></header>
<main>
<section class="hero" id="top">
<video id="forest" muted loop playsinline preload="none" poster="${base}forest.webp" aria-hidden="true"></video>
<div class="heroInner">
<h1><img src="${base}LastWalkTogether_Logo.png" alt="The Last Walk Together"></h1>
<p>${t('Una historia de supervivencia y compañía.','A story of survival and companionship.')}</p>
<img class="scrollwork" src="${base}Menu_Filigree.png" alt="">
<div class="options">
<button data-film="walk-reel">${t('Ver tráiler','Watch trailer')}</button>
<a href="#project">${t('El proyecto','The project')}</a>
<a href="#gallery">${t('Escenarios','Locations')}</a>
<a href="#model">${t('Personajes 3D','3D characters')}</a>
<a href="#circuit">${t('Jugar al puzle','Play the puzzle')}</a>
</div></div>
<div class="heroFoot"><span><kbd>↑</kbd> <kbd>↓</kbd> ${t('Navegar','Navigate')} &nbsp;&nbsp; <kbd>Enter</kbd> ${t('Seleccionar','Select')}</span>
<div class="controls"><button id="sound" aria-pressed="false"><i>♪</i> ${t('Sonido','Sound')}</button><button id="motion"></button></div></div>
</section>
<section class="wrap intro" id="project">
<div>${mark(1,t('El proyecto','The project'))}<h2>${t('El miedo a<br><i>separarse.</i>','The fear of<br><i>being apart.</i>')}</h2></div>
<div><p class="lead">${t('Quería que el jugador echara de menos a Mateo en cuanto dejara de verlo. Por eso el perro que te trae la pelota en el parque es también quien puede abrirte una puerta en la oscuridad.','I wanted players to miss Mateo the moment he slipped out of sight. That’s why the dog who brings you a ball in the park is also the one who can open a door for you in the dark.')}</p>
<p>${t('Tras el abandono de su padre, Miguel huye de casa con Mateo. El paseo por el barrio se convierte en una búsqueda de refugio entre zombis, alarmas y pasillos inundados.','After his father leaves him, Miguel flees home with Mateo. A walk through the neighbourhood turns into a search for shelter among zombies, alarms and flooded corridors.')}</p></div>
<dl>${[[t('Autor','Author'),'Juan Camilo Robles'],[t('Mi trabajo','My role'),t('Programación, arte 3D y diseño de niveles','Programming, 3D art and level design')],[t('Herramientas','Tools'),'Unity 6 · C# · URP · Blender'],[t('Plataforma','Platform'),t('PC · Teclado y mando','PC · Keyboard and gamepad')]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<div class="films">${['play','pet'].map(id=>`<button data-film="${id}">${photo(films[id][1],'')}<span>${icon('play')}${films[id][0]}<small>${films[id][2]}</small></span></button>`).join('')}</div>
</section>
<section id="gallery" class="wrap">
${mark(2,t('Diseño de niveles','Level design'))}<div class="row"><h2>${t('Del parque <i>al refugio.</i>','From park <i>to shelter.</i>')}</h2>
<div class="controls"><small id="count"></small>${control('prev',t('Anterior','Previous'),'arrow')}${control('next',t('Siguiente','Next'),'arrow')}</div></div>
<div class="landscape"><button id="enlarge" aria-label="${t('Ampliar captura','Enlarge still')}"><img id="scene" alt="" loading="lazy"><i>${icon('expand')}</i></button>
<article aria-live="polite"><small id="level"></small><h3 id="place"></h3><p id="caption"></p></article></div>
<div class="thumbs">${pics.map(([key,title],i)=>`<button data-index="${i}" aria-label="${title}">${photo(key,'')}<small>${num(i+1)}</small></button>`).join('')}</div>
</section>
${compare}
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
   <button class="castFilm" data-film="walk-reel" data-start="148">${icon('play')}<span></span></button>
  </div>
  <small id="modelHint" role="status">${t('Preparando personajes…','Loading characters…')}</small>
 </div>
</div></section>

<section id="enemies"><div class="wrap cast">
 <div class="castIntro">${mark(5,t('Enemigos','Enemies'))}<h2 id="foeName">${t('El <i>zombi.</i>','The <i>zombie.</i>')}</h2></div>
 <div class="castStage">
  <div class="castTabs" role="group" aria-label="${t('Elegir enemigo','Choose enemy')}" hidden>
    <button data-foe="infected" aria-pressed="true">${t('Zombi','Zombie')}</button>
    <button data-foe="beast" aria-pressed="false">${t('Bestia del anexo','Annex beast')}</button>
  </div>
  <div id="foeView">${photo('alarm',t('Interior del anexo','Inside the annex'))}</div>
  <div class="modelTools" hidden>
   <button id="foeWire" aria-pressed="false">${icon('cube')}${t('Esqueleto','Skeleton')}</button>
   ${control('foeReset',t('Centrar cámara','Reset camera'),'turn')}
  </div>
 </div>
 <div class="castBody">
  <p class="lead" id="foeAbout"></p>
  <a class="link tryAI" href="#training">${t('Probar el sigilo','Try stealth')} ↓</a><div class="foeMenu" hidden>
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
 </div>
</div></section>

${training}
<section id="systems" class="wrap">
${mark(6,t('Programación de juego','Gameplay programming'))}<h2>${t('Bajo la <i>superficie.</i>','Beneath the <i>surface.</i>')}</h2>
<div class="split tech"><div id="techImage"></div><div>${tech.map(([key,title,copy,script],i)=>`<details name="tech" ${i?'':'open'}><summary><small>${num(i+1)}</small>${title}</summary><p>${copy}</p><code>${script}</code></details>`).join('')}</div></div>
<div class="split puzzle" id="circuit"><article><div class="kicker">${icon('bolt')}${t('Demo interactiva','Interactive demo')}</div><h2>${t('Devuelve la <i>corriente.</i>','Restore <i>power.</i>')}</h2>
<p>${t('Gira cada pieza con un toque para conectar la entrada de la izquierda con la salida de la derecha. Solo se ilumina el cable que recibe corriente.','Tap a tile to turn it. Connect the input on the left to the output on the right. Only wires receiving power light up.')}</p>
<p>${t('Adaptación web del cuadro de generadores. Usa las mismas 20 piezas y giros iniciales de la escena. Cada conexión ocupa un bit. Un recorrido en anchura comprueba que las piezas vecinas se conecten en ambos sentidos.','A web adaptation of the generator panel using the scene’s 20 tiles and starting rotations. Each connection occupies one bit. A breadth-first search checks that adjacent wires connect in both directions.')}</p>
<button class="link" id="hint">${t('Dar una pista','Show a hint')} ${back}</button><p id="hintText" role="status"></p>
<details><summary>${t('Ver código del circuito','View circuit code')} · C#</summary>
<p>${t('Cada giro rota cuatro bits. Para que la corriente llegue a la salida, la última pieza debe recibir energía y tener una conexión hacia el este.','Each turn rotates four bits. To reach the output, the last tile must receive power and have an east-facing connection.')}</p>
<small>AnnexGeneratorPowerPuzzle.cs</small><pre tabindex="0"><code>private static int Turn(int mask, int quarterTurns)
{
    int k = quarterTurns &amp; 3;
    return ((mask &lt;&lt; k) | (mask &gt;&gt; (4 - k))) &amp; 15;
}</code></pre><pre tabindex="0"><code>private bool IsSinkPowered()
{
    int sink = sinkRow * columns + columns - 1;
    return powered[sink] &amp;&amp; (MaskAt(sink) &amp; E) != 0;
}</code></pre></details></article>
<div class="panel"><div class="row"><small>ANX &nbsp; / &nbsp; 05</small><small id="power" role="status"></small></div><div id="board"></div>
<div class="row"><small id="moves"></small><button class="link" id="reset">${icon('turn')}${t('Reiniciar','Reset')}</button></div></div></div>
</section>
<section id="lab"><div class="wrap split">
<article>${mark(7,t('Pruebas en Unity','Unity playtests'))}<h2>${t('Diez recorridos.<br><i>29 reintentos.</i>','Ten runs.<br><i>29 retries.</i>')}</h2><p>${t('En diez partidas automatizadas en Play Mode, el agente completó los diez objetivos del Refugio, desde explorar la estación hasta descansar con Mateo. En dos recorridos necesitó siete reintentos. La compuerta sigue en revisión.','Across ten automated Play Mode runs, the agent reached all ten shelter objectives, from exploring the station to resting with Mateo. Two runs needed seven retries each. The gate is still under review.')}</p>
<p>${t('Estas pruebas comprueban que se puede terminar el nivel. Para valorar el miedo o la dificultad hacen falta jugadores.','These tests check that the level can be completed. Judging fear or difficulty takes human players.')}</p><a class="link" href="#performance">${t('Ver rendimiento','View performance')} ↓</a></article>
<div class="chart"><div class="row"><small>${t('Duración de la partida','Run time')}</small><small>16 / 12 / 2026</small></div><div id="bars"></div><output id="result"></output></div></div>
</section>
${performanceBlock}
</main>
<footer><div class="wrap"><div class="kicker">Juan Camilo Robles</div><h2>${t('¿Hablamos?','Let’s talk.')}</h2><div class="actions"><a class="btn" href="https://kmirp99.netlify.app/#contacto">${t('Contacto','Contact')} ${back}</a><a href="https://kmirp99.netlify.app/#unity-projects" class="btn ghost">${t('Volver al portfolio','Back to portfolio')}</a></div>
<p>${t('Menú, capturas y vídeos de Unity con música y efectos del juego. Los textos de la interfaz del prototipo están en español.','Menu, stills and footage from Unity with in-game music and effects. The prototype’s in-game UI is in Spanish.')}</p></div></footer>`

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const header=$('header')
function progress(){
 const y=scrollY,full=document.documentElement.scrollHeight-innerHeight
 header.classList.toggle('solid',y>35)
 $('.progress').style.transform='scaleX('+y/Math.max(1,full)+')'
 const active=nav.filter(([id])=>$('#'+id).getBoundingClientRect().top<=innerHeight*.35).pop()
 $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active?.[0]))
}
addEventListener('scroll',progress,{passive:true});progress()
function menu(on){header.classList.toggle('open',on);$('#menuButton').setAttribute('aria-expanded',on);$('#menuButton').innerHTML=icon(on?'close':'menu')}
$('#menuButton').onclick=()=>menu(!header.classList.contains('open'))
$('nav').onclick=()=>menu(false)
$$('.lang a').forEach(a=>a.onclick=()=>{
 try{localStorage.setItem('lang',a.lang)}catch{}
 const current=nav.filter(([id])=>$('#'+id).getBoundingClientRect().top<=innerHeight*.4).pop()
 a.hash=current?current[0]:'top'
})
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
 if(e.key==='Escape')menu(false)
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
  [148,t('Pelota','Fetch')],
  [394,t('Banco','Bench')],
  [573,t('Caja','Crate')],
  [669,t('Huida','Escape')],
  [825,t('Anexo','Annex')]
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
// AnnexGeneratorPowerPuzzle, serialized values in Nivel_2_Refugio.
const masks=[6,10,14,12,5,10,12,7,6,12,3,3,10,9,3,10,9,11,5,9]
const start=[1,0,2,3,1,1,2,1,3,1,2,3,1,2,2,0,1,3,1,2]
let turns,moves,solved
const board=$('#board')
const rot=(mask,k)=>((mask<<(k%4))|(mask>>(4-k%4)))&15
const paths=['M12 12V0','M12 12H24','M12 12V24','M12 12H0']
const connections=m=>[1,2,4,8].flatMap((b,i)=>m&b?[t(['norte','este','sur','oeste'][i],['north','east','south','west'][i])]:[]).join(', ')
masks.forEach((mask,i)=>{
 let b=document.createElement('button')
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths.filter((_,k)=>mask&(1<<k)).join('')+'"/><circle cx="12" cy="12" r="2"/></svg>'
 b.onclick=()=>{if(!solved){turns[i]++;moves++;power()}}
 board.append(b)
})
const tiles=[...board.children]
function power(){
 const m=masks.map((x,i)=>rot(x,turns[i]))
 const lit=new Set(m[5]&8?[5]:[])
 for(const i of lit){
  for(const [delta,bit,opp] of [[-5,1,4],[1,2,8],[5,4,1],[-1,8,2]]){
   const j=i+delta
   if(Math.abs(j%5-i%5)>1)continue
   if((m[i]&bit)&&(m[j]&opp))lit.add(j)
  }
 }
 solved=lit.has(14)&&!!(m[14]&2)
 tiles.forEach((b,i)=>{
  b.className=lit.has(i)?'lit':''
  b.firstChild.style.transform='rotate('+turns[i]*90+'deg)'
  b.setAttribute('aria-label',t('Girar pieza ','Rotate tile ')+(i+1)+', '+connections(m[i])+(lit.has(i)?t(', con corriente',', powered'):''))
  b.setAttribute('aria-disabled',solved)
 })
 $('#moves').textContent=moves+t(' giros',' turns')
 $('.panel').classList.toggle('solved',solved)
 $('#power').textContent=solved?t('Corriente restaurada','Power restored'):t('Sin corriente','Offline')
 $('#hintText').textContent=solved?t('La puerta ya tiene corriente.','The door now has power.'):''
}
$('#reset').onclick=()=>{turns=start.slice();moves=0;power()}
$('#reset').click()
$('#hint').onclick=()=>{
 if(solved)return
 const i=[5,6,11,12,13,8,9,14].find(j=>rot(masks[j],turns[j])!==masks[j])
 if(i!=null){
 tiles.forEach((b,j)=>b.classList.toggle('hint',j===i))
 $('#hintText').textContent=t('Conecta los dos lados de la pieza marcada. ','Connect both sides of the marked tile. ')+connections(masks[i]).replace(', ', ' ↔ ')+'.'
 }
}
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
 buttons.forEach((b,i)=>b.onclick=()=>select(i));select(0)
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
 $$('#wipe img').forEach((img,j)=>{img.src=base+(j?after:before)+'.webp';img.alt=label+' · '+(j?t('Juego','Game'):t('Prototipo','Prototype'))})
 $('#studyTitle').textContent=title;$('#studyCopy').textContent=desc
 $('#studySource').textContent=i?t('Laboratorio gris / Escena final','Greybox lab / Final scene'):t('Planta inicial / Vista en juego','Early floor plan / Gameplay')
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
const gameObserver=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return
 gameObserver.disconnect()
 const init=()=>import('./viewer.js?v=studio1').then(m=>m.training(t)).catch(e=>{
  console.error(e);$('#gameHint').innerHTML='<button>'+t('Se necesita WebGL · Reintentar','WebGL required · Retry')+'</button>'
  $('#gameHint button').onclick=init
 })
 init()
},{rootMargin:'350px'})
gameObserver.observe($('#training'))


const roles={
 bench:[t('Cada banco tiene un punto de apoyo.','Every bench has a seat contact point.'),
 t('Miguel se gira y ajusta la altura de la cadera al asiento. Mateo se orienta hacia el mismo lado antes de sentarse a su lado.','Miguel turns and lowers his hips to the seat. Mateo turns to face the same way before settling beside him.'),
 t('Ver el banco en el parque','Watch the park scene'),394],
 pet:[t('La mano sigue la cabeza de Mateo.','Miguel’s hand follows Mateo’s head.'),
 t('Cuando Mateo está sentado, Miguel se arrodilla para acariciarlo. La cinemática inversa ajusta el brazo a la posición del perro durante el gesto.','Once Mateo sits down, Miguel kneels to pet him. Inverse kinematics adjusts Miguel’s arm to the dog’s position throughout the gesture.'),
 t('Ver la caricia en el juego','Watch the moment in the game'),1233],
 both:[t('Uno lanza la pelota. El otro decide cuándo recogerla.','One throws the ball. The other decides when to pick it up.'),
 t('En Unity, Mateo sigue la pelota mientras rebota y espera a que pierda velocidad para atraparla. Al volver, busca a Miguel aunque el jugador se haya movido.','In Unity, Mateo tracks the bouncing ball and waits for it to slow down before picking it up. On the way back, he follows Miguel even if the player has moved.'),
 t('Ver la jugada en el parque','Watch them play fetch'),148],
 miguel:[t('La fuerza del lanzamiento se ve en el brazo de Miguel.','You can read the power of the throw in Miguel’s arm.'),
 t('Al cargar el tiro, la mano retrocede con la pelota. Al soltarla, el objeto se separa de la mano y la física de Unity se encarga del vuelo y los rebotes.','As the player charges a throw, Miguel draws his hand back with the ball. Once he releases it, Unity physics takes over the flight and bounces.'),
 t('Ver el lanzamiento','Watch the throw'),148],
 mateo:[t('Mateo también encuentra caminos.','Mateo can find a way through.'),
 t('En el anexo, la orden de rastrear hace que Mateo se adelante. El rastro señala una pista pendiente y deja de aparecer cuando el jugador la resuelve.','In the annex, the tracking command sends Mateo ahead. His trail points to an unresolved clue and disappears once the player solves it.'),
 t('Ver a Mateo rastrear','Watch Mateo track a scent'),957]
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
 import('./viewer.js?v=studio1').then(m=>m.mount($('#viewer'),t,reduced,describeActor)).catch(()=>{
  $('#modelHint').textContent=t('El visor necesita WebGL. Puedes ver a los personajes en el tráiler.','The viewer needs WebGL. Watch the characters in the trailer instead.')
 })
},{rootMargin:'650px'})
lazy.observe($('#viewer'))

const foeObserver=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return
 foeObserver.disconnect()
 import('./viewer.js?v=studio1').then(m=>m.enemies($('#foeView'),t,reduced)).catch(()=>{
  $('#foeHint').textContent=t('No se pudo cargar el visor de enemigos. Comprueba WebGL y la conexión.','Cannot load the enemy viewer. Check WebGL and your connection.')
 })
},{rootMargin:'430px'})
foeObserver.observe($('#foeView'))

if(location.hash&&document.getElementById(location.hash.slice(1)))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1)).scrollIntoView({behavior:'instant'}))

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
 const ready=visible&&!dialog.open&&!document.hidden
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
 if(!visible||dialog.open||header.classList.contains('open')||e.ctrlKey||e.altKey||e.metaKey||!['ArrowDown','ArrowUp','Enter'].includes(e.key))return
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
