
console.log("Welcome to my portfolio!");

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message form is working.");

    contactForm.reset();

});
