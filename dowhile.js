function runDoWhile() {

    const input =
        document.getElementById("number").value;

    const result =
        document.getElementById("result");

    const explanation =
        document.getElementById("explanation");


    // Empty check

    if (input === "") {

        result.style.display = "block";

        result.style.color = "red";

        result.innerHTML =
            "⚠️ Please enter a number.";

        explanation.style.display = "none";

        return;
    }


    let number = Number(input);


    // Positive number check

    if (number <= 0) {

        result.style.display = "block";

        result.style.color = "red";

        result.innerHTML =
            "❌ Please enter a number greater than 0.";

        explanation.style.display = "none";

        return;
    }


    let output = "";

    let count = 0;


    // DO WHILE LOOP

    do {

        output +=
            "🔹 " + number + "<br>";

        number--;

        count++;

    }

    while (number >= 1);


    // Display result

    result.style.display = "block";

    result.style.color = "#172b8f";

    result.innerHTML =
        "<strong>Loop Output:</strong><br><br>" +
        output;


    // Explanation

    explanation.style.display = "block";

    explanation.innerHTML =

        "<strong>📚 How it works:</strong><br><br>" +

        "1️⃣ The <b>do</b> block executes first.<br>" +

        "2️⃣ The number is displayed.<br>" +

        "3️⃣ The number decreases by <b>1</b>.<br>" +

        "4️⃣ Then the <b>while</b> condition is checked.<br>" +

        "5️⃣ The loop continues while the number is greater than or equal to <b>1</b>.<br><br>" +

        "🔁 Total executions: <b>" +
        count +
        "</b>";

}


function clearOutput() {

    document.getElementById("number").value = "";

    document.getElementById("result").style.display =
        "none";

    document.getElementById("explanation").style.display =
        "none";

}


function goBack() {

    window.location.href = "index.html";

}