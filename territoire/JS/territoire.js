var communes = ["BAILLIF",
                "BASSE-TERRE",
                "BOUILLANTE",
                "CAPESTERRE-BELLE-EAU",
                "GOURBEYRE",
                "SAINT-CLAUDE",
                "TERRE-DE-BAS",
                "TERRE-DE-HAUT",
                "TROIS-RIVIERES",
                "VIEUX-FORT",
                "VIEUX-HABITANTS"];

var logos = ["territoire/images/logos/Baillif.jpg",
            "territoire/images/logos/BasseTerre.jpg",
            "territoire/images/logos/Bouillante.png",
            "territoire/images/logos/CapesterreBelleEau.jpg",
            "territoire/images/logos/Gourbeyre.png",
            "territoire/images/logos/SaintClaude.jpg",
            "territoire/images/logos/TerreDeBas.jpg",
            "territoire/images/logos/TerreDeHaut.png",
            "territoire/images/logos/TroisRivières.jpg",
            "territoire/images/logos/VieuxFort.jpg",
            "territoire/images/logos/VieuxHabitants.jpg"];


var descriptions = [
    "D'une superficie totale de 24,3 km2, la commune de Baillif est située à l’ouest du périmètre communautaire et s’étend sur le versant occidental du massif volcanique de Basse-Terre qui se déverse dans la mer des Caraïbes.<br/>Territoire de patrimoine rural, avec la découverte des roches gravées de la rivière Plessis, la commune possède les plus anciennes traces de peuplement amérindien et a été également l’un des premiers lieux de peuplement européen de l’île.<br/>Baillif est aussi une commune agricole, anciennement réputée pour sa culture de la canne à sucre, dont elle conserve les vestiges (sucreries, batteries,…). Aujourd’hui, les terres agricoles sont essentiellement axées sur la culture vivrière et le maraichage.",

    "Basse-Terre est une commune, située sur la côte sous-le-vent de l’île de la Basse-Terre.<br/>C'est le chef-lieu de la Guadeloupe, aussi principal centre administratif de l’île, Basse-Terre abrite la Préfecture, la Région Guadeloupe, le Département de Guadeloupe, le Diocèse de la Guadeloupe, le Palais de Justice, la Cour d’appel de l’archipel et le siège de la Communauté d’Agglomération Grand Sud Caraïbe.<br/>Fondé en 1650, comme place-forte pour le commerce, le bourg est développé par les ordres religieux des Capucins, puis par l’établissement du fort Saint-Charles qui permet de contrôler tout le sud de l’île et le port de Basse-Terre.<br/>Peu à peu, la ville devient le centre administratif et économique de l’île, mais touchée par des séries de cyclones destructeurs et sous la menace de la Soufrière, elle perd ce statut au profit du développement de Pointe-à-Pitre, tout en gardant un certain nombre de prérogatives historiques dans le domaine du judiciaire et de l’administration.<br/>Avec ses 5,8 km² de superficie totale, la ville de Basse-Terre est une ville centre particulière par sa taille et sa position.",

    "Située à l’ouest du territoire sur la côte sous-le-vent et d’une superficie totale de 43,5 km2, la commune de Bouillante s’étend sur le versant occidental du massif volcanique de Basse-Terre qui se jette dans la mer des Caraïbes.<br/>Fondée au XVIIe siècle, la commune doit son nom à la présence de nombreuses sources chaudes sur son territoire. Cette richesse naturelle y a permis l’implantation d’une centrale électrique géothermique<br/>La commune est aussi un haut lieu touristique très prisée pour ses nombreuses activités nautiques et la beauté de ses fonds marins qui en font un site majeur de plongée sous-marine en Guadeloupe.",

    "De 103,3 km2 de superficie totale, la commune de Capesterre-Belle-Eau se situe au sud-est de la Basse-Terre, entre Goyave et Trois-Rivières.<br/>Elle doit son nom à une expression de la marine du XVIIe siècle : cab-est-terre, qui désigne une terre exposée au vent de l’est .<br/>Le “Belle-Eau” qui s’y ajoute vient quant à lui des nombreuses rivières qui sillonnent la commune: la rivière du Grand Carbet, la Grande Rivière de la Capesterre et la rivière du Pérou qui se rejoignent pour former une embouchure commune avant de se jeter dans l’océan Atlantique juste au nord du bourg principal au niveau de la pointe de la Capesterre.",

    "De 22,5 km2 de superficie totale, la commune de Gourbeyre se situe sur l’île de Basse-Terre.<br/>À l’origine, la commune se nommait « Dos d’Âne », ce qui s’explique par le fort dénivelé causé par les formations géologiques du col permettant de joindre Basse-Terre et Pointe-à-Pitre. Cependant, Dos d’Âne n’avait aucune existence communale. Ce n’est qu’en 1837 que l’endroit est détaché de Basse-Terre et organisé comme une commune à part entière.<br/>En 1843, un séisme ravagea l’île en grande partie, dont la commune de Dos d’Âne. C’est le gouverneur Jean-Baptiste Gourbeyre qui organisa les secours des habitants et pour commémorer ce geste la commune prit son nom, Gourbeyre, le 30 avril 1846.",

    "La commune de Saint-Claude s’étend sur 34,3 km2 de superficie totale. Elle est située sur les pentes du volcan de la Soufrière, point culminant de l’île à 1467 mètres. <br/>Bien qu’elle soit la seule commune de Guadeloupe à ne pas avoir de façade maritime, Saint-Claude est forte d’une végétation luxuriante, de sites naturels incontournables et mythiques de l’île, d’un climat doux et frais ainsi que de monuments historiques.<br/>Les bâtiments du CAMP JACOB furent autrefois ceux d’un hôpital militaire bâtis en 1845 ; devenu civil par la suite ils sont inscrits aux monuments historiques en 2005 et forment désormais la Faculté Roger TOUMSON de l’Université des Antilles.",

    "La commune tient son nom tout comme sa voisine Terre-de-Haut du langage maritime qui désignait de « basse » la terre-sous-le-vent et de « haute » la terre-au-vent. L’île se nomme officiellement Terre-de-Bas des Saintes, la commune ayant adopté le nom abrégé. C’est l’île habitée la plus occidentale de l’archipel des Saintes.<br/>La commune s’étend sur 6,8 km2 de superficie totale et ses deux villages principaux sont : Grande-Anse à l’est et Petite-Anse à l’ouest, centre administratif de l’île.",

    "Séparée de la « Guadeloupe continentale » par le canal des Saintes, Terre-de-Haut s’étend sur 600 hectares de superficie contre 680 pour Terre-de-Bas.<br/>C’est l’île la plus orientale de l’archipel des Saintes. Elle tient son nom de la dénomination maritime qui qualifiait d’îles hautes les îles au vent et de basses les îles sous le vent.<br/>L’île vit essentiellement de la pêche et du tourisme. Ses pêcheurs sont reconnus à travers les Caraïbes comme étant parmi les meilleurs.<br/>Île aux paysages pittoresques et dont les habitants sont très attachants, Terre de Haut est distinguée au Palmarès mondiale des plus belle baie de la planète .",

    "S’étendant sur 31,1 km2 de superficie totale, la commune de Trois-Rivières est située au sud de l’île de Basse-Terre, entourée à l’est de Capesterre-Belle-Eau, de Vieux-Fort au sud-ouest et de Gourbeyre au nord-ouest.<br/>Le territoire de la commune va du littoral Atlantique depuis l’embouchure orientale du canal des Saintes jusqu’au sommet de la Citerne (à 1 155 m). Adossée aux premiers contreforts de la Soufrière, son littoral est bordé par la mer des Caraïbes et fait face aux îles des Saintes.<br/>La commune est traversée par quatre cours d’eau qui prennent leurs sources dans le massif de la Soufrière dominant le sud de l’île.",

    "S’étendant sur 7,2 km2 de superficie totale, la commune de Vieux-Fort est localisée à l’extrême pointe sud de la Guadeloupe. Elle est bordée par l’océan Atlantique à l’est et la mer des Caraïbes à l’ouest. Elle se situe au sud des monts Caraïbes et son territoire est séparé à l’est de celui de Trois-Rivières par la rivière Grande Anse.<br/>Les Indiens caraïbes qui y habitaient, dans un important centre de peuplement, ont été chassés lorsque les premiers colons français ont construit le fort Royal vers 1635-1640. Ce dernier change de nom et devient le Vieux Fort. Il est dénommé un temps le « Vieux Fort L’Olive », en hommage à Charles Liénard de L’Olive, le premier chef de la colonie.",

    "Située à l’ouest du territoire sur la côte sous-le-vent et d’une superficie totale de 58,7 km², la commune de Vieux-Habitants, initialement baptisée Habitants, a été fondée en 1636.<br/>Il s’agit de la plus ancienne commune et paroisse de la Guadeloupe et des Antilles Françaises.<br/>Elle est très réputée pour sa production de vanille et de café."
]

var maires = ["territoire/images/maires/Baillif.png",
            "territoire/images/maires/BasseTerre.jpg",
            "territoire/images/maires/Bouillante.jpg",
            "territoire/images/maires/CapesterreBelleEau.jpg",
            "territoire/images/maires/Gourbeyre.jpg",
            "territoire/images/maires/SaintClaude.jpg",
            "territoire/images/maires/TerreDeBas.jpg",
            "territoire/images/maires/TerreDeHaut.jpg",
            "territoire/images/maires/TroisRivières.jpg",
            "territoire/images/maires/VieuxFort.jpg",
            "territoire/images/maires/VieuxHabitants.png"];

let mailBaillif = '<a href="mailto:mairiedebaillif@ville-baillif.fr">mairiedebaillif@ville-baillif.fr</a>';
let siteBaillif = '<a href="https://ville-baillif.fr">Site de Baillif</a>';

let mailBasseTerre = '<a href="mailto:contact@ville-basseterre.fr">contact@ville-basseterre.fr</a>';
let siteBasseTerre = '<a href="https://www.ville-basseterre.fr">Ville de Basse-Terre</a>';

let mailBouillante = '<a href="mailto:courrier@ville-bouillante.fr">courrier@ville-bouillante.fr</a>';
let siteBouillante = '<a href="https://www.ville-bouillante.fr">Ville de Bouillante</a>';

let mailCapesterreBelleEau = '<a href="mailto:contact@capesterrebelleeau.fr">contact@capesterrebelleeau.fr</a>';
let siteCapesterreBelleEau = '<a href="https://capesterrebelleeau.fr">Ville de Capesterre-Belle-Eau</a>';

let siteGourbeyre = '<a href="http://www.ville-gourbeyre.fr">Ville de Gourbeyre</a>';

let mailSaintClaude = '<a href="mailto:cabinet.stclaude@wanadoo.fr">cabinet.stclaude@wanadoo.fr</a>';
let siteSaintClaude = '<a href="https://www.ville-saintclaude.fr">Ville de Saint-Claude</a>';

let mailTerreDeBas = '<a href="mailto:mairie.de.terre.de.bas@wanadoo.fr">mairie.de.terre.de.bas@wanadoo.fr</a>';
let siteTerreDeBas = '<a href="https://www.terredebas.com">Ville de Terre de Bas</a>';

let mailTerreDeHaut = '<a href="mailto:commune-terre-de-haut7@orange.fr">commune-terre-de-haut7@orange.fr</a>';
let siteTerreDeHaut = '<a href="https://www.mairiedeterredehaut.fr">Ville de Terre de Haut</a>';

let mailTroisRivieres = '<a href="mailto:mairie@villetroisrivieres.fr">mairie@villetroisrivieres.fr</a>';
let siteTroisRivieres = '<a href="mairie@villetroisrivieres.fr">Ville de Trois-Rivières</a>';

let mailVieuxFort = '<a href="mailto:mairie@ville-vieux-fort.fr">mairie@ville-vieux-fort.fr</a>';

var infos = ["<b>Le Maire</b> : Mme Marie-Yveline Théobald-Ponchateau.<br/><b>Nombre d’habitants</b> : 5 404 habitants  <br/><b>Adresse Mairie</b> : Hôtel de ville – Rue des anciennes écoles – 97123 Baillif<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : 08h00- 12h30 /  14h00 – 17h30<br/>Le Mercredi : 07h30 – 13h00<br/>Le jeudi : 08h00- 12h30 /  14h00 – 17h30<br/>Le vendredi : 07h30-13h00<br/><b>Contacts</b><br/>Téléphone : 0590 99 11 70<br/>E-mail :" + mailBaillif+ "<br/>Site Web :" + siteBaillif,
            "<b>Le Maire</b> : M. André Atallah<br/><b>Nombre d’habitants</b> : 10 046 habitants <br/><b>Adresse Mairie</b> : Hôtel de ville – Rue Cours Nolivos – 97100 BASSE-TERRE<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : 07h30-12h00 / 13h30-17h00<br/>Le Mercredi : 07h30-12h30<br/>Le jeudi : 07h30-12h00 / 13h30-17h00<br/>Le vendredi : 07h30-12h30<br><b>Contacts</b></br>Téléphone : 0590 80 56 56<br/>E-mail :" + mailBasseTerre + "<br/>Site Web :" + siteBasseTerre,
            "<b>Le Maire</b> : M. Thierry ABELLI<br/><b>Nombre d’habitants</b> : 6 935 habitants  <br/><b>Adresse Mairie</b> : Hôtel de ville – Le Bourg – 97125 Bouillante<br/><b>Horaires d’ouverture de la mairie<</b> :<br/>Du lundi au mardi : 08h00- 12h30 /  14h00 – 17h30<br/>Le Mercredi : 08h00 – 13h30<br/>Le jeudi : 08h00- 12h30 /  14h00 – 17h30<br/>Le vendredi : 08h00-13h30<br/><b>Contacts</b><br/>Téléphone : 0590 98 70 04<br/>E-mail :" +  mailBouillante + "<br/>Site Web :" + siteBouillante,
            "<b>Le Maire</b> : M. Jean-Philippe COURTOIS<br/><b>Nombre d’habitants</b> : 18 131 habitants <br/><b>Adresse Mairie</b> : Hôtel de ville – Avenue Paul-Lacavé – 97130 Capesterre-Belle-Eau<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : de 07h30 à 12h30 de 14h00 à 17h00<br/>Le Mercredi : de 07h30 à 13h00<br/>Le jeudi : de 07h30 à 12h30 de 14h00 à 17h00<br/>Le vendredi : de 07h30 à 13h00<br/><b>Contacts</b><br/>Téléphone : 0590 86 42 23<br/>E-mail :" + mailCapesterreBelleEau +"<br/>Site Web :" + siteCapesterreBelleEau,
            "<b>Le Maire</b> : M. Claude EDMOND<br/><b>Nombre d’habitants</b> : 7 778 habitants  <br/><b>Adresse Mairie</b> : Hôtel de ville  –  Avenue Louis-Philippe-Longueteau – 97113 Gourbeyre<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : de 07h30 à 12h30 de 14h00 à 17h00<br/>Le Mercredi : de 07h30 à 13h00<br/>Le jeudi : de 07h30 à 12h30 de 14h00 à 17h00<br/>    Le vendredi : de 07h30 à 13h00<br/><b>Contacts</b><br/>Téléphone : 0590 99 08 15<br/>Site Web :" + siteGourbeyre,
            "<b>Le Maire</b> : Mme. Lucie Weck-Mirre<br/><b>Nombre d’habitants</b> : 10 659 habitants <br/><b>Adresse Mairie</b> : Hôtel de ville – Rue du Maréchal-Foch- 97120 Saint-Claude<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : De 07h30 à 12h00 de 13h30 à 17h00<br/>Le Mercredi : De 07h30 à 13h00<br/>Le jeudi : De 07h30 à 12h00 de 13h30 à 17h00<br/>Le vendredi : De 07h30 à 13h00<br/><b>Contacts</b><br/>Téléphone : 0590 80 00 16<br/>E-mail :" + mailSaintClaude + "<br/>Site Web :" + siteSaintClaude,
            "<b>Le Maire</b> : Mme Rolande NADILLE-VALA<br/><b>Nombre d’habitants</b> : 1 011 habitants <br/><b>Adresse Mairie</b> : Hôtel de ville – Place du 9-Août-1882 – 97136 Terre-de-Bas<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : de 07h30 à 12h30 de 14h00 à 17h30<br/>Le Mercredi : de 08h00 à 13h00<br/>Le jeudi : de 07h30 à 12h30 de 14h00 à 17h30<br/>Le vendredi : de 08h00 à 13h00<br/><b>Contacts</b><br/>Téléphone : 05 90 99 85 78<br/>E-mail :" + mailTerreDeBas + "<br/>Site Web :" + siteTerreDeBas,
            "<b>Le Maire</b> : M. Louly BONBON<br/><b>Nombre d’habitants</b> : 1 526 habitants <br/><b>Adresse Mairie</b> : Hôtel de ville – Place Hazier-du-Buisson – 97137 Terre-de-Haut<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : de 07h30 à 12h00 de 14h00 à 17h00<br/>Le Mercredi : de 07h30 à 12h30<br/>Le jeudi : de 07h30 à 12h00 de 14h00 à 17h00<br/>Le vendredi : de 07h30 à 12h30<br/><b>Contacts</b><br/>Téléphone : 0590 99 53 12<br/>E-mail :" + mailTerreDeHaut + "<br/>Site Web :" + siteTerreDeHaut,
            "<b>Le Maire</b> : M. Jean-Louis FRANCISQUE<br/><b>Nombre d’habitant</b> : 7 991 habitants <br/><b>Adresse Mairie</b> : Hôtel de ville – Place du Capitaine-Moïse-Bébel – BP 76 – 97114 Trois-Rivières<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : de 07h00 à 12h00 de 14h00 à 17h00<br/>Le Mercredi : de 07h00 à 12h30<br/>Le jeudi : de 07h00 à 12h00 de 14h00 à 17h00<br/>Le vendredi : de 07h00 à 12h30<br/><b>Contacts</b><br/> Téléphone : 0590 92 90 05<br/>E-mail :" +  mailTroisRivieres + "<br/>Site Web :" + siteTroisRivieres,
            "<b>Le Maire</b> : M. Héric ANDRE<br/><b>Nombre d’habitants</b> : 1 844 habitants <br/><b>Adresse Mairie</b> : Hôtel de ville – Place Marie-Eusèbe – Rue Sylvain-Janoê – 97141 Vieux-Fort<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : de 07h30 à 12h30 de 14h00 à 17h00<br/>Le Mercredi : de 07h30 à 13h00<br/>Le jeudi : de 07h30 à 12h30 de 14h00 à 17h00<br/>Le vendredi : de 07h30 à 13h00<br/><b>Contacts</b><br/>Téléphone : 0590 92 00 00<br/>E-mail :" + mailVieuxFort,
            "<b>Le Maire</b> : M. Jules OTTO<br/><b>Nombre d’habitants</b> : 7 154 habitants  <br/><b>Adresse Mairie</b> : Hôtel de ville-  Boulevard Habissois souverains –  97119 Vieux-Habitants<br/><b>Horaires d’ouverture de la mairie</b> :<br/>Du lundi au mardi : 08h00- 13h00 /  14h30 – 17h30<br/>Le Mercredi : 08h00 – 13h30<br/>Le jeudi : 08h00- 13h00 /  14h30 – 17h30<br/>Le vendredi : 08h00-13h30<br/><b>Contacts</b><br/>Téléphone :  0590 98 42 02"];

let imgBaillif = ["territoire/images/LN/Baillif/eStDominique.png", "territoire/images/LN/Baillif/TourPL.png","territoire/images/LN/Baillif/pnGuadeloupe.png"];
let nomsImgBaillif = ["Eglise Saint-Dominique", "Tour Père Labat","Parc national de la Guadeloupe"];
let imgBasseTerre = ["territoire/images/LN/BasseTerre/cathedraleND.png", "territoire/images/LN/BasseTerre/deshaies.png","territoire/images/LN/BasseTerre/delgres.png"];
let nomsImgBasseTerre = ["Cathédrale Notre Dame de Guadeloupe", "Jardin botanique de Deshaies","Fort de Delgres"];
let imgBouillante = ["territoire/images/LN/Bouillante/parcSource.png", "territoire/images/LN/Bouillante/malendure.png","territoire/images/LN/Bouillante/memorialLiberte.png"];
let nomsImgBouillante = ["Parc de la Source","Plage de Malendure","Mémorial de la Liberté"];
let imgCapesterreBelleEau = ["territoire/images/LN/CapesterreBelleEau/soufriere.png", "territoire/images/LN/CapesterreBelleEau/grdEtang.png","territoire/images/LN/CapesterreBelleEau/jardinRencontre.png"];
let nomsImgCapesterreBelleEau = ["La Soufrière", "Le Grand Etang","Le Jardin de la Rencontre"];
let imgGourbeyre = ["territoire/images/LN/Gourbeyre/bassinBleu.png", "territoire/images/LN/Gourbeyre/grandeAnse.png","territoire/images/LN/Gourbeyre/grandCarbet.png"];
let nomsImgGourbeyre = ["La Bassin Bleu", "Plage de Grande Anse","Le Grand Carbet"];
let imgSaintClaude = ["territoire/images/LN/SaintClaude/mondeAutomates.png", "territoire/images/LN/SaintClaude/gorgesAbime.png","territoire/images/LN/SaintClaude/chapeauGendarme.png"];
let nomsImgSaintClaude = ["La Monde des Automates", "Les Gorges de l'Abîme","Le Chapeau de Gendarme"];
let imgTerreDeBas = ["territoire/images/LN/TerreDeBas/anseMuriers.png", "territoire/images/LN/TerreDeBas/iletCabrit.png","territoire/images/LN/TerreDeBas/pointeAPitre.png"];
let nomsImgTerreDeBas = ["Anse des Muriers", "Îlet à Cabrit","Pointe-à-Pitre"];
let imgTerreDeHaut = ["territoire/images/LN/TerreDeHaut/fortNapoleon.png", "territoire/images/LN/TerreDeHaut/plagePompierre.png","territoire/images/LN/TerreDeHaut/eglise.png"];
let nomsImgTerreDeHaut = ["Fort Napoléon", "Plage de Pompierre","Eglise de Terre-de-Haut"];
let imgTroisRivieres = ["territoire/images/LN/TroisRivieres/sanctuaireND.png", "territoire/images/LN/TroisRivieres/forgesStMaurice.png","territoire/images/LN/TroisRivieres/museeUrsulines.png"];
let nomsImgTroisRivieres = ["Sanctuaire Notre-Dame du Cap", "Lieu historique national des Forges-du-Saint-Maurice","Musée des Ursulines de Trois-Rivières"];
let imgVieuxFort = ["territoire/images/LN/VieuxFort/pointeVF.png", "territoire/images/LN/VieuxFort/riviereSens.png","territoire/images/LN/VieuxFort/montsCaraibes.png"];
let nomsImgVieuxFort = ["Pointe du Vieux-Fort", "Rivière Sens","Les Monts Caraïbes"];
let imgVieuxHabitants = ["territoire/images/LN/VieuxHabitants/habitationGriveliere.png", "territoire/images/LN/VieuxHabitants/domaineVanibel.png","territoire/images/LN/VieuxHabitants/rochesPlessis.png"];
let nomsImgVieuxHabitants = ["Habitation La Grivelière", "Domaine de Vanibel","Roches gravées du Plessis"];

var imgLN = new Map();
imgLN.set(0, imgBaillif);imgLN.set(1, imgBasseTerre);imgLN.set(2, imgBouillante);imgLN.set(3, imgCapesterreBelleEau);
imgLN.set(4, imgGourbeyre);imgLN.set(5, imgSaintClaude);imgLN.set(6, imgTerreDeBas);imgLN.set(7, imgTerreDeHaut);
imgLN.set(8, imgTroisRivieres);imgLN.set(9, imgVieuxFort);imgLN.set(10, imgVieuxHabitants);

var nomsImgLN = new Map();
nomsImgLN.set(0, nomsImgBaillif);nomsImgLN.set(1, nomsImgBasseTerre);nomsImgLN.set(2, nomsImgBouillante);
nomsImgLN.set(3, nomsImgCapesterreBelleEau);nomsImgLN.set(4, nomsImgGourbeyre);nomsImgLN.set(5, nomsImgSaintClaude);
nomsImgLN.set(6, nomsImgTerreDeBas);nomsImgLN.set(7, nomsImgTerreDeHaut);nomsImgLN.set(8, nomsImgTroisRivieres);
nomsImgLN.set(9, nomsImgVieuxFort);nomsImgLN.set(10, nomsImgVieuxHabitants);

let titresActBaillif = ["Eglise Saint-Dominique", "Le Saut d’eau de Matouba", "Visiter la tour Père-Labat", "Etape tour Cycliste International de Guadeloupe"];
let liensActBaillif = ["https://baillif.catholique-guadeloupe.org/module/messe.php", "https://hotelguadeloupe.org/randonnes/saut-de-eau-matouba/#:~:text=Pour%20accéder%20au%20Saut%20d,est%20interdit%20par%20arrêté%20municipal.",  "https://fr.guadeloupe-tourisme.com/635/tour-du-pere-labat-baillif/", "https://ville-baillif.fr/baillif-ville-etape/"];
let actBaillif = ["territoire/images/activites/eglise.png", "territoire/images/activites/sautEau.png", "territoire/images/activites/chateau.png", "territoire/images/activites/velo.png"];

let titresActBT = ["Marché de Basse-Terre", "Visite du fort Delgres", "Infini Plongee", "Aventure Cétacés"];
let liensActBT = ["https://www.tripadvisor.fr/Attraction_Review-g147301-d8431509-Reviews-Marche_de_Basse_Terre-Basse_Terre_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g147301-d4151341-Reviews-Fort_Delgres-Basse_Terre_Basse_Terre_Island_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g147301-d9808649-Reviews-Infini_Plongee-Basse_Terre_Basse_Terre_Island_Guadeloupe.html", "https://www.lesilesdeguadeloupe.com/tourisme/fr-fr/activites/6110-aventure-cetaces---a-la-rencontre-des-cetaces-des-eaux-de-guadeloupe"];
let actBT = ["territoire/images/activites/pomme.png", "territoire/images/activites/fort.png", "territoire/images/activites/plongee.png", "territoire/images/activites/cetace.png"];

let titresActBouillante = ["Les bains de Thomas", "Visite du mémorial de la Liberté", "Kristal Kayak", "Zoo de Guadeloupe"];
let liensActBouillante = ["https://www.tripadvisor.fr/Attraction_Review-g1432141-d6415174-Reviews-Les_Bains_de_Thomas-Bouillante_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g1432141-d10607437-Reviews-Memorial_de_la_Liberte-Bouillante_Basse_Terre_Island_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g1432141-d13526160-Reviews-Kristal_Kayak-Bouillante_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g1432141-d1236181-Reviews-Zoo_De_Guadeloupe_Au_Parc_Des_Mamelles-Bouillante_Basse_Terre_Island_Guadeloupe.html"];
let actBouillante = ["territoire/images/activites/bain.png", "territoire/images/activites/liberte.png", "territoire/images/activites/kayak.png", "territoire/images/activites/lion.png"];

let titresActCapesterreBelleEau = ["Cinéma Le Majestic", "Plage de Bananier", "Jardin de la Rencontre", "Grand Etang"];
let liensActCapesterreBelleEau = ["https://www.tripadvisor.fr/Attraction_Review-g3411234-d9869916-Reviews-Cine_Theatre_Le_Majestic-Capesterre_Belle_Eau_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g3411234-d12856462-Reviews-Plage_de_Bananier-Capesterre_Belle_Eau_Basse_Terre_Island_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g3411234-d9765582-Reviews-Le_Jardin_de_la_Rencontre-Capesterre_Belle_Eau_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g3411234-d6696302-Reviews-Grand_Etang-Capesterre_Belle_Eau_Basse_Terre_Island_Guadeloupe.html"];
let actCapesterreBelleEau = ["territoire/images/activites/cinema.png", "territoire/images/activites/plage.png", "territoire/images/activites/feuille.png", "territoire/images/activites/etang.png"];

let titresActGourbeyre = ["Whale Watching", "Bain des Amours", "Gwada Marine", "Plage de Riviere Sens"];
let liensActGourbeyre = ["https://www.tripadvisor.fr/Attraction_Review-g3485145-d4268410-Reviews-Whale_Watching-Gourbeyre_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g3485145-d6415176-Reviews-Bains_des_Amours-Gourbeyre_Basse_Terre_Island_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g3485145-d7651527-Reviews-Gwada_Marine-Gourbeyre_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g3485145-d13847799-Reviews-Plage_De_Riviere_Sens-Gourbeyre_Basse_Terre_Island_Guadeloupe.html"];
let actGourbeyre = ["territoire/images/activites/cetace.png", "territoire/images/activites/bain.png", "territoire/images/activites/bateau.png", "territoire/images/activites/plage.png"];

let titresActStClaude = ["Musée de l'Abbaye", "Madatet Fishing", "Gorge de l'Abime", "Le Monde des Automates"];
let liensActStClaude = ["https://www.tripadvisor.fr/Attraction_Review-g1202869-d3620378-Reviews-Musee_de_l_Abbaye-Saint_Claude_Jura_Bourgogne_Franche_Comte.html", "https://www.tripadvisor.fr/Attraction_Review-g1644623-d5969450-Reviews-Madatet_Fishing-Saint_Claude_Basse_Terre_Island_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g1202869-d3458042-Reviews-Gorges_de_l_Abime-Saint_Claude_Jura_Bourgogne_Franche_Comte.html", "https://www.tripadvisor.fr/Attraction_Review-g1202869-d12804592-Reviews-Le_Monde_des_Automates-Saint_Claude_Jura_Bourgogne_Franche_Comte.html"];
let actStClaude = ["territoire/images/activites/musee.png", "territoire/images/activites/peche.png", "territoire/images/activites/cascade.png", "territoire/images/activites/robot.png"];

let titresActTerreDeBas = ["Iguana Locations", "Soleil des Iles", "Plage Crawen", "Gwadom Swing"];
let liensActTerreDeBas = ["https://www.tripadvisor.fr/Attraction_Review-g11977932-d14924256-Reviews-Iguana_Locations-Terre_de_Bas_Iles_des_Saintes_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g11977932-d12310805-Reviews-Soleil_des_Iles-Terre_de_Bas_Iles_des_Saintes_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g642245-d12788287-Reviews-Crawen-Terre_de_Haut_Iles_des_Saintes_Guadeloupe.html", "https://gwadom-swing.business.site/"];
let actTerreDeBas = ["territoire/images/activites/voiture.png", "territoire/images/activites/bateau.png", "territoire/images/activites/plage.png", "territoire/images/activites/nourriture.png"];

let titresActTerreDeHaut = ["Aqua-Blue", "Eglise Notre-Dame-de-l'Assomption", "Plage de Pompierre", "Malawy Excursions"];
let liensActTerreDeHaut = ["https://www.tripadvisor.fr/Attraction_Review-g642245-d14025042-Reviews-Aqua_Blue-Terre_de_Haut_Iles_des_Saintes_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g642245-d15676475-Reviews-Notre_Dame_de_l_Assomption_Church-Terre_de_Haut_Iles_des_Saintes_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g642245-d9858801-Reviews-Plage_de_Pompierre-Terre_de_Haut_Iles_des_Saintes_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g642245-d13832122-Reviews-Mawaly_Excursions-Terre_de_Haut_Iles_des_Saintes_Guadeloupe.html"];
let actTerreDeHaut = ["territoire/images/activites/voiture.png", "territoire/images/activites/eglise.png", "territoire/images/activites/plage.png", "territoire/images/activites/plongee.png"];

let titresActTroisRivieres = ["Musée Pop", "Jardin Dugré", "Fontaine de la place Pierre-Boucher", "Stade Stereo +"];
let liensActTroisRivieres = ["https://www.tripadvisor.fr/Attraction_Review-g155037-d2011461-Reviews-Musee_Pop-Trois_Rivieres_Quebec.html",  "https://www.tripadvisor.fr/Attraction_Review-g155037-d4938752-Reviews-Les_Jardins_Dugre-Trois_Rivieres_Quebec.html", "https://www.tripadvisor.fr/Attraction_Review-g155037-d15226273-Reviews-Place_Pierre_Boucher_Fountain-Trois_Rivieres_Quebec.html", "https://www.tripadvisor.fr/Attraction_Review-g155037-d12346496-Reviews-Stade_Stereo-Trois_Rivieres_Quebec.html"];
let actTroisRivieres = ["territoire/images/activites/musee.png", "territoire/images/activites/feuille.png", "territoire/images/activites/fontaine.png", "territoire/images/activites/stade.png"];

let titresActVieuxFort = ["Inspiration Plongee", "Le phare", "Bras-David River", "St.Rose Auto Rental Services"];
let liensActVieuxFort = ["https://www.tripadvisor.fr/Attraction_Review-g11959085-d11674374-Reviews-Inspiration_Plongee-Vieux_Fort_Basse_Terre_Island_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g11959085-d13287683-Reviews-Le_Phare-Vieux_Fort_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g11959085-d12850831-Reviews-Bras_David_River-Vieux_Fort_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g652398-d10483614-Reviews-St_Rose_Auto_Rental_Services-Vieux_Fort_Vieux_Fort_Quarter_St_Lucia.html"];
let actVieuxFort = ["territoire/images/activites/plongee.png", "territoire/images/activites/phare.png", "territoire/images/activites/cascade.png", "territoire/images/activites/voiture.png"];

let titresActVieuxHabitants = ["La Cascade Paris", "Caseneuve Maxi Catamaran", "Habitation La Grivelière", "Café Chaulet"];
let liensActVieuxHabitants = ["https://www.tripadvisor.fr/Attraction_Review-g1644665-d10110540-Reviews-La_Cascade_Paradis-Vieux_Habitants_Basse_Terre_Island_Guadeloupe.html",  "https://www.tripadvisor.fr/Attraction_Review-g1644665-d3841996-Reviews-Caseneuve_Maxi_Catamaran-Vieux_Habitants_Basse_Terre_Island_Guadeloupe.html", "https://www.tripadvisor.fr/Attraction_Review-g1644665-d3185068-Reviews-Domaine_de_l_Habitation_la_Griveliere-Vieux_Habitants_Basse_Terre_Island_Guadelo.html", "https://www.tripadvisor.fr/Attraction_Review-g1644665-d7740547-Reviews-Cafe_Chaulet_Musee_du_Cafe-Vieux_Habitants_Basse_Terre_Island_Guadeloupe.html"];
let actVieuxHabitants = ["territoire/images/activites/cascade.png", "territoire/images/activites/bateau.png", "territoire/images/activites/cabane.png", "territoire/images/activites/cafe.png"];

var titresAct = new Map();
titresAct.set(0, titresActBaillif);
titresAct.set(1, titresActBT);
titresAct.set(2, titresActBouillante);
titresAct.set(3, titresActCapesterreBelleEau);
titresAct.set(4, titresActGourbeyre);
titresAct.set(5, titresActStClaude);
titresAct.set(6, titresActTerreDeBas);
titresAct.set(7, titresActTerreDeHaut);
titresAct.set(8, titresActTroisRivieres);
titresAct.set(9, titresActVieuxFort);
titresAct.set(10, titresActVieuxHabitants);

var liensAct = new Map();
liensAct.set(0, liensActBaillif);
liensAct.set(1, liensActBT);
liensAct.set(2, liensActBouillante);
liensAct.set(3, liensActCapesterreBelleEau);
liensAct.set(4, liensActGourbeyre);
liensAct.set(5, liensActStClaude);
liensAct.set(6, liensActTerreDeBas);
liensAct.set(7, liensActTerreDeHaut);
liensAct.set(8, liensActTroisRivieres);
liensAct.set(9, liensActVieuxFort);
liensAct.set(10, liensActVieuxHabitants);

var activites = new Map();
activites.set(0, actBaillif);
activites.set(1, actBT);
activites.set(2, actBouillante);
activites.set(3, actCapesterreBelleEau);
activites.set(4, actGourbeyre);
activites.set(5, actStClaude);
activites.set(6, actTerreDeBas);
activites.set(7, actTerreDeHaut);
activites.set(8, actTroisRivieres);
activites.set(9, actVieuxFort);
activites.set(10, actVieuxHabitants);

window.addEventListener("load",init);

function ajtTitreCommune(i, divCommune){
    let titre = document.createElement("h1");
    titre.innerHTML = communes[i]
    titre.setAttribute("id", "titreCommune")
    titre.setAttribute("class", communes[i])
    divCommune.append(titre);
}

function ajtBlock1(i, divCommune){
    let nvDiv = document.createElement("div");
    nvDiv.setAttribute("id", "block1")
    divCommune.append(nvDiv);

    let logo = document.createElement("img");
    logo.src = logos[i]
    nvDiv.append(logo);

    let descr = document.createElement("p1");
    descr.innerHTML = descriptions[i]
    nvDiv.append(descr);
}

function ajtBlock2(i, divCommune){
    let nvDiv = document.createElement("div");
    nvDiv.setAttribute("id", "block2")
    divCommune.append(nvDiv);

    let maire = document.createElement("img");
    maire.src = maires[i]
    nvDiv.append(maire);

    let info = document.createElement("p1");
    info.innerHTML = infos[i]
    nvDiv.append(info);
}

function ajtTitreLN(divCommune){
    var titre = document.createElement("h2");
    titre.innerHTML = "Lieux Notables"
    titre.setAttribute("id", "LieuxNotables")
    divCommune.append(titre);
}

function ajtCarouselLN(i, divCommune){
    let sources = [];
    let titresImg = [];
    for (let j = 0; j < 3; ++j) {
        sources.push(imgLN.get(i)[j]);
        titresImg.push(nomsImgLN.get(i)[j]);
    }
    let nomCarousel = "carouselLN" + i;

    let divHTML = `<div id="${nomCarousel}" class="carousel slide" data-ride="carousel">
    <ol class="carousel-indicators">
        <li data-target="#${nomCarousel}" data-slide-to="0" class="active"></li>
        <li data-target="#${nomCarousel}" data-slide-to="1"></li>
        <li data-target="#${nomCarousel}" data-slide-to="2"></li>
    </ol>
    <div class="carousel-inner">
        <div class="carousel-item active">
        <img class="d-block w-100" src="${sources[0]}" alt="First slide">
        <div class="carousel-caption d-none d-md-block">
            <h4>${titresImg[0]}</h4>
        </div>
        </div>
        <div class="carousel-item">
        <img class="d-block w-100" src="${sources[1]}" alt="Second slide">
        <div class="carousel-caption d-none d-md-block">
            <h4>${titresImg[1]}</h4>
        </div>
        </div>
        <div class="carousel-item">
        <img class="d-block w-100" src="${sources[2]}" alt="Third slide">
        <div class="carousel-caption d-none d-md-block">
            <h4>${titresImg[2]}</h4>
        </div>
        </div>
    </div>
    <a class="carousel-control-prev" href="#${nomCarousel}" role="button" data-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="sr-only">Previous</span>
     </a>
    <a class="carousel-control-next" href="#${nomCarousel}" role="button" data-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="sr-only">Next</span>
    </a>
    </div>`

    let nvDiv = document.createElement("div");
    nvDiv.innerHTML = divHTML;
    divCommune.append(nvDiv);
}

function ajtTitreAct(divCommune){
    var titre = document.createElement("h2");
    titre.innerHTML = "Activités"
    titre.setAttribute("id", "Activités")
    divCommune.append(titre);
}

function ajtActivités(i, divCommune){
    let globalAct = document.createElement("div");
    globalAct.setAttribute("id", "Activites");

    for (let j = 0; j < 4; ++j) {

        let nvDiv = document.createElement("div");
        nvDiv.setAttribute("id", "Activite");

        let titre = document.createElement("h6");
        titre.innerHTML = titresAct.get(i)[j];
        nvDiv.append(titre);

        let lien = document.createElement("a");
        lien.setAttribute("href", liensAct.get(i)[j]);

        let act = document.createElement("img");
        act.src = activites.get(i)[j];
        
        lien.append(act);
        nvDiv.append(lien);
        globalAct.append(nvDiv);
    }
    divCommune.append(globalAct);
}

function mouseOverLegendeCarte(){
    communes.forEach((elt) => {
        
        let zone = document.getElementById(elt);
        zone.addEventListener('mouseover', () => {
            const legende = document.getElementById("legende");
            legende.innerText = elt;
            legende.style.display = 'block';
            const decalage = 5;
            legende.style.left = `${event.pageX + decalage}px`;
            legende.style.top = `${event.pageY + decalage/decalage}px`;
        });
        
        zone.addEventListener('mouseout', () => {
            const legende = document.getElementById('legende');
            legende.style.display = 'none';
        });

    });
}

function mouseOverDivCommunes(){
    communes.forEach((elt) => {
        
        let divC = document.getElementById('div' + elt);
        divC.addEventListener('mouseover', () => {
            let sideBarItemC = document.getElementById('si' + elt);
            sideBarItemC.style.backgroundColor = 'rgb(119, 119, 189)';
        });
        
        divC.addEventListener('mouseout', () => {
            let sideBarItemC = document.getElementById('si' + elt);
            sideBarItemC.style.backgroundColor = 'rgb(154, 188, 218)';
        });

    });

    let divCI = document.getElementById('blockCarte');
        divCI.addEventListener('mouseover', () => {
            let sideBarItemCI = document.getElementById('CI');
            sideBarItemCI.style.backgroundColor = 'rgb(119, 119, 189)';
        });
        
        divCI.addEventListener('mouseout', () => {
            let sideBarItemCI = document.getElementById('CI');
            sideBarItemCI.style.backgroundColor = 'rgb(154, 188, 218)';
        });

}

function onClickCarte(){
    communes.forEach((elt) => {
        
        let zone = document.getElementById(elt);
        zone.addEventListener('click', () => {
            const destination = document.getElementsByClassName(elt);
            destination[0].scrollIntoView({behavior: 'smooth'});
        });
    });
}

function allerA(i){

    if (i == -1){
        let destination = document.getElementById('blockCarte');
        destination.scrollIntoView({behavior: 'smooth'});
    }
    else{
        let destination = document.getElementsByClassName(communes[i]);
        destination[0].scrollIntoView({behavior: 'smooth'});
    }
}

function init(){
    var global = document.getElementById("global")
    let navBar = document.getElementsByClassName('navbar')[0];

    for (let i = 0; i < communes.length; ++i) { 

        let divCommune = document.createElement("div");
        divCommune.setAttribute("id", "div" + communes[i]);
        divCommune.setAttribute("class", "divCommune");

        ajtTitreCommune(i, divCommune);
        ajtBlock1(i, divCommune);
        ajtBlock2(i, divCommune);
        ajtTitreLN(divCommune);
        ajtCarouselLN(i, divCommune);
        ajtTitreAct(divCommune);
        ajtActivités(i, divCommune);

        global.append(divCommune);
    }

    mouseOverLegendeCarte();
    onClickCarte();
    mouseOverDivCommunes();
}
