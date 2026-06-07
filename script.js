const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");
const historyEl = document.getElementById("history");
const clearHistoryBtn = document.getElementById("clearHistory");
const themeBtn = document.getElementById("themeBtn");

let expression = "";
let history = [];

function updateDisplay() {
  expressionEl.textContent = expression || "0";

  try {
    if (expression !== "") {
      resultEl.textContent = calculate(expression);
    } else {
      resultEl.textContent = "0";
    }
  } catch {
    resultEl.textContent = "";
  }
}

function formatExpression(exp) {
  return exp
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replaceAll("%", "/100");
}

function calculate(exp) {
  const formatted = formatExpression(exp);

  if (!/^[0-9+\-*/().\s]+$/.test(formatted)) {
    throw new Error("Invalid input");
  }

  const answer = Function(`"use strict"; return (${formatted})`)();

  if (!isFinite(answer)) {
    return "Error";
  }

  return Number(answer.toFixed(8));
}

function addToHistory(exp, ans) {
  history.unshift(`${exp} = ${ans}`);
  renderHistory();
}

function renderHistory() {
  if (history.length === 0) {
    historyEl.textContent = "No calculations yet";
    return;
  }

  historyEl.innerHTML = history
    .map(item => `<div class="history-item">${item}</div>`)
    .join("");
}

function handleInput(value) {
  const operators = ["+", "−", "×", "÷", "%"];

  if (value === "C") {
    expression = "";
  } else if (value === "⌫") {
    expression = expression.slice(0, -1);
  } else if (value === "=") {
    try {
      const answer = calculate(expression);
      addToHistory(expression, answer);
      expression = String(answer);
    } catch {
      resultEl.textContent = "Error";
      return;
    }
  } else {
    const lastChar = expression.slice(-1);

    if (operators.includes(value) && operators.includes(lastChar)) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }
  }

  updateDisplay();
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    handleInput(button.textContent);
  });
});

document.addEventListener("keydown", e => {
  const key = e.key;

  if (!isNaN(key) || key === ".") {
    handleInput(key);
  } else if (key === "+") {
    handleInput("+");
  } else if (key === "-") {
    handleInput("−");
  } else if (key === "*") {
    handleInput("×");
  } else if (key === "/") {
    e.preventDefault();
    handleInput("÷");
  } else if (key === "%") {
    handleInput("%");
  } else if (key === "Enter") {
    handleInput("=");
  } else if (key === "Backspace") {
    handleInput("⌫");
  } else if (key === "Escape") {
    handleInput("C");
  }
});

clearHistoryBtn.addEventListener("click", () => {
  history = [];
  renderHistory();
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

updateDisplay();