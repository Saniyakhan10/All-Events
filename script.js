let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let div1 = document.getElementById("div1");
let div2 = document.getElementById("div2");
let text = document.getElementById("text");
let div3 = document.getElementById("div3");
let input = document.getElementById("input");
let msg = document.getElementById("msg");
let btn4 = document.getElementById("btn4");
let msg2 = document.getElementById("msg2");
let form = document.getElementById("myform");
let msg3 = document.getElementById("msg3");
let pic = document.getElementById("pic");
let dragItem = document.getElementById("dragItem");
let dropBox = document.getElementById("dropBox");
let div4 = document.getElementById("div4");
let div5 = document.getElementById("div5");
let msg4 = document.getElementById("msg4");
let box = document.getElementById("box");



btn1.addEventListener("click", function() {
    alert("This is the example of click event");
});

btn2.addEventListener("dblclick", function() {
    alert("This is the example of dblclick event");
});

btn3.addEventListener("mouseover", function() {
    btn3.style.backgroundColor = "pink";
});

btn3.addEventListener("mouseout", function() {
    btn3.style.backgroundColor = "white";
});

div1.addEventListener("mousemove", function() {
    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);

    div1.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

});

div2.addEventListener("mousedown", function() {
    div2.style.backgroundColor = "orange";
    div2.innerHTML = "mouse is pressed";

});
div2.addEventListener("mouseup", function() {
    div2.style.backgroundColor = "green";
    div2.innerHTML = "mouse is left";

});

document.addEventListener("keydown", function() {
    text.innerText = "key is pressed";
    text.style.backgroundColor = "blue"

});

document.addEventListener("keyup", function() {
    text.innerText = "key is left";
    text.style.backgroundColor = "purple";
});

document.addEventListener("keypress", function(e) {
    div3.innerText = e.key;
    div3.style.fontSize = "1rem";
});

input.addEventListener("input", function() {
    msg.innerText = "You Write: " + input.value;
});

input.addEventListener("change", function() {
    msg.innerText = input.value;
});

btn4.addEventListener("focus", function() {
    msg2.innerText = "Button is focused";
    btn4.style.backgroundColor = "lightgreen";
});

btn4.addEventListener("blur", function() {
    msg2.innerText = "Button is blur";
    btn4.style.backgroundColor = "";
});

form.addEventListener("submit", function(e) {
    e.preventDefault();
    msg3.innerText = "form is submitted";
});
form.addEventListener("reset", function() {

    msg3.innerText = "form is reset"
});

pic.addEventListener("error", function() {
    pic.src = "default.jpg";
});
dragItem.addEventListener("drag", function() {
    dragItem.style.color = "red";
});

dropBox.addEventListener("dragover", function(e) {
    e.preventDefault();
});

dropBox.addEventListener("drop", function() {
    dropBox.innerText = "Dropped successfully!";
});

div4.addEventListener("touchstart", function() {
    div4.innerText = "Finger down 👆";
    div4.style.backgroundColor = "orange";
});
div4.addEventListener("touchend", function() {
    div4.innerText = "Finger up 👍";
    div4.style.backgroundColor = "lightgreen";
});

div5.addEventListener("contextmenu", function(e) {
    e.preventDefault();
    alert("Right click disabled");
});

box.addEventListener("scroll", function() {
    msg.innerText = "Box scroll ho raha hai";
});

window.addEventListener("resize", function() {
    alert("Window resize ho rahi hai");
});

window.addEventListener("load", function() {
    alert("Page reload");
});