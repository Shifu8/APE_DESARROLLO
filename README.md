Práctica: Cliente HTTP en Frontend

--- Instrucciones ---

Abrir el proyecto en VS Code.

Ejecutar la página con Live Server.

Abrir DevTools → Console y Network para visualizar los logs y headers.

Realizar las peticiones GET, POST, PUT y DELETE usando los botones o funciones configuradas.

Registrar resultados en la tabla.

Guardar capturas y elaborar el PDF de evidencias.

Subir todo al repositorio GitHub.

1. Descripción General

Esta práctica consiste en implementar una página web capaz de realizar peticiones HTTP utilizando Fetch API, analizando métodos REST (GET, POST, PUT, DELETE), códigos de estado, tiempos de respuesta y políticas CORS mediante las herramientas de desarrollo del navegador.

2. Objetivo de la Práctica

Comprender y aplicar los conceptos de HTTP/HTTPS y métodos REST desde el frontend.

Observar y analizar códigos de estado, tiempos de respuesta y cabeceras (headers).

Identificar políticas CORS presentes en las respuestas del servidor.

Registrar evidencias desde consola y pestaña Network.

3. Resultados
3.1 Tabla de Pruebas Realizadas (Mejorada y más legible)
1
Nota: Los tiempos varían porque son medidos en vivo desde Fetch API.

Método	URL	Código	Tiempo(s)	CORS
🟦 GET	https://jsonplaceholder.typicode.com/posts/1
	200	1233.40 ms / 833.20 ms / 308.10 ms / 1031.40 ms	Access-Control-Allow-Origin: *
🟩 POST	https://jsonplaceholder.typicode.com/posts
	201	703.90 ms	Access-Control-Allow-Origin: *
🟨 PUT	https://jsonplaceholder.typicode.com/posts/1
	200	575.80 ms	Access-Control-Allow-Origin: *
🟥 DELETE	https://jsonplaceholder.typicode.com/posts/1
	200	331.60 ms	Access-Control-Allow-Origin: *

4. Evidencias

Incluidas en el PDF de entrega:

Consola mostrando logs de cada petición (URL, método, código, tiempo).

Pestaña Network con:

Request URL

Request Method

Status Code

Request Headers

Response Headers

Políticas CORS:

Access-Control-Allow-Origin

Access-Control-Allow-Credentials

5. Repositorio

🔗 https://github.com/Shifu8/APE_DESARROLLO