const registrationForm = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");


const togglePassword = document.getElementById("togglePassword");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const successMessage = document.getElementById("successMessage");


const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");

const clearProfileButton = document.getElementById("clearProfile");


// current year 
document.getElementById("currentYear").textContent =
    new Date().getFullYear();

    //error messages function 

    function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}


function validateName() {
    const name = nameInput.value.trim();

    if (name.length < 3) {
        showError("nameError", "Name must contain at least 3 characters.");
        return false;
    }

    showError("nameError", "");
    return true;
}


//email validation function

function validateEmail() {
    const email = emailInput.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email address.");
        return false;
    }

    showError("emailError", "");
    return true;
}


// phone validation function


function validatePhone() {
    const phone = phoneInput.value.trim();

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        showError("phoneError", "Enter a valid 10-digit Indian mobile number.");
        return false;
    }

    showError("phoneError", "");
    return true;
}

// password validation function

function checkPasswordStrength() {
    const password = passwordInput.value;

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    const strengths = [
        {
            text: "Very Weak",
            width: "20%",
            color: "#ef4444"
        },
        {
            text: "Weak",
            width: "40%",
            color: "#f97316"
        },
        {
            text: "Medium",
            width: "60%",
            color: "#eab308"
        },
        {
            text: "Strong",
            width: "80%",
            color: "#22c55e"
        },
        {
            text: "Very Strong",
            width: "100%",
            color: "#16a34a"
        }
    ];

    if (password.length === 0) {
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
        return;
    }


        const result = strengths[Math.max(0, score - 1)];

    strengthBar.style.width = result.width;
    strengthBar.style.backgroundColor = result.color;
    strengthText.textContent = result.text;
    strengthText.style.color = result.color;
}


//password validation 
function validatePassword() {
    const password = passwordInput.value;

    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!strongPassword.test(password)) {
        showError(
            "passwordError",
            "Use 8+ characters with uppercase, lowercase, number and special character."
        );

        return false;
    }

    showError("passwordError", "");
    return true;
}


//confirm password validation function

function validateConfirmPassword() {
    if (confirmPasswordInput.value.length === 0) {
        showError("confirmPasswordError", "Please confirm your password.");
        return false;
    }

    if (confirmPasswordInput.value !== passwordInput.value) {
        showError("confirmPasswordError", "Passwords do not match.");
        return false;
    }

    showError("confirmPasswordError", "");
    return true;
}

// show /hide password function

togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide Password";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show Password";
    }
});


//LIVE validation 

nameInput.addEventListener("input", validateName);

emailInput.addEventListener("input", validateEmail);

phoneInput.addEventListener("input", validatePhone);

passwordInput.addEventListener("input", function () {
    checkPasswordStrength();
    validatePassword();
    validateConfirmPassword();
});

confirmPasswordInput.addEventListener("input", validateConfirmPassword);

//SUMBIT FORM VALIDATION
registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValid = validateName();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();
    const passwordValid = validatePassword();
    const confirmPasswordValid = validateConfirmPassword();

    if (!termsInput.checked) {
        showError("termsError", "Please accept the terms and conditions.");
    } else {
        showError("termsError", "");
    }

    if (
        nameValid &&
        emailValid &&
        phoneValid &&
        passwordValid &&
        confirmPasswordValid &&
        termsInput.checked
    ) {
        const user = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim()
        };

        // Dynamic DOM Update
        profileName.textContent = user.name;
        profileEmail.textContent = "Email: " + user.email;
        profilePhone.textContent = "Phone: " + user.phone;

        successMessage.textContent =
            "Registration successful! Your profile has been created.";

        // Store profile in browser
        localStorage.setItem("registeredUser", JSON.stringify(user));

        // Navigate to dashboard
        window.location.hash = "dashboard";

        registrationForm.reset();

        ["nameError", "emailError", "phoneError", "passwordError",
            "confirmPasswordError", "termsError"].forEach((elementId) => {
                showError(elementId, "");
            });

        strengthBar.style.width = "0%";
        strengthText.textContent = "";
    }
});


//LOAD SAVED PROFILE
function loadProfile() {
    const savedUser = localStorage.getItem("registeredUser");

    if (savedUser) {
        try {
            const user = JSON.parse(savedUser);

            profileName.textContent = user.name;
            profileEmail.textContent = "Email: " + user.email;
            profilePhone.textContent = "Phone: " + user.phone;
        } catch (error) {
            localStorage.removeItem("registeredUser");
        }
    }
}

loadProfile();

//CLEAR PROFILE FUNCTION
clearProfileButton.addEventListener("click", function () {
    localStorage.removeItem("registeredUser");

    profileName.textContent = "No User Registered";
    profileEmail.textContent = "Email: Not Available";
    profilePhone.textContent = "Phone: Not Available";

    successMessage.textContent = "Profile cleared successfully.";
});

//CLIENT SIDE VALIDATION
window.addEventListener("hashchange", function () {
    console.log("Navigated to section:", window.location.hash);
});

console.log("Task 4 JavaScript loaded successfully!");