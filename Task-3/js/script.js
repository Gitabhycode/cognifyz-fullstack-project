


// NAVBAR SCROLL EFFECT


const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "rgba(2, 6, 23, 0.98)";
        navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
    } else {
        navbar.style.backgroundColor = "rgba(15, 23, 42, 0.95)";
        navbar.style.boxShadow = "none";
    }
});


// CLOSE MOBILE NAVBAR


const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navbarCollapse.classList.contains("show")) {
            const collapseInstance =
                bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

            collapseInstance.hide();
        }
    });
});


// CURRENT YEAR IN FOOTER


const yearElement = document.querySelector("#currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}



// CONTACT BUTTON MESSAGE
const contactButton = document.querySelector(".contact-section a");

if (contactButton) {
    contactButton.addEventListener("click", function () {
        console.log("Contact button clicked!");
    });
}




// PROJECT CARD ANIMATION


const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
        card.style.transition = "all 0.3s ease";
    });
});

console.log("Portfolio JavaScript loaded successfully!");