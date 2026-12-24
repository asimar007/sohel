const ZERO_EPSILON = 1e-12;

export function formatResult(value: number): string {
  if (!Number.isFinite(value)) return "Error";
  const cleaned = Math.abs(value) < ZERO_EPSILON ? 0 : value;
  return String(Number(cleaned.toPrecision(12)));
}

export function calculateTrig(
  op: "sin" | "cos" | "tan",
  value: number,
  isDegrees: boolean
): string {
  if (!Number.isFinite(value)) return "Error";

  if (op === "tan" && isDegrees) {
    const normalized = ((value % 180) + 180) % 180;
    if (Math.abs(normalized - 90) < ZERO_EPSILON) return "Error";
  }

  const radians = isDegrees ? (value * Math.PI) / 180 : value;

  if (op === "tan" && !isDegrees) {
    if (Math.abs(Math.cos(radians)) < ZERO_EPSILON) return "Error";
  }

  return formatResult(Math[op](radians));
}

/**
 * Recursive-descent arithmetic expression evaluator (no eval / Function).
 * Supports: numbers (decimals & scientific notation), +, -, *, /, ×, ÷, ^,
 * unary +/-, and parentheses.
 */
export function evaluateExpression(raw: string): string {
  const input = raw.replace(/×/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
  if (!input) return "Error";

  let pos = 0;

  const peek = () => input[pos];
  const consume = () => input[pos++];

  function parseExpression(): number {
    let left = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = consume();
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseUnary();
    while (peek() === "*" || peek() === "/") {
      const op = consume();
      const right = parseUnary();
      if (op === "/") {
        if (right === 0) return NaN;
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseUnary(): number {
    if (peek() === "+") {
      consume();
      return parseUnary();
    }
    if (peek() === "-") {
      consume();
      return -parseUnary();
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePrimary();
    if (peek() === "^") {
      consume();
      // Right-associative exponentiation: 2^3^2 === 2^(3^2) === 512
      const exponent = parseUnary();
      return Math.pow(base, exponent);
    }
    return base;
  }

  function parsePrimary(): number {
    if (peek() === "(") {
      consume();
      const value = parseExpression();
      if (consume() !== ")") return NaN;
      return value;
    }

    const start = pos;
    let hasDigits = false;
    let hasDot = false;

    while (pos < input.length) {
      const ch = input[pos];
      if (ch >= "0" && ch <= "9") {
        hasDigits = true;
        pos++;
      } else if (ch === "." && !hasDot) {
        hasDot = true;
        pos++;
      } else {
        break;
      }
    }

    if (!hasDigits) return NaN;

    // Optional scientific notation exponent (e.g. 1e-5 from a prior result)
    if (input[pos] === "e" || input[pos] === "E") {
      let expPos = pos + 1;
      if (input[expPos] === "+" || input[expPos] === "-") expPos++;
      let expDigits = false;
      while (expPos < input.length && input[expPos] >= "0" && input[expPos] <= "9") {
        expDigits = true;
        expPos++;
      }
      if (expDigits) pos = expPos;
    }

    return Number(input.slice(start, pos));
  }

  const result = parseExpression();
  if (pos !== input.length || !Number.isFinite(result)) return "Error";
  return formatResult(result);
}
