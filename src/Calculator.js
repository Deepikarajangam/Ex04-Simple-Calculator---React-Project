import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const inputDigit = (digit) => {
    if (waiting || display === "Error") {
      setDisplay(String(digit));
      setWaiting(false);
    } else {
      setDisplay(display === "0" ? String(digit) : display + digit);
    }
  };

  const inputDot = () => {
    if (waiting || display === "Error") {
      setDisplay("0.");
      setWaiting(false);
      return;
    }
    if (!display.includes(".")) setDisplay(display + ".");
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return b === 0 ? "Error" : a / b;
      default: return b;
    }
  };

  const showResult = (result) => {
    if (result === "Error") {
      setDisplay("Error");
      setPrev(null);
      setOperator(null);
      setWaiting(true);
      return null;
    }
    const clean = String(parseFloat(result.toFixed(10)));
    setDisplay(clean);
    return parseFloat(clean);
  };

  const handleOperator = (nextOp) => {
    if (display === "Error") return;
    const current = parseFloat(display);

    if (prev !== null && operator && !waiting) {
      const value = showResult(calculate(prev, current, operator));
      if (value === null) return;
      setPrev(value);
    } else {
      setPrev(current);
    }
    setOperator(nextOp);
    setWaiting(true);
  };

  const handleEquals = () => {
    if (operator === null || prev === null || waiting) return;
    showResult(calculate(prev, parseFloat(display), operator));
    setPrev(null);
    setOperator(null);
    setWaiting(true);
  };

  const handleClear = () => {
    setDisplay("0");
    setPrev(null);
    setOperator(null);
    setWaiting(false);
  };

  const digits = [7, 8, 9, 4, 5, 6, 1, 2, 3];

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <button className="btn clear" onClick={handleClear}>C</button>
        <button className="btn operator" onClick={() => handleOperator("/")}>÷</button>
        <button className="btn operator" onClick={() => handleOperator("*")}>×</button>
        <button className="btn operator" onClick={() => handleOperator("-")}>−</button>

        {digits.slice(0, 3).map((d) => (
          <button key={d} className="btn" onClick={() => inputDigit(d)}>{d}</button>
        ))}
        <button className="btn operator" onClick={() => handleOperator("+")}>+</button>

        {digits.slice(3, 6).map((d) => (
          <button key={d} className="btn" onClick={() => inputDigit(d)}>{d}</button>
        ))}
        <button className="btn equals" onClick={handleEquals}>=</button>

        {digits.slice(6, 9).map((d) => (
          <button key={d} className="btn" onClick={() => inputDigit(d)}>{d}</button>
        ))}

        <button className="btn zero" onClick={() => inputDigit(0)}>0</button>
        <button className="btn" onClick={inputDot}>.</button>
      </div>
    </div>
  );
}

export default Calculator;