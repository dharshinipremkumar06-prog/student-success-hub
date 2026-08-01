function runWhileLoop() {

    const startInput =
        document.getElementById("start").value;

    const endInput =
        document.getElementById("end").value;

    const result =
        document.getElementById("result");

    const explanation =
        document.getElementById("explanation");


    // Check empty input

    if (
        startInput === "" ||
        endInput === ""
    ) {

        result.style.display = "block";

        result.style.color = "red";

        result.innerHTML =
            "⚠️ Please enter both numbers.";

        explanation.style.display = "none";

        return;
    }


    let start = Number(startInput);
    const end = Number(endInput);


    // Check range

    if (start > end) {

        result.style.display = "block";

        result.style.color = "red";

        result.innerHTML =
            "❌ Starting number must be less than or equal to ending number.";

        explanation.style.display = "none";

        return;
    }


    // While Loop

    let output = "";

    let count = 0;


    while (start <= end) {

        output +=
            "🔹 " + start + "<br>";

        start++;

        count++;

    }


    // Display output

    result.style.display = "block";

    result.style.color = "#172b8f";

    result.innerHTML =
        "<strong>Loop Output:</strong><br><br>" +
        output;


    // Explanation

    explanation.style.display = "block";

    explanation.innerHTML =

        "<strong>📚 How it works:</strong><br><br>" +

        "1️⃣ Loop starts with <b>" +
        startInput +
        "</b>.<br>" +

        "2️⃣ The condition checks whether the number is less than or equal to <b>" +
        endInput +
        "</b>.<br>" +

        "3️⃣ After every loop, the number increases by <b>1</b>.<br>" +

        "4️⃣ When the condition becomes false, the loop stops.<br>" +

        "5️⃣ The loop runs <b>" +
        count +
        "</b> times.";

}


function clearOutput() {

    document.getElementById("start").value = "";

    document.getElementById("end").value = "";

    document.getElementById("result").style.display =
        "none";

    document.getElementById("explanation").style.display =
        "none";

}


function goBack() {

    window.location.href =
        "index.html";

}