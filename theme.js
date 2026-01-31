const button = document.getElementById("theme-toggle");
const emoji = document.getElementById("theme-icon");
const savedTheme = localStorage.getItem("theme");
const body = document.body;

body.classList.add("no-transition");

if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    emoji.textContent = "☀️";
} else {
    emoji.textContent = "🌙";
}

setTimeout(() => {
    body.classList.remove("no-transition");
}, 0);

button.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    emoji.classList.remove("animate");
    void emoji.offsetWidth;
    emoji.classList.add("animate");

    if (document.body.classList.contains("dark-mode")) {
        emoji.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        emoji.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});
