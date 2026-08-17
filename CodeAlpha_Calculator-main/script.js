let currentOperand = "0";
let previousOperand = "";
let operation = null;

const currentOperandText = document.getElementById("current-operand");
const previousOperandText = document.getElementById("previous-operand");

function updateDisplay() {
  currentOperandText.innerText = currentOperand;
  if (operation != null) {
    previousOperandText.innerText = `${previousOperand} ${operation}`;
  } else {
    previousOperandText.innerText = "";
  }
}

function appendNumber(number) {
  if (number === "." && currentOperand.includes(".")) return;
  if (currentOperand === "0" && number !== ".") {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
  updateDisplay();
}

function appendOperator(op) {
  if (currentOperand === "" && previousOperand === "") return;
  if (previousOperand !== "") {
    calculate();
  }
  operation = op;
  previousOperand = currentOperand;
  currentOperand = "";
  updateDisplay();
}

function calculate() {
  let computation;
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);

  if (isNaN(prev) || isNaN(current)) return;

  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "*":
      computation = prev * current;
      break;
    case "/":
      if (current === 0) {
        alert("Cannot divide by zero!");
        return;
      }
      computation = prev / current;
      break;
    default:
      return;
  }

  currentOperand = computation.toString();
  operation = undefined;
  previousOperand = "";
  updateDisplay();
}

function clearDisplay() {
  currentOperand = "0";
  previousOperand = "";
  operation = null;
  updateDisplay();
}

function deleteDigit() {
  if (currentOperand.length === 1) {
    currentOperand = "0";
  } else {
    currentOperand = currentOperand.slice(0, -1);
  }
  updateDisplay();
}

// Keyboard Controls
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || e.key === ".") {
    appendNumber(e.key);
  } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
    appendOperator(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteDigit();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
