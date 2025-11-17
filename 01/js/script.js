// document.getElementById("heading3").innerHTML = "<span style='color: red'>Heading 3</span>";
// document.getElementById("heading3").innerText = "Heading 3";
// document.getElementById("heading3").style.color = "red";

document.getElementById("heading1").innerHTML = "Heading 1 Content Updated";

document.getElementById("btn1").onclick = function(){

    const date = new Date();

    document.getElementById("heading3").innerText = date;
    // document.getElementById("heading3").innerText = "Heading 3";
    document.getElementById("heading3").style.color = "red";

    alert(date);
    console.log(date);

    // document.write("<img src='https://www.w3schools.com/js/pic_bulbon.gif'>");
    print();
}


document.getElementById("btn-on").onclick = function(){
    document.getElementById("bulb").src = "https://www.w3schools.com/js/pic_bulbon.gif";
    document.getElementById("bulb").alt = "Light On";
    document.body.style.backgroundColor ="white";
}
document.getElementById("btn-off").onclick = function(){
    document.getElementById("bulb").src = "https://www.w3schools.com/js/pic_bulboff.gif";
    document.getElementById("bulb").alt = "Light Off";
    document.body.style.backgroundColor ="black";

}