let balance = 5000;


// =====================================
// PIN VERIFICATION
// =====================================

function verifyPIN() {

    const pin =
        document.getElementById("pin").value;

    const pinMessage =
        document.getElementById("pinMessage");


    if (pin === "1234") {

        document.getElementById("pinSection")
            .classList.add("hidden");

        document.getElementById("atmSection")
            .classList.remove("hidden");

    }

    else {

        pinMessage.textContent =
            "❌ Incorrect PIN. Try again.";

        pinMessage.style.color = "red";

    }

}


// =====================================
// CHECK BALANCE
// =====================================

function checkBalance() {

    const message =
        document.getElementById("message");

    message.textContent =
        "💰 Your current balance is ₹" + balance;

    message.style.color = "green";

}


// =====================================
// DEPOSIT
// =====================================

function depositMoney() {

    const amount =
        Number(
            prompt("Enter deposit amount:")
        );


    if (isNaN(amount) || amount <= 0) {

        showError(
            "❌ Enter a valid amount."
        );

        return;
    }


    balance = balance + amount;

    updateBalance();


    const message =
        document.getElementById("message");

    message.textContent =
        "✅ ₹" + amount +
        " deposited successfully.";

    message.style.color = "green";

}


// =====================================
// WITHDRAW
// =====================================

function withdrawMoney() {

    const amount =
        Number(
            prompt("Enter withdrawal amount:")
        );


    if (isNaN(amount) || amount <= 0) {

        showError(
            "❌ Enter a valid amount."
        );

        return;
    }


    if (amount > balance) {

        showError(
            "❌ Insufficient balance."
        );

        return;
    }


    balance = balance - amount;

    updateBalance();


    const message =
        document.getElementById("message");

    message.textContent =
        "✅ ₹" + amount +
        " withdrawn successfully.";

    message.style.color = "green";

}


// =====================================
// UPDATE BALANCE
// =====================================

function updateBalance() {

    document.getElementById("balance")
        .textContent = balance;

}


// =====================================
// ERROR MESSAGE
// =====================================

function showError(text) {

    const message =
        document.getElementById("message");

    message.textContent = text;

    message.style.color = "red";

}


// =====================================
// BACK TO DASHBOARD
// =====================================

function goBack() {

    window.location.href =
        "index.html";

}