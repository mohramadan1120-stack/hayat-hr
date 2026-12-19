import { createContext } from "react";
import { useState } from "react";
// EmployeesContext: the shared place that holds the list of employees, so the People page and the AddPerson page read the same list.
export const EmployeesContext = createContext();
export function EmployeesProvider({ children }) {
  const [employees, setEmployees] = useState([
    { id: 1, employeeId: "EMP-001", firstName: "Ahmed", lastName: "Al-Naimi", jobTitle: "Senior Accountant", departmentName: "Finance", hireDate: "2021-03-12", basicSalary: 18500 },
    { id: 2, employeeId: "EMP-002", firstName: "Sara", lastName: "Khalil", jobTitle: "HR Specialist", departmentName: "People and Culture", hireDate: "2022-07-01", basicSalary: 14200 },
    { id: 3, employeeId: "EMP-003", firstName: "Omar", lastName: "Hassan", jobTitle: "Software Developer", departmentName: "Technology", hireDate: "2020-11-15", basicSalary: 16800 },
  ]);
  return <EmployeesContext.Provider value={{ employees, setEmployees }}>{children}</EmployeesContext.Provider>;
}
