// Easter Egg - Estrella Brillante para Carta de Amor
function crearEstrellaEasterEgg() {
    // Obtener la sección de características
    const seccionCaracteristicas = document.getElementById('caracteristicas');

    if (!seccionCaracteristicas) {
        console.error('No se encontró la sección de características');
        return;
    }

    const estrella = document.createElement('a');
    estrella.href = '#fbgv';
    estrella.className = 'fbgv-estrella';

    // Obtener las dimensiones y posición de la sección
    const rect = seccionCaracteristicas.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Generar posición aleatoria DENTRO de la sección de características
    // Evitar los bordes para que sea visible
    const randomX = Math.random() * (rect.width - 100) + rect.left + 50;
    const randomY = Math.random() * (rect.height - 100) + rect.top + scrollTop + 50;

    estrella.style.left = randomX + 'px';
    estrella.style.top = randomY + 'px';

    // Añadir tooltip al pasar el mouse
    estrella.title = '✨ Click me!';

    document.body.appendChild(estrella);
}

// Crear la estrella cuando la página cargue
window.addEventListener('load', crearEstrellaEasterEgg);

// Recrear la estrella si se redimensiona la ventana
window.addEventListener('resize', function () {
    const estrellaExistente = document.querySelector('.fbgv-estrella');
    if (estrellaExistente) {
        estrellaExistente.remove();
        crearEstrellaEasterEgg();
    }
});
