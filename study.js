let studyTasks =
    JSON.parse(localStorage.getItem("studyTasks")) || [];


// Add Study Task
function addStudyTask() {

    const subject =
        document.getElementById("subject").value.trim();

    const topic =
        document.getElementById("topic").value.trim();

    const date =
        document.getElementById("studyDate").value;

    const time =
        document.getElementById("studyTime").value;


    if (
        subject === "" ||
        topic === "" ||
        date === "" ||
        time === ""
    ) {

        alert("⚠️ Please fill all the fields.");

        return;
    }


    const task = {

        id: Date.now(),

        subject: subject,

        topic: topic,

        date: date,

        time: time,

        completed: false

    };


    studyTasks.push(task);

    saveStudyTasks();


    document.getElementById("subject").value = "";
    document.getElementById("topic").value = "";
    document.getElementById("studyDate").value = "";
    document.getElementById("studyTime").value = "";


    displayTasks();
}


// Save to LocalStorage
function saveStudyTasks() {

    localStorage.setItem(
        "studyTasks",
        JSON.stringify(studyTasks)
    );

}


// Display Tasks
function displayTasks() {

    const list =
        document.getElementById("taskList");

    list.innerHTML = "";


    if (studyTasks.length === 0) {

        list.innerHTML = `
            <p style="
                text-align:center;
                margin-top:25px;
                color:#777;
            ">
                📚 No study tasks added yet.
            </p>
        `;

        updateSummary();

        return;
    }


    studyTasks.forEach(function(task) {

        const item =
            document.createElement("div");

        item.className = "task-item";


        const statusClass =
            task.completed
                ? "status completed"
                : "status";


        const statusText =
            task.completed
                ? "✅ Completed"
                : "⏳ Pending";


        item.innerHTML = `

            <h3>
                📖 ${task.subject}
            </h3>

            <p>
                🎯 Topic:
                <strong>${task.topic}</strong>
            </p>

            <p>
                📅 Date:
                <strong>${formatDate(task.date)}</strong>
            </p>

            <p>
                ⏰ Time:
                <strong>${formatTime(task.time)}</strong>
            </p>

            <span class="${statusClass}">
                ${statusText}
            </span>

            <div class="task-buttons">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})">

                    ${
                        task.completed
                        ? "↩ Mark Pending"
                        : "✅ Mark Complete"
                    }

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})">

                    🗑 Delete

                </button>

            </div>

        `;


        list.appendChild(item);

    });


    updateSummary();
}


// Complete / Pending
function toggleTask(id) {

    const task =
        studyTasks.find(
            item => item.id === id
        );


    if (task) {

        task.completed =
            !task.completed;

        saveStudyTasks();

    }


    displayTasks();
}


// Delete
function deleteTask(id) {

    studyTasks =
        studyTasks.filter(
            item => item.id !== id
        );

    saveStudyTasks();

    displayTasks();
}


// Date Format
function formatDate(date) {

    const parts = date.split("-");

    return (
        parts[2] +
        "-" +
        parts[1] +
        "-" +
        parts[0]
    );
}


// Time Format
function formatTime(time) {

    const parts = time.split(":");

    let hour = Number(parts[0]);

    const minute = parts[1];

    let period = "AM";


    if (hour >= 12) {
        period = "PM";
    }


    if (hour > 12) {
        hour -= 12;
    }


    if (hour === 0) {
        hour = 12;
    }


    return (
        hour +
        ":" +
        minute +
        " " +
        period
    );
}


// Summary
function updateSummary() {

    const total =
        studyTasks.length;

    const completed =
        studyTasks.filter(
            task => task.completed
        ).length;

    const pending =
        total - completed;


    document.getElementById("totalTasks")
        .textContent = total;

    document.getElementById("pendingTasks")
        .textContent = pending;

    document.getElementById("completedTasks")
        .textContent = completed;
}


// Clear All
function clearAllTasks() {

    if (studyTasks.length === 0) {
        return;
    }


    const confirmClear =
        confirm(
            "Are you sure you want to clear all study tasks?"
        );


    if (confirmClear) {

        studyTasks = [];

        saveStudyTasks();

        displayTasks();

    }

}


// Back
function goBack() {

    window.location.href = "index.html";

}


// Load saved data
displayTasks();