const Liens = {
    Facebook : "https://www.facebook.com",
    Twitter : "https://www.instagram.com" ,
    insta :  "https://www.instagram.com" ,

    Accueil : "" , 
    Actualités : "" ,
    Blog : "",
    Contact: "",

    Tarif_et_rèfglement : "",
    Faq : "",

}

const Data = {

    font : "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",

    Copyright : "Copyright © 2023 CASBT",
    CouleurFooter : "rgb(7, 7, 86)",
    CouleurFooterCopyright : "rgb(0, 0, 32)",
    CouleurTexteCopright : "rgb(255,255,255)",
    Couleurtexte : "rgb(255, 176, 176)",
    CouleurTexteTitre : "rgb(255,255,255)"
}

const footerHTML = `
<div id="Contenus_footer">
<div id="Contenus_1">
    <img src="territoire/images/footer/CASBT.png" id = "logoCommu" alt="Logo de la communauté"> 
    <p> Communauté d'Agglomération GRAND SUD CARAIBE </p>

    <div id="Logos"> 
        <a href= ${Liens.Facebook} > 
            <img src="territoire/images/footer/Facebook.png" alt="Logo Facebook">     
        </a>
        <a href= ${Liens.Facebook}>
            <img src="territoire/images/footer/Twitter.png" alt="Logo Twitter"> 
        </a>
        <a href=${Liens.Facebook}>
            <img src="territoire/images/footer/Instagram.png" alt="Logo Instagrame"> 
        </a>   
    </div>
</div>
<div id="Contenus_2">
    <h5 id="Titre2">Liens rapide</h3>
    <ul>
        <li><a href=${Liens.Accueil}>Accueil</a></li>
        <li><a href=${Liens.Actualités}>Actualités</a></li>
        <li><a href=${Liens.Blog}>Blog</a></li>
        <li><a href=${Liens.Contact}>contact</a></li>
    </ul>
</div>
<div id="Contenus_3">
    <h5 id="Titre3">Informations</h3>
    <ul>
        <li><a href=${Liens.Tarif_et_rèfglement}>Tarifs et règlement</a></li>
        <li><a href=${Liens.Faq}>FAQ</a></li>
    </ul>
</div>
</div>
<div id="Copyright_footer">
<p> ${Data.Copyright} </p>
</div>
`;

const footerStyle = `
    
#monFooter {
    background-color: ${Data.CouleurFooter};
    color: ${Data.Couleurtexte};
    font-family:  ${Data.font};
}

#Copyright_footer {
    background-color: ${Data.CouleurFooterCopyright}; 
}

#Copyright_footer p {
    color: ${Data.CouleurTexteCopright};
    padding: 1%;
    margin-left: 2%;
}

#Contenus_footer {
    padding: 1%;
    display: flex;
}

#Contenus_footer  ul {
    list-style-type: none;
}

#Titre2 {
    color :  ${Data.CouleurTexteTitre};
    font-size: 15px;
    width: 200%;
    text-align: left;
    padding-right: 30%;
    position: relative;
    bottom: 5%; 
}

#Titre3 {
    color :  ${Data.CouleurTexteTitre};
    font-size: 15px;
    text-align: left;
    position: relative;
    bottom: 8%; 
}

#Contenus_footer li {
    padding: 11% 11% 11% 0%;  
}

#Contenus_1 p {
    margin : 2% 0% 3% 0%
}

#Logos {
    text-align: left;
}

#Logos img {
     margin-right: 1%;
}

#monFooter a {
    text-decoration: none;
    color: ${Data.Couleurtexte};
    font-size: 13px;
}

#Contenus_1 {
   padding: 2%;
   margin-right: 20% ;
}

#Contenus_2 {
    font-size: 80%;
    padding: 2%;
    margin-right: 20% ;
    height: fit-content;
}

#Contenus_3 {
    padding: 2%;
    height: fit-content;
    margin-right: 100px;
}


@media screen and (max-width: 1290px ) {
    #Contenus_2, #Contenus_3{
        position: relative;
        top: 30px;
    }
}

@media screen and (max-width: 700px ) {
    #Contenus_2 {
        margin-right: 15% ;
    }
}




/*Iphone*/
@media screen and (max-width: 600px ) {
    #Contenus_1, #Contenus_2, #Contenus_3{
        size: 5%;
    }


    #Copyright_footer p {
        font-size: 10px;
    }

    #Contenus_1 {
        padding: 2%;
        margin-right: 5% ;
   }

    #Contenus_1 p {
        font-size: 10px;
    }

    #Logos img {
        width: 10%;
    }

    #Contenus_2 {
        margin-right: 5% ;
        position: relative;
        top: 10px;
        margin-left: 5%;
    }

    #Contenus_3 {
        position: relative;
        top: 10px;
        margin-right: 0px;
    }

    #monFooter a {
        font-size: 10px;
    }

    #Titre2 , #Titre3{
        font-size: 10px;
    }
}

@media screen and (max-width: 310px ) {
    #Titre2 , #Titre3{
        font-size: 5px;
    }
    #Contenus_2 {
        margin-right: 20px ;
        position: relative;
        top: 10px;
        margin-left: 0;
    }
    #Contenus_3 {
        position: relative;
        top: 10px;
    }
    #logoCommu{
        height: 35px;
    }
    #Contenus_1 p {
        width : 20px;
        font-size: 5px;
        margin: 0%;
    }   
    #monFooter a {
        font-size: 5px;
    }
    #Contenus_1 {  
      margin-right: 10px ;
   }
   #Contenus_footer li {
    /* background-color: rgb(0, 0, 0); */
    padding: 0%;
    margin: 0%;
    font-size: 10px;
    }
    #Copyright_footer p {
        font-size: 20%;
    }
    #Logos {
      text-align: left;
      width : 40px;
    }
    #Logos img {
        height : 10px;
        width : 10px;
        
  }
}
/*Plus Petit*/
@media screen and (max-width: 150px ) {
    #Contenus_2 {
        margin-right: 1% ;
    }
    #Contenus_3 {
        position: relative;
        top: 10px;
    }
    #logoCommu{
        height: 35px;
    }
    #Contenus_1 p {
        width : 20px;
        font-size: 5px;
        margin: 0%;
    }   
    #monFooter a {
        font-size: 5px;
    }
    #Contenus_1 {  
      margin-right: 0px ;
   }
    #Copyright_footer p {
        font-size: 10%;
    }
}
`;



// Créez une balise <style>
const styleTag = document.createElement("style");

// Ajoutez le code CSS à la balise <style>
styleTag.innerHTML = footerStyle;


window.addEventListener("load", function(){
    document.getElementById("monFooter").innerHTML = footerHTML;
    document.head.appendChild(styleTag);  
});
