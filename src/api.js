const API_URL = "https://localhost:7289/api";

// checkResponse: fetch does not fail when the backend answers 400 or 500, so we check response.ok ourselves. 
// If the answer is not OK, we throw an error, and the catch in the page shows the red message.
function checkResponse(response) {
  if (!response.ok) {
    throw new Error(`The server answered with status ${response.status}`);
  }
}

// getEmployees: asks the backend for the list of all people. "await" means: wait here until the answer comes back.
export async function getEmployees() {
  const response = await fetch(`${API_URL}/employee`);
  checkResponse(response);
  // response.json() opens the envelope and turns the text into a real JavaScript list. We wait again, because opening takes a moment.
  const data = await response.json();
  // return gives the list back to the page that asked for it.
  return data;
}

// deleteEmployee: tells the backend to delete the person with this id. The id is the database number, not EMP-002.
export async function deleteEmployee(id) {
  const response = await fetch(`${API_URL}/employee/${id}`, { method: "DELETE" });
  checkResponse(response);
}

// updateEmployee: sends the changed person to the backend, so the database is updated. The id in the address and the id inside the person must be the same.
export async function updateEmployee(id, person) {
  const response = await fetch(`${API_URL}/employee/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  });
  checkResponse(response);
}

// addEmployee: sends a new person to the backend, so it is saved in the database. The backend makes the id, and sends back the saved person.
export async function addEmployee(person) {
  const response = await fetch(`${API_URL}/employee`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  });
  checkResponse(response);
  const data = await response.json();
  return data.employee;
}

// getOfferLetter: asks the backend to write the offer letter for one person. We send the contract terms and the travel route in the address (after the ?). The backend answers with plain text, not JSON, so we open it with response.text().
export async function getOfferLetter(id, contractTerms, travelRoute) {
  const response = await fetch(`${API_URL}/offerletter/generate-offer-letter/${id}?contractTerms=${encodeURIComponent(contractTerms)}&travelRoute=${encodeURIComponent(travelRoute)}`);
  checkResponse(response);
  const letter = await response.text();
  return letter;
}

// getLeaveAllowance: asks the backend to calculate the leave allowance and the air ticket status for one person. The address spelling (Settelment) must match the backend controller exactly.
export async function getLeaveAllowance(id) {
  const response = await fetch(`${API_URL}/FinalSettelmentAndLeaveSalary/calculate-leave-allowance/${id}`);
  checkResponse(response);
  const data = await response.json();
  return data;
}

// getEndOfService: asks the backend for the end of service money and the years of service for one person. The address spelling (Settelment) must match the backend controller exactly.
export async function getEndOfService(id) {
  const response = await fetch(`${API_URL}/FinalSettelmentAndLeaveSalary/calculate-end-of-service/${id}`);
  checkResponse(response);
  const data = await response.json();
  return data;
}

// calculateMonthlyDeductions: sends the attendance Excel file and the list of people to the backend. The backend answers with the deductions of each person.
export async function calculateMonthlyDeductions(file, employees) {
  // FormData: a form we build by code. It can carry a file and text together.
  const formData = new FormData();
  formData.append("attendanceFile", file);
  // The backend reads the names with a capital first letter (EmployeeId, BasicSalary), so we change the first letter of every name.
  const people = employees.map((person) => {
    const converted = {};
    for (const key in person) {
      converted[key[0].toUpperCase() + key.slice(1)] = person[key];
    }
    return converted;
  });
  formData.append("employeesJson", JSON.stringify(people));
  // We do not write a Content-Type header here: the browser writes it by itself, with the right boundary for the file.
  const response = await fetch(`${API_URL}/attendence/calculate-monthly-deductions`, { method: "POST", body: formData });
  checkResponse(response);
  const data = await response.json();
  return data;
}
