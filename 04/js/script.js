// simple aler

// document.getElementById("simple_alert").onclick = function(){
//     alert("Simple Alert Example");
// }

function alertSimple(){
    alert("Simple Alert Example");
}

function getNameAndPrint(){
    let getInputValue = document.getElementById("userInput").value;
    console.log(getInputValue);
    document.getElementById("outputBox").innerHTML = getInputValue;
}
 
function clearInput(){
    document.getElementById("userInput").value = "";
} 
    