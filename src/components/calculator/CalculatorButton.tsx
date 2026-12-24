type ButtonVariant = "number" | "operator" | "action";

interface CalculatorButtonProps {
  value: string;
  variant: ButtonVariant;
  label?: string;
  active?: boolean;
  onClick: () => void;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  number: "bg-white hover:bg-gray-50",
  operator: "bg-indigo-500 hover:bg-indigo-600 text-white",
  action: "bg-gray-100 hover:bg-gray-200",
};

export default function CalculatorButton({
  value,
  variant,
  label,
  active,
  onClick,
}: CalculatorButtonProps) {
  const style = active
    ? "bg-indigo-100 text-indigo-700 ring-1 ring-indigo-300 hover:bg-indigo-200"
    : VARIANT_STYLES[variant];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${style} p-3 rounded-lg font-medium transition-colors duration-200 text-center`}
      aria-label={label ?? `Calculator button ${value}`}
      aria-pressed={active}
    >
      {value}
    </button>
  );
}
