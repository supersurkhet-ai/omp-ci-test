import { describe, expect, it } from "vitest";
import { add, subtract, multiply, divide, factorial, fibonacci } from "../math.js";

describe("math", () => {
  describe("add", () => {
    it("adds two positive numbers", () => expect(add(2, 3)).toBe(5));
    it("adds negative numbers", () => expect(add(-1, -2)).toBe(-3));
    it("adds zero", () => expect(add(0, 5)).toBe(5));
  });

  describe("subtract", () => {
    it("subtracts", () => expect(subtract(5, 3)).toBe(2));
    it("returns negative", () => expect(subtract(3, 5)).toBe(-2));
  });

  describe("multiply", () => {
    it("multiplies", () => expect(multiply(3, 4)).toBe(12));
    it("multiplies by zero", () => expect(multiply(5, 0)).toBe(0));
  });

  describe("divide", () => {
    it("divides", () => expect(divide(10, 2)).toBe(5));
    it("throws on zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  });

  describe("factorial", () => {
    it("0! = 1", () => expect(factorial(0)).toBe(1));
    it("5! = 120", () => expect(factorial(5)).toBe(120));
    it("throws on negative", () => expect(() => factorial(-1)).toThrow());
  });

  describe("fibonacci", () => {
    it("fib(0) = 0", () => expect(fibonacci(0)).toBe(0));
    it("fib(1) = 1", () => expect(fibonacci(1)).toBe(1));
    it("fib(10) = 55", () => expect(fibonacci(10)).toBe(55));
    it("throws on negative", () => expect(() => fibonacci(-1)).toThrow());
  });
});
