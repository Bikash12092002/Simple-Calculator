const display = document.getElementById('display');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

let history = [];
clearHistoryBtn.addEventListener('click', clearHistory);


function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

// Clears the history.
function clearHistory() {
    history = [];
    updateHistoryDisplay();
}

// Function to delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Function to calculate percentage
function calculatePercentage() {
    try {
        display.value = eval(display.value) / 100;
    } catch (error) {
        display.value = "Error";
    }
}

// Function to calculate square root
function calculateSqrt() {
    try {
        display.value = Math.sqrt(eval(display.value));
    } catch (error) {
        display.value = "Error";
    }
}

/*
  UPDATED FUNCTION
 */
function calculateResult() {
    const expression = display.value;
    if (!expression) {
        return; 
    }

    try {
        // Check if the expression is a real calculation with operators
        const containsOperator = /[+\-*/]/.test(expression);

        const result = eval(expression);
        display.value = result;
        if (containsOperator) {
            addToHistory(expression, result);
        }
    } catch (error) {
        display.value = "Error";
    }
}

// Function to add calculation to history and update display
function addToHistory(expression, result) {
    history.unshift({ expression, result });
    if (history.length > 10) {
        history.pop();
    }
    updateHistoryDisplay();
}

// Function to update the history panel in the HTML
function updateHistoryDisplay() {
    historyList.innerHTML = ""; // Clear current history view
    history.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.textContent = `${item.expression} = ${item.result}`;
        historyList.appendChild(historyItem);
    });
}