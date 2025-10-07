document.addEventListener('DOMContentLoaded', () => {
    const noteInput = document.getElementById('noteInput');
    const contadorCaracteres = document.getElementById('contador-caracteres');

    // Función para actualizar el contador
    function actualizarContador() {
        const numCaracteres = noteInput.value.length;
        contadorCaracteres.textContent = `Caracteres: ${numCaracteres}`;
    }

    // Actualizar el contador cada vez que se escribe
    noteInput.addEventListener('input', actualizarContador);

    // Inicializar el contador
    actualizarContador();
});
