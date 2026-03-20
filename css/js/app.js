// Funcionalidad: Alternar modo oscuro
const botonTema = document.getElementById('btn-tema');

botonTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    console.log("El usuario cambió el tema visual");
});

// Funcionalidad: Saludo al enviar formulario
document.getElementById('form-simple').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("¡Gracias por contactar! Mensaje enviado correctamente.");
});