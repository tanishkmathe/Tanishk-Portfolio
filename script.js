
// Welcome message
console.log("Welcome to Tanishk's Portfolio!");

// Dark and Light Mode Toggle
const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙 Dark Mode";
    } else {
        themeButton.textContent = "☀️ Light Mode";
    }

});

// Explore More Button
const exploreButton = document.querySelector(".btn");

exploreButton.addEventListener("click", function () {
    console.log("Welcome! Thanks for exploring my portfolio.");
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    "section, .project-card"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    observer.observe(element);
});
