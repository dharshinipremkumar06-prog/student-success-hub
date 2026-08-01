function generateTable() {

    const numberInput =
        document.getElementById("number").value;

    const limitInput =
        document.getElementById("limit").value;

    const result =
        document.getElementById("result");

    const explanation =
        document.getElementById("explanation");


    // Check number

    if (numberInput === "") {

        result.style.display = "block";

        result.style.color = "red";

        result.innerHTML =
            "⚠️ Please enter a number.";

        explanation.style.display = "none";

        return;
    }


    const number = Number(numberInput);
    const limit = Number(limitInput);


    // Check limit

    if (
        limit < 1 ||
        limit > 50
    ) {

        result.style.display = "block";

        result.style.color = "red";

        result.innerHTML =
            "❌ Table limit must be between 1 and 50.";

        explanation.style.display = "none";

        return;
    }


    // Generate table

    let output = "";


    for (
        let i = 1;
        i <= limit;
        i++
    ) {

        const answer = number * i;

        output +=
            number +
            " × " +
            i +
            " = " +
            answer +
            "<br>";

    }


    // Display result

    result.style.display = "block";

    result.style.color = "#172b8f";

    result.innerHTML =
        "<strong>📊 Multiplication Table</strong><br><br>" +
        output;


    // Explanation

    explanation.style.display = "block";

    explanation.innerHTML =

        "<strong>📚 How it works:</strong><br><br>" +

        "The <b>for loop</b> starts from 1 and runs until " +
        "<b>" + limit + "</b>.<br><br>" +

        "Each time, JavaScript calculates:<br>" +

        "<b>" + number + " × i</b><br><br>" +

        "This generates the complete multiplication table.";

}


function clearTable() {

    document.getElementById("number").value = "";

    document.getElementById("limit").value = "10";

    document.getElementById("result").style.display =
        "none";

    document.getElementById("explanation").style.display =
        "none";

}


function goBack() {

    window.location.href = "index.html";

}