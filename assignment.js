// =====================================
// ASSIGNMENT TRACKER
// =====================================

// Load saved assignments
let assignments =
    JSON.parse(localStorage.getItem("assignments")) || [];


// Add Assignment
function addAssignment() {

    const subject =
        document.getElementById("subject").value.trim();

    const assignmentName =
        document.getElementById("assignmentName").value.trim();

    const dueDate =
        document.getElementById("dueDate").value;


    if (subject === "" || assignmentName === "" || dueDate === "") {

        alert("Please fill all fields!");

        return;
    }


    const assignment = {

        id: Date.now(),

        subject: subject,

        name: assignmentName,

        date: dueDate,

        completed: false

    };


    assignments.push(assignment);


    // Save to browser
    localStorage.setItem(
        "assignments",
        JSON.stringify(assignments)
    );


    // Clear inputs
    document.getElementById("subject").value = "";

    document.getElementById("assignmentName").value = "";

    document.getElementById("dueDate").value = "";


    displayAssignments();
}


// Display Assignments
function displayAssignments() {

    const list =
        document.getElementById("assignmentList");


    list.innerHTML = "";


    if (assignments.length === 0) {

        list.innerHTML =
            '<p class="empty">No assignments added yet.</p>';

        updateSummary();

        return;
    }


    assignments.forEach(function (assignment) {

        const div =
            document.createElement("div");


        div.className = "assignment";


        if (assignment.completed) {

            div.classList.add("completed");

        }


        div.innerHTML = `

            <h3>📚 ${assignment.name}</h3>

            <p>
                <strong>Subject:</strong>
                ${assignment.subject}
            </p>

            <p>
                <strong>Due Date:</strong>
                ${assignment.date}
            </p>

            <p>
                <strong>Status:</strong>
                ${assignment.completed
                    ? "✅ Completed"
                    : "⏳ Pending"}
            </p>

            <button
                class="complete-btn"
                onclick="completeAssignment(${assignment.id})">

                ${assignment.completed
                    ? "Undo"
                    : "Complete"}

            </button>


            <button
                class="delete-btn"
                onclick="deleteAssignment(${assignment.id})">

                🗑️ Delete

            </button>
        `;


        list.appendChild(div);

    });


    updateSummary();
}


// Complete / Undo Assignment
function completeAssignment(id) {

    assignments.forEach(function (assignment) {

        if (assignment.id === id) {

            assignment.completed =
                !assignment.completed;

        }

    });


    saveAssignments();

    displayAssignments();
}


// Delete Assignment
function deleteAssignment(id) {

    assignments =
        assignments.filter(function (assignment) {

            return assignment.id !== id;

        });


    saveAssignments();

    displayAssignments();
}


// Save Assignments
function saveAssignments() {

    localStorage.setItem(
        "assignments",
        JSON.stringify(assignments)
    );
}


// Update Summary
function updateSummary() {

    const total =
        assignments.length;


    const completed =
        assignments.filter(function (assignment) {

            return assignment.completed;

        }).length;


    const pending =
        total - completed;


    document.getElementById("totalCount").innerText =
        total;


    document.getElementById("pendingCount").innerText =
        pending;


    document.getElementById("completedCount").innerText =
        completed;
}


// Load data when page opens
displayAssignments();