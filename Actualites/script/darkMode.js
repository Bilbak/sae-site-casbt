window.addEventListener("load", function() {
    const body = document.querySelector('body');
    const btnDM = document.querySelector('.btnDM');
    const icon = document.querySelector('.btnDM_icon');

    btnDM.addEventListener('click', function () {
        body.classList.toggle("darkmode");
        icon.classList.add("animated"); // Quand le bouton est cliqué, on l'anime

        if (body.classList.contains("darkmode")) { // Si l'utilisateur a choisi le darkmode,
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }

        setTimeout( function () {icon.classList.remove("animated");}, 500); // Toutes les 0,5 secondes, on enlève la classe qui anime. Autrement dit, à la fin de l'animation, on enlève la classe qui l'anime
    });
});