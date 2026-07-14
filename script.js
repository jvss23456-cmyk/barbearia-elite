// Menu muda de cor ao rolar a página
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#000";
    } else {
        header.style.background = "transparent";
    }
});

// Animação ao aparecer
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("mostrar");
        }

    });

});

sections.forEach(section => {

    section.classList.add("esconder");

    observer.observe(section);

});