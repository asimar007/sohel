interface CalculatorDisplayProps {
  value: string;
}

export default function CalculatorDisplay({ value }: CalculatorDisplayProps) {
  return (
    <output
      className="block bg-gray-100 p-4 rounded-lg"
      aria-live="polite"
      aria-label="Calculator display"
    >
      <div className="text-right text-2xl font-mono truncate">{value}</div>
    </output>
  );
}
