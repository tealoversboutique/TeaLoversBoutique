// ======================================
// TeaLoversBoutique Barcelona
// Version 1.0
// ======================================

const preguntas = [

{
pregunta:"¿Qué buscas hoy?",
opciones:[
{texto:"Relajarme",te:"Blanco"},
{texto:"Tener energía",te:"Negro"},
{texto:"Cuidarme",te:"Verde"},
{texto:"Mejorar la digestión",te:"Pu Erh"},
{texto:"Descubrir nuevos sabores",te:"Oolong"}
]
},

{
pregunta:"¿Qué sabor prefieres?",
opciones:[
{texto:"Delicado y floral",te:"Blanco"},
{texto:"Fresco y vegetal",te:"Verde"},
{texto:"Cremoso y elegante",te:"Oolong"},
{texto:"Intenso y robusto",te:"Negro"},
{texto:"Profundo y terroso",te:"Pu Erh"}
]
},

{
pregunta:"¿Cuándo tomas más té?",
opciones:[
{texto:"Por la noche",te:"Blanco"},
{texto:"Por la mañana",te:"Negro"},
{texto:"Durante todo el día",te:"Verde"},
{texto:"Después de comer",te:"Pu Erh"},
{texto:"Por la tarde",te:"Oolong"}
]
},

{
pregunta:"¿Cómo te defines?",
opciones:[
{texto:"Tranquilo",te:"Blanco"},
{texto:"Equilibrado",te:"Verde"},
{texto:"Curioso",te:"Oolong"},
{texto:"Decidido",te:"Negro"},
{texto:"Reflexivo",te:"Pu Erh"}
]
},

{
pregunta:"¿Qué valoras más?",
opciones:[
{texto:"La paz",te:"Blanco"},
{texto:"La salud",te:"Verde"},
{texto:"La experiencia",te:"Oolong"},
{texto:"La energía",te:"Negro"},
{texto:"La tradición",te:"Pu Erh"}
]
},

{
pregunta:"¿Qué experiencia buscas?",
opciones:[
{texto:"Serenidad",te:"Blanco"},
{texto:"Bienestar",te:"Verde"},
{texto:"Descubrir matices",te:"Oolong"},
{texto:"Vitalidad",te:"Negro"},
{texto:"Profundidad",te:"Pu Erh"}
]
}

];

const resultados={

"Blanco":{
descripcion:"Eres una persona tranquila y disfrutas de los sabores delicados.",
productos:[
"Silver Needles",
"Pai Mu Tan Supremo Eco"
]
},

"Verde":{
descripcion:"Buscas bienestar y equilibrio.",
productos:[
"Japan Sencha Eco",
"Lung Ching",
"Jazmín Royal"
]
},

"Oolong":{
descripcion:"Te gustan los matices y descubrir nuevos sabores.",
productos:[
"Milky Oolong",
"Ti Kuan Yin",
"Formosa Choicest Oolong"
]
},

"Negro":{
descripcion:"Necesitas energía y carácter.",
productos:[
"Assam FTGFOP Eco",
"English Breakfast",
"Lady Star de Luxe"
]
},

"Pu Erh":{
descripcion:"Valoras la digestión y la tradición.",
productos:[
"Pu Erh Supremo",
"Pu Erh King"
]
}

};let preguntaActual = 0;

let puntuacion = {

"Blanco":0,
"Verde":0,
"Oolong":0,
"Negro":0,
"Pu Erh":0

};

const inicio=document.getElementById("inicio");
const preguntasDiv=document.getElementById("preguntas");
const resultado=document.getElementById("resultado");

const tituloPregunta=document.getElementById("tituloPregunta");
const opciones=document.getElementById("opciones");

document.getElementById("empezar").onclick=comenzar;

function comenzar(){

inicio.style.display="none";

preguntasDiv.style.display="block";

mostrarPregunta();

}

function mostrarPregunta(){

const pregunta=preguntas[preguntaActual];
document.getElementById("contador").innerHTML=
"Pregunta "+(preguntaActual+1)+" de "+preguntas.length;

document.getElementById("progreso").style.width=
((preguntaActual)/preguntas.length*100)+"%";
tituloPregunta.innerHTML=

"Pregunta "+(preguntaActual+1)+" de "+preguntas.length+

"<br><br>"+pregunta.pregunta;

opciones.innerHTML="";

pregunta.opciones.forEach(opcion=>{

const boton=document.createElement("button");

boton.innerHTML=opcion.texto;

boton.onclick=function(){

puntuacion[opcion.te]++;

preguntaActual++;

if(preguntaActual<preguntas.length){

mostrarPregunta();

}else{
document.getElementById("progreso").style.width="100%";
mostrarResultado();

}

};

opciones.appendChild(boton);

});

}function mostrarResultado(){

preguntasDiv.style.display="none";
resultado.style.display="block";

let mejorTe="";
let mayorPuntuacion=-1;

for(const te in puntuacion){

if(puntuacion[te]>mayorPuntuacion){

mayorPuntuacion=puntuacion[te];
mejorTe=te;

}

}

document.getElementById("tipoTe").innerHTML=
"🍵<br>Tu Té Ideal<br><br>"+mejorTe;

document.getElementById("descripcion").innerHTML=
resultados[mejorTe].descripcion;

const lista=document.getElementById("productos");

lista.innerHTML="";

resultados[mejorTe].productos.forEach(producto=>{

const li=document.createElement("li");

li.innerHTML=producto;

lista.appendChild(li);

});

}

document.getElementById("reiniciar").onclick=function(){

preguntaActual=0;

puntuacion={

"Blanco":0,
"Verde":0,
"Oolong":0,
"Negro":0,
"Pu Erh":0

};

resultado.style.display="none";
inicio.style.display="block";

};