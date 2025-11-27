

// ch # 8 - Concatenating text string

document.getElementById("concatenateSomeString").onclick = function(){
    let fname = "VU ";
    let lname = "Standard";
    let banger = "!"

    alert("Concatenate Some Strings: " + fname + lname + banger)
}

// ch # 9


document.getElementById("askNameFromUser").onclick = function(){

    let FirstName = prompt("Enter Your First Name: ");

    // alert(FirstName);

    document.getElementById("output").innerHTML = "My Name is " + FirstName;
    document.getElementById("clear_statment").onclick = function(){
        document.getElementById("output").innerHTML = "";
    }
}


// ch # 10

document.getElementById("comparisonOperators").onclick = function (){
    let fname = prompt("Enter ur First Name");

    if("abc" == "abc"){
        document.getElementById("output").innerHTML = "<p>My First Name is: " + fname + "</p>" ;
        document.getElementById("clear_output").onclick = function(){
            document.getElementById("output").innerHTML = "";
        }
    }
}


// ch # 11 = Comparison operator in detail

// ==  : values check 
// === : values and datatype
// >   : Greater Than
// <   : Less Than
// >=  : Greater than and equal
// <=  : Less than and equal
// !=  : not operator just value checking : ! means equal nahi hai



//  ch # 12 = if else if nested conditions


document.getElementById("ifElseIf").onclick = function(){
    let firstValue = prompt("Enter Your First Any Value");
    let secondValue = 12;
    if(firstValue == secondValue){
        alert("First And 2nd Value is equal.")
    } else if(firstValue <= secondValue){
        alert("Less than condition: First And 2nd Value is equal.")
    }else if(firstValue >= secondValue){
        alert("Greater than condition true:");
    }
    else{
        alert("Values not eduql 1 and 2");
    }
}

// ch # 13 = Testing sets of conditions

document.getElementById("testingSetsConditions").onclick = function(){
    let age = prompt("Enter Your Age");

    if(age < 18){
        alert("u r a baby.");
        return;  
    }

    let weight = prompt("Enter Your weight in kg");

    if(age >= 18 && weight <= 70){
        alert("You are a smart man.");
    }else if(age >= 18 && weight > 70){
        alert("You are a fat guy");
    }else{
        alert("u r a baby.");
    }
}


document.getElementById("login_func").onclick = function(){
    let userName = prompt("Enter User Name");
    let userPassward = prompt("Enter User Passward");

    if(userName === "admin" && userPassward === "admin"){
        alert("you are loged in")
    }
    else{
        alert("Invalid Passward")
    }
}
