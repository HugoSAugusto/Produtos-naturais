const cards = document.querySelectorAll("[data-produto]");
const modal = document.getElementById("modal-produto");
const fecharModal = modal.querySelector(".fechar");
const tituloModal = document.getElementById("modal-titulo");
const descModal = document.getElementById("modal-desc");
const linkWhatsapp = document.getElementById("modal-whatsapp");

const carouselContainer = document.querySelector(".carousel-container");
const slides = document.querySelectorAll(".carousel-slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector(".carousel-dots");

let index = 0;

function updateCarousel() {
    carouselContainer.style.transform = `translateX(${-index * 100}%)`;
    document.querySelectorAll(".carousel-dots span").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

// Criar bolinhas
slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.addEventListener("click", () => {
        index = i;
        updateCarousel();
    });
    dotsContainer.appendChild(dot);
});
updateCarousel();

// Botões prev/next
prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
});
nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateCarousel();
});

// Abrir modal
cards.forEach(card => {
    card.addEventListener("click", () => {
        const titulo = card.querySelector("h3").innerText;
        const desc = card.querySelector("p").innerText;
        tituloModal.innerText = titulo;
        descModal.innerText = desc;
        linkWhatsapp.href = `https://wa.me/5599999999999?text=Olá,%20tenho%20interesse%20em%20${encodeURIComponent(titulo)}`;
        modal.style.display = "flex";
        index = 0;
        updateCarousel();
    });
});

// Fechar modal
fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
});
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
