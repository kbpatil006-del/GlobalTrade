
// GLOBALTRADE AUTHENTICATION JAVASCRIPT

// Show and hide password
document.querySelectorAll(".toggle-password").forEach(function(button) {
    button.addEventListener("click", function() {
        const input = document.getElementById(button.dataset.target);

        if (!input) return;

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }
    });
});

// Password validation helper
function validatePassword(password) {
    return password.length >= 8 &&
           /[A-Z]/.test(password) &&
           /[a-z]/.test(password) &&
           /[0-9]/.test(password);
}

// Registration form validation
document.querySelectorAll(".registration-form").forEach(function(form) {

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const password = form.querySelector('[name="password"]');
        const confirmPassword = form.querySelector('[name="confirmPassword"]');
        const message = form.querySelector(".auth-message");

        if (!validatePassword(password.value)) {
            message.textContent =
                "Password must have 8 characters, uppercase, lowercase and a number.";
            message.style.color = "red";
            return;
        }

        if (password.value !== confirmPassword.value) {
            message.textContent = "Passwords do not match.";
            message.style.color = "red";
            return;
        }

        message.textContent =
            "Form validated. Registration API will be connected in the backend integration step.";
        message.style.color = "green";
    });
});

// Login form
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        if (!email || !password) {
            message.textContent = "Please fill all required fields.";
            message.style.color = "red";
            return;
        }

        message.textContent =
            "Input validated. Login API will be connected in the backend integration step.";
        message.style.color = "green";
    });
}

// Forgot password form
const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {
    forgotForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("forgotEmail").value.trim();
        const message = document.getElementById("forgotMessage");

        if (!email) {
            message.textContent = "Please enter your email address.";
            message.style.color = "red";
            return;
        }

        message.textContent =
            "Email validated. Password recovery API will be connected later.";
        message.style.color = "green";
    });
}
