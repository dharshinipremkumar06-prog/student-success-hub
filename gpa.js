let subjectCount = 1;


function addSubject() {

    subjectCount++;

    const subjects =
        document.getElementById("subjects");

    const row =
        document.createElement("div");

    row.className = "subject-row";

    row.innerHTML = `

        <input
            type="text"
            class="subject"
            placeholder="Subject ${subjectCount}">

        <input
            type="number"
            class="credit"
            placeholder="Credit"
            min="1"
            max="10">

        <select class="grade">

            <option value="">Grade</option>

            <option value="10">O</option>

            <option value="9">A+</option>

            <option value="8">A</option>

            <option value="7">B+</option>

            <option value="6">B</option>

            <option value="5">C</option>

            <option value="0">RA</option>

        </select>

    `;

    subjects.appendChild(row);
}


function calculateGPA() {

    const credits =
        document.querySelectorAll(".credit");

    const grades =
        document.querySelectorAll(".grade");

    const subjects =
        document.querySelectorAll(".subject");

    let totalCredits = 0;

    let totalPoints = 0;

    let valid = true;


    for (let i = 0; i < credits.length; i++) {

        const credit =
            Number(credits[i].value);

        const grade =
            grades[i].value;


        if (
            credit <= 0 ||
            grade === ""
        ) {

            valid = false;

            break;
        }


        totalCredits += credit;

        totalPoints +=
            credit * Number(grade);
    }


    const result =
        document.getElementById("result");


    if (!valid) {

        result.style.display = "block";

        result.style.color = "#c62828";

        result.innerHTML =
            "⚠️ Please enter Credit and Grade for every subject.";

        return;
    }


    const gpa =
        totalPoints / totalCredits;


    result.style.display = "block";

    result.style.color = "#172b8f";

    result.innerHTML =

        "🎓 <strong>Your GPA</strong><br><br>" +

        "<strong style='font-size: 32px;'>" +
        gpa.toFixed(2) +
        "</strong><br><br>" +

        "Total Credits: " +
        totalCredits +
        "<br>" +

        "Grade Points: " +
        totalPoints.toFixed(2);
}


function clearAll() {

    document.getElementById("subjects").innerHTML = `

        <div class="subject-row">

            <input
                type="text"
                class="subject"
                placeholder="Subject 1">

            <input
                type="number"
                class="credit"
                placeholder="Credit"
                min="1"
                max="10">

            <select class="grade">

                <option value="">Grade</option>
                <option value="10">O</option>
                <option value="9">A+</option>
                <option value="8">A</option>
                <option value="7">B+</option>
                <option value="6">B</option>
                <option value="5">C</option>
                <option value="0">RA</option>

            </select>

        </div>

    `;

    subjectCount = 1;

    document.getElementById("result").style.display =
        "none";
}


function goBack() {

    window.location.href = "index.html";

}