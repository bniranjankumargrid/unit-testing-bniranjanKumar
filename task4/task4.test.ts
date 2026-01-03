import { validateMathExpression } from "./index";

describe("task 5", () => {
  // the place for your parametrized tests
  describe("valid math expressions (should return true)", () => {
    it.each([
      ["value+10"],
      ["(value*2)-3"],
      ["value^2+5"],
      ["(value+1)*2"],
      ["value/2+7"],
    ])('validating "%s"', (expression: string) => {
      expect(validateMathExpression(expression)).toBe(true);
    });
  });

  describe("invalid math expressions (should return false)", () => {
    it.each([
      ["((value+2)*(3-1))"],
      ["value + 10"], 
      ["x+1"],
      ["value++2"],
      ["+value"],
    ])('validating "%s"', (expression: string) => {
      expect(validateMathExpression(expression)).toBe(false);
    });
  });
});
