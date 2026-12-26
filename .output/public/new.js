Object.assign(sourceFiles,{"50": "plans/50.webp", "hay": "plans/hay.webp", "route": "plans/route.webp", "sol": "plans/sol.webp", "pont": "plans/pont.webp", "allee": "plans/allee.svg", "place": "plans/place.svg", "patio": "plans/patio.svg", "sections": "plans/sections.webp", "elev": "plans/elev.webp", "pole0": "plans/pole0.jpg", "pole1": "plans/pole1.jpg", "pole2": "plans/pole2.jpg", "implant": "plans/implant.png", "concept": "plans/concept.png", "siteplan": "plans/siteplan.png", "ext": "plans/ext.png", "org": "plans/org.webp", "int1": "plans/int1.png", "int2": "plans/int2.png", "az0": "plans/az0.png", "az1": "plans/az1.png", "az2": "plans/az2.png", "az3": "plans/az3.png", "az4": "plans/az4.png", "archive16": "plans/archive16.png", "term0": "plans/term0.png", "term1": "plans/term1.png", "motif": "plans/motif.png"})
Object.assign(metrics,{"plans/50.webp": [1532, 824], "plans/hay.webp": [2828, 2000], "plans/route.webp": [2828, 2000], "plans/sol.webp": [2828, 2000], "plans/pont.webp": [2828, 2000], "plans/allee.svg": [2828, 2000], "plans/place.svg": [2828, 2000], "plans/patio.svg": [2828, 2000], "plans/sections.webp": [2828, 1730], "plans/elev.webp": [2828, 2000], "plans/pole0.jpg": [1414, 2000], "plans/pole1.jpg": [1414, 2000], "plans/pole2.jpg": [1414, 2000], "plans/implant.png": [1043, 1486], "plans/concept.png": [1058, 868], "plans/siteplan.png": [771, 320], "plans/ext.png": [771, 358], "plans/org.webp": [1169, 1486], "plans/int1.png": [897, 630], "plans/int2.png": [897, 692], "plans/az0.png": [1457, 507], "plans/az1.png": [1457, 923], "plans/az2.png": [2100, 1486], "plans/az3.png": [1188, 784], "plans/az4.png": [1188, 669], "plans/archive16.png": [2100, 1486], "plans/term0.png": [1105, 589], "plans/term1.png": [1105, 588], "plans/motif.png": [476, 1486]})
const labelsV4={"50": ["Terminal", "Terminal"], "hay": ["Hay Hassani \u00b7 plan masse", "Hay Hassani \u00b7 master plan"], "route": ["Passerelle \u00b7 plan masse", "Footbridge \u00b7 master plan"], "sol": ["Triangle des Rencontres \u00b7 au sol", "Triangle des Rencontres \u00b7 ground level"], "pont": ["Triangle des Rencontres \u00b7 niveau passerelle", "Triangle des Rencontres \u00b7 bridge level"], "allee": ["All\u00e9e du p\u00f4le culturel", "Cultural centre walkway"], "place": ["La place au cr\u00e9puscule", "The square at dusk"], "patio": ["Le patio au couchant", "The courtyard at sunset"], "sections": ["Coupes \u00b7 M\u00e9diath\u00e8que, th\u00e9\u00e2tre, conservatoire et mus\u00e9e", "Sections \u00b7 Library, theatre, conservatory and museum"], "elev": ["Fa\u00e7ades \u00b7 Ouest, sud, est et nord", "Elevations \u00b7 West, south, east and north"], "pole0": ["P\u00f4le culturel \u00b7 plan 01", "Cultural centre \u00b7 plan 01"], "pole1": ["P\u00f4le culturel \u00b7 plan 02", "Cultural centre \u00b7 plan 02"], "pole2": ["P\u00f4le culturel \u00b7 plan 03", "Cultural centre \u00b7 plan 03"], "implant": ["Toumliline \u00b7 implantation", "Toumliline \u00b7 site strategy"], "concept": ["Des pierres blanches \u00e0 la canop\u00e9e", "From white stones to canopy"], "siteplan": ["Plan d\u2019implantation", "Site layout"], "ext": ["Circulation ext\u00e9rieure", "External circulation"], "org": ["Organigrammes \u00b7 cinq niveaux", "Functional diagrams \u00b7 five levels"], "int1": ["Circulation horizontale et verticale", "Horizontal and vertical circulation"], "int2": ["Circulation des patients et du public", "Patient and public circulation"], "az0": ["Plan niveau \u22127,50 m", "Level \u22127.50 m"], "az1": ["Plan niveau \u22123,50 m", "Level \u22123.50 m"], "az2": ["Plan niveau \u00b10,00 m", "Level \u00b10.00 m"], "az3": ["Plan niveau +4,50 m", "Level +4.50 m"], "az4": ["Plan niveau +8,00 m", "Level +8.00 m"], "archive16": ["\u00c9tages", "Upper floors"], "term0": ["Plan du rez-de-chauss\u00e9e", "Ground floor plan"], "term1": ["Plan de l\u2019\u00e9tage", "Upper floor plan"], "motif": ["Du motif \u00e0 la structure", "From pattern to structure"]}

for(const [key,file,w,h] of [['terrasse','belvedere',1448,1086],['place','place',1490,1055],[10,'promenade',1490,1055],['allee','allee',1491,1055]]){
 sourceFiles[key]='vues/'+file+'.webp';metrics[sourceFiles[key]]=[w,h]
}
labelsV4.place=['La place','The square']

sourceFiles.axo0="plans/axo0.jpeg";metrics["plans/axo0.jpeg"]=[1414,1821];labelsV4.axo0=["Axonom\u00e9trie du th\u00e9\u00e2tre", "Theatre \u00b7 axonometric view"];
sourceFiles.axo1="plans/axo1.jpeg";metrics["plans/axo1.jpeg"]=[951,1186];labelsV4.axo1=["Axonom\u00e9trie du mus\u00e9e", "Museum \u00b7 axonometric view"];
sourceFiles.axo2="plans/axo2.jpeg";metrics["plans/axo2.jpeg"]=[1414,1805];labelsV4.axo2=["Axonom\u00e9trie du conservatoire", "Conservatory \u00b7 axonometric view"];
sourceFiles.axo3="plans/axo3.jpeg";metrics["plans/axo3.jpeg"]=[737,1043];labelsV4.axo3=["Axonom\u00e9trie de la m\u00e9diath\u00e8que", "Media library \u00b7 axonometric view"];
sourceFiles.existant="plans/reference.webp";metrics["plans/reference.webp"]=[1087,1447];labelsV4.existant=["Plan de r\u00e9f\u00e9rence \u00b7 2D", "Reference plan \u00b7 2D"];
labelsV4.pole0=["Plan du rez-de-chauss\u00e9e", "Ground floor plan"];
labelsV4.pole1=["Plan du premier \u00e9tage", "First floor plan"];
labelsV4.pole2=["Plan du deuxi\u00e8me \u00e9tage", "Second floor plan"];
sourceFiles.foyer="vues/foyer.webp";metrics["vues/foyer.webp"]=[832,462];labelsV4.foyer=["Foyer du th\u00e9\u00e2tre", "Theatre foyer"];
sourceFiles.couloir="vues/couloir.webp";metrics["vues/couloir.webp"]=[581,264];labelsV4.couloir=["Galerie du foyer", "Foyer gallery"];
sourceFiles.scene="vues/scene.webp";metrics["vues/scene.webp"]=[496,193];labelsV4.scene=["La sc\u00e8ne", "Stage"];
sourceFiles.coulisses="vues/coulisses.webp";metrics["vues/coulisses.webp"]=[571,193];labelsV4.coulisses=["Les coulisses", "Backstage"];
sourceFiles.toum='plans/toumliline.png';metrics[sourceFiles.toum]=[531,376];labelsV4.toum=['Implantation & organisation fonctionnelle','Site strategy & organisation'];

sourceFiles[34]='vues/cour-photo.webp';
metrics[sourceFiles[34]]=[1671,941];
sourceFiles[36]='vues/passerelle-photo.webp';
metrics[sourceFiles[36]]=[1672,941];

sourceFiles["52"]="clean/52.webp";metrics["clean/52.webp"]=[1949,2399];
sourceFiles["54"]="clean/54.webp";metrics["clean/54.webp"]=[1629,965];
sourceFiles["58"]="clean/58.webp";metrics["clean/58.webp"]=[1105,1423];
sourceFiles["term0"]="clean/term0.webp";metrics["clean/term0.webp"]=[1035,542];
sourceFiles["term1"]="clean/term1.webp";metrics["clean/term1.webp"]=[1035,542];
sourceFiles["motif"]="clean/motif.svg";metrics["clean/motif.svg"]=[476,1386];


sourceFiles.az0="azrou/az0.webp";metrics[sourceFiles.az0]=[1290,285];
sourceFiles.az1="azrou/az1.webp";metrics[sourceFiles.az1]=[1340,675];
sourceFiles.az2="azrou/az2.webp";metrics[sourceFiles.az2]=[1960,1070];
sourceFiles.az3="azrou/az3.webp";metrics[sourceFiles.az3]=[1160,635];
sourceFiles.az4="azrou/az4.webp";metrics[sourceFiles.az4]=[1188,669];
sourceFiles.int1="azrou/int1.svg";metrics[sourceFiles.int1]=[897,550];
sourceFiles.int2="azrou/int2.webp";metrics[sourceFiles.int2]=[897,610];
sourceFiles.siteplan="azrou/siteplan-source.svg";metrics[sourceFiles.siteplan]=[541,232]
sourceFiles.ext="azrou/ext-source.svg";metrics[sourceFiles.ext]=[463,252]
labelsV4.siteplan=['Plan d’implantation','Site layout']
labelsV4.ext=['Circulation extérieure','External circulation']
