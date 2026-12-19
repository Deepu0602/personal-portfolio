
// View Projects Button

const viewButton = document.querySelector(".primary-btn");

viewButton.addEventListener("click", function() {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
});


// Welcome Message

console.log("Welcome to my Portfolio Website!");


// Current Year

const footer = document.querySelector("footer p");

footer.innerHTML = `© ${new Date().getFullYear()} Your Name | All Rights Reserved`;


// Theme Toggle

const themeButton = document.querySelector("#themeToggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }

});
