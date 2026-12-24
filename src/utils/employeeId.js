// export: it lets other files (the AddPerson page and the test file) import this function.
export function getNextEmployeeId(employees) {
  // Cut the first letter of each ID, and turn the rest into a real number: "E105" becomes 105.
  const numbers = employees.map((employee) => Number(employee.employeeId.slice(1)));
  // Math.max finds the biggest number in the list. The three dots open the list into separate numbers.
  const biggest = Math.max(0, ...numbers);
  return "E" + (biggest + 1);
}
