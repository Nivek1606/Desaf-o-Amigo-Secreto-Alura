// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

const listaAmigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }

    listaAmigos.push(nombre);
    actualizarLista();
    input.value = "";
    input.focus();
}

function actualizarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";

    listaAmigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        ul.appendChild(li);
    });
}

function sortearAmigo() {
    const resultadoUl = document.getElementById("resultado");
    resultadoUl.innerHTML = ""; // Limpiar resultados anteriores

    if (listaAmigos.length === 0) {
        alert("La lista está vacía. Agrega al menos un nombre.");
        return;
    }

    const indice = Math.floor(Math.random() * listaAmigos.length);
    const nombreSorteado = listaAmigos[indice];

    const liResultado = document.createElement("li");
    liResultado.textContent = `🎉 El amigo secreto es: ${nombreSorteado}`;
    resultadoUl.appendChild(liResultado);
    }



