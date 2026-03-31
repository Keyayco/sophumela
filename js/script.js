const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-zoom")
    .forEach(el => observer.observe(el));
    
    // js/script.js

function toggleMenu() {
    const nav = document.getElementById("nav-links");
    nav.classList.toggle("active");
}