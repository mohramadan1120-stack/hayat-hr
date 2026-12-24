import { describe, it, expect } from "vitest";
import { getNextEmployeeId } from "./employeeId";

// describe: a group of tests for one function.
describe("getNextEmployeeId", () => {
  // it: one test. The text says what we expect, in plain words.
  it("gives E106 after E105", () => {
    const employees = [{ employeeId: "E103" }, { employeeId: "E105" }, { employeeId: "E104" }];
    // expect: we check that the answer is exactly what we want.
    expect(getNextEmployeeId(employees)).toBe("E106");
  });
  // Edge case 1: the list is empty (no people yet), so the first ID must be E1.
  it("gives E1 when the list is empty", () => {
    expect(getNextEmployeeId([])).toBe("E1");
  });

  // Edge case 2: the biggest number has more digits, so we check the number is compared as a number, not as text.
  it("gives E101 after E99 and E100", () => {
    const employees = [{ employeeId: "E99" }, { employeeId: "E100" }];
    expect(getNextEmployeeId(employees)).toBe("E101");
  });
});
