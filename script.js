// Date and Clock

function updateTime(){

    let now = new Date();

    document.getElementById("date").innerHTML =
    now.toDateString();

    document.getElementById("clock").innerHTML =
    now.toLocaleTimeString();

}

setInterval(updateTime,1000);
updateTime();



// Dark Mode

function toggleDarkMode(){

    document.body.classList.toggle("dark");

}



// Grade Checker

function gradeChecker(){

    let mark = prompt("Enter your mark");

    let result="";

    if(mark >= 90){
        result="Grade A+ 🎉";
    }
    else if(mark >=80){
        result="Grade A 👍";
    }
    else if(mark >=70){
        result="Grade B";
    }
    else if(mark >=50){
        result="Grade C";
    }
    else{
        result="Fail ❌";
    }

    document.getElementById("result").innerHTML=result;

}



// ATM Simulation

let balance = 5000;


function atmMachine(){

    let choice = prompt(
    "1. Check Balance\n2. Deposit\n3. Withdraw"
    );


    if(choice == "1"){

        document.getElementById("result").innerHTML =
        "Your Balance: ₹" + balance;

    }


    else if(choice == "2"){

        let amount = Number(prompt("Enter Deposit Amount"));

        balance += amount;

        document.getElementById("result").innerHTML =
        "Deposited Successfully ₹" + amount;

    }


    else if(choice == "3"){

        let amount = Number(prompt("Enter Withdraw Amount"));


        if(amount <= balance){

            balance -= amount;

            document.getElementById("result").innerHTML =
            "Withdraw Successfully ₹" + amount;

        }
        else{

            document.getElementById("result").innerHTML =
            "Insufficient Balance ❌";

        }

    }

}



// For Loop

function forLoopDemo(){

    let output="";

    for(let i=1;i<=10;i++){

        output += i+"<br>";

    }

    document.getElementById("result").innerHTML=output;

}



// While Loop

function whileLoopDemo(){

    let output="";

    let i=1;


    while(i<=10){

        output += i+"<br>";

        i++;

    }


    document.getElementById("result").innerHTML=output;

}



// Do While

function doWhileDemo(){

    let output="";

    let i=1;


    do{

        output += i+"<br>";

        i++;

    }
    while(i<=10);


    document.getElementById("result").innerHTML=output;

}



// Table Generator

function tableGenerator(){

    let num = prompt("Enter table number");

    let output="";


    for(let i=1;i<=10;i++){

        output += 
        num+" × "+i+" = "+(num*i)+"<br>";

    }


    document.getElementById("result").innerHTML=output;

}



// Guess Number

function guessNumber(){

    let random =
    Math.floor(Math.random()*10)+1;


    let guess =
    prompt("Guess number between 1 to 10");


    if(guess == random){

        document.getElementById("result").innerHTML =
        "Correct Guess 🎉";

    }

    else{

        document.getElementById("result").innerHTML =
        "Wrong Guess ❌ Correct number is "+random;

    }

}



// About Project

function aboutProject(){

    document.getElementById("result").innerHTML =
    "Student Success Hub Pro 🚀<br><br>"+
    "This project helps students practice JavaScript concepts like Grade Checker, ATM Simulation, Loops, Table Generator and Guess Number.";

}