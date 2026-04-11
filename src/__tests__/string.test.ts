import { describe, expect, it } from "vitest";
import { capitalize, reverse, isPalindrome, truncate, wordCount } from "../string.js";

describe("string", () => {
  describe("capitalize", () => {
    it("capitalizes first letter", () => expect(capitalize("hello")).toBe("Hello"));
    it("handles empty string", () => expect(capitalize("")).toBe(""));
    it("already capitalized", () => expect(capitalize("Hello")).toBe("Hello"));
  });

  describe("reverse", () => {
    it("reverses", () => expect(reverse("hello")).toBe("olleh"));
    it("handles empty", () => expect(reverse("")).toBe(""));
    it("handles unicode", () => expect(reverse("ab")).toBe("ba"));
  });

  describe("isPalindrome", () => {
    it("detects palindrome", () => expect(isPalindrome("racecar")).toBe(true));
    it("ignores case", () => expect(isPalindrome("Racecar")).toBe(true));
    it("ignores non-alphanumeric", () => expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true));
    it("rejects non-palindrome", () => expect(isPalindrome("hello")).toBe(false));
  });

  describe("truncate", () => {
    it("truncates long string", () => expect(truncate("hello world", 8)).toBe("hello..."));
    it("keeps short string", () => expect(truncate("hi", 10)).toBe("hi"));
    it("custom suffix", () => expect(truncate("hello world", 8, "~")).toBe("hello w~"));
  });

  describe("wordCount", () => {
    it("counts words", () => expect(wordCount("hello world")).toBe(2));
    it("handles empty", () => expect(wordCount("")).toBe(0));
    it("handles extra spaces", () => expect(wordCount("  hello   world  ")).toBe(2));
  });
});
