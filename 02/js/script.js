

// let firstName = "Vu"
// let lastName = "Standard"
// let fullName = firstName + " " + lastName;
// alert(fullName)
// function handleAlert(){} //simple funct
// const handleAlert = function () {}
// const handleAlert = () => { }    // arrow function



document.getElementById("alertName").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";
    alert("Vu Standard");
    document.getElementById("statement").innerHTML = "alert('Vu Standard');";
    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }
}

document.getElementById("variableName").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";
    document.getElementById("statement").textContent = "<ul><li>List one</li><li>List two</li><li>List three</li></ul>";
    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }
    document.getElementById("output").innerHTML = "<ul><li>List one</li><li>List two</li><li>List three</li></ul>";
    document.getElementById("clear_output").onclick = function () {
        document.getElementById("output").innerHTML = "";
    }
}

document.getElementById("camelCase").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";
    let camelCaseData = "<ul><li>user</li><li>userResponse</li><li>userResponseTime</li><li>userResponseTimeLimit</li></ul>";
    document.getElementById("statement").textContent = camelCaseData;
    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }
    document.getElementById("output").innerHTML = camelCaseData;
    document.getElementById("clear_output").onclick = function () {
        document.getElementById("output").innerHTML = "";
    }
}


document.getElementById("sumTwoNumbers").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";

    let num1 = 10;
    let num2 = 15;
    let sum = num1 + num2;

    let sumTwoNumbersStatement = "let num1 = 10;<br>let num2 = 15;<br>let sum = num1 + num2;";

    document.getElementById("statement").innerHTML = sumTwoNumbersStatement;
    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }

    document.getElementById("output").innerHTML = sum;
    document.getElementById("clear_output").onclick = function () {
        document.getElementById("output").innerHTML = "";
    }
}


document.getElementById("subTwoNumbers").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";

    let num1 = 10;
    let num2 = 15;
    let sum = num1 - num2;

    let sumTwoNumbersStatement = "let num1 = 10;<br>let num2 = 15;<br>let sum = num1 - num2;";

    document.getElementById("statement").innerHTML = sumTwoNumbersStatement;
    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }

    document.getElementById("output").innerHTML = sum;
    document.getElementById("clear_output").onclick = function () {
        document.getElementById("output").innerHTML = "";
    }
}


document.getElementById("mulTwoNumbers").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";

    let num1 = 10;
    let num2 = 15;
    let sum = num1 * num2;

    let sumTwoNumbersStatement =
        "let num1 = 10;<br>let num2 = 15;<br>let sum = num1 * num2;";

    document.getElementById("statement").innerHTML = sumTwoNumbersStatement;

    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }

    document.getElementById("output").innerHTML = sum;
    document.getElementById("clear_output").onclick = function () {
        document.getElementById("output").innerHTML = "";
    }
}


document.getElementById("divideTwoNumbers").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";

    let num1 = 15;
    let num2 = 5;
    let sum = num1 / num2;

    let sumTwoNumbersStatement =
        "let num1 = 10;<br>let num2 = 15;<br>let sum = num1 / num2;";

    document.getElementById("statement").innerHTML = sumTwoNumbersStatement;

    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }

    document.getElementById("output").innerHTML = sum;
    document.getElementById("clear_output").onclick = function () {
        document.getElementById("output").innerHTML = "";
    }
}



document.getElementById("calculateSomeNumbers").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("output").innerHTML = "";

    let someCalculation = 36 / 6 * 3 + 2 - 10 ** 4 - (3 + 5);

    let someCalculationStatement =
        "let someCalculation = 36 / 6 * 3 + 2 - 10 ** 4 - (3 + 5);";

    document.getElementById("statement").innerHTML = someCalculationStatement;

    document.getElementById("clear_statment").onclick = function () {
        document.getElementById("statement").innerHTML = "";
    }

    document.getElementById("output").innerHTML = someCalculation;
    document.getElementById("clear_output").onclick = function () {
        document.getElementById("output").innerHTML = "";
    }
}



