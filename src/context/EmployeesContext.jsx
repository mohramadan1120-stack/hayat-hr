import { createContext } from "react";
import { useState, useEffect } from "react";
import { getEmployees } from "../api";

// EmployeesContext: the shared place that holds the list of employees, so the People page and the AddPerson page read the same list.
export const EmployeesContext = createContext();
export function EmployeesProvider({ children }) {
  const [employees, setEmployees] = useState([]);

  // useEffect runs its code after the page opens. The empty brackets [] at the end mean: run only one time.
  useEffect(() => {
    // loadEmployees: asks the backend for the people (wait for the answer), then puts them on the shelf.
    async function loadEmployees() {
      const data = await getEmployees();
      setEmployees(data);
    }
    loadEmployees();
  }, []);
  
  return <EmployeesContext.Provider value={{ employees, setEmployees }}>{children}</EmployeesContext.Provider>;
}
