// Get the display element where numbers/results are shown
let display = document.getElementById("display");

// These variables keep track of what the calculator is currently doing
let currentValue = "0";     // number currently being typed
let firstNumber = null;     // number stored before an operator is pressed
let operator = null;        // the operator that was last pressed
let startFresh = true;      // whether the next digit should start a new number

// Updates whatever is shown on the screen
function updateDisplay() {
  display.innerText = currentValue;
}

// Runs when a number button (0-9) is clicked
function appendNumber(num) {
  if (startFresh || currentValue === "0") {
    currentValue = num;
    startFresh = false;
  } else {
    currentValue = currentValue + num;
  }
  updateDisplay();
}

// Runs when the decimal point button is clicked
function appendDecimal() {
  if (startFresh) {
    currentValue = "0.";
    startFresh = false;
    updateDisplay();
    return;
  }

  // loop through the current string to check if a "." already exists
  let alreadyHasDot = false;
  for (let i = 0; i < currentValue.length; i++) {
    if (currentValue[i] === ".") {
      alreadyHasDot = true;
    }
  }

  if (!alreadyHasDot) {
    currentValue = currentValue + ".";
    updateDisplay();
  }
}

// Runs when +, -, *, / or % is clicked
function appendOperator(op) {
  // if an operation is already pending, solve it first (so operators can be chained)
  if (operator !== null && !startFresh) {
    calculate();
  }

  firstNumber = parseFloat(currentValue);
  operator = op;
  startFresh = true;
}

// Runs when the "=" button is clicked
function calculate() {
  if (operator === null || firstNumber === null) {
    return; // nothing to calculate yet
  }

  let secondNumber = parseFloat(currentValue);
  let result;

  // Using if/else to decide which operation to perform
  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else if (operator === "/") {
    if (secondNumber === 0) {
      currentValue = "Error";
      updateDisplay();
      resetAfterCalculation();
      return;
    }
    result = firstNumber / secondNumber;
  } else if (operator === "%") {
    if (secondNumber === 0) {
      currentValue = "Error";
      updateDisplay();
      resetAfterCalculation();
      return;
    }
    result = firstNumber % secondNumber;
  }

  // round off tiny floating point errors (like 0.1 + 0.2)
  result = Math.round(result * 100000000) / 100000000;

  currentValue = result.toString();
  firstNumber = result;
  updateDisplay();
  startFresh = true;
}

// Runs when x^2 button is clicked - squares the number on screen right away
function squareNumber() {
  let num = parseFloat(currentValue);
  let result = num * num;
  result = Math.round(result * 100000000) / 100000000;
  currentValue = result.toString();
  firstNumber = result;
  updateDisplay();
  startFresh = true;
}

// Runs when AC button is clicked - resets everything
function clearDisplay() {
  currentValue = "0";
  firstNumber = null;
  operator = null;
  startFresh = true;
  updateDisplay();
}

// Helper used after an error, so the next button press starts clean
function resetAfterCalculation() {
  firstNumber = null;
  operator = null;
  startFresh = true;
}
