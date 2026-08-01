let secretNumber =
    Math.floor(Math.random() * 100) + 1;

let attempts = 0;

let gameOver = false;


function checkGuess() {

    const input =
        document.getElementById("guess");

    const result =
        document.getElementById("result");

    const attemptsText =
        document.getElementById("attempts");


    const guess = Number(input.value);


    // Empty input

    if (input.value === "") {

        showResult(
            "⚠️ Please enter a number.",
            "red"
        );

        return;
    }


    // Range check

    if (guess < 1 || guess > 100) {

        showResult(
            "❌ Enter a number between 1 and 100.",
            "red"
        );

        return;
    }


    // Game already completed

    if (gameOver) {

        showResult(
            "🎉 Game completed! Start a new game.",
            "blue"
        );

        return;
    }


    attempts++;

    attemptsText.textContent = attempts;


    // Correct

    if (guess === secretNumber) {

        showResult(
            "🎉 Correct! You guessed the number in " +
            attempts +
            " attempts!",
            "green"
        );

        gameOver = true;

        input.disabled = true;

    }


    // Too low

    else if (guess < secretNumber) {

        showResult(
            "⬆️ Too Low! Try a higher number.",
            "orange"
        );

    }


    // Too high

    else {

        showResult(
            "⬇️ Too High! Try a lower number.",
            "orange"
        );

    }

}


function showResult(text, color) {

    const result =
        document.getElementById("result");

    result.style.display = "block";

    result.style.color = color;

    result.style.background = "#f1f4ff";

    result.textContent = text;

}


function restartGame() {

    secretNumber =
        Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    gameOver = false;


    document.getElementById("attempts")
        .textContent = "0";

    document.getElementById("guess")
        .value = "";

    document.getElementById("guess")
        .disabled = false;


    document.getElementById("result")
        .style.display = "none";

}


function goBack() {

    window.location.href =
        "index.html";

}