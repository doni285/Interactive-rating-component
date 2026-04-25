const Button1 = document.getElementById("button1");
const Button2 = document.getElementById("button2");
const Button3 = document.getElementById("button3");
const Button4 = document.getElementById("button4");
const Button5 = document.getElementById("button5");
const Display = document.getElementById("display");
const Submit = document.getElementById("submit")
const Front = document.getElementById("front")
const Back = document.getElementById("back")
let selectedRating = null;

const buttons = [Button1, Button2, Button3, Button4, Button5];

function resetButtons() {
    buttons.forEach(btn => {
        btn.style.backgroundColor = "";
        btn.style.color = "";
    });
}

function activateButton(button) {
    resetButtons();

    button.style.backgroundColor = "white";
    button.style.color = "hsl(216, 12%, 8%)";

     selectedRating = button.textContent;
}

// events
Button1.addEventListener("click", () => activateButton(Button1));
Button2.addEventListener("click", () => activateButton(Button2));
Button3.addEventListener("click", () => activateButton(Button3));
Button4.addEventListener("click", () => activateButton(Button4));
Button5.addEventListener("click", () => activateButton(Button5));
Submit.addEventListener("click", () => {

    if (selectedRating === null) {
        alert("Please select a rating first");
        return;
    }

    Front.style.display = "none";
    Back.style.display = "block";

    Display.textContent = `You selected ${selectedRating} out of 5`;
});
