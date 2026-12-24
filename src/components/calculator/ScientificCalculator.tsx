import { useEffect, useState } from "react";
import { X } from "lucide-react";
import CalculatorButton from "./CalculatorButton";
import { calculateTrig, evaluateExpression, formatResult } from "./evaluate";

interface ScientificCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const NUMERIC_BUTTONS = new Set(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."]);
const BINARY_OPS = new Set(["+", "-", "×", "÷", "^"]);
const OPERATOR_BUTTONS = new Set(["+", "-", "×", "÷", "=", "xʸ"]);

const BUTTON_LABELS: Record<string, string> = {
  "xʸ": "Power",
  "x²": "Square",
  "√": "Square root",
  "×": "Multiply",
  "÷": "Divide",
  C: "Clear",
  "=": "Equals",
};

export default function ScientificCalculator({
  isOpen,
  onClose,
}: ScientificCalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [isNewCalculation, setIsNewCalculation] = useState(true);
  const [isDegrees, setIsDegrees] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const angleMode = isDegrees ? "DEG" : "RAD";
  const buttons = [
    ["sin", "cos", "tan", angleMode],
    ["√", "x²", "xʸ", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "=", "C"],
  ];

  const getVariant = (button: string) => {
    if (NUMERIC_BUTTONS.has(button)) return "number";
    if (OPERATOR_BUTTONS.has(button)) return "operator";
    return "action";
  };

  const handleNumber = (num: string) => {
    if (isNewCalculation || display === "Error") {
      setDisplay(num === "." ? "0." : num);
      setIsNewCalculation(false);
      return;
    }

    if (num === ".") {
      const lastChar = display[display.length - 1];
      if (BINARY_OPS.has(lastChar)) {
        setDisplay(display + "0.");
        return;
      }
      const lastSegment = display.split(/[+\-×÷^]/).pop() ?? "";
      if (lastSegment.includes(".")) return;
      setDisplay(display + ".");
      return;
    }

    setDisplay(display === "0" ? num : display + num);
  };

  const appendBinaryOperator = (symbol: string) => {
    if (display === "Error") {
      if (symbol === "-") {
        setDisplay("-");
        setIsNewCalculation(false);
      }
      return;
    }

    const lastChar = display[display.length - 1];
    if (BINARY_OPS.has(lastChar)) {
      if (symbol === "-" && lastChar !== "-") {
        setDisplay(display + symbol);
      } else {
        const trimmed = display.replace(/[+\-×÷^]+$/, "");
        setDisplay(trimmed ? trimmed + symbol : symbol === "-" ? "-" : "0" + symbol);
      }
      setIsNewCalculation(false);
      return;
    }

    setDisplay(display + symbol);
    setIsNewCalculation(false);
  };

  const parseCurrentValue = (): number => {
    const evaluated = evaluateExpression(display);
    return evaluated === "Error" ? NaN : Number(evaluated);
  };

  const handleOperator = (op: string) => {
    switch (op) {
      case "C":
        setDisplay("0");
        setIsNewCalculation(true);
        break;
      case "DEG":
      case "RAD":
        setIsDegrees((prev) => !prev);
        break;
      case "=":
        setDisplay(evaluateExpression(display));
        setIsNewCalculation(true);
        break;
      case "sin":
      case "cos":
      case "tan":
        setDisplay(calculateTrig(op, parseCurrentValue(), isDegrees));
        setIsNewCalculation(true);
        break;
      case "√":
        setDisplay(formatResult(Math.sqrt(parseCurrentValue())));
        setIsNewCalculation(true);
        break;
      case "x²": {
        const val = parseCurrentValue();
        setDisplay(formatResult(val * val));
        setIsNewCalculation(true);
        break;
      }
      case "xʸ":
        appendBinaryOperator("^");
        break;
      default:
        appendBinaryOperator(op);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="calculator-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <h3 id="calculator-title" className="text-lg font-semibold">
            Scientific Calculator
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close calculator"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4">
          <output
            className="block bg-gray-100 p-4 rounded-lg"
            aria-live="polite"
            aria-label="Calculator display"
          >
            <div className="text-right text-2xl font-mono truncate">{display}</div>
          </output>
          <div className="grid grid-cols-4 gap-2 mt-4">
            {buttons.flat().map((button) => (
              <CalculatorButton
                key={button}
                value={button}
                variant={getVariant(button)}
                label={
                  button === "DEG" || button === "RAD"
                    ? `Angle mode: ${button}. Click to switch to ${
                        isDegrees ? "RAD" : "DEG"
                      }`
                    : BUTTON_LABELS[button]
                }
                active={button === "DEG" || button === "RAD"}
                onClick={() => {
                  if (NUMERIC_BUTTONS.has(button)) {
                    handleNumber(button);
                  } else {
                    handleOperator(button);
                  }
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
