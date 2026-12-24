import { describe, expect, test } from "bun:test";
import {
  calculateTrig,
  evaluateExpression,
  formatResult,
} from "../src/components/calculator/evaluate";

describe("evaluateExpression", () => {
  test("handles basic arithmetic and unicode operators", () => {
    expect(evaluateExpression("2+3×4")).toBe("14");
    expect(evaluateExpression("10÷4")).toBe("2.5");
    expect(evaluateExpression("0.1+0.2")).toBe("0.3");
  });

  test("handles exponentiation with right associativity", () => {
    expect(evaluateExpression("2^3")).toBe("8");
    expect(evaluateExpression("2^3^2")).toBe("512");
    expect(evaluateExpression("2^-2")).toBe("0.25");
  });

  test("handles unary signs and parentheses", () => {
    expect(evaluateExpression("-5+3")).toBe("-2");
    expect(evaluateExpression("2+-3")).toBe("-1");
    expect(evaluateExpression("(2+3)×4")).toBe("20");
    expect(evaluateExpression("-2^2")).toBe("-4");
    expect(evaluateExpression("(-2)^2")).toBe("4");
  });

  test("handles decimals and scientific notation", () => {
    expect(evaluateExpression(".5+.5")).toBe("1");
    expect(evaluateExpression("1e-5×2")).toBe("0.00002");
  });

  test("returns Error on invalid input or division by zero", () => {
    expect(evaluateExpression("")).toBe("Error");
    expect(evaluateExpression("5÷0")).toBe("Error");
    expect(evaluateExpression("2+")).toBe("Error");
    expect(evaluateExpression("2×+3")).toBe("6");
    expect(evaluateExpression("2××3")).toBe("Error");
    expect(evaluateExpression("(2+3")).toBe("Error");
    expect(evaluateExpression("1.2.3")).toBe("Error");
    expect(evaluateExpression("DEG")).toBe("Error");
    expect(evaluateExpression("alert(1)")).toBe("Error");
  });
});

describe("calculateTrig", () => {
  test("calculates trig in DEG mode without floating point noise", () => {
    expect(calculateTrig("sin", 0, true)).toBe("0");
    expect(calculateTrig("sin", 30, true)).toBe("0.5");
    expect(calculateTrig("sin", 180, true)).toBe("0");
    expect(calculateTrig("cos", 90, true)).toBe("0");
    expect(calculateTrig("tan", 45, true)).toBe("1");
    expect(calculateTrig("tan", 90, true)).toBe("Error");
    expect(calculateTrig("tan", -90, true)).toBe("Error");
    expect(calculateTrig("tan", 270, true)).toBe("Error");
  });

  test("calculates trig in RAD mode", () => {
    expect(calculateTrig("sin", Math.PI / 2, false)).toBe("1");
    expect(calculateTrig("cos", Math.PI, false)).toBe("-1");
    expect(calculateTrig("tan", Math.PI / 2, false)).toBe("Error");
  });
});

describe("formatResult", () => {
  test("handles non-finite values and near-zero values", () => {
    expect(formatResult(NaN)).toBe("Error");
    expect(formatResult(Infinity)).toBe("Error");
    expect(formatResult(1e-16)).toBe("0");
    expect(formatResult(42)).toBe("42");
  });
});
