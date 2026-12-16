// ==================================
// 1. MOBILE NAVIGATION
// ==================================

const menuToggle = document.querySelector(".menu-checkbox");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            menuToggle.checked = false;
        });

    });

}


// ==================================
// 2. GALLERY DRAGGING
// ==================================

document.querySelectorAll(".gallery-slider").forEach(slider => {

    let isDragging = false;
    let startX = 0;
    let scrollStart = 0;

    slider.addEventListener("mousedown", event => {

        isDragging = true;
        startX = event.pageX;
        scrollStart = slider.scrollLeft;

    });

    slider.addEventListener("mousemove", event => {

        if (!isDragging) return;

        event.preventDefault();

        const distance = event.pageX - startX;

        slider.scrollLeft = scrollStart - distance;

    });

    slider.addEventListener("mouseup", () => {
        isDragging = false;
    });

    slider.addEventListener("mouseleave", () => {
        isDragging = false;
    });

});
// ==================================
// 3. CONTACT FORM VALIDATION
// ==================================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        if (!contactForm.checkValidity()) {
            event.preventDefault();
            contactForm.reportValidity();
        }

    });

}