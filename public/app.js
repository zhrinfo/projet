const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog'), range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
let en=false, slide=0, list=false, pages=[], pos=0, zoom=1, current=0
const t=(a,b)=>en?b:a, label=i=>'ABCD'[i], src=n=>sourceFiles[n]||fallback(n),fallback=n=>String(n).startsWith('archive')?'img/'+n+'.jpg':typeof n==='number'?'img/'+n+'.png':'img/casablanca-'+n+'.webp'
const titles=()=>[t('Le droit à la ville au cœur de la vitrine','The right to the city at the heart of the showcase'),t('Hôpital provincial d’Azrou','Azrou Provincial Hospital'),t('Aéroport de Fès–Saïss','Fez–Saïss Airport'),t('Centre médical multidisciplinaire','Multidisciplinary Medical Centre')]
const short=()=>[t('Couture métropolitaine','Metropolitan connections'),...titles().slice(1)]
const types=()=>[t('Casablanca · Projet de fin d’études · 2026','Casablanca · Graduation project · 2026'),t('Toumliline · Santé rurale · 2024','Toumliline · Rural healthcare · 2024'),t('Fès · Extension aéroportuaire','Fez · Airport extension'),t('Santé · Architecture intérieure','Healthcare · Interior architecture')]
const texts=()=>[
t('Je me souviens d’un tunnel. La lumière s’effaçait et, sans quitter Casablanca, j’avais soudain l’impression de changer de ville.','I remember a tunnel. As the light faded, I suddenly felt I had entered another city without ever leaving Casablanca.'),
t('À Toumliline, « pierres blanches », j’ai commencé par dessiner des volumes rectangulaires et modulaires. Comment accueillir les transformations futures de l’hôpital tout en suivant la pente du terrain ?','In Toumliline, meaning “white stones”, I started with rectangular, modular volumes. How could the hospital adapt over time while following the slope of the land?'),
t('Entre Oulad Tayeb et Aïn Bida, j’ai dessiné une extension de l’aéroport où la courbe de la toiture accompagne le mouvement des voyageurs.','Between Oulad Tayeb and Aïn Bida, I designed an airport extension whose sweeping roof follows the movement of travellers.'),
t('Trois bureaux réunis sur un même étage accueillent désormais un centre de rééducation et de réadaptation. Ici, l’attention portée au soin commence dès l’entrée. J’ai séparé les parcours des patients et du personnel pour que chacun puisse se repérer et garder son intimité.','Three offices on one floor have been converted into a rehabilitation centre. Here, care begins at the entrance. I separated patient and staff routes to make the building easy to navigate while preserving privacy.')][current]
const notes=()=>[
t('Entre Hay Hassani, le CIL et Casa Anfa, la passerelle transforme la traversée en promenade. Au Triangle des Rencontres, des parcours circulaires relient les placettes et les lieux de création. On peut rejoindre le tramway, faire un détour ou simplement rester.','Between Hay Hassani, CIL and Casa Anfa, a footbridge turns a crossing into a promenade. At the Triangle des Rencontres, circular paths connect small squares and cultural venues. People can walk to the tram, take a detour or simply stay.'),
t('Les contours se sont assouplis au contact du paysage. Le plateau médico-technique et les urgences occupent le niveau de l’accueil. La coupe montre comment la pente permet de répartir les services de soins et les fonctions d’appui sur plusieurs niveaux.','The contours softened in response to the landscape. Emergency and medical facilities share the entrance level. The section shows how the slope accommodates wards and support services across several levels.'),
t('Le terminal existant accueille les vols intérieurs. L’extension regroupe les vols internationaux sous une grande couverture qui guide les voyageurs par la lumière. Le dessin des façades reprend un motif géométrique, tandis que la toiture végétalisée de la station multimodale prolonge le paysage jusqu’au terminal.','The existing terminal serves domestic flights. In the international extension, daylight guides passengers beneath the canopy. A geometric motif runs across the façades, while the green roof of the transport interchange extends the landscape towards the terminal.'),
t('À droite, l’accueil dessert les consultations, les prélèvements, la kinésithérapie et la radiologie. À gauche, un accès indépendant mène aux bureaux, aux archives et aux espaces de repos du personnel.','To the right, reception leads to consulting rooms, sample collection, physiotherapy and radiology. To the left, a separate entrance serves staff offices, archives and break rooms.')][current]
const hd=['axonometrie','model','footbridge','massing','masterplan','section','facades']
const hdnames=()=>[t('Axonométrie','Axonometric view'),t('Hay Hassani · Maquette','Hay Hassani · Model'),t('Passerelle','Footbridge'),t('Implantation','Site layout'),t('Plan masse','Master plan'),t('Coupes','Sections'),t('Façades','Elevations')]
const archives=[[],[],[],[]]
const archNames=()=>[t('Sous-sols','Lower floors'),t('Rez-de-chaussée','Ground floor'),t('Étages · 1er et 2e','First and second floors'),t('Coupes','Sections'),t('Façades','Elevations'),t('Plan masse','Site plan'),t('Plans du terminal','Terminal plans'),t('Façades','Elevations')]
const picture=(n,alt='',lazy=true)=>'<img width="'+metrics[src(n)][0]+'" height="'+metrics[src(n)][1]+'" '+(lazy?'loading="lazy"':'')+' src="'+src(n)+'" alt="'+(alt||desc(n))+'">'
const link=(url,name,arrow='<span class="diagonal">↑</span>')=>`<a class="line" href="${url}">${name}<span class="arr">${arrow}</span></a>`
const chapters=[
 [
  ['Le territoire','The city',[[27],['soir']]],
  ['La passerelle','The footbridge',[[10],[36],['terrasse']]],
  ['Le pôle culturel','The cultural centre',[['allee'],[34],['hall','etage'],['galerie','atrium']]],
  ['Le théâtre','The theatre',[['salle'],['entree']]]

 ],
 [['Hôpital provincial','Provincial hospital',[[38],[43],[47],[48]]]],
 [['Le terminal','The terminal',[[50],['depose'],[55]]]],
 [['Les espaces de soin','Care spaces',[[56],['salon',59],[60],[61,62]]]]
]
const views=chapters.map(groups=>groups.flatMap(g=>g[2].flat()))

const groups=[
 [['01 · Hay Hassani','01 · Hay Hassani',['hay','quartier','jardin','rue','trame','parc','model']],
 ['02 · La passerelle','02 · The footbridge',['route','footbridge','liaison','croisement','toit','vue']],
 ['03 · Le Triangle des Rencontres','03 · Triangle des Rencontres',['sol','pont']],
 ['04 · L’équipement','04 · The building',['pole0','pole1','pole2','axo0','axo1','axo2','axo3','sections','elev']],['Le théâtre · Détails','The theatre · Details',['escalier','foyer']]],
 [['Concept et implantation','Concept and site',['toiture','siteplan','ext']],
 ['Circulations et organigrammes','Circulation and functions',['org','int1','int2']],
 ['Plans par niveau','Floor plans',['az0','az1','az2','az3','az4']],
 ['Coupes et façades','Sections and elevations',['coupea','coupeb','avant','arriere','gauche','droite']],['Vue extérieure','Exterior view',['hopital']]],
 [['Implantation et concept','Site and concept',[52,'motif']],['Plans du terminal','Terminal plans',['term0','term1']],['Profil et façades','Profile and elevations',['profil',54]]],
 [['Aménagement intérieur','Interior layout',['existant',58]]]
]
const drawings=groups.map(g=>g.flatMap(v=>v[2]))
function studies(i){
 const strategy=i===0?'<h3>'+t('Une stratégie progressive à quatre échelles','A strategy across four scales')+'</h3><ol class="steps">'+[
 ['Hay Hassani','Hay Hassani','Réactiver les rues et les placettes du quartier.','Bring neighbourhood streets and squares back to life.'],
 ['La passerelle','The footbridge','Longer le tramway pour relier les quartiers à pied et à vélo.','Link neighbourhoods on foot and by bike along the tram line.'],
 ['Le triangle','The triangle','Faire converger les parcours autour de jardins et de places circulaires.','Bring paths together around gardens and circular squares.'],
 ['L’équipement','The building','Ouvrir les ateliers, la médiathèque et le théâtre sur les espaces publics.','Open the workshops, library and theatre onto public spaces.']
 ].map((a,j)=>'<li><a href="#A/scale-'+j+'"><small>0'+(j+1)+'</small><strong>'+a[+en]+'</strong>'+a[2+Number(en)]+'</a></li>').join('')+'</ol>':''
 return strategy+(i===1?hospitalBoard():'')+groups[i].map((g,j)=>'<div class="study" id="scale-'+j+'"><h3>'+g[+en]+'</h3>'+plates(g[2],j)+'</div>').join('')
}
function photoGallery(i){
 return '<div class="photos">'+chapters[i].map(([fr,english,rows],j)=>`<section id="serie-${j}" class="series"><div class="row"><h2>${t(fr,english)}</h2><span class="micro">${String(j+1).padStart(2,'0')} / ${String(chapters[i].length).padStart(2,'0')}</span></div>${[rows.flat()].map(row=>`<div class="spread">${row.map(n=>`<button class="shot reveal" onclick="openBook('${n}')"><div class="ambience">${picture(n,desc(n))}</div><span>${desc(n)} <b>＋</b></span></button>`).join('')}</div>`).join('')}</section>`).join('')+'</div>'
}
const names={10:['Promenade','Promenade'],27:['Vue aérienne','Aerial view'],34:['Patio','Courtyard'],36:['Passerelle','Footbridge'],38:['Entrée','Entrance'],43:['Urgences','Emergency'],47:['Coupe habitée','Section perspective'],48:['Auvent','Canopy'],44:['Niveaux bas','Lower floors'],45:['Rez-de-chaussée','Ground floor'],46:['Étages','Upper floors'],49:['Coupes et façades','Sections and elevations'],50:['Terminal','Terminal'],55:['Parvis','Forecourt'],52:['Plan masse','Site plan'],53:['Plans','Plans'],54:['Façades','Elevations'],56:['Accueil','Reception'],58:['Plan','Floor plan'],59:['Attente','Waiting room'],60:['Consultation','Consultation room'],61:['Bureau','Office'],62:['Sanitaires','Washroom'],hero:['Promenade','Promenade'],cityscape:['Casablanca','Casablanca'],courtyard:['Cour intérieure','Courtyard'],theatre:['Théâtre','Theatre'],promenade:['Parcours','Pathways']}
Object.assign(names,{
 salle:['Salle de spectacle','Auditorium'],escalier:['Escalier du foyer','Foyer stairs'],entree:['Accès à la salle','Auditorium entrance'],loge:['Loge des artistes','Dressing room'],ensemble:['Théâtre · vues intérieures','Theatre · interior views'],vue:['Au fil de la passerelle','Along the footbridge'],soir:['Casablanca au crépuscule','Casablanca at dusk'],terrasse:['Belvédère','Lookout'],quartier:['Hay Hassani','Hay Hassani'],jardin:['Jardin de quartier','Neighbourhood garden'],rue:['Espace public','Public space'],trame:['Traversées','Crossings'],parc:['Cheminements','Paths'],toit:['Passerelle · vue de dessus','Footbridge · overhead view'],croisement:['Le carrefour','The junction'],jeux:['Aire de jeux','Play area'],arbres:['Promenade arborée','Tree-lined path'],
 hall:['Hall','Lobby'],galerie:['Galerie','Gallery'],atrium:['Atrium','Atrium'],etage:['Coursive','Upper walkway'],hopital:['Vue extérieure','Exterior'],toiture:['Plan masse','Master plan'],piste:['Vue aérienne','Aerial view'],depose:['Accès au terminal','Terminal approach'],salon:['Salon d’attente','Waiting area'],
 47:['Vue en coupe','Section view'],48:['Façade et auvent','Façade and canopy'],53:['Plan du terminal','Terminal plan'],55:['Vue depuis les pistes','Airside view'],58:['Plan aménagé','Furnished plan'],existant:['Plan de référence','Reference plan'],station:['Station multimodale','Transport interchange'],profil:['Profil du terminal','Terminal profile'],coupea:['Coupe 01','Section 01'],coupeb:['Coupe 02','Section 02'],avant:['Élévation 01','Elevation 01'],arriere:['Élévation 02','Elevation 02'],gauche:['Élévation 03','Elevation 03'],droite:['Élévation 04','Elevation 04'],rdc:['Rez-de-chaussée','Ground floor'],niveau:['Niveau bas','Lower level'],sejour:['Unités de séjour','Inpatient units'],zone:['Hay Hassani · plan masse','Hay Hassani · site plan'],liaison:['Passerelle · implantation','Footbridge · layout']
})
Object.assign(names,labelsV4)
const desc=n=>archives.flat().includes(n)?archNames()[archives.flat().indexOf(n)]:names[n]?names[n][+en]:hdnames()[hd.indexOf(n)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const reel=[27,38,50,56,34,48,55,60]
let lastRoute='';const routeOf=()=>location.hash.slice(1).split('/')[0]||'home'
let target=0,angle=0,raf,swipe=null,paused=false,autoAt=0
function home(){return `<div class="intro3"><div class="identity"><h1>${t("Habiter le <em>mouvement</em>","Inhabiting <em>motion</em>")}</h1></div>
<div class="orbit">${reel.map((n,i)=>`<a href="#${label(i%4)}" draggable="false" aria-label="${short()[i%4]}">${i<4?film(i,n):picture(n,short()[i%4],false)}</a>`).join('')}</div>
<div class="chooser"><button onclick="advance(-1)" aria-label="${t('Précédent','Previous')}">←</button><a id="chosen"></a><button onclick="advance(1)" aria-label="${t('Suivant','Next')}">→</button></div>
<div class="edge micro"><button id="pause" onclick="toggleMotion()"></button><button onclick="document.querySelector('.statement').scrollIntoView({behavior:reduce.matches?'auto':'smooth'})">${t('Défiler','Scroll')} ↓</button></div></div>
<div class="statement"><div class="prose"><div class="micro">01 / ${t('Démarche','Approach')}</div><h2>${t('Du quartier|à la salle d’attente.','From the neighbourhood|to the waiting room.').split('|').map((a,i)=>`<span class="verse">${i?'<em>'+a+'</em>':a}</span>`).join('')}</h2><p>${t('Je suis Bassma Chaabi, architecte à Casablanca. Quand je dessine un lieu, je commence par imaginer le trajet de celle ou celui qui le découvre. Où ralentir, comment trouver son chemin, à quel moment s’arrêter ?','I’m Bassma Chaabi, an architect in Casablanca. I start by imagining the route of someone discovering a place. Where will they slow down, find their way or stop?')}</p>${link('#bio',t('Mon parcours','My background'))}</div></div>${volumes()}${gallery()}`}
function toggleMotion(change=true){
 if(change){paused=!paused;mediaRefresh()}
 document.getElementById('pause').toggleAttribute('data-stop',paused)
 $('#pause').textContent=paused||reduce.matches?'▷ '+t('Lecture','Play'):'Ⅱ Pause'
 if(reduce.matches)$('#pause').hidden=true
}
function advance(d){target=Math.round(target)+d;autoAt=performance.now()+6500}
function orbit(){
 const track=$('.orbit'),cards=[...track.children],chosen=$('#chosen'),verses=[...document.querySelectorAll('.verse')],prose=$('.prose')
 let prev=-1,last=0,block=false; const born=performance.now()
 autoAt=performance.now()+(root.classList.contains("openingNow")?5900:2900);toggleMotion(false)
 track.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 swipe={x:e.clientX,y:e.clientY,start:angle};block=false;target=angle
 }
 track.onpointermove=e=>{if(e.pointerType==='mouse')last=performance.now();
 if(!swipe)return
 let x=e.clientX-swipe.x
 if(Math.abs(x)>6){block=true;track.setPointerCapture(e.pointerId);angle=target=swipe.start-x/cards[0].offsetWidth}
 }
 track.onpointerup=track.onpointercancel=e=>{
 if(!swipe)return
 const delta=target-swipe.start
 target=Math.round(swipe.start)+(Math.abs(delta)>.18?Math.sign(delta)*Math.max(1,Math.round(Math.abs(delta))):0)
 swipe=null;advance(0)
 }
 track.onclick=e=>{if(block&&e.detail){e.preventDefault();block=false}}
 track.onwheel=e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();if(performance.now()-last>360){advance(Math.sign(e.deltaX));last=performance.now()}}}
 function tick(now){
 const vh=innerHeight,ratio=reduce.matches?0:Math.min(1,scrollY/vh)
 if(!reduce.matches&&!paused&&!swipe&&now>autoAt&&!document.hidden&&ratio<.4&&!track.matches(':focus-within')&&!(matchMedia('(hover:hover)').matches&&track.querySelector('a:hover')&&last>0)){target+=.00015*Math.min(40,now-(track.lastTick||now));}
 track.lastTick=now;angle=reduce.matches?target:angle+(target-angle)*.067
 let active=((Math.round(angle+(paused||swipe?0:ratio*1.65))%8)+8)%8
 if(prev!==active){prev=active;chosen.innerHTML='<span class="micro">'+label(active%4)+' / 04</span>'+short()[active%4]+' <span class="diagonal">↑</span>';chosen.href='#'+label(active%4)}
 const w=cards[0].offsetWidth
 if(scrollY<vh*1.4)cards.forEach((c,i)=>{
 const phase=root.classList.contains("showing")?Math.max(0,1-(now-(window.riseTime||now))/1920):0; const delta=i-angle+phase*phase*2.6-(paused||swipe?0:ratio*1.65),a=delta*Math.PI/4+Math.PI*.5
 const depth=Math.cos(a-.94),small=innerWidth<730
 const rx=Math.min(innerWidth*.364,vh*(small?.55:.65)),ry=Math.min(vh*(small?.285:.29),innerWidth*(small?.6:.32))
 const radius=1-phase*.55+.065*Math.sin(a*2+angle*.72),x=rx*radius*Math.cos(a), y=ry*radius*Math.sin(a)+(Math.sin(a*2)*.09*ry)+(ratio*vh*.19*(i%2?1:-1))
 const size=(small?.78:.83)+depth*.19
 c.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,'+(depth*65)+'px) rotateY('+(-Math.cos(a)*24)+'deg) rotateX('+(-Math.sin(a)*7)+'deg) rotateZ('+(Math.cos(a)*5)+'deg) scale('+size+')'
 c.style.zIndex=100+Math.round(depth*40);c.style.opacity=.84+depth*.16;c.tabIndex=0
 })
 if(!reduce.matches){let r=prose.getBoundingClientRect().top/vh;verses.forEach((v,i)=>{let p=Math.max(0,Math.min(1,(r-.34+i*.12)*2));v.style.opacity=1-p*.87;v.style.transform='translateX('+(p*(i?12:-12))+'vw)'})}
 raf=requestAnimationFrame(tick)
 }
 tick(performance.now())
}
function gallery(){
 return `<section class="catalog"><div class="row"><h2>${t('Projets','Selected')} <em>${t('choisis','work')}</em></h2><div class="tabs"><button onclick="layout(false)">${t('Galerie','Gallery')}</button><button onclick="layout(true)">${t('Liste','List')}</button></div></div><div class="decks">${short().map((name,i)=>`<a class="deck reveal" href="#${label(i)}" style="--r:${[-4,3,-2,4][i]}deg"><span class="num">${label(i)} <span class="diagonal">↑</span></span>${picture([27,38,50,56][i],name)}<span class="chapter">${verb(i)}</span><h3>${name}</h3><small>${types()[i]}</small></a>`).join('')}</div></section>
<section class="wall"><h2>${t('Fragments','Fragments')}</h2><div class="ribbons">${[[10,43,59,55],[34,48,61,'salle']].map(row=>'<div class="ribbon" tabindex="0">'+row.map(n=>`<a class="reveal" href="#${label(views.findIndex(a=>a.includes(n)))}">${picture(n)}<span>${desc(n)} ↗</span></a>`).join('')+'</div>').join('')}</div></section>
<section class="hello"><a href="#contact">${t('Parlons','Let’s talk')} <em>architecture</em> <span class="diagonal">↑</span></a></section>`
}
function layout(b){list=b;$('.decks').classList.toggle('rows',b);document.querySelectorAll('.tabs button').forEach((v,i)=>v.classList.toggle('on',i===+b))}
function plates(arr,group=-1){return '<div class="grid">'+arr.map(n=>`<button class="plate reveal" data-art="${n}" onclick="openBook('${n}',${group})"><span class="frame">${picture(n,short()[current]+' — '+desc(n))}</span><div class="micro">${desc(n)}</div>${legend(n)}</button>`).join('')+'</div>'}
function project(){
 let i=current,next=(i+1)%4
 return `<div class="filmstrip"><button class="opening" aria-label="${t('Agrandir l’image','Enlarge the image')}" onclick="viewFrame()">${film(i,views[i][0],true)}</button><div class="filmnote"><span>${desc(views[i][0])}</span><button onclick="viewFrame()">${t("Agrandir","Enlarge")} ＋</button><button onclick="movieToggle(this)">${reduce.matches?t("Lecture","Play"):"Pause"}</button></div></div>
 <div class="projectHead"><a class="micro" href="#projects">← ${t('Projets','Work')} / ${label(i)}</a><p class="verb">${verb(i)}</p><h1>${titles()[i]}</h1><p class="micro">${types()[i]}</p><div class="jumps">${chapters[i].map((g,j)=>`<button onclick="document.getElementById('serie-${j}').scrollIntoView({behavior:reduce.matches?'auto':'smooth'})">${g[+en]} ↓</button>`).join('')}<button onclick="document.getElementById('studies').scrollIntoView()">${t('Études et dessins','Studies and drawings')} ↓</button></div></div>
 <section class="columns story"><h2 class="reveal"><em>${[t('Vers une Casablanca inclusive','Towards an inclusive Casablanca'),t('Les pierres blanches','White stones'),t('Entre terre et ciel','Between land and sky'),t('Quand l’espace accompagne le soin','Space in support of care')][i]}</em></h2><div class="body reveal"><p>${texts()}</p><p>${notes()}</p></div></section>
 ${photoGallery(i)}
 <section class="docs" id="studies"><h2>${t('Études et dessins','Studies and drawings')}</h2>${studies(i)}${archives[i].length?'<details><summary>'+t('Archives · dessins haute définition','Archive · high-resolution drawings')+'</summary><p>'+t('Édition antérieure du portfolio','Earlier portfolio edition')+'</p>'+plates(archives[i])+'</details>':''}</section><section class="dark"><p class="bridge">${bridge(i)}</p><p class="micro">${verb(next)}</p><br><h2><a href="#${label(next)}">${short()[next]} <span class="diagonal">↑</span></a></h2></section>`
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}),{rootMargin:'90px'})
function render(){
 if(modal.open)modal.close()
 const route=lastRoute=routeOf()
 current=['A','B','C','D'].indexOf(route)
 document.documentElement.lang=en?'en':'fr'
 const routes={home:t('Accueil','Home'),projects:t('Projets','Work'),bim:t('BIM & IA','BIM & AI'),bio:t('À propos','About'),contact:'Contact'}
 document.title=route==='home'?t('Bassma Chaabi — Architecte, BIM & IA','Bassma Chaabi — Architect, BIM & AI'):(routes[route]||titles()[current]||'Portfolio')+' — Bassma Chaabi'
 $('header').innerHTML=`<a class="brand" href="#home" aria-label="Bassma Chaabi"><img src="signature.svg" alt=""></a><nav>${Object.entries(routes).map(([id,name])=>`<a href="#${id}" class="${id===route||current>=0&&id==='projects'?'on':''}">${name}</a>`).join('')}</nav><div class="langs"><button class="${en?'':'on'}" onclick="language(false)">FR</button> / <button class="${en?'on':''}" onclick="language(true)">EN</button></div>`
 main.innerHTML=current>=0?project():({projects:gallery,bim,bio,contact,home}[route]||home)()
 main.classList.remove("stillMode");mediaRefresh();mountMotion();requestAnimationFrame(drift);cancelAnimationFrame(raf);swipe=null;if($(".orbit"))orbit();if($(".decks"))layout(list);if($(".stepper"))goStep(1);mountContact()
 $('footer').innerHTML=siteFooter()
 observer.disconnect();document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)main.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:360})
 if(/^#A\/scale-[0-3]$/.test(location.hash)){requestAnimationFrame(()=>document.getElementById(location.hash.slice(3))?.scrollIntoView());return}
 scrollTo(0,0);if(location.hash==="#A/theatre"){const go=()=>{if(location.hash==="#A/theatre")$("#serie-3")?.scrollIntoView()};requestAnimationFrame(go);setTimeout(go,750)}
}
function language(value){let y=scrollY;en=value;render();scrollTo(0,y)}
function openBook(n,group=-1){
 const key=isNaN(+n)?n:+n;pages=group>=0?(current===1?drawings[1]:groups[current][group][2]):[views[current],drawings[current],archives[current]].find(a=>a.includes(key));pos=pages.indexOf(key)
 $('.controls').innerHTML=`<button aria-label="${t('Précédente','Previous')}" onclick="move(-1)">←︎</button><button aria-label="Zoom −" onclick="scaleBy(-.5)">−</button><button id="fit" onclick="scaleBy(1-zoom)"></button><button aria-label="Zoom +" onclick="scaleBy(.5)">+</button><button aria-label="${t('Suivante','Next')}" onclick="move(1)">→︎</button>`
 $('.controls').insertAdjacentHTML('afterbegin','<button id="index" onclick="showIndex()">Index</button>');modal.showModal();mediaRefresh();move(0)
}
function move(d){
 $('.stage').classList.remove('overview')
 $('#index').textContent='Index'
 pos=(pos+d+pages.length)%pages.length
 const n=pages[pos]
 $('.bar').innerHTML=`<span class="micro">${pages.length===63?'Portfolio':archives.flat().includes(n)?'Archives':short()[current]||t('BIM & IA','BIM & AI')} / ${desc(n)} · ${pos+1} / ${pages.length}</span><button aria-label="${t('Fermer','Close')}" onclick="modal.close()">✕</button>`
 $('.stage').innerHTML=picture(n,desc(n),false);$('.bar span').insertAdjacentHTML('beforeend',legend(n));zoom=1;scaleBy(0)
}
modal.addEventListener('close',mediaRefresh);const stage=$('.stage')
function showIndex(){
 if(stage.classList.contains('overview'))return move(0);document.querySelector('#orig')?.remove()
 stage.className='stage overview'
 $('#index').textContent=t('Retour','Back')
 stage.innerHTML='<div>'+pages.map((n,i)=>`<button class="${i===pos?'active':''}" onclick="pos=${i};move(0)">${picture(n)}${desc(n)}</button>`).join('')+'</div>'
 stage.querySelector('.active').scrollIntoView({block:'center'})
}
function scaleBy(d,x,y){
 if(stage.classList.contains('overview'))move(0)
 const r=stage.getBoundingClientRect(),cx=x==null?r.width/2:x-r.left,cy=y==null?r.height/2:y-r.top
 const fx=(stage.scrollLeft+cx)/stage.scrollWidth,fy=(stage.scrollTop+cy)/stage.scrollHeight
 zoom=Math.min(5,Math.max(1,zoom+d))
 stage.style.setProperty('--z',100*zoom+'%')
 stage.classList.toggle('zoom',zoom>1)
 $('#fit').textContent=Math.round(zoom*100)+'%'
 stage.scrollLeft=fx*stage.scrollWidth-cx;stage.scrollTop=fy*stage.scrollHeight-cy
}
let drag=null
stage.onpointerdown=e=>{
 if(stage.classList.contains('overview')||!e.isPrimary)return
 drag={x:e.clientX,y:e.clientY,l:stage.scrollLeft,t:stage.scrollTop}
 stage.setPointerCapture(e.pointerId)
}
stage.onpointermove=e=>{
 if(!drag||zoom===1||!e.isPrimary)return
 stage.scrollLeft=drag.l+drag.x-e.clientX;stage.scrollTop=drag.t+drag.y-e.clientY
}
stage.onpointercancel=()=>drag=null
stage.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null
 if(Math.hypot(dx,dy)<7)scaleBy(zoom===1?1:1-zoom,e.clientX,e.clientY)
 else if(zoom===1&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy))move(dx>0?-1:1)
}
stage.onwheel=e=>{
 if(stage.classList.contains('overview')||e.ctrlKey)return
 e.preventDefault()
 scaleBy(e.deltaY>0?-.25:.25,e.clientX,e.clientY)
}
addEventListener('keydown',e=>{let d={ArrowLeft:-1,ArrowRight:1}[e.key];if(modal.open){if(d)move(d);if(e.key==='+'||e.key==='=')scaleBy(.5);if(e.key==='-')scaleBy(-.5)}else if(d&&$(".orbit"))advance(d)})
addEventListener("scroll",()=>{let pic=$(".splash img");if(pic&&!reduce.matches)pic.style.transform="translateY("+Math.min(scrollY*.22,240)+"px)"},{passive:true})
function drift(){
 const wall=$('.ribbons')
 if(!wall)return
 const r=wall.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)))
 Array.from(wall.children).forEach((row,i)=>{
 if(reduce.matches||paused||row.matches(':focus-within'))return
 row.scrollLeft=(row.scrollWidth-row.clientWidth)*(i?1-p:p)
 })
}
addEventListener('scroll',drift,{passive:true})
addEventListener('resize',drift)
let moving=[], motionFrame=0
function mountMotion(){
 moving=[...main.querySelectorAll('.shot,.series h2,.story h2,.docs>h2,.deck,.opening,.portrait')]
 queueMotion()
}
function queueMotion(){
 if(motionFrame)return
 motionFrame=requestAnimationFrame(()=>{
  motionFrame=0
  const h=innerHeight
  const positions=moving.map(el=>el.getBoundingClientRect().top)
  moving.forEach((el,i)=>{
   const y=positions[i]
   if(y < -2*h || y > h+160)return
   const enter=Math.min(1,Math.max(0,(y/h-.55)/.49))
   const pan=Math.min(1,Math.max(-1,(y/h-.3)*1.45))
   el.style.setProperty('--enter',enter.toFixed(3))
   el.style.setProperty('--pan',pan.toFixed(3))
  })
 })
}
addEventListener('scroll',queueMotion,{passive:true})
addEventListener('resize',queueMotion)
addEventListener('hashchange',()=>{if(routeOf()!==lastRoute||current>=0)render()});render()
