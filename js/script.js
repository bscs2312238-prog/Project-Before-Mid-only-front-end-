// ---------------------------
// Navbar Active Link Highlight
// ---------------------------
const currentLocation = location.href;
const menuItem = document.querySelectorAll('.nav-link');

menuItem.forEach(link => {
    if(link.href === currentLocation){
        link.classList.add('active');
    }
});

// ---------------------------
// Contact Form Validation
// ---------------------------
const form = document.querySelector('form');

form.addEventListener('submit', function(e) {
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();
    
    if(name === "" || email === "" || message === "") {
        alert("Please fill in all fields before submitting!");
        e.preventDefault(); // Prevent form submission
        return false;
    }

    // Optional: Simple email format check
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)){
        alert("Please enter a valid email address!");
        e.preventDefault();
        return false;
    }
});

// ---------------------------
// Smooth Scrolling for Anchor Links (Optional)
// ---------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});
