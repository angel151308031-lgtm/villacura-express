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

            // Envía el formulario a Formspree si ya se configuró un ID real.
            // Mientras siga 'TU_ID_FORM', abre WhatsApp con los datos del envío.
            const formAction = form.action || 'https://formspree.io/f/TU_ID_FORM';

            if (formAction.includes('TU_ID_FORM')) {
                const texto = [
                    'Hola, quiero solicitar un reparto con Villacura Express:',
                    `Nombre: ${nombre}`,
                    `Correo: ${email}`,
                    `Teléfono: ${telefono}`,
                    `Detalles: ${mensaje}`
                ].join('\n');
                const whatsappUrl = `https://wa.me/56956918262?text=${encodeURIComponent(texto)}`;
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                form.reset();
                return;
            }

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