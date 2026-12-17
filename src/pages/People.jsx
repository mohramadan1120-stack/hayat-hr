import { useTranslation } from "react-i18next";
import { useState } from "react";

// avatarColors holds the background and letter colors for the name circles, in one place, so the style is easy to change.
const avatarColors = ["bg-av1 text-av1-text", "bg-av2 text-av2-text", "bg-av3 text-av3-text", "bg-av4 text-av4-text"];
// teamColors holds a dot color for each department, so the same team always gets the same color.
const teamColors = { Finance: "bg-primary", "People and Culture": "bg-clay", Technology: "bg-tech", Operations: "bg-ops", Sales: "bg-sales" };
// teamKeys connects the team text from the data to the translation key. so the same team text can be compared with the dropdown value and translated
const teamKeys = { Finance: "finance", "People and Culture": "peopleAndCulture", Technology: "technology", Operations: "operations", Sales: "sales" };
// teamNames turns the team key from the form (like "peopleAndCulture") back into the full team text (like "People and Culture"), so the new person is saved the same way as the other people.
const teamNames = { finance: "Finance", peopleAndCulture: "People and Culture", technology: "Technology", operations: "Operations", sales: "Sales" };
// People: it shows the title, later, the table of employees. We use it to create, update, and delete employees
function People() {
  const [employees, setEmployees] = useState([
    { id: 1, employeeId: "EMP-001", firstName: "Ahmed", lastName: "Al-Naimi", jobTitle: "Senior Accountant", departmentName: "Finance", hireDate: "2021-03-12", basicSalary: 18500 },
    { id: 2, employeeId: "EMP-002", firstName: "Sara", lastName: "Khalil", jobTitle: "HR Specialist", departmentName: "People and Culture", hireDate: "2022-07-01", basicSalary: 14200 },
    { id: 3, employeeId: "EMP-003", firstName: "Omar", lastName: "Hassan", jobTitle: "Software Developer", departmentName: "Technology", hireDate: "2020-11-15", basicSalary: 16800 },
  ]);
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === "en" ? "en-GB" : i18n.language;
  const [searchText, setSearchText] = useState("");
  const search = searchText.toLowerCase();
  const [selectedTeam, setSelectedTeam] = useState("all");
  const filteredEmployees = employees.filter((employee) => (selectedTeam === "all" || teamKeys[employee.departmentName] === selectedTeam) && `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(search));
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [team, setTeam] = useState("finance");
  const [hireDate, setHireDate] = useState("");
  const [basicSalary, setBasicSalary] = useState("");
  function handleSave() {
    setEmployees([...employees, { id: Date.now(), employeeId: "EMP-NEW", firstName, lastName, jobTitle, departmentName: teamNames[team], hireDate, basicSalary: Number(basicSalary) }]);
    setIsFormOpen(false);
    setFirstName("");
    setLastName("");
    setJobTitle("");
    setTeam("finance");
    setHireDate("");
    setBasicSalary("");
  }
  return (
    <>
      <div>
        <h1 className="font-bold text-2xl">{t("people")}</h1>
        <p className="text-soft text-sm mt-1">{t("peoplePage.subtitle")}</p>
      </div>
      <div className="flex gap-3 mt-6 border-b border-t border-line py-4">
        <input value={searchText} onChange={(event) => setSearchText(event.target.value)} type="text" placeholder={t("peoplePage.searchPlaceholder")} className="border-line border rounded-md bg-content px-3 w-72 h-9.5 text-ink " />
        <select value={selectedTeam} onChange={(event) => setSelectedTeam(event.target.value)} className="border border-line rounded-md bg-content px-3 w-44 h-9.5 text-ink">
          <option value="all">{t("peoplePage.allTeams")}</option>
          <option value="finance">{t("peoplePage.teams.finance")}</option>
          <option value="peopleAndCulture">{t("peoplePage.teams.peopleAndCulture")}</option>
          <option value="technology">{t("peoplePage.teams.technology")}</option>
          <option value="operations">{t("peoplePage.teams.operations")}</option>
          <option value="sales">{t("peoplePage.teams.sales")}</option>
        </select>
        <button onClick={() => setIsFormOpen(true)} className="bg-primary rounded-md px-4 text-paper h-9.5 cursor-pointer ms-auto">
          {t("peoplePage.AddPerson")}
        </button>
      </div>
      {isFormOpen && (
        <div className="border border-line rounded-md p-4 mt-4 flex gap-3 flex-wrap">
          <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink" type="text" placeholder={t("peoplePage.firstName")} value={firstName} onChange={(event) => setFirstName(event.target.value)} />
          <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink" type="text" placeholder={t("peoplePage.lastName")} value={lastName} onChange={(event) => setLastName(event.target.value)} />
          <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink" type="text" placeholder={t("peoplePage.jobTitle")} value={jobTitle} onChange={(event) => setJobTitle(event.target.value)} />
          <select className="border border-line rounded-md bg-content px-3 w-44 h-9.5 text-ink" value={team} onChange={(event) => setTeam(event.target.value)}>
            <option value="finance">{t("peoplePage.teams.finance")}</option>
            <option value="peopleAndCulture">{t("peoplePage.teams.peopleAndCulture")}</option>
            <option value="technology">{t("peoplePage.teams.technology")}</option>
            <option value="operations">{t("peoplePage.teams.operations")}</option>
            <option value="sales">{t("peoplePage.teams.sales")}</option>
          </select>
          <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink" type="date" value={hireDate} onChange={(event) => setHireDate(event.target.value)} />
          <input className="border-line border rounded-md bg-content px-3 h-9.5 text-ink" placeholder={t("peoplePage.basicSalary")} type="number" value={basicSalary} onChange={(event) => setBasicSalary(event.target.value)} />
          <button onClick={handleSave} className=" cursor-pointer text-paper bg-primary rounded-md px-4 h-9.5">
            {t("peoplePage.save")}
          </button>
          <button className=" cursor-pointer text-soft" onClick={() => setIsFormOpen(false)}>
            {t("peoplePage.cancel")}
          </button>
        </div>
      )}
      <table className="w-full text-start mt-2">
        <thead className="text-xs text-soft uppercase">
          <tr className="border-b border-line">
            <th className="py-3 text-start">{t("peoplePage.name")}</th>
            <th className="py-3 text-start">{t("peoplePage.role")}</th>
            <th className="py-3 text-start">{t("peoplePage.team")}</th>
            <th className="py-3 text-start">{t("peoplePage.joined")}</th>
            <th className="py-3 text-start">{t("peoplePage.basicSalary")}</th>
            <th className="py-3 text-start"></th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.map((employee, index) => (
            <tr className="border-b border-line" key={employee.id}>
              <td className="py-4">
                <div className="flex items-center gap-3">
                  <div className={`size-9.5 rounded-full flex items-center justify-center font-bold ${avatarColors[index]}`}>{employee.firstName[0]}</div>
                  <div>
                    <p className="font-bold text-sm">
                      {employee.firstName} {employee.lastName}
                    </p>
                    <p className="text-soft text-xs">{employee.employeeId}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 text-sm">{employee.jobTitle}</td>
              <td className="py-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className={`size-2 rounded-full ${teamColors[employee.departmentName]}`}></div>
                  {t(`peoplePage.teams.${teamKeys[employee.departmentName]}`)}
                </div>
              </td>
              <td className="py-4 text-sm">{new Date(employee.hireDate).toLocaleDateString(dateLocale, { day: "2-digit", month: "short", year: "numeric" })}</td>
              <td className="py-4 text-sm font-semibold">
                {employee.basicSalary.toLocaleString()} {t("peoplePage.currency")}
              </td>
              <td className="py-4 text-sm">
                <div className="flex gap-3">
                  <button className="cursor-pointer text-primary font-semibold">{t("peoplePage.edit")}</button>
                  <button className="cursor-pointer text-clay font-semibold">{t("peoplePage.remove")}</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {filteredEmployees.length === 0 && <p>{t("peoplePage.noResults")}</p>}
    </>
  );
}

export default People;
