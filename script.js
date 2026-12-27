
const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");
const buttons = document.querySelectorAll("button");

let currentNumber = "0";
let previousNumber = "";
let operator = null;
let shouldResetScreen = false;
function updateDisplay() {
    currentOperand.textContent = currentNumber;

    if (operator !== null) {
        previousOperand.textContent = `${previousNumber} ${operator}`;
    } else {
        previousOperand.textContent = "";
    }
}
function appendNumber(number) {
    if (number === "." && currentNumber.includes(".")) return;

    if (shouldResetScreen) {
        currentNumber = number === "." ? "0." : number;
        shouldResetScreen = false;
    } else {
        currentNumber = currentNumber === "0" && number !== "."
            ? number
            : currentNumber + number;
    }

    updateDisplay();
}
function chooseOperator(selectedOperator) {
    if (operator !== null) calculate();

    previousNumber = currentNumber;
    operator = selectedOperator;
    shouldResetScreen = true;

    updateDisplay();
}
function calculate() {
    let first = parseFloat(previousNumber);
    let second = parseFloat(currentNumber);
    let result;

    if (operator === "+") {
        result = first + second;
    } 
    else if (operator === "-") {
        result = first - second;
    } 
    else if (operator === "*") {
        result = first * second;
    } 
    else if (operator === "/") {
        if (second === 0) {
            currentNumber = "Cannot divide by zero";
            operator = null;
            previousNumber = "";
            shouldResetScreen = true;
            updateDisplay();
            return;
        }
        result = first / second;
    }

    currentNumber = String(parseFloat(result.toPrecision(10)));
    operator = null;
    previousNumber = "";
    shouldResetScreen = true;

    updateDisplay();
}
function clearCalculator() {
    currentNumber = "0";
    previousNumber = "";
    operator = null;
    shouldResetScreen = false;

    updateDisplay();
}

function deleteNumber() {
    if (shouldResetScreen) return;

    currentNumber = currentNumber.length > 1
        ? currentNumber.slice(0, -1)
        : "0";

    updateDisplay();
}
buttons.forEach(button => {
    button.addEventListener("click", () => {

        if (button.dataset.number !== undefined) {
            appendNumber(button.dataset.number);
        }

        if (button.dataset.operator) {
            chooseOperator(button.dataset.operator);
        }

        if (button.dataset.action === "calculate") {
            if (operator !== null) calculate();
        }

        if (button.dataset.action === "clear") {
            clearCalculator();
        }

        if (button.dataset.action === "delete") {
            deleteNumber();
        }

    });
});
document.addEventListener("keydown", event => {

    if (event.key >= "0" && event.key <= "9" || event.key === ".") {
        appendNumber(event.key);
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        if (operator !== null) calculate();
    }

    if (event.key === "Backspace") {
        deleteNumber();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }

});