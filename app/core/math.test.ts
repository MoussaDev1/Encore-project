import { expect, test, describe } from "vitest";
import { sum } from "./math";

// On groupe les tests par "unité" logique
describe("Core Logic - Math Utils", () => {
  test("sum() additionne correctement deux nombres", () => {
    // 1. Arrange & Act
    const result = sum(2, 3);

    // 2. Assert
    expect(result).toBe(5);
  });
});
