"use strict";

const state = {
  currentInput: "0",
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  error: null,
  repeatOperator: null,
  repeatOperand: null
};

const display = document.querySelector("#display");
const status = document.querySelector("#status");
const keypad = document.querySelector(".keypad");

function isValidOperand(value) {
  return typeof value === "string" && value !== "-" && value !== "." &&
    Number.isFinite(Number(value));
}

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return null;
  }

  if (Object.is(value, -0) || value === 0) {
    return "0";
  }

  const formatted = Number(value.toPrecision(12)).toString();
  return formatted === "-0" ? "0" : formatted;
}

function setError(message) {
  state.error = message;
  state.currentInput = "Error";
  state.waitingForOperand = true;
  state.repeatOperator = null;
  state.repeatOperand = null;
  render();
}

function resetState() {
  state.currentInput = "0";
  state.previousValue = null;
  state.operator = null;
  state.waitingForOperand = false;
  state.error = null;
  state.repeatOperator = null;
  state.repeatOperand = null;
  render();
}

function recoverFromErrorForInput() {
  if (state.error) {
    state.error = null;
    state.currentInput = "0";
    state.previousValue = null;
    state.operator = null;
    state.waitingForOperand = false;
    state.repeatOperator = null;
    state.repeatOperand = null;
  }
}

function handleDigit(digit) {
  if (!/^\d$/.test(digit)) {
    return;
  }

  recoverFromErrorForInput();

  if (state.waitingForOperand) {
    state.currentInput = digit;
    state.waitingForOperand = false;
  } else if (state.currentInput === "0") {
    state.currentInput = digit;
  } else if (state.currentInput === "-") {
    state.currentInput = `-${digit}`;
  } else if (state.currentInput === "-0") {
    state.currentInput = `-${digit}`;
  } else if (state.currentInput !== "Error") {
    state.currentInput += digit;
  }

  state.repeatOperator = null;
  state.repeatOperand = null;
  render();
}

function handleDecimal() {
  recoverFromErrorForInput();

  if (state.waitingForOperand) {
    state.currentInput = "0.";
    state.waitingForOperand = false;
  } else if (state.currentInput === "-") {
    state.currentInput = "-0.";
  } else if (state.currentInput === "0") {
    state.currentInput = "0.";
  } else if (!state.currentInput.includes(".")) {
    state.currentInput += ".";
  }

  state.repeatOperator = null;
  state.repeatOperand = null;
  render();
}

function calculate(a, operator, b) {
  if (operator === "/" && b === 0) {
    setError("Cannot divide by zero");
    return null;
  }

  let result;
  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") result = a / b;

  if (!Number.isFinite(result)) {
    setError("Out of range");
    return null;
  }

  return formatNumber(result);
}

function handleOperator(nextOperator) {
  if (!["+", "-", "*", "/"].includes(nextOperator)) {
    return;
  }

  recoverFromErrorForInput();

  if (state.waitingForOperand && state.operator) {
    state.operator = nextOperator;
    render();
    return;
  }

  if (nextOperator === "-" && state.previousValue === null &&
      state.operator === null && (state.currentInput === "0")) {
    state.currentInput = "-";
    render();
    return;
  }

  if (!isValidOperand(state.currentInput)) {
    return;
  }

  const inputValue = Number(state.currentInput);

  if (state.previousValue === null) {
    state.previousValue = inputValue;
  } else if (state.operator) {
    const result = calculate(state.previousValue, state.operator, inputValue);
    if (result === null) {
      return;
    }
    state.currentInput = result;
    state.previousValue = Number(result);
  }

  state.operator = nextOperator;
  state.waitingForOperand = true;
  state.repeatOperator = null;
  state.repeatOperand = null;
  render();
}

function handleEquals() {
  if (state.error) {
    return;
  }

  if (state.operator && state.previousValue !== null) {
    if (state.waitingForOperand || !isValidOperand(state.currentInput)) {
      return;
    }

    const operand = Number(state.currentInput);
    const result = calculate(state.previousValue, state.operator, operand);
    if (result === null) {
      return;
    }

    state.repeatOperator = state.operator;
    state.repeatOperand = operand;
    state.currentInput = result;
    state.previousValue = null;
    state.operator = null;
    state.waitingForOperand = true;
    render();
    return;
  }

  if (state.repeatOperator !== null && state.repeatOperand !== null &&
      isValidOperand(state.currentInput)) {
    const result = calculate(
      Number(state.currentInput),
      state.repeatOperator,
      state.repeatOperand
    );
    if (result === null) {
      return;
    }
    state.currentInput = result;
    state.waitingForOperand = true;
    render();
  }
}

function handleBackspace() {
  if (state.error) {
    resetState();
    return;
  }

  if (state.waitingForOperand) {
    return;
  }

  if (state.currentInput.length <= 1 ||
      (state.currentInput.startsWith("-") && state.currentInput.length === 2)) {
    state.currentInput = state.currentInput.startsWith("-") ? "-" : "0";
  } else {
    state.currentInput = state.currentInput.slice(0, -1);
  }

  state.repeatOperator = null;
  state.repeatOperand = null;
  render();
}

function render() {
  display.textContent = state.currentInput;
  display.setAttribute("aria-label", `Calculator display: ${state.currentInput}`);
  status.textContent = state.error || "";
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  if (button.dataset.digit !== undefined) {
    handleDigit(button.dataset.digit);
  } else if (button.dataset.value !== undefined) {
    handleOperator(button.dataset.value);
  } else if (button.dataset.action === "decimal") {
    handleDecimal();
  } else if (button.dataset.action === "equals") {
    handleEquals();
  } else if (button.dataset.action === "clear") {
    resetState();
  } else if (button.dataset.action === "backspace") {
    handleBackspace();
  }
});

document.addEventListener("keydown", (event) => {
  if (/^\d$/.test(event.key)) {
    event.preventDefault();
    handleDigit(event.key);
  } else if (event.key === ".") {
    event.preventDefault();
    handleDecimal();
  } else if (["+", "-", "*", "/"].includes(event.key)) {
    event.preventDefault();
    handleOperator(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (event.key === "Backspace") {
    event.preventDefault();
    handleBackspace();
  } else if (event.key === "Escape") {
    event.preventDefault();
    resetState();
  }
});

render();