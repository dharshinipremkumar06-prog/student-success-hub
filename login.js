const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value.trim().toLowerCase();

    const password =
        document.getElementById("password").value;

    // Get all users
    const users =
        JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const user = users.find(function(account) {

        return (
            account.email === email &&
            account.password === password
        );

    });

    // Login success
    if (user) {

        // Save current logged-in user
        localStorage.setItem(
            "currentUser",
            JSON.stringify(user)
        );

        localStorage.setItem("isLoggedIn", "true");

        message.textContent =
            "Login successful! 🎉";

        message.style.color = "green";

        setTimeout(function() {

            window.location.href = "index.html";

        }, 1000);

    } else {

        message.textContent =
            "Invalid email or password ❌";

        message.style.color = "red";

    }

});


function goToSignup() {

    window.location.href = "signup.html";

}