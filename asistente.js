const toggle=document.getElementById("chat-toggle");
const box=document.getElementById("chatbox");
const mensaje=document.getElementById("mensaje");

const tips=[
    "Hola soy tu guía del recorrido.",
    "Bienvenido al recorrido virtual del Técnico.",
    "Explora el recorrido 360 para conocer las instalaciones.",
    "Puedes observar ambientes educativos y patios.",
    "Fundado en 1936 como Instituto Cornelio Merchán.",
    "Inspirado en el sistema de Don Bosco.",
    "Más de 90 años formando estudiantes.",
    "Formamos honestos ciudadanos.",
];

let i=0;

window.addEventListener("load",()=>{
box.style.display="block";
});

toggle.addEventListener("click",()=>{
box.style.display=box.style.display==="block"?"none":"block";
});

setInterval(()=>{
i=(i+1)%tips.length;
mensaje.textContent=tips[i];
},6000);

function toggleFull(){
const iframe=document.getElementById("visor360");
iframe.requestFullscreen();
}

/* PLAYER */

const audio=document.getElementById("audio-player");
const trackName=document.getElementById("track-name");

const playlist=[
{ name:"Cómo no te voy a querer", file:"audio/Cómo no te voy a querer.mp3"},
{ name:"Canción Salesiana", file:"audio/cancion.mp3"}
];

let currentTrack=0;

function loadTrack(index){
audio.src=playlist[index].file;
trackName.textContent=playlist[index].name;
}

function togglePlay(){
const playBtn=document.getElementById("play-btn");

if(audio.paused){
audio.play();
playBtn.textContent="❚❚";
}else{
audio.pause();
playBtn.textContent="▶";
}
}

function nextTrack(){
currentTrack=(currentTrack+1)%playlist.length;
loadTrack(currentTrack);
audio.play();
}

function prevTrack(){
currentTrack=(currentTrack-1+playlist.length)%playlist.length;
loadTrack(currentTrack);
audio.play();
}

loadTrack(currentTrack);