window.addEventListener("load",init);

function init(){
    const links = document.querySelectorAll('.menu a');

    links.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        
        document.body.classList.add('page-transition');
        
        setTimeout(() => {
        window.location.href = link.href;
        }, 300); 
    });
    });
}
