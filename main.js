// URL base del mock server
const API = "https://jsonplaceholder.typicode.com";
const resultado = document.getElementById("resultado");

// Función general para hacer peticiones
async function hacerPeticion(url, method, body = null) {
    const inicio = performance.now();

    try {
        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : null
        });

        const tiempo = (performance.now() - inicio).toFixed(2);
        const data = await response.json();

        // Mostrar en pantalla
        resultado.textContent = JSON.stringify(data, null, 2);

        // Registrar en consola
        console.log("URL:", url);
        console.log("Método:", method);
        console.log("Código de estado:", response.status);
        console.log("Tiempo de respuesta:", tiempo + " ms");

    } catch (error) {
        console.error("Error en la petición:", error);
    }
}

// Eventos
document.getElementById("btnGet").onclick = () => {
    hacerPeticion(`${API}/posts/1`, "GET");
};

document.getElementById("btnPost").onclick = () => {
    hacerPeticion(`${API}/posts`, "POST", {
        title: "Nuevo Post",
        body: "Contenido de prueba",
        userId: 1
    });
};

document.getElementById("btnPut").onclick = () => {
    hacerPeticion(`${API}/posts/1`, "PUT", {
        title: "Título actualizado",
        body: "Contenido actualizado",
        userId: 1
    });
};

document.getElementById("btnDelete").onclick = () => {
    hacerPeticion(`${API}/posts/1`, "DELETE");
};
