/* ==================================================
   NATHALIA ❤️ | 5 ANOS DE NÓS
   SCRIPT FINAL
================================================== */


/* ==================================================
   ELEMENTOS
================================================== */

const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const siteContent = document.getElementById("siteContent");
const music = document.getElementById("music");

const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");

const reasonBox = document.getElementById("reasonBox");
const newReason = document.getElementById("newReason");


/* ==================================================
   ENTRADA
================================================== */

enterBtn.addEventListener("click", () => {

    intro.style.transition = "opacity 1s ease";
    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";

        siteContent.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

    music.play().catch(() => {
        console.log("Autoplay bloqueado.");
    });

});


/* ==================================================
   CONTADOR DE RELACIONAMENTO
================================================== */

const relationshipDate =
new Date("2021-06-12T00:00:00");

function updateRelationshipCounter() {

    const now = new Date();

    const diff =
    now - relationshipDate;

    const totalSeconds =
    Math.floor(diff / 1000);

    const years =
    Math.floor(
        totalSeconds /
        (60 * 60 * 24 * 365.25)
    );

    const days =
    Math.floor(
        diff / (1000 * 60 * 60 * 24)
    );

    const hours =
    Math.floor(
        (diff / (1000 * 60 * 60)) % 24
    );

    const minutes =
    Math.floor(
        (diff / (1000 * 60)) % 60
    );

    const seconds =
    Math.floor(
        (diff / 1000) % 60
    );

    document.getElementById("years").textContent =
    years;

    document.getElementById("days").textContent =
    days;

    document.getElementById("hours").textContent =
    hours;

    document.getElementById("minutes").textContent =
    minutes;

    document.getElementById("seconds").textContent =
    seconds;
}

updateRelationshipCounter();

setInterval(
    updateRelationshipCounter,
    1000
);


/* ==================================================
   CARTA
================================================== */

openLetter.addEventListener("click", () => {

    if(letter.style.display === "block"){

        letter.style.display = "none";

        openLetter.innerText =
        "Abrir Carta";

    }else{

        letter.style.display = "block";

        openLetter.innerText =
        "Fechar Carta";

        letter.scrollIntoView({
            behavior:"smooth"
        });

    }

});


/* ==================================================
   MOTIVOS
================================================== */

const reasons = [

"❤️ Seu sorriso",
"❤️ Seu olhar",
"❤️ Seu abraço",
"❤️ Sua risada",
"❤️ Sua inteligência",
"❤️ Seu coração",
"❤️ Seu jeito de me olhar",
"❤️ Sua força",
"❤️ Sua bondade",
"❤️ Sua sinceridade",

"❤️ Porque você me entende",
"❤️ Porque você me apoia",
"❤️ Porque você me inspira",
"❤️ Porque você acredita em mim",
"❤️ Porque você me faz feliz",

"❤️ Porque você é linda",
"❤️ Porque você é incrível",
"❤️ Porque você é única",
"❤️ Porque você é especial",
"❤️ Porque você é meu lar",

"❤️ Porque você é uma mãe maravilhosa",
"❤️ Porque Theo tem a melhor mãe do mundo",
"❤️ Porque você cuida da nossa família",

"❤️ Porque juntos realizamos sonhos",
"❤️ Porque você faz os dias melhores",
"❤️ Porque você transforma qualquer lugar em casa",

"❤️ Porque você me completa",
"❤️ Porque você é minha melhor amiga",
"❤️ Porque você é minha parceira",

"❤️ Porque eu escolheria você novamente",
"❤️ Porque eu escolheria você mil vezes",

"❤️ Porque nossa história é linda",
"❤️ Porque nossa família é linda",

"❤️ Porque você mudou minha vida",
"❤️ Porque você trouxe Theo ao mundo",

"❤️ Porque você faz meu coração sorrir",
"❤️ Porque você é meu presente diário",

"❤️ Porque você é você"
];

newReason.addEventListener("click", () => {

    const randomReason =
    reasons[
        Math.floor(
            Math.random() *
            reasons.length
        )
    ];

    reasonBox.innerHTML =
    randomReason;

});


/* ==================================================
   TEXTO FINAL DIGITANDO
================================================== */

const finalText =

`Nathalia...

Em 12 de Junho de 2021 começamos nossa história.

Em 16 de Abril de 2025 recebemos nosso maior presente:

Theo.

Hoje celebramos 5 anos de amor.

Mas acima de tudo...

Celebramos a família que construímos juntos.

Eu escolheria você novamente.

E novamente.

E novamente.

Porque a minha história favorita
é a nossa.

❤️`;

const typingElement =
document.getElementById("typingText");

let typingStarted = false;

function startTyping(){

    if(typingStarted) return;

    typingStarted = true;

    let index = 0;

    function type(){

        if(index < finalText.length){

            typingElement.innerHTML +=
            finalText.charAt(index);

            index++;

            setTimeout(type, 45);

        }

    }

    type();
}

const finalSection =
document.querySelector(".final-message");

const typingObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            startTyping();

        }

    });

},

{
    threshold:0.35
}

);

typingObserver.observe(
    finalSection
);


/* ==================================================
   REVEAL APPLE STYLE
================================================== */

const revealElements =
document.querySelectorAll("section");

revealElements.forEach(el=>{

    el.classList.add("reveal");

});

const revealObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add(
                "active"
            );

        }

    });

},

{
    threshold:0.15
}

);

revealElements.forEach(el=>{

    revealObserver.observe(el);

});


/* ==================================================
   LIGHTBOX
================================================== */

const galleryImages =
document.querySelectorAll(
".gallery-grid img"
);

const lightbox =
document.querySelector(".lightbox");

const lightboxImage =
document.querySelector(
".lightbox img"
);

const lightboxClose =
document.querySelector(
".lightbox-close"
);

galleryImages.forEach(image=>{

    image.addEventListener(
    "click",
    ()=>{

        lightbox.classList.add(
        "active"
        );

        lightboxImage.src =
        image.src;

    });

});

if(lightboxClose){

    lightboxClose.addEventListener(
    "click",
    ()=>{

        lightbox.classList.remove(
        "active"
        );

    });

}

if(lightbox){

    lightbox.addEventListener(
    "click",
    (e)=>{

        if(e.target === lightbox){

            lightbox.classList.remove(
            "active"
            );

        }

    });

}


/* ==================================================
   CORAÇÕES NO MOUSE
================================================== */

document.addEventListener(
"mousemove",
(e)=>{

    if(Math.random() > 0.82){

        const heart =
        document.createElement("div");

        heart.classList.add(
        "heart"
        );

        heart.innerHTML = "❤️";

        heart.style.left =
        e.clientX + "px";

        heart.style.top =
        e.clientY + "px";

        document.body.appendChild(
        heart
        );

        setTimeout(()=>{

            heart.remove();

        },1500);

    }

});


/* ==================================================
   FUNDO ESTRELADO
================================================== */

const canvas =
document.getElementById("stars");

const ctx =
canvas.getContext("2d");

function resizeCanvas(){

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;
}

resizeCanvas();

const stars = [];

for(let i = 0; i < 250; i++){

    stars.push({

        x:
        Math.random() *
        canvas.width,

        y:
        Math.random() *
        canvas.height,

        radius:
        Math.random() * 2,

        speed:
        Math.random() * 0.4 + 0.1

    });

}

function animateStars(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "#ffffff";

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        star.y += star.speed;

        if(star.y >
        canvas.height){

            star.y = 0;

            star.x =
            Math.random() *
            canvas.width;

        }

    });

    requestAnimationFrame(
        animateStars
    );
}

animateStars();


/* ==================================================
   PÉTALAS
================================================== */

const petals =
document.getElementById(
"petals"
);

function createPetal(){

    const petal =
    document.createElement(
    "div"
    );

    petal.innerHTML = "🌹";

    petal.style.position =
    "fixed";

    petal.style.left =
    Math.random() * 100 + "vw";

    petal.style.top =
    "-50px";

    petal.style.fontSize =
    Math.random() * 12 + 16 + "px";

    petal.style.pointerEvents =
    "none";

    petals.appendChild(
    petal
    );

    const duration =
    Math.random() * 5000 + 6000;

    petal.animate(

    [

    {
        transform:
        "translateY(0px) rotate(0deg)"
    },

    {
        transform:
        `translateY(${window.innerHeight + 100}px)
        rotate(360deg)`
    }

    ],

    {
        duration:
        duration,

        easing:
        "linear"
    }

    );

    setTimeout(()=>{

        petal.remove();

    }, duration);

}

setInterval(
createPetal,
900
);


/* ==================================================
   RESIZE
================================================== */

window.addEventListener(
"resize",
resizeCanvas
);
/* ==========================================
   FINAL CINEMATOGRÁFICO
========================================== */

const foreverContainer =
document.querySelector(
".forever-container"
);

const foreverText =
document.getElementById(
"foreverText"
);

const goldSubtitle =
document.querySelector(
".gold-subtitle"
);

function showForeverScene(){

    if(!foreverContainer) return;

    foreverContainer.classList.add(
    "show"
    );

    setTimeout(()=>{

        foreverText.animate(

        [
            {
                opacity:0,
                letterSpacing:"0px"
            },

            {
                opacity:1,
                letterSpacing:"8px"
            }

        ],

        {
            duration:4000,
            fill:"forwards"
        }

        );

    },1000);

    setTimeout(()=>{

        goldSubtitle.animate(

        [
            {
                opacity:0
            },

            {
                opacity:1
            }

        ],

        {
            duration:2500,
            fill:"forwards"
        }

        );

    },3500);

}

const foreverObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            showForeverScene();

        }

    });

},

{
    threshold:0.7
}

);

if(foreverContainer){

    foreverObserver.observe(
    foreverContainer
    );

}
