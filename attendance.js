// =====================================
// ATTENDANCE TRACKER
// =====================================

// Load saved attendance
let attendanceData =
    JSON.parse(localStorage.getItem("attendanceData")) || [];


// Add Attendance
function addAttendance() {

    const subject =
        document.getElementById("subject").value.trim();

    const totalClasses =
        Number(
            document.getElementById("totalClasses").value
        );

    const attendedClasses =
        Number(
            document.getElementById("attendedClasses").value
        );


    // Validation
    if (
        subject === "" ||
        totalClasses <= 0 ||
        attendedClasses < 0
    ) {

        alert("Please enter valid details!");

        return;
    }


    if (attendedClasses > totalClasses) {

        alert(
            "Attended classes cannot be greater than total classes!"
        );

        return;
    }


    const percentage =
        (attendedClasses / totalClasses) * 100;


    const attendance = {

        id: Date.now(),

        subject: subject,

        total: totalClasses,

        attended: attendedClasses,

        percentage: percentage

    };


    attendanceData.push(attendance);


    // Save to browser
    localStorage.setItem(
        "attendanceData",
        JSON.stringify(attendanceData)
    );


    // Clear inputs
    document.getElementById("subject").value = "";

    document.getElementById("totalClasses").value = "";

    document.getElementById("attendedClasses").value = "";


    displayAttendance();
}


// Display Attendance
function displayAttendance() {

    const list =
        document.getElementById("attendanceList");


    list.innerHTML = "";


    if (attendanceData.length === 0) {

        list.innerHTML =
            '<p class="empty">No attendance records added yet.</p>';

        updateSummary();

        return;
    }


    attendanceData.forEach(function (item) {

        const div =
            document.createElement("div");


        div.className = "attendance-item";


        let statusClass;
        let statusText;


        if (item.percentage >= 75) {

            statusClass = "good";

            statusText =
                "✅ Good Attendance";

        } else {

            statusClass = "warning";

            statusText =
                "⚠️ Low Attendance";

        }


        div.innerHTML = `

            <h3>📚 ${item.subject}</h3>

            <p>
                <strong>Total Classes:</strong>
                ${item.total}
            </p>

            <p>
                <strong>Attended:</strong>
                ${item.attended}
            </p>

            <p class="percentage ${statusClass}">
                Attendance:
                ${item.percentage.toFixed(1)}%
            </p>

            <p class="${statusClass}">
                ${statusText}
            </p>

            <button
                class="delete-btn"
                onclick="deleteAttendance(${item.id})">

                🗑️ Delete

            </button>

        `;


        list.appendChild(div);

    });


    updateSummary();
}


// Delete Attendance
function deleteAttendance(id) {

    attendanceData =
        attendanceData.filter(function (item) {

            return item.id !== id;

        });


    saveAttendance();

    displayAttendance();
}


// Save Attendance
function saveAttendance() {

    localStorage.setItem(
        "attendanceData",
        JSON.stringify(attendanceData)
    );
}


// Update Summary
function updateSummary() {

    const subjectCount =
        attendanceData.length;


    let totalAttended = 0;

    let totalClasses = 0;


    attendanceData.forEach(function (item) {

        totalAttended += item.attended;

        totalClasses += item.total;

    });


    let overallPercentage = 0;


    if (totalClasses > 0) {

        overallPercentage =
            (totalAttended / totalClasses) * 100;

    }


    document.getElementById("subjectCount").innerText =
        subjectCount;


    document.getElementById("totalAttended").innerText =
        totalAttended;


    document.getElementById("overallPercentage").innerText =
        overallPercentage.toFixed(1) + "%";
}


// Load data when page opens
displayAttendance();