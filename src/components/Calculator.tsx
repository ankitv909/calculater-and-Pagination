import React, { useState } from "react";
import "../styles.css";

export default function Calculator() {
  const [input1, setInput1] = useState<string>("");
  const [input2, setInput2] = useState<string>("");
  const [selectedOp, setSelectedOp] = useState<string>("+");
  const [result, setResult] = useState<number | null>(null);
  const [totalOps, setTotalOps] = useState<number>(0);

  const n1 = input1 === "" ? 0 : Number(input1);
  const n2 = input2 === "" ? 0 : Number(input2);

  const compute = (op: string) => {
    setSelectedOp(op);
    setTotalOps((c) => c + 1);

    let r: number;
    switch (op) {
      case "+": r = n1 + n2; break;
      case "-": r = n1 - n2; break;
      case "*": r = n1 * n2; break;
      case "/": r = n2 === 0 ? Infinity : n1 / n2; break;
      default:  r = 0;
    }
    setResult(r);
  };

  const reset = () => {
    setInput1("");
    setInput2("");
    setSelectedOp("+");
    setResult(null); // hides result
    // totalOps is intentionally NOT reset
  };

  return (
    <div className="card">
      <h2>Calculator</h2>
      <p>Solves the HackerRank calculator problem with exact <code>data-testid</code>s.</p>

      <div data-testid="total-operations" className="total-operations">
        Total operations performed: {totalOps}
      </div>

      <div className="row" style={{ marginTop: 16 }}>
        <input
          type="number"
          data-testid="app-input1"
          placeholder="Eg: 1"
          value={input1}
          onChange={(e) => setInput1(e.target.value)}
        />
        <label className="symbol" data-testid="selected-operator">
          {selectedOp}
        </label>
        <input
          type="number"
          data-testid="app-input2"
          placeholder="Eg: 2"
          value={input2}
          onChange={(e) => setInput2(e.target.value)}
        />
      </div>

      <div className="row" style={{ marginTop: 16 }}>
        <button data-testid="addButton" className="btn green" onClick={() => compute("+")}>+</button>
        <button data-testid="subtractButton" className="btn green" onClick={() => compute("-")}>-</button>
        <button data-testid="multiplyButton" className="btn green" onClick={() => compute("*")}>*</button>
        <button data-testid="divideButton" className="btn green" onClick={() => compute("/")}>/</button>
      </div>

      <div className="row" style={{ marginTop: 16, justifyContent: "space-between" }}>
        <button data-testid="resetButton" className="btn red" onClick={reset}>Reset</button>
        <div className="result-container">
          {result !== null && (
            <div data-testid="result" className="result-value">
              Result: {Number.isFinite(result) ? result : "Infinity"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
