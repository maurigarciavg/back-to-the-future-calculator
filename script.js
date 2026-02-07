const screen = document.querySelector(".screen");
const buttons = document.querySelectorAll("button");

let firstValue = Number(screen.textContent);
let secondValue = Number(screen.textContent);
let operator = "";
let result


buttons.forEach((button) => {

  const operators = ["+", "-", "x", "/"];
  const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

  button.addEventListener("click", () => {
    const buttonValue = button.textContent;
    if (buttonValue === "c" || buttonValue === "C") {
      screen.textContent = "0";
      return;
    } else if (screen.textContent === "0") {
      screen.textContent = buttonValue;
    } else if (operators.includes(buttonValue)) {
      firstValue = Number(screen.textContent);
      operator = buttonValue;
      screen.textContent = 0;
    } else if (buttonValue === "=") {
      secondValue = Number(screen.textContent);
      if (operator === "+") {
      screen.textContent = sum(firstValue, secondValue);
      } else if (operator === "-") {
      screen.textContent = substract(firstValue, secondValue);
      } else if (operator === "x") {
      screen.textContent = multy(firstValue, secondValue);
      } else if (operator === "/") {
      screen.textContent = divide(firstValue, secondValue);
      }
    } else {
      screen.textContent += buttonValue;
    }
  });
});

function multy(a, b) {
  return a * b;
}
function sum(a, b) {
  return a + b;
}
function substract(a, b) {
  return a - b;
}
function divide(a, b) {
  return a / b;
}

