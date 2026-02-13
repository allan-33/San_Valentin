// Seleccionamos los elementos necesarios
const envoltura = document.querySelector('.envoltura-sobre');
const carta = document.querySelector('.carta');
const panda = document.querySelector('.sticker-panda');
const musica = document.getElementById("musica-fondo");
const btnMusica = document.getElementById("btn-musica");

btnMusica.addEventListener("click", () => {
    if (musica.paused) {
        musica.play();
        btnMusica.innerHTML = "🔊";
    } else {
        musica.pause();
        btnMusica.innerHTML = "🔈";
    }
});

// Cambiamos el evento para que escuche al panda específicamente
panda.addEventListener('click', (e) => {
    // Evitamos que el clic se propague a otros elementos
    e.stopPropagation();
    musica.play().catch(error => {
        console.log("El navegador bloqueó el autoplay inicial:", error);
    });

    if (!envoltura.classList.contains('abierto')) {
        envoltura.classList.add('abierto');
    } 
    else if (!carta.classList.contains('abierta')) {
        carta.classList.add('abierta');
        console.log("Carta mostrada");
        
        // Lanzamos los corazones con un pequeño retraso para que coincida 
        // con el momento en que la carta sale del sobre
        setTimeout(lanzarCorazones, 400);
    } 
    else {
        carta.classList.remove('abierta');
        setTimeout(() => {
            envoltura.classList.remove('abierto');
        }, 500);
    }
});



const modal = document.getElementById("modal-foto");
const btnFoto = document.getElementById("btn-foto");
const spanCerrar = document.querySelector(".cerrar-modal");

// Abrir el modal
btnFoto.addEventListener("click", (e) => {
    e.stopPropagation(); // Evita que el clic cierre el sobre por error
    modal.style.display = "flex";
});

// Cerrar el modal al darle a la X
spanCerrar.addEventListener("click", () => {
    modal.style.display = "none";
});

// Cerrar el modal al hacer clic fuera de la foto
window.addEventListener("click", (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
});


function lanzarCorazones() {
    const cantidad = 15; // Cuántos corazones quieres
    const colores = ['❤️', '💖', '💝', '💕', '💗'];

    for (let i = 0; i < cantidad; i++) {
        const corazon = document.createElement('div');
        corazon.classList.add('corazon-vuelo');
        corazon.innerHTML = colores[Math.floor(Math.random() * colores.length)];

        // Posición inicial (centro de la pantalla donde sale la carta)
        corazon.style.left = '50%';
        corazon.style.top = '40%';

        // Direcciones aleatorias usando variables CSS
        const x = (Math.random() - 0.5) * 400; // Se mueven a los lados
        const y = (Math.random() - 0.5) * 400 - 100; // Suben un poco más de lo que bajan
        const r = Math.random() * 360; // Rotación aleatoria

        corazon.style.setProperty('--x', `${x}px`);
        corazon.style.setProperty('--y', `${y}px`);
        corazon.style.setProperty('--r', `${r}deg`);

        document.body.appendChild(corazon);

        // Borrar el elemento después de la animación para no saturar la PC
        setTimeout(() => {
            corazon.remove();
        }, 2500);
    }
}