// Página 1 - Función para dar la bienvenida y preguntar por el nombre y la edad
function bienvenidaPagina1() {
    // Mostrar un mensaje de bienvenida
    alert("¡Bienvenido a la Página Principal!");

    // Pedir el nombre al usuario
    let nombre = prompt("¿Cuál es tu nombre?");
    if (nombre) {
        document.getElementById("saludo").textContent = `¡Hola ${nombre}, bienvenido a mi sitio web! 👋`;
    } else {
        document.getElementById("saludo").textContent = "¡Bienvenido visitante!";
    }

    // Pedir la edad del usuario
    let edad = prompt("¿Cuántos años tienes?");
    
    // Verificar si la edad es un número válido
    if (isNaN(edad) || edad === '') {
        document.getElementById("edadMensaje").textContent = "Por favor, ingresa una edad válida.";
    } else {
        edad = parseInt(edad);
        // Mostrar el mensaje según la edad
        if (edad > 20) {
            document.getElementById("edadMensaje").textContent = `¡Wow! Tienes más de 20 años. 😎`;
        } else {
            document.getElementById("edadMensaje").textContent = `¡Eres joven! Tienes ${edad} años. 😊`;
        }
    }
}


// Página 2
// Página 2 - Función para dar la bienvenida y cargar la galería de imágenes
function bienvenidaPagina2() {
    // Pedir nombre al usuario para personalizar la galería
    let nombre = prompt("¿Cuál es tu nombre?");
    
    if (nombre) {
        document.getElementById("saludoPersona").textContent = `¡Bienvenido/a a la galería, ${nombre}!`;

        // Cargar imágenes personalizadas según el nombre
        cargarGaleria(nombre);
    } else {
        document.getElementById("saludoPersona").textContent = "¡Bienvenido/a a la galería!";
        cargarGaleria();
    }
}

// Función para cargar la galería con imágenes personalizadas o predeterminadas
function cargarGaleria(nombre) {
    const galeria = document.getElementById("galeria");

    // Definir las imágenes personalizadas (basadas en el nombre)
    let imagenes = [];

    if (nombre) {
        // Agregar imágenes personalizadas relacionadas al nombre
        imagenes = [
            { src: `https://robohash.org/${nombre}_1?set=set4`, alt: `${nombre} - Avatar 1`, class: 'img1' },
            { src: `https://robohash.org/${nombre}_2?set=set4`, alt: `${nombre} - Avatar 2`, class: 'img2' },
            { src: `https://robohash.org/${nombre}_3?set=set4`, alt: `${nombre} - Avatar 3`, class: 'img3' },
            { src: `https://robohash.org/${nombre}_4?set=set4`, alt: `${nombre} - Avatar 4`, class: 'img4' },
            { src: `https://robohash.org/${nombre}_5?set=set4`, alt: `${nombre} - Avatar 5`, class: 'img5' }
        ];
    } else {
        // Si no hay nombre, mostrar imágenes predeterminadas
        imagenes = [
            { src: "https://placekitten.com/400/300", alt: "Imagen 1", class: 'img1' },
            { src: "https://placekitten.com/401/300", alt: "Imagen 2", class: 'img2' },
            { src: "https://placekitten.com/402/300", alt: "Imagen 3", class: 'img3' },
            { src: "https://placekitten.com/403/300", alt: "Imagen 4", class: 'img4' },
            { src: "https://placekitten.com/404/300", alt: "Imagen 5", class: 'img5' }
        ];
    }

    // Crear y agregar las imágenes a la galería
    imagenes.forEach(imagen => {
        let imgElement = document.createElement("img");
        imgElement.src = imagen.src;
        imgElement.alt = imagen.alt;
        imgElement.classList.add(imagen.class);
        galeria.appendChild(imgElement);
    });
}



// Página 3
function bienvenidaPagina3() {
    alert("Bienvenido a la página de la Tabla de operaciones");
}

// Función bienvenida Página 3
function bienvenidaPagina3() {
    alert("Bienvenido a la página de Operaciones Matemáticas");
}

// Multiplicación
function multiplicacion() {
    let num1 = prompt("Ingresa el primer número para multiplicar:");
    let num2 = prompt("Ingresa el segundo número para multiplicar:");
    
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor ingresa valores válidos.");
    } else {
        num1 = parseFloat(num1);
        num2 = parseFloat(num2);
        let resultado = num1 * num2;
        alert(`El resultado de multiplicar ${num1} por ${num2} es ${resultado}`);
    }
}

// Exponente (eleva al cuadrado)
function exponente() {
    let num = prompt("Ingresa un número para elevar al cuadrado:");
    
    if (isNaN(num)) {
        alert("Por favor ingresa un valor válido.");
    } else {
        num = parseFloat(num);
        let resultado = num * num;
        alert(`El resultado de elevar ${num} al cuadrado es ${resultado}`);
    }
}

// Resta
function resta() {
    let num1 = prompt("Ingresa el primer número para restar:");
    let num2 = prompt("Ingresa el segundo número para restar:");
    
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor ingresa valores válidos.");
    } else {
        num1 = parseFloat(num1);
        num2 = parseFloat(num2);
        let resultado = num1 - num2;
        alert(`El resultado de restar ${num1} menos ${num2} es ${resultado}`);
    }
}
