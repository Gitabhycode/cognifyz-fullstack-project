const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Clear previous error messages
    document.querySelectorAll("small").forEach(function (element) {
        element.textContent = "";
    });

    // Name validation
    if (name.length < 3) {
        document.getElementById("nameError").textContent =
            "Name must contain at least 3 characters.";
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";
        isValid = false;
    }

    // Phone validation
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        document.getElementById("phoneError").textContent =
            "Enter a valid 10-digit Indian mobile number.";
        isValid = false;
    }

    // Subject validation
    if (subject.length < 3) {
        document.getElementById("subjectError").textContent =
            "Subject must contain at least 3 Characters.";
        isValid = false;
    }

    // Message validation
    if (message.length < 10) {
        document.getElementById("messageError").textContent =
            "Message must contain at least 10 characters.";
        isValid = false;
    }

    // Stop submission if validation fails
    if (!isValid) {
        event.preventDefault();
    }

});