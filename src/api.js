const API_URL = "https://localhost:7289/api";

// getEmployees: asks the backend for the list of all people. "await" means: wait here until the answer comes back.
export async function getEmployees() {
  const response = await fetch(`${API_URL}/employee`);
  // response.json() opens the envelope and turns the text into a real JavaScript list. We wait again, because opening takes a moment.
  const data = await response.json();
  // return gives the list back to the page that asked for it.
  return data;
}

// deleteEmployee: tells the backend to delete the person with this id. The id is the database number, not EMP-002.
export async function deleteEmployee(id) {
  await fetch(`${API_URL}/employee/${id}`, { method: "DELETE" });
}

// updateEmployee: sends the changed person to the backend, so the database is updated. The id in the address and the id inside the person must be the same.
export async function updateEmployee(id, person) {
  await fetch(`${API_URL}/employee/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  });
}

// addEmployee: sends a new person to the backend, so it is saved in the database. The backend makes the id, and sends back the saved person.
export async function addEmployee(person) {
  const response = await fetch(`${API_URL}/employee`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  });
  const data = await response.json();
  return data.employee;
}
