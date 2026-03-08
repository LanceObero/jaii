
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        if (username !== "" && password !== "") {
            window.location.href = "dashboard.html";
        } else {
            alert("Please enter both username and password");
        }
    });
}


const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const userID = document.getElementById("userID").value.trim();
        const name = document.getElementById("name").value.trim();
        const username = document.getElementById("username").value.trim();

        if (userID && name && username) {
            alert("Account Registered for: " + name);
        } else {
            alert("Please fill in all required fields.");
        }
    });
}


const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {
    forgotForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const value = document.getElementById("forgotInput").value.trim();

        if (value !== "") {
            alert("Password reset link sent to: " + value);
        } else {
            alert("Please enter your email or username.");
        }
    });
}


const cards = document.querySelectorAll(".card");

if (cards[0]) {
    cards[0].addEventListener("click", () => {
        window.location.href = "enrollment.html";
    });
}

if (cards[1]) {
    cards[1].addEventListener("click", () => {
        window.location.href = "course.html";
    });
}

if (cards[2]) {
    cards[2].addEventListener("click", () => {
        window.location.href = "subject.html";
    });
}

if (cards[3]) {
    cards[3].addEventListener("click", () => {
        window.location.href = "student.html";
    });
}

if (cards[4]) {
    cards[4].addEventListener("click", () => {
        window.location.href = "passcode.html";
    });
}

if (cards[5]) {
    cards[5].addEventListener("click", () => {
        if (logoutModal) logoutModal.style.display = "flex";
    });
}

const logoutCard = document.querySelector(".logout-card");
const logoutModal = document.getElementById("logoutModal");
const confirmLogout = document.getElementById("confirmLogout");
const cancelLogout = document.getElementById("cancelLogout");

if (logoutCard && logoutModal) {

    if (cancelLogout) {
        cancelLogout.addEventListener("click", () => {
            logoutModal.style.display = "none";
        });
    }

    if (confirmLogout) {
        confirmLogout.addEventListener("click", () => {
            sessionStorage.clear();
            localStorage.clear();
            window.location.href = "index.html";
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === logoutModal) {
            logoutModal.style.display = "none";
        }
    });
}