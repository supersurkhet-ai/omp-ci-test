/**
 * Simple math utilities for CI pipeline testing.
 */

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function divide(a: number, b: number): number {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

export function factorial(n: number): number {
  if (n < 0) throw new Error("Negative factorial");
  if (!Number.isInteger(n)) throw new Error("Non-integer factorial");
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

export function fibonacci(n: number): number {
  if (n < 0) throw new Error("Negative fibonacci");
  if (!Number.isInteger(n)) throw new Error("Non-integer fibonacci");
  if (n <= 1) return n;
  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}
