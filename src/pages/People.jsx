import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { EmployeesContext } from "../context/EmployeesContext";
import { deleteEmployee } from "../api";
import toast from "react-hot-toast";

// avatarColors holds the background and letter colors for the name circles, in one place, so the style is easy to change.
const avatarColors = ["bg-av1 text-av1-text", "bg-av2 text-av2-text", "bg-av3 text-av3-text", "bg-av4 text-av4-text"];
// teamColors holds a dot color for each department, so the same team always gets the same color.
const teamColors = { Finance: "bg-primary", "People and Culture": "bg-clay", "Human Resources": "bg-clay", Technology: "bg-tech", IT: "bg-tech", Operations: "bg-ops", Sales: "bg-sales" };
// teamKeys connects the team text from the data to the translation key. so the same team text can be compared with the dropdown value and translated
const teamKeys = { Finance: "finance", "People and Culture": "peopleAndCulture", "Human Resources": "peopleAndCulture", Technology: "technology", IT: "technology", Operations: "operations", Sales: "sales" };

// People: it shows the title, later, the table of employees. We use it to create, update, and delete employees
function People() {
  const { employees, setEmployees } = useContext(EmployeesContext);
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === "en" ? "en-GB" : i18n.language;
  const [searchText, setSearchText] = useState("");
  const search = searchText.toLowerCase();
  const [selectedTeam, setSelectedTeam] = useState("all");
  const [personToDelete, setPersonToDelete] = useState(null);
  const filteredEmployees = employees.filter((employee) => (selectedTeam === "all" || teamKeys[employee.departmentName] === selectedTeam) && 
  `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(search));

  async function handleRemove(id) {
    // try and catch: if the backend refuses or is off, the code jumps to catch and the user sees a red message.
    try {
      await deleteEmployee(id);
      setEmployees(employees.filter((employee) => employee.id !== id));
      setPersonToDelete(null);
      toast.success(t("peoplePage.removedToast"));
    } catch {
      // The popup stays open, so the user can try again or press Cancel.
      toast.error(t("peoplePage.errorToast"));
    }
  }
  return (
    <>
      <div>
        <h1 className="font-bold text-2xl">{t("people")}</h1>
        <p className="text-soft text-sm mt-1">{t("peoplePage.subtitle")}</p>
      </div>
      <div className="flex flex-col md:flex-row gap-3 mt-6 border-b border-t border-line py-4">
        <input value={searchText} onChange={(event) => setSearchText(event.target.value)} type="text" placeholder={t("peoplePage.searchPlaceholder")} className="border-line border rounded-md bg-content px-3 w-full md:w-72 h-9.5 text-ink " />
        <select value={selectedTeam} onChange={(event) => setSelectedTeam(event.target.value)} className="border border-line rounded-md bg-content px-3 w-full md:w-44 h-9.5 text-ink">
          <option value="all">{t("peoplePage.allTeams")}</option>
          <option value="finance">{t("peoplePage.teams.finance")}</option>
          <option value="peopleAndCulture">{t("peoplePage.teams.peopleAndCulture")}</option>
          <option value="technology">{t("peoplePage.teams.technology")}</option>
          <option value="operations">{t("peoplePage.teams.operations")}</option>
          <option value="sales">{t("peoplePage.teams.sales")}</option>
        </select>
        <Link to="/people/new" className="bg-primary rounded-md px-4 text-paper h-9.5 cursor-pointer md:ms-auto inline-flex items-center justify-center">
          {t("peoplePage.AddPerson")}
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-160 text-start mt-2">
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
                    <div className={`size-9.5 rounded-full flex items-center justify-center font-bold ${avatarColors[index % avatarColors.length]}`}>{employee.firstName[0]}</div>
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
                    <Link to={`/people/${employee.id}`} className="cursor-pointer text-primary font-semibold">
                      {t("peoplePage.edit")}
                    </Link>
                    <button onClick={() => setPersonToDelete(employee)} className="cursor-pointer text-clay font-semibold">
                      {t("peoplePage.remove")}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete confirmation popup: shown only when personToDelete holds a person. It shows who will be removed, a warning, and the Cancel / Remove buttons. */}
      {personToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-paper border border-line rounded-lg p-6 md:p-8 w-full max-w-120">
            <h2 className="font-bold text-2xl">{t("peoplePage.removeTitle")}</h2>
            <p className="text-soft mt-3">{t("peoplePage.removeWarning")}</p>

            {/* Grey box: the person who will be removed */}
            <div className="flex items-center gap-4 bg-content rounded-md p-4 mt-6">
              <span className="flex items-center justify-center size-9.5 rounded-full bg-av1 text-av1-text font-bold">{personToDelete.firstName[0]}</span>
              <div>
                <p className="font-bold">
                  {personToDelete.firstName} {personToDelete.lastName}
                </p>
                <p className="text-sm text-soft">
                  {personToDelete.employeeId} · {personToDelete.jobTitle}
                </p>
              </div>
            </div>

            {/* Buttons: Cancel closes the popup, Remove person deletes him */}
            <div className="flex items-center justify-end gap-5 mt-6">
              <button className="cursor-pointer font-semibold" onClick={() => setPersonToDelete(null)}>
                {t("peoplePage.cancel")}
              </button>
              <button className="cursor-pointer bg-danger text-paper rounded-md px-4 h-10.5 font-semibold" onClick={() => handleRemove(personToDelete.id)}>
                {t("peoplePage.removePerson")}
              </button>
            </div>
          </div>
        </div>
      )}
      {filteredEmployees.length === 0 && <p>{t("peoplePage.noResults")}</p>}
    </>
  );
}

export default People;
