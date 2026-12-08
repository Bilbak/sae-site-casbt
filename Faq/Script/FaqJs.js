const ConteneurQuestions = document.getElementsByClassName('conteneurQuestion'); 
const Questions = document.getElementsByClassName("question");
const Reponses = document.getElementsByClassName("reponse");
const Icons = document.getElementsByClassName("icon");
const Recherche = document.getElementById('recherche');
const BoutonRecherche = document.getElementById('boutonRecherche');
const TitreQuestion = document.getElementsByClassName("titreQuestion");
const bouton = document.getElementById("btn-hamburger");
const Navbar = document.querySelector(".Scroll_nav-links");

//Question OUVERTE (on/OFF Darkmode)
const couleurOuvrirFaible = "rgb(230, 208, 254)";
const couleurOuvrir = "rgb(190, 242, 224)";

//Question FERMEE (on/OFF Darkmode)
const couleurFermerFaible = "rgb(104, 104, 167)"; 
const couleurFermer = "rgb(255, 255, 255)" ; 

//Icon 
const couleurIconFermer = "rgb(0, 0, 0)";
const couleurIconOpen = "rgb(0, 0, 255)";

window.addEventListener("load", init);
  
function init(){
    underLine();

    //ajouter chaque question evenements ouvrir fermer
    for(let i=0; i<Questions.length; i++){
        Questions[i].addEventListener("click", function(){

            const styles = getComputedStyle(Reponses[i]);
            const hauteur = parseInt(styles.getPropertyValue('height'));
            const hauteurBordure = Reponses[i].scrollHeight;

            if (hauteur != hauteurBordure ){
                //ouvrir
                if (document.body.classList.contains('darkmode')){
                    ouvrirQuestion(i, couleurOuvrirFaible, hauteurBordure);}
                else {
                    ouvrirQuestion(i, couleurOuvrir, hauteurBordure);}
            }
            else {
                //fermer
                if (document.body.classList.contains('darkmode')){
                    fermerQuestion(i, couleurFermerFaible);}
                else {
                    fermerQuestion(i, couleurFermer);}
            }
        })
    }
    BoutonRecherche.addEventListener('click', () => {
        rechercherQuestions()})
    bouton.addEventListener('click', Scroll_Menu);

    const body = document.querySelector('body');
    const btn = document.querySelector('.btn');
    const icon = document.querySelector('.btn_icon');

    btn.addEventListener('click', () => {
        body.classList.toggle("darkmode");
        icon.classList.add("animated"); // Quand le bouton est cliqué, on l'anime
    
        if (body.classList.contains("darkmode")) { // Si l'utilisateur a choisi le darkmode,
            for(let i=0; i<Questions.length; i++){
                fermerQuestion(i, couleurFermerFaible);
            }
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            for(let i=0; i<Questions.length; i++){
                fermerQuestion(i, couleurFermer);
            }
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
        setTimeout( () => {icon.classList.remove("animated");}, 500) // Toutes les 0,5 secondes, on enlève la classe qui anime. Autrement dit, à la fin de l'animation, on enlève la classe qui l'anime
    })
}

function fermerAllQuestions(){
    console.log("reset Order");
    for(let i=0; i<Questions.length; i++){
        const styles = getComputedStyle(Reponses[i])
        const hauteur = parseInt(styles.getPropertyValue('height'));
        if (hauteur != 0){
            //fermer les questions ouvertes
            if (document.body.classList.contains('darkmode')){
                fermerQuestion(i, couleurFermerFaible);}
            else {
                fermerQuestion(i, couleurFermer);}
        }
    }
}

function fermerQuestion(indiceQuestion, couleur) {
    console.log("fermer");
    Reponses[indiceQuestion].style.height = 0 + "px";                
    Icons[indiceQuestion].style.transform = 'rotate(0deg)'
    Icons[indiceQuestion].style.color = couleurIconFermer;
    ConteneurQuestions[indiceQuestion].style.backgroundColor = couleur;
}


function ouvrirQuestion(indiceQuestion, couleur, hauteurBordure) {
    console.log("open");
    Reponses[indiceQuestion].style.height = hauteurBordure + "px";
    Icons[indiceQuestion].style.transformOrigin = 'center center'
    Icons[indiceQuestion].style.transform = 'rotate(135deg)';
    Icons[indiceQuestion].style.color = couleurIconOpen;
    ConteneurQuestions[indiceQuestion].style.backgroundColor = couleur;
}

function rechercherQuestions(){

    var textSansEspace = Recherche.value.trim();

    if (textSansEspace === ''){
        return;
    }

    //reset Question
    fermerAllQuestions();

    var text = Recherche.value.toLocaleLowerCase();

    // Créez un tableau pour stocker les questions (Id) correspondantes
    var matchingQuestions = [];

    for(let i=0; i<Questions.length; i++){
        var textQuestion = TitreQuestion[i].textContent.toLocaleLowerCase();

        //console.log(textQuestion);

        var motTrouver = text.split(' ');
        var isMatch = motTrouver.every(mot => textQuestion.includes(mot));
        //Ce code utilise every, qui renvoie true seulement si toutes les invocations de la 
        //fonction de rappel retournent true. Dans ce cas, la fonction de rappel est celle qui vérifie 
        //si chaque mot (mot-clé) est inclus dans la Le titre de la question en utilisant 
        //includes. Si l'un des mots-clés n'est pas trouvé dans la chaîne de texte, includes 
        //renverra false, et every renverra finalement false, indiquant que tous les mots-clés 
        //ne sont pas présents dans la chaîne de texte.

        if (isMatch){
            matchingQuestions.push(i);
        }
    }

    console.log(matchingQuestions.length);
    for(let i=0; i<matchingQuestions.length; i++){
        var indice = matchingQuestions[i];
        const styles = getComputedStyle(Reponses[indice]);
        const hauteur = parseInt(styles.getPropertyValue('height'));
        const hauteurBordure = Reponses[indice].scrollHeight;
        //ouvrir
        if (document.body.classList.contains('darkmode')){
            ouvrirQuestion(indice, couleurOuvrirFaible, hauteurBordure);}
        else {
            ouvrirQuestion(indice, couleurOuvrir, hauteurBordure);}
    }
}


function Scroll_Menu(){
    var margin = parseInt(Navbar.style.marginLeft);

    if (margin == 0){
        //Fermer
        Navbar.style.marginLeft = "-100%";
    }
    else {
        //Ouvrire
        Navbar.style.marginLeft = "0%";
    }
    
}

function underLine(){
    
const elementsTQ = document.querySelectorAll(".titreQuestion");

elementsTQ.forEach((element) => {
  element.addEventListener('mouseover', () => {
    element.classList.add('underline');
  });
});
}