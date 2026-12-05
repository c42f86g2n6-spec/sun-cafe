
// Contact form interaction

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formResult").textContent =
        "Thank you, " + name +
        "! Your form was completed successfully.";

    form.reset();

});
