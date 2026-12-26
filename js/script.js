document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Menú hamburguesa
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const mensaje = document.getElementById('mensaje').value;

            const datos = {
                nombre,
                email,
                telefono,
                mensaje,
                fecha: new Date().toISOString()
            };

            console.log('Solicitud de reparto:', datos);

            // Envía el formulario a Formspree.
            // Reemplaza 'TU_ID_FORM' por el ID de tu formulario en https://formspree.io
            const formAction = form.action || 'https://formspree.io/f/TU_ID_FORM';

            try {
                const response = await fetch(formAction, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(datos)
                });

                if (response.ok) {
                    alert(`¡Gracias ${nombre}! Hemos recibido tu solicitud de reparto. Te contactaremos pronto.`);
                    form.reset();
                } else {
                    throw new Error('Error al enviar');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Hubo un error al enviar la solicitud. Intenta de nuevo o escríbenos por WhatsApp.');
            }
        });
    }
});