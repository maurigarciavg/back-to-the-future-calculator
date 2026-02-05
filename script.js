const screen = document.querySelector(".screen");
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const buttonValue = button.textContent;
    if (buttonValue === "C") {
      screen.textContent = "0";
      return;
    } else if (screen.textContent === "0") {
      screen.textContent = buttonValue;
    }  else {
      screen.textContent += buttonValue;
    }
  });
});

function multy(a, b) {
  return a * b;
}

console.log(multy(5, 7));
