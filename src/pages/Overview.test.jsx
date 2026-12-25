// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import "../i18n";
import { EmployeesContext } from "../context/EmployeesContext";
import Overview from "./Overview";

// afterEach: after every test, remove the page from the pretend browser, so the next test starts clean.
afterEach(cleanup);

describe("Overview page", () => {
  it("shows the number of people, teams and hires this month", () => {
    // fakePeople: three fake people in two teams. Only the first one was hired this month.
    const fakePeople = [
      { id: 1, firstName: "Layla", lastName: "Nasser", jobTitle: "HR", departmentName: "Sales", hireDate: new Date().toISOString() },
      { id: 2, firstName: "Omar", lastName: "Hassan", jobTitle: "Dev", departmentName: "Technology", hireDate: "2020-01-15T00:00:00" },
      { id: 3, firstName: "Sara", lastName: "Mansour", jobTitle: "Dev", departmentName: "Technology", hireDate: "2021-03-10T00:00:00" },
    ];
    // render: draws the page, and the Provider gives it our fake people.
    render(
      <EmployeesContext.Provider value={{ employees: fakePeople, setEmployees: () => {} }}>
        <Overview />
      </EmployeesContext.Provider>,
    );
    // Each label has its number in the next line, so we read the number from the label.
    expect(screen.getByText("Total people").nextElementSibling.textContent).toBe("3");
    expect(screen.getByText("Teams").nextElementSibling.textContent).toBe("2");
    expect(screen.getByText("Hired this month").nextElementSibling.textContent).toBe("1");
  });
});
