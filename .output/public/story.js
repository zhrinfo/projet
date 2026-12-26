function verb(i){return t('Chapitre ','Chapter ')+['I','II','III','IV'][i]+' · '+t(['Relier','Accueillir','Guider','Apaiser'][i],['Connect','Welcome','Guide','Soothe'][i])}
function bridge(i){return t([
'À Casablanca, j’ai suivi les pas d’un passant. À Azrou, j’imagine ceux d’une famille qui cherche les urgences.',
'À l’hôpital, il faut comprendre dès l’entrée où aller. À Fès, j’ai confié ce rôle à la lumière qui traverse le terminal.',
'Après la foule du terminal, je change d’échelle. Comment laisser à chacun un peu d’intimité dans une salle d’attente ?',
'Je reviens au tunnel de Casablanca, là où je me suis demandé pour la première fois ce qui sépare deux quartiers.'][i],[
'In Casablanca I followed a pedestrian. In Azrou I picture a family looking for emergency care.',
'In hospital, the way ahead must be clear on arrival. In Fez, daylight leads the way across the terminal.',
'From a crowded terminal to a waiting room, how can a shared space offer privacy?',
'I return to the tunnel in Casablanca, where I first wondered what separates two neighbourhoods.'][i])}
function legend(n){
 const keys={ext:[['#b9c9be','Accès piétons','Pedestrians'],['#d2997d','Véhicules de service','Service vehicles'],['#a67b60','Véhicules','Vehicles'],['#cb755f','Ambulances','Ambulances']],int1:[['#efded5','Circulation horizontale','Horizontal circulation'],['#cb866e','Circulation verticale','Vertical circulation']],int2:[['#c97864','Patients','Patients'],['#bebe69','Public','Public']]}[n]
 return keys?'<span class="key">'+keys.map(([c,f,e])=>'<span><i style="background:'+c+'"></i>'+t(f,e)+'</span>').join('')+'</span>':''
}
const curtain=document.querySelector('#first'),root=document.documentElement
function breathe(){
 try{
 const ac=new (window.AudioContext||window.webkitAudioContext)(),buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 soundContext=ac;const air=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 air.buffer=buf;filter.type='bandpass';air.connect(filter).connect(gain).connect(ac.destination)
 const s=ac.currentTime
 filter.frequency.setValueAtTime(320,s);filter.frequency.exponentialRampToValueAtTime(1800,s+1.1)
 gain.gain.setValueAtTime(0,s);gain.gain.linearRampToValueAtTime(.095,s+1.9);gain.gain.exponentialRampToValueAtTime(.0001,s+3.16)
 air.playbackRate.value=.62;air.start();air.onended=()=>{if(ac.state!=="closed")ac.close()};ac.resume().catch(()=>{});setTimeout(()=>{if(ac.state==="suspended")ac.close()},250)
 }catch{}
}
let openingTimers=[],soundContext
function endIntro(){
 openingTimers.forEach(clearTimeout);openingTimers=[]
 root.classList.remove('openingNow','showing')
 curtain.remove()
}
function intro(user=false){
 endIntro()
 if(!user&&((location.hash&&location.hash!=='#home')||matchMedia('(prefers-reduced-motion: reduce)').matches))return
 document.body.prepend(curtain)
 root.classList.add('openingNow')
 const path=curtain.querySelector('.curve')
 const half=innerWidth/Math.min(.42*innerWidth,.34*innerHeight)*496
 path.setAttribute('d','M'+(670-half)+' 840 C'+(820-half*.61)+' 1020 -145 320 206 603 C322 702 475 565 656 537 C757 544 780 342 540 272 C351 217 146 385 210 611 C257 799 493 841 633 736 Q757 619 825 610')
 path.setAttribute('pathLength','2450')
 curtain.classList.remove('trace');void curtain.offsetWidth;curtain.classList.add('trace')
 if(soundContext&&soundContext.state!=='closed')soundContext.close().catch(()=>{})
 breathe()
 openingTimers.push(setTimeout(()=>{window.riseTime=performance.now();root.classList.add('showing')},3430),setTimeout(endIntro,5350))
}
curtain.onclick=()=>intro(true)
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')endIntro()})
addEventListener('hashchange',endIntro)
document.addEventListener('click',e=>{
 if(!e.target.closest('header .brand')||e.metaKey||e.ctrlKey)return
 e.preventDefault()
 if(location.hash!=='#home')history.pushState(null,'','#home')
 target=angle=0;paused=false;render();scrollTo(0,0);intro(true)
})
intro()
function hospitalBoard(){
 const ideas=[
 ['S’inscrire dans la pente','Build with the slope','Deux volumes décalés suivent le relief naturel.','Two staggered volumes follow the terrain.'],
 ['Répartir les fonctions','Distribute functions','La logistique en partie basse, le public au rez-de-chaussée et les chambres en hauteur.','Logistics below, public access at ground level and wards above.'],
 ['Distinguer les accès','Separate entrances','Les urgences, les visiteurs et les services empruntent des parcours distincts.','Separate routes serve emergencies, visitors and support services.'],
 ['Abriter les parcours','Shelter the paths','Une canopée ondulée relie les volumes et protège les seuils du soleil.','An undulating canopy links the volumes and shades the entrances.']]
 return '<article class="board"><h3>'+t('Implantation et organisation fonctionnelle','Site and programme')+'</h3><div class="pair"><figure><img width="1041" height="772" loading="lazy" src="azrou/map.webp" alt="Toumliline"><figcaption>'+t('Toumliline, à environ 5,8 km d’Azrou, dans la province d’Ifrane.','Toumliline, approximately 5.8 km from Azrou, Ifrane Province.')+'</figcaption></figure><div><h4>'+t('Trois strates dans la pente','Three layers in the hillside')+'</h4><p>'+t('En haut de la pente, le rez-de-chaussée suspendu accueille le public, l’administration, les soins ambulatoires et le plateau technique. Urgences, blocs opératoires et soins intensifs se trouvent au même niveau.','The suspended ground floor at the top of the slope brings together public access, administration, outpatient care, emergency services, operating theatres and intensive care.')+'</p><p>'+t('Aux étages, les chambres d’hospitalisation et les espaces d’hébergement profitent de la lumière naturelle, à l’écart des circulations les plus fréquentées.','Above, patient rooms receive daylight away from the busiest routes.')+'</p><p>'+t('Deux niveaux de sous-sol accueillent la logistique, les locaux techniques et le stationnement. Leur insertion dans le relief libère la surface.','Two lower levels accommodate logistics, technical services and parking, leaving the ground open.')+'</p></div></div><h3>'+t('Topographie du site','Topography')+'</h3><div class="facts">'+[
 ['1 500 – 1 600 m','1,500–1,600 m','Le relief du Moyen Atlas présente des pentes de sens opposés sur un sol calcaire à risque karstique.','The limestone slopes of the Middle Atlas present karst risks.'],
 ['Eau et terrain','Water and terrain','Terrasses, drainage et murs de soutènement répondent aux risques de glissement et de chute de pierres.','Terracing, drainage and retaining walls address landslide and rockfall risks.'],
 ['Canopée minérale','Mineral canopy','Les rochers locaux inspirent le profil de la couverture. Le projet prévoit de préserver le cèdre prostré.','Local rock forms inspire the canopy. The landscape proposal retains the weeping cedar.']].map((a,i)=>'<div><img src="azrou/top'+i+'.webp" alt=""><h4>'+t(a[0],a[1])+'</h4><p>'+t(a[2],a[3])+'</p></div>').join('')+'</div><h3>'+t('Du terrain à la canopée','From terrain to canopy')+'</h3><div class="ideas">'+ideas.map((a,i)=>'<figure><img src="azrou/step'+i+'.webp" alt="'+t(a[0],a[1])+'"><h4>'+t(a[0],a[1])+'</h4><figcaption>'+t(a[2],a[3])+'</figcaption></figure>').join('')+'</div></article>'
}
const sequences=[[27,36,34,'salle'],[38,48,43],[50,'depose',55],[56,59,60]]
function film(i,cover,hero=false){
 const frames=hero?sequences[i]:[cover,sequences[i][1]]
 return '<span class="sequence">'+frames.map((n,k)=>'<span class="still" data-key="'+n+'" '+(k?'hidden':'')+'>'+picture(n,desc(n),false)+'</span>').join('')+'</span>'
}
let clock,previousTick=0
function mediaRefresh(){
 clearInterval(clock)
 const sequencesOnPage=[...main.querySelectorAll('.sequence')]
 if(!sequencesOnPage.length)return
 previousTick=performance.now()
 clock=setInterval(()=>{
 const now=performance.now(),elapsed=Math.min(100,now-previousTick)
 previousTick=now
 if(document.hidden||modal.open||root.classList.contains('openingNow')||current<0&&paused)return
 sequencesOnPage.forEach((seq,i)=>{
 if(seq.dataset.stop==='1'||reduce.matches&&!seq.dataset.manual)return
 const box=seq.getBoundingClientRect()
 if(box.bottom<0||box.top>innerHeight)return
 const frames=seq.children,cycle=5600+i*630
 seq.time=(seq.time||0)+elapsed
 let j=Math.floor(seq.time/cycle)%frames.length,next=(j+1)%frames.length
 const progress=Math.max(0,(seq.time%cycle-cycle+1400)/1400)
 const img=frames[next].firstElementChild
 if(progress&&(!img.complete||!img.naturalWidth)){seq.time-=elapsed;return}
 const alpha=progress*progress*(3-2*progress)
 for(let k=0;k<frames.length;k++){
 let el=frames[k],opacity=k===j?1-alpha:k===next?alpha:0
 el.hidden=!opacity
 if(opacity)el.style.opacity=opacity
 }
 const chosen=frames[alpha>.5?next:j].dataset.key
 if(seq.dataset.key!==chosen){
 seq.dataset.key=chosen
 if(current>=0)document.querySelector('.filmnote span').textContent=desc(chosen)
 }
 })
 },33)
}
function viewFrame(){
 openBook(document.querySelector('.opening .sequence').dataset.key||views[current][0])
}
function movieToggle(b){
 const seq=document.querySelector('.opening .sequence')
 const play=seq.dataset.stop==='1'||reduce.matches&&!seq.dataset.manual
 seq.dataset.manual='1';seq.dataset.stop=play?'0':'1'
 b.textContent=play?'Pause':t('Lecture','Play')
 main.classList.toggle('stillMode',!play)
}
