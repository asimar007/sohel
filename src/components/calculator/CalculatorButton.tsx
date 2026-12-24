const NUMERIC_CHARS = new Set(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."]);
const OPERATOR_CHARS = new Set(["+", "-", "×", "÷", "=", "xʸ"]);

interface CalculatorButtonProps {
  value: string;
  label?: string;
  active?: boolean;
  onClick: () => void;
}

export default function CalculatorButton({
  value,
  label,
  active,
  onClick,
}: CalculatorButtonProps) {
  const getButtonStyle = (): string => {
    if (active) {
      return "bg-indigo-100 text-indigo-700 ring-1 ring-indigo-300 hover:bg-indigo-200";
    }
    if (NUMERIC_CHARS.has(value)) {
      return "bg-white hover:bg-gray-50";
    }
    if (OPERATOR_CHARS.has(value)) {
      return "bg-indigo-500 hover:bg-indigo-600 text-white";
    }
    return "bg-gray-100 hover:bg-gray-200";
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${getButtonStyle()} p-3 rounded-lg font-medium transition-colors duration-200 text-center`}
      aria-label={label ?? `Calculator button ${value}`}
      aria-pressed={active}
    >
      {value}
    </button>
  );
}
