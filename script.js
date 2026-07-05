/* ==========================================
            ELEMENTOS DEL HTML
========================================== */

const inicio = document.getElementById("inicio");

const principal = document.getElementById("principal");

const abrir = document.getElementById("abrir");

const play = document.getElementById("play");

const musica = document.getElementById("musica");

const textoCarta = document.getElementById("textoCarta");

const sorpresa = document.getElementById("sorpresa");

const mensajeFinal = document.getElementById("mensajeFinal");

const overlay = document.getElementById("overlay");

const luces = document.getElementById("luces");

const flores = document.getElementById("flores");

const corazones = document.getElementById("corazones");

const lluvia = document.getElementById("lluviaCorazones");

/* ==========================================
            CARTA
========================================== */

const carta = `

Aquí escribiré la carta más bonita que he podido hacer.

Cada palabra fue escrita pensando en ti.

Gracias por existir.

Gracias por hacer que mi vida sea muchísimo más feliz.

Espero que este pequeño regalo consiga sacarte una sonrisa.

Te amo con todo mi corazón Hilary.

❤️

`;

/* ==========================================
            VARIABLES
========================================== */

let escribiendo = false;

let indice = 0;

let musicaIniciada = false;

/* ==========================================
            ABRIR REGALO
========================================== */

abrir.addEventListener("click", abrirRegalo);

function abrirRegalo(){

    if(musicaIniciada) return;

    musica.play();

    musicaIniciada = true;

    inicio.style.transition = "opacity 2s";

    inicio.style.opacity = "0";

    setTimeout(()=>{

        inicio.style.display="none";

        principal.style.display="block";

        iniciarCarta();

        crearLuces();

        crearPetalos();

        crearCorazones();

    },2000);

}
/* ==========================================
            EFECTO MÁQUINA DE ESCRIBIR
========================================== */

function iniciarCarta(){

    if(escribiendo) return;

    escribiendo = true;

    escribir();

}

function escribir(){

    if(indice < carta.length){

        textoCarta.innerHTML += carta.charAt(indice);

        indice++;

        let velocidad = 45;

        const letra = carta.charAt(indice);

        if(letra===".") velocidad=300;

        if(letra===",") velocidad=180;

        if(letra==="\n") velocidad=120;

        setTimeout(escribir,velocidad);

    }

}

/* ==========================================
            BOTÓN DE MÚSICA
========================================== */

play.addEventListener("click",()=>{

    if(musica.paused){

        musica.play();

        play.innerHTML="⏸️ Pausar canción";

    }

    else{

        musica.pause();

        play.innerHTML="🎵 Nuestra canción";

    }

});

/* ==========================================
            VOLUMEN
========================================== */

musica.volume=.55;

musica.loop=true;
/* ==========================================
            LUCES BRILLANTES
========================================== */

function crearLuces(){

    for(let i=0;i<35;i++){

        const luz=document.createElement("div");

        luz.className="luz";

        luz.style.left=Math.random()*100+"%";

        luz.style.top=Math.random()*100+"%";

        luz.style.animationDuration=(2+Math.random()*4)+"s";

        luz.style.animationDelay=Math.random()*3+"s";

        luz.style.transform="scale("+(0.5+Math.random())+")";

        luces.appendChild(luz);

    }

}

/* ==========================================
            PÉTALOS DE PEONÍA
========================================== */

function crearPetalos(){

    setInterval(()=>{

        const petalo=document.createElement("img");

        petalo.src="img/peonia.png";

        petalo.className="petalo";

        petalo.style.left=Math.random()*100+"vw";

        petalo.style.top="-80px";

        petalo.style.width=(25+Math.random()*35)+"px";

        petalo.style.animationDuration=(8+Math.random()*6)+"s";

        petalo.style.transform="rotate("+Math.random()*360+"deg)";

        flores.appendChild(petalo);

        moverPetalo(petalo);

    },450);

}

/* ==========================================
            MOVIMIENTO DEL PÉTALO
========================================== */

function moverPetalo(p){

    let x=Math.random()*window.innerWidth;

    let y=-80;

    let giro=Math.random()*360;

    let lado=(Math.random()*2)-1;

    const velocidad=0.8+Math.random()*1.5;

    function animar(){

        y+=velocidad;

        x+=lado;

        giro+=1;

        p.style.transform=

        `translate(${x}px,${y}px) rotate(${giro}deg)`;

        if(y<window.innerHeight+120){

            requestAnimationFrame(animar);

        }

        else{

            p.remove();

        }

    }

    animar();

}

/* ==========================================
            CORAZONES FLOTANDO
========================================== */

function crearCorazones(){

    setInterval(()=>{

        const corazon=document.createElement("div");

        corazon.className="corazon";

        corazon.innerHTML="❤";

        corazon.style.left=Math.random()*100+"vw";

        corazon.style.fontSize=(15+Math.random()*18)+"px";

        corazon.style.animationDuration=(8+Math.random()*5)+"s";

        corazones.appendChild(corazon);

        setTimeout(()=>{

            corazon.remove();

        },13000);

    },900);

}
/* ==========================================
            ÚLTIMA SORPRESA
========================================== */

sorpresa.addEventListener("click",mostrarSorpresa);

function mostrarSorpresa(){

    overlay.style.transition="1.5s";
    overlay.style.opacity=".75";

    mensajeFinal.style.visibility="visible";
    mensajeFinal.style.opacity="1";

    musica.volume=.25;

    lluviaCorazones();

}

/* ==========================================
        LLUVIA DE CORAZONES
========================================== */

function lluviaCorazones(){

    let cantidad=0;

    const intervalo=setInterval(()=>{

        const corazon=document.createElement("div");

        corazon.className="corazon";

        corazon.innerHTML="❤️";

        corazon.style.left=Math.random()*100+"vw";

        corazon.style.top="-50px";

        corazon.style.fontSize=(18+Math.random()*40)+"px";

        corazon.style.animationDuration=(4+Math.random()*4)+"s";

        lluvia.appendChild(corazon);

        setTimeout(()=>{

            corazon.remove();

        },9000);

        cantidad++;

        if(cantidad>=180){

            clearInterval(intervalo);

        }

    },80);

}

/* ==========================================
            EFECTO PARALLAX
========================================== */

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*20;

    const y=(e.clientY/window.innerHeight-.5)*20;

    document.querySelector(".marco").style.transform=
    `translate(${x}px,${y}px)`;

});

/* ==========================================
        EFECTO BOTONES
========================================== */

document.querySelectorAll("button").forEach(boton=>{

    boton.addEventListener("mouseenter",()=>{

        boton.style.transition=".3s";

        boton.style.transform="scale(1.06)";

    });

    boton.addEventListener("mouseleave",()=>{

        boton.style.transform="scale(1)";

    });

});

/* ==========================================
            MENSAJE FINAL
========================================== */

console.log("❤️ Hecho con muchísimo amor para ti ❤️");