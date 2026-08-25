const typing = document.getElementById("typing");

const words = [
    "Web Developer",
    "JavaScript Developer",
    "Python Beginner",
    "Problem Solver"
];

let word = 0;
let letter = 0;
let deleting = false;

function typeEffect() {
    if (!typing) return;

    const text = words[word];

    if (deleting) {
        letter--;
    } else {
        letter++;
    }

    typing.textContent = text.substring(0, letter);

    if (letter === text.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (letter === 0) {
        deleting = false;
        word = (word + 1) % words.length;
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();



const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.style.background = "white";
        link.style.color = "#4f46e5";
    }
});



const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const message = form.querySelector("textarea").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        const subject = "Portfolio Contact";
        const body =
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message;

        window.location.href =
            "mailto:YOUR_EMAIL@gmail.com" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        form.reset();
    });
}


console.log("Welcome to Akana Nitish Sai's Portfolio!");