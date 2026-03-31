function changeText() {
    document.getElementById("text").innerHTML = "Text Changed using JavaScript!";
}

function changeColor() {
    document.body.style.backgroundColor = "lightblue";
}

function showTime() {
    let currentTime = new Date();
    document.getElementById("time").innerHTML = currentTime;
}