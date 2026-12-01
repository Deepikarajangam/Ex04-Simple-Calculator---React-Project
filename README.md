# Ex04 Simple Calculator - React Project
## Date:14-03-2026
## Name : Deepika R
## Reg No :212224040061

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
## Calculator.js
```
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
```
## Calculator.css
```
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1e3c72, #2a5298);
  font-family: "Segoe UI", Arial, sans-serif;
}

.calculator {
  width: 320px;
  padding: 20px;
  background: #1c1c1e;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.display {
  background: #2c2c2e;
  color: #fff;
  font-size: 2.5rem;
  text-align: right;
  padding: 20px 15px;
  margin-bottom: 15px;
  border-radius: 12px;
  min-height: 50px;
  overflow-x: auto;
  white-space: nowrap;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.btn {
  padding: 20px 0;
  font-size: 1.4rem;
  border: none;
  border-radius: 12px;
  background: #3a3a3c;
  color: #fff;
  cursor: pointer;
  transition: transform 0.1s, filter 0.2s;
}

.btn:hover { filter: brightness(1.2); }
.btn:active { transform: scale(0.95); }

.operator { background: #ff9f0a; }
.clear { background: #ff453a; }
.equals { background: #30d158; grid-row: span 2; }
.zero { grid-column: span 2; }
```
## package.json

```
{
  "name": "simple-calculator",
  "homepage": "https://Deepikarajangam.github.io/Ex04-Simple-Calculator---React-Project",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@testing-library/dom": "^10.4.2",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.3",
    "@testing-library/user-event": "^13.5.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build",
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "devDependencies": {
    "gh-pages": "^6.3.0"
  }
}

```
## OUTPUT
8+2=10
![alt text](image.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.# Ex04-Simple-Calculator---React-Project
