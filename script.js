// DATOS DE PRUEBA (MOCKUP) - Reemplazarás esto con el fetch a tu Google Sheets
const mockServices = [
    {
        nombre: "Fade Clásico",
        descripcion: "Degradado perfecto con navaja y perfilado de contornos.",
        precio: 350,
        tiempo: 45,
        imagen: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=400&auto=format&fit=crop"
    },
    {
        nombre: "Moderno Mullet",
        descripcion: "Estilo texturizado en capas con caída natural trasera.",
        precio: 380,
        tiempo: 50,
        imagen: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=400&auto=format&fit=crop"
    },
    {
        nombre: "Barba Tradicional",
        descripcion: "Recorte, perfilado con toalla caliente y aceites esenciales.",
        precio: 250,
        tiempo: 30,
        imagen: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&auto=format&fit=crop"
    },
    {
        nombre: "Paquete Premium",
        descripcion: "Corte completo + Barba spa + Mascarilla facial.",
        precio: 650,
        tiempo: 90,
        imagen: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400&auto=format&fit=crop"
    }
];

// Renderizar tarjetas dinámicamente
const container = document.getElementById('catalog-container');
mockServices.forEach(service => {
    const card = document.createElement('div');
    card.className = 'service-card glass';
    card.innerHTML = `
        <img src="${service.imagen}" class="service-img" alt="${service.nombre}">
        <h3 class="service-title">${service.nombre}</h3>
        <p class="service-desc">${service.descripcion}</p>
        <p class="service-price">$${service.precio}</p>
        <button class="btn-select" onclick="openModal('${service.nombre}')">SELECCIONAR</button>
    `;
    container.appendChild(card);
});

// Lógica del Modal
const modal = document.getElementById('bookingModal');
let serviceToBook = "";

function openModal(serviceName) {
    serviceToBook = serviceName;
    document.getElementById('modal-service-name').innerText = "Servicio: " + serviceName;
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

function sendWhatsApp() {
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;

    if(!date || !time) {
        alert("Por favor selecciona fecha y hora para tu cita.");
        return;
    }

    const phone = "527771234567"; // CAMBIA ESTO POR EL NÚMERO REAL
    const message = `¡Hola! Me gustaría agendar una cita.\n\n✂️ *Servicio:* ${serviceToBook}\n📅 *Fecha:* ${date}\n⏰ *Hora:* ${time}\n\n¿Tienen disponibilidad?`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
    closeModal();
}