// Lamp ON/OFF control

function toggleLamp() {

    const lamp = document.querySelector(".lamp");

    lamp.classList.toggle("active");

}

function showName() {

    const name = document.getElementById("nameInput").value;

    const display = document.getElementById("displayName");


    if (name.trim() === "") {

        display.innerHTML = "Please enter your name";

    } else {

        display.innerHTML =
        "Welcome<br>" +
        name + "<br>" +
        "Bhag Teri Ma ki Chod...";

        display.style.fontSize = "70px";
        display.style.fontWeight = "bold";
        display.style.textShadow = "0 0 20px white";

    }

}