function checkGrade() {

    const mark =
        Number(
            document.getElementById("mark").value
        );

    const result =
        document.getElementById("result");


    // Empty input

    if (
        document.getElementById("mark").value === ""
    ) {

        result.style.display = "block";

        result.style.color = "red";

        result.style.background = "#ffe5e5";

        result.innerHTML =
            "⚠️ Please enter your mark.";

        return;
    }


    // Invalid mark

    if (mark < 0 || mark > 100) {

        result.style.display = "block";

        result.style.color = "red";

        result.style.background = "#ffe5e5";

        result.innerHTML =
            "❌ Mark must be between 0 and 100.";

        return;
    }


    let grade;
    let message;


    // Grade calculation

    if (mark >= 90) {

        grade = "A+";
        message = "Outstanding! 🌟";

    }

    else if (mark >= 80) {

        grade = "A";
        message = "Excellent! 🎉";

    }

    else if (mark >= 70) {

        grade = "B";
        message = "Very Good! 👏";

    }

    else if (mark >= 60) {

        grade = "C";
        message = "Good! 👍";

    }

    else if (mark >= 50) {

        grade = "D";
        message = "You Passed! 😊";

    }

    else {

        grade = "F";
        message = "Don't give up. Keep practicing! 💪";

    }


    // Display result

    result.style.display = "block";

    if (grade === "F") {

        result.style.color = "red";

        result.style.background = "#ffe5e5";

    }

    else {

        result.style.color = "green";

        result.style.background = "#e5ffe9";

    }


    result.innerHTML = `
        📊 Mark: ${mark}<br>
        🎓 Grade: ${grade}<br>
        💬 ${message}
    `;

}


function goBack() {

    window.location.href = "index.html";

}