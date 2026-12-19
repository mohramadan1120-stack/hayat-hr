import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EmployeesContext } from "../context/EmployeesContext";

// teamNames turns the team key from the form (like "peopleAndCulture") back into the full team text (like "People and Culture"), so the new person is saved the same way as the other people.
const teamNames = { finance: "Finance", peopleAndCulture: "People and Culture", technology: "Technology", operations: "Operations", sales: "Sales" };

// AddPerson: the page where the user fills in the details of a new employee.
function AddPerson() {
  const { employees, setEmployees } = useContext(EmployeesContext);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [team, setTeam] = useState("finance");
  const [hireDate, setHireDate] = useState("");
  const [basicSalary, setBasicSalary] = useState("");

  // Save a new person from the AddPerson page and go back to People
  function handleSave() {
    setEmployees([...employees, { id: Date.now(), employeeId: "EMP-NEW", firstName, lastName, jobTitle, departmentName: teamNames[team], hireDate, basicSalary: Number(basicSalary) }]);
    navigate("/people");
  }
  return (
    <>
      <h1 className="font-bold text-2xl">{t("peoplePage.addPerson")}</h1>
      <div className="grid grid-cols-2 gap-6 mt-6">
        <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink w-full" type="text" placeholder={t("peoplePage.firstName")} value={firstName} onChange={(event) => setFirstName(event.target.value)} />
        <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink w-full" type="text" placeholder={t("peoplePage.lastName")} value={lastName} onChange={(event) => setLastName(event.target.value)} />
        <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink w-full" type="text" placeholder={t("peoplePage.jobTitle")} value={jobTitle} onChange={(event) => setJobTitle(event.target.value)} />
        <select className="border border-line rounded-md bg-content px-3 h-9.5 text-ink w-full" value={team} onChange={(event) => setTeam(event.target.value)}>
          <option value="finance">{t("peoplePage.teams.finance")}</option>
          <option value="peopleAndCulture">{t("peoplePage.teams.peopleAndCulture")}</option>
          <option value="technology">{t("peoplePage.teams.technology")}</option>
          <option value="operations">{t("peoplePage.teams.operations")}</option>
          <option value="sales">{t("peoplePage.teams.sales")}</option>
        </select>
        <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink w-full" type="date" value={hireDate} onChange={(event) => setHireDate(event.target.value)} />
        <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink w-full" placeholder={t("peoplePage.basicSalary")} type="number" value={basicSalary} onChange={(event) => setBasicSalary(event.target.value)} />
      </div>
      <div className="flex items-center gap-5 mt-8">
        <button onClick={handleSave} className=" cursor-pointer text-paper bg-primary rounded-md px-4 h-9.5">
          {t("peoplePage.save")}
        </button>
        <Link to="/people" className=" text-soft">
          {t("peoplePage.cancel")}
        </Link>
      </div>
    </>
  );
}
export default AddPerson;
