const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const course = document.getElementById("course").value;
    const semester = document.getElementById("semester").value;
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    // Password check
    if (password !== confirmPassword) {

        message.textContent = "Passwords do not match ❌";
        message.style.color = "red";

        return;
    }

    // Password length
    if (password.length < 5) {

        message.textContent =
            "Password must contain at least 5 characters ❌";

        message.style.color = "red";

        return;
    }

    // Get existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check email already exists
    const existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {

        message.textContent =
            "Email already registered ❌";

        message.style.color = "red";

        return;
    }

    // Create new user
    const newUser = {
        name: name,
        email: email,
        course: course,
        semester: semester,
        password: password
    };

    // Add user
    users.push(newUser);

    // Save all users
    localStorage.setItem("users", JSON.stringify(users));

    message.textContent =
        "Account created successfully! 🎉";

    message.style.color = "green";

    // Go to login
    setTimeout(function() {

        window.location.href = "login.html";

    }, 1500);

});


function goToLogin() {

    window.location.href = "login.html";

}