
// Get the display and all calculator buttons
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// Store the current calculation
let expression = "";

// Update the display
function updateDisplay() {
    display.textContent = expression || "0";
}

// Add numbers and operators
function appendValue(value) {

    // Start a new calculation after showing a result
    if (justCalculated) {
        if ("0123456789.".includes(value)) {
            expression = "";
        }
        justCalculated = false;
    }

    const operators = ["+", "-", "*", "/"];

    // Replace the previous operator if needed
    if (operators.includes(value) && expression) {
        const lastChar = expression.slice(-1);

        if (operators.includes(lastChar)) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateDisplay();
}

// Clear everything
function clearDisplay() {
    expression = "";
    justCalculated = false;
    updateDisplay();
}

// Delete the last character
function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

// Calculate the result
function calculate() {
    try {
        if (!expression) return;

        // Check that the expression contains only valid characters
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = eval(expression);

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        expression = String(Number(result.toFixed(10)));
        justCalculated = true;
        updateDisplay();

    } catch (error) {
        display.textContent = "Error";
        expression = "";
        justCalculated = false;
    }
}

// Calculate percentage
function percentage() {
    if (!expression) return;

    const match = expression.match(/(\d+\.?\d*)$/);

    if (match) {
        const number = Number(match[0]) / 100;

        expression =
            expression.slice(0, -match[0].length) + number;

        justCalculated = false;
        updateDisplay();
    }
}

// Check if the last action was a calculation
let justCalculated = false;

// Handle button clicks
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            appendValue(value);
        }

        if (action === "clear") {
            clearDisplay();
        }

        if (action === "delete") {
            deleteLast();
        }

        if (action === "percent") {
            percentage();
        }

        if (action === "calculate") {
            calculate();
        }
    });
});

// Keyboard Shortcuts
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendValue(key);
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "%") {
        percentage();
    }
});
