/**
 * Rubén Bernal Ramos, CSI1
 */

function agregarNombre() {
    const input = document.getElementById("nombreInput");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor escribe un nombre.");
        return;
    }

    const lista = document.getElementById("lista");

    // Crear elemento con el formato solicitado
    const item = document.createElement("div");
    item.className = "item";
    item.textContent = `${nombre}: Presente`;

    // Añadir a la lista mostrada en pantalla
    lista.appendChild(item);

    // Limpiar input
    input.value = "";
    input.focus();
}