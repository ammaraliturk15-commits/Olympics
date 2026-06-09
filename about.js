const hiddenElements = document.querySelectorAll('.hidden');

window.addEventListener('scroll', showElements);

showElements();

function showElements(){

    const triggerBottom = window.innerHeight * 0.85;

    hiddenElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        if(elementTop < triggerBottom){

            element.classList.add('show');

        }

    });

}