window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

document.getElementById("subscribe-btn").addEventListener('click', function() {
    let textInput = document.querySelector('.email-input');
    textInput.value = "";
});

const menuHamburger = document.querySelector(".btn-hamburger")
const navLinks = document.querySelector(".nav-links")
 
menuHamburger.addEventListener('click',()=>{
    navLinks.classList.toggle('mobile-menu');
})
