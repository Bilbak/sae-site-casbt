window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const Liens = {
    Facebook : "https://www.facebook.com",
    Twitter : "https://www.twitter.com" ,
    Insta :  "https://www.instagram.com" ,

    Accueil : "" ,
    Actualites : "" ,
    Blog : "",
    Contact: "",

    Tarifs_et_reglement : "",
    Faq : "",

};

const Data = {

    font : "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",

    Copyright : "Copyright © 2023 CASBT",
    CouleurFooter : "rgb(7, 7, 86)",
    CouleurFooterCopyright : "rgb(0, 0, 32)",
    CouleurTexteCopright : "rgb(255,255,255)",
    CouleurTexte : "rgb(255, 176, 176)",
    CouleurTexteTitre : "rgb(255,255,255)"
};

const footerHTML = `
<div id="footer_Contenus_footer">
<div id="footer_Contenus_1">
    <img src="Actualites/Images/footer/CASBT.png" id="footer_logoCommu" alt="Logo de la communauté"> 
    <p> Communauté d'Agglomération GRAND SUD CARAIBE </p>

    <div id="footer_Logos"> 
        <a class="footer_a" href= ${Liens.Facebook} > 
            <img src="Actualites/Images/footer/Facebook.png" alt="Logo Facebook">     
        </a>
        <a class="footer_a" href= ${Liens.Facebook}>
            <img src="Actualites/Images/footer/Twitter.png" alt="Logo Twitter"> 
        </a>
        <a class="footer_a" href=${Liens.Facebook}>
            <img src="Actualites/Images/footer/Instagram.png" alt="Logo Instagram"> 
        </a>   
    </div>
</div>
<div id="footer_Contenus_2">
    <h5 id="footer_Titre2">Liens rapides</h3>
    <ul>
        <li><a class="footer_a" href=${Liens.Accueil}>Accueil</a></li>
        <li><a class="footer_a" href=${Liens.Actualités}>Actualités</a></li>
        <li><a class="footer_a" href=${Liens.Blog}>Blog</a></li>
        <li><a class="footer_a" href=${Liens.Contact}>contact</a></li>
    </ul>
</div>
<div id="footer_Contenus_3">
    <h5 id="footer_Titre3">Informations</h3>
    <ul>
        <li><a class="footer_a" href=${Liens.Tarif_et_règlement}>Tarifs et règlement</a></li>
        <li><a class="footer_a" href=${Liens.Faq}>FAQ</a></li>
    </ul>
</div>
</div>
<div id="footer_Copyright_footer">
<p> ${Data.Copyright} </p>
</div>
`;

const footerStyle = `
    
footer {
    background-color: ${Data.CouleurFooter};
    color: ${Data.CouleurTexte};
    font-family:  ${Data.font};
    clear: both;
}

#footer_Copyright_footer {
    background-color: ${Data.CouleurFooterCopyright}; 
}

#footer_Copyright_footer p {
    color: ${Data.CouleurTexteCopright};
    padding: 1%;
    margin-left: 2%;
    margin-bottom: 0px;
}

#footer_Contenus_footer {
    padding: 1%;
    display: flex;
}

#footer_Contenus_footer  ul {
    list-style-type: none;
    padding: 0;
}

#footer_Titre2 {
    color :  ${Data.CouleurTexteTitre};
    font-size: 15px;
    width: 200%;
    text-align: left;
    padding-right: 30%;
    position: relative;
    bottom: 5%; 
}

#footer_Titre3 {
    color :  ${Data.CouleurTexteTitre};
    font-size: 15px;
    text-align: left;
    position: relative;
    bottom: 8%; 
}

#footer_Contenus_footer li {
    padding: 11% 11% 11% 0%;  
}

#footer_Contenus_1 p {
    margin : 2% 0% 3% 0%
}

#footer_Logos {
    text-align: left;
}

#footer_Logos img {
     margin-right: 1%;
}

.footer_a {
    text-decoration: none;
    color: ${Data.CouleurTexte};
    font-size: 13px;
}

#footer_Contenus_1 {
   padding: 2%;
   margin-right: 20% ;
}

#footer_Contenus_2 {
    font-size: 80%;
    padding: 2%;
    margin-right: 20% ;
    height: fit-content;
}

#footer_Contenus_3 {
    padding: 2%;
    height: fit-content;
    margin-right: 100px;
}


@media screen and (max-width: 1290px ) {
    #footer_Contenus_2, #footer_Contenus_3{
        position: relative;
        top: 30px;
    }
}

@media screen and (max-width: 700px ) {
    #footer_Contenus_2 {
        margin-right: 15% ;
    }
}




/*Iphone*/
@media screen and (max-width: 600px ) {
    #footer_Contenus_1, #footer_Contenus_2, #footer_Contenus_3{
        size: 5%;
    }


    #footer_Copyright_footer p {
        font-size: 10px;
    }

    #footer_Contenus_1 {
        padding: 2%;
        margin-right: 5% ;
   }

    #footer_Contenus_1 p {
        font-size: 10px;
    }

    #footer_Logos img {
        width: 10%;
    }

    #footer_Contenus_2 {
        margin-right: 5% ;
        position: relative;
        top: 10px;
        margin-left: 5%;
    }

    #footer_Contenus_3 {
        position: relative;
        top: 10px;
        margin-right: 0px;
    }

    .footer_a {
        font-size: 10px;
    }

    #footer_Titre2 , #footer_Titre3{
        font-size: 10px;
    }

}

@media screen and (max-width: 310px ) {
    #footer_Titre2 , #footer_Titre3{
        font-size: 5px;
    }

    #footer_Contenus_2 {
        margin-right: 20px ;
        position: relative;
        top: 10px;
        margin-left: 0;
    }

    #footer_Contenus_3 {
        position: relative;
        top: 10px;
    }

    #footer_logoCommu{
        height: 35px;
    }

    #footer_Contenus_1 p {
        width : 20px;
        font-size: 5px;
        margin: 0%;
    }   
    .footer_a {
        font-size: 5px;
    }

    #footer_Contenus_1 {  
      margin-right: 10px ;
   }

   #footer_Contenus_footer li {
    /* background-color: rgb(0, 0, 0); */
    padding: 0%;
    margin: 0%;
    font-size: 10px;
    }

    #footer_Copyright_footer p {
        font-size: 20%;
    }

    #footer_Logos {
      text-align: left;
      width : 40px;
    }

    #footer_Logos img {
        height : 10px;
        width : 10px;
        
  }
}



/*Plus Petit*/
@media screen and (max-width: 150px ) {

    #footer_Contenus_2 {
        margin-right: 1% ;
    }

    #footer_Contenus_3 {
        position: relative;
        top: 10px;
    }

    #footer_logoCommu{
        height: 35px;
    }

    #footer_Contenus_1 p {
        width : 20px;
        font-size: 5px;
        margin: 0%;
    }   
    .footer_a {
        font-size: 5px;
    }

    #footer_Contenus_1 {  
      margin-right: 0px ;
   }

    #footer_Copyright_footer p {
        font-size: 10%;
    }
}
`;



// Créez une balise <style>
const styleTag = document.createElement("style");

// Ajoutez le code CSS à la balise <style>
styleTag.innerHTML = footerStyle;


window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

window.addEventListener("load", function (){
    document.getElementById("monFooter").innerHTML = footerHTML;
    document.head.appendChild(styleTag);
    const menuHamburger = document.querySelector(".btn-hamburger");
    const navLinks = document.querySelector(".nav-links");

    menuHamburger.addEventListener('click',function () {
        navLinks.classList.toggle('mobile-menu');
    });
});