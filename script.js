/* CURSOR */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

/* TYPING */

new Typed('#typed', {

    strings: [

        'Diseño web futurista.',
        'Branding premium.',
        'Experiencias visuales modernas.',
        'Publicidad para influencers.'

    ],

    typeSpeed:50,
    backSpeed:30,
    loop:true

});

/* CARD EFFECT */

const cards = document.querySelectorAll(
".card, .price-card, .portfolio-card, .stat-box"
);

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
        radial-gradient(
            circle at ${x}px ${y}px,
            rgba(123,44,255,0.25),
            rgba(255,255,255,0.04)
        )
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background =
        "rgba(255,255,255,0.04)";

    });

});

/* HEADER */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background =
        "rgba(0,0,0,0.7)";

    }else{

        header.style.background =
        "rgba(0,0,0,0.25)";

    }

});