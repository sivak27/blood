// 1. Animated Counter for Donors
let count = 0;
const target = 1250;
const speed = 20;

const updateCount = () => {
    const counter = document.getElementById('count');
    if (counter && count < target) {
        count += 5;
        counter.innerText = count;
        setTimeout(updateCount, 1);
    } else if(counter) {
        counter.innerText = target + "+";
    }
};

window.onload = updateCount;

// 2. Action Button Click
const actionBtn = document.getElementById('actionBtn');
if(actionBtn){
    actionBtn.addEventListener('click', function() {
        alert("Thank you for your interest! Let's get you registered.");
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
}

// 3. Contact Form Validation
const bloodForm = document.getElementById('bloodForm');
if(bloodForm){
    bloodForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const bloodGroup = document.getElementById('bloodGroup').value;

        if (bloodGroup === "") {
            alert("Please select a blood group!");
        } else {
            alert(`Thank you, ${name}! We have received your request for ${bloodGroup}.`);
            this.reset();
        }
    });
}

// ---------------------------------------------------------
// 4. SEPARATE MODAL LOGIC
// ---------------------------------------------------------

// Elements
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");

const closeButtons = document.querySelectorAll(".close-btn");
const switchToSignup = document.getElementById("switchToSignup");
const switchToLogin = document.getElementById("switchToLogin");

// Function to close all modals
function closeAllModals() {
    loginModal.style.display = "none";
    signupModal.style.display = "none";
}

// Open Login Modal
loginBtn.addEventListener('click', function() {
    closeAllModals(); // Safety check
    loginModal.style.display = "block";
});

// Open Signup Modal
signupBtn.addEventListener('click', function() {
    closeAllModals(); // Safety check
    signupModal.style.display = "block";
});

// Close Modals on 'x' click
closeButtons.forEach(btn => {
    btn.addEventListener('click', closeAllModals);
});

// Close Modals on Outside Click
window.addEventListener('click', function(event) {
    if (event.target === loginModal || event.target === signupModal) {
        closeAllModals();
    }
});

// Switch Links Logic
switchToSignup.addEventListener('click', function(e) {
    e.preventDefault();
    closeAllModals();
    signupModal.style.display = "block";
});

switchToLogin.addEventListener('click', function(e) {
    e.preventDefault();
    closeAllModals();
    loginModal.style.display = "block";
});

// --- Form Submissions ---

// Login Submit
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    alert(`Welcome back! Logged in as: ${email}`);
    closeAllModals();
    loginBtn.innerText = "Logout";
    signupBtn.style.display = "none"; // Hide signup button after login
    this.reset();
});

// Signup Submit
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    alert(`Account created successfully for ${name}! Please login.`);
    closeAllModals();
    loginModal.style.display = "block"; // Open login modal automatically
    this.reset();
});