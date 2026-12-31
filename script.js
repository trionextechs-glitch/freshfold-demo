
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
nav.classList.remove("open");
menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Replace this with the real business WhatsApp number.
const demoWhatsAppNumber = "2348066519276";

function openWhatsApp(service) {
    const message = `Hello, I would like to enquire about ${service}. Please share more information.`;
    const url = `https://wa.me/${demoWhatsAppNumber}?text=${encodeURIComponent(message)}`;

    window.location.href = url;
}

// Pricing buttons
document.querySelectorAll("[data-service]").forEach(button => {
    button.addEventListener("click", () => {
        openWhatsApp(button.dataset.service);
    });
});

// Main WhatsApp button
document.getElementById("whatsappBtn").addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp("your laundry and cleaning services");
});

document.getElementById("floatingWhatsApp").addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp("a general laundry and cleaning enquiry");
});