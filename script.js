// Typing Effect
let text = ["Web Developer", "Frontend Learner", "Building Projects"];
let i = 0, j = 0;
let current = "";
let isDeleting = false;

function type() {
    if (i < text.length) {
        if (!isDeleting && j <= text[i].length) {
            current = text[i].substring(0, j++);
        } else if (isDeleting && j >= 0) {
            current = text[i].substring(0, j--);
        }

        document.getElementById("typing").innerText = current;

        if (j === text[i].length) isDeleting = true;
        if (j === 0) {
            isDeleting = false;
            i++;
        }
    } else {
        i = 0;
    }

    setTimeout(type, 100);
}

type();

// Dark Mode Toggle
function toggleTheme() {
    document.body.classList.toggle("light");
}