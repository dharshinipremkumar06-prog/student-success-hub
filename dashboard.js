// Progress animation
window.onload = function () {
    setTimeout(function () {
        document.getElementById("progressFill").style.width = "80%";
    }, 300);
};


// Dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");

    const button = document.getElementById("darkModeBtn");

    if (document.body.classList.contains("dark")) {
        button.innerHTML = "☀️";
    } else {
        button.innerHTML = "🌙";
    }
}


// Quick action
function openFeature(feature) {
    alert(feature + " section will open soon! 🚀");
}


// Complete today's goal
function completeGoal() {

    const button = document.getElementById("goalBtn");
    const message = document.getElementById("goalMessage");

    button.innerHTML = "✅ Completed";
    button.disabled = true;

    message.innerHTML = "Great job! Keep going, Dharshini! 🔥";
}