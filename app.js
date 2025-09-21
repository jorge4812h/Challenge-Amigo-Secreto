// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación.
// Aquí deberás desarrollar la lógica para resolver el problema.

let nombres=[];

function agregarAmigo(){
    let inputAmigo=document.getElementById("amigo");
    let nombreAmigo=inputAmigo.value.trim();
    if(nombreAmigo.length>=3){
        nombres.push(nombreAmigo);
        actualizar();
        inputAmigo.value="";
    } else{
        alert("Datos incorrectos. Favor ingresar nombre")
    }
}

function actualizar(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    nombres.forEach(amigo =>{
        let li = document.createElement("li");
        li.textContent=amigo;
        lista.appendChild(li);
    });
}


document.getElementById("amigo").addEventListener("keydown", function(event){
    if(event.key == "Enter"){ 
        agregarAmigo(); 
    }
});

function sortearAmigo() {
    if (nombres.length < 2) {
        alert("⚠️ Agrega al menos dos amigos para poder realizar el sorteo!");
        return;
    }

    let amigoSecreto = [...nombres];
    amigoSecreto.sort(() => Math.random() - 0.5);

    for (let i = 0; i < nombres.length; i++) {
        if (nombres[i] === amigoSecreto[i]) {
            return sortearAmigo(); // volver a intentar
        }
    }
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    for (let i = 0; i < nombres.length; i++) {
        resultado.innerHTML += `<li>${nombres[i]} → ${amigoSecreto[i]}</li>`;
    }
}

function reinicioJuego() {
    document.getElementById("amigo").value = "";
    nombres = [];
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
}
