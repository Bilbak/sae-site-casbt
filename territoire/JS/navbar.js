window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

window.addEventListener("load", function (){
    const menuHamburger = document.querySelector(".btn-hamburger");
    const navLinks = document.querySelector(".nav-links");

    menuHamburger.addEventListener('click',function () {
        navLinks.classList.toggle('mobile-menu');
    });
});