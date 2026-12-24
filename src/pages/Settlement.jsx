import { useState, useContext } from "react";
import { useTranslation } from "react-i18next";
import { EmployeesContext } from "../context/EmployeesContext";
import { getLeaveAllowance, getEndOfService } from "../api";
import toast from "react-hot-toast";

// inputClass and labelClass: the same look for the Person list and its label, so we do not repeat long class names.
const inputClass = "w-full border border-line bg-paper text-ink rounded-md px-3 py-2 text-sm";
const labelClass = "block text-sm font-semibold mb-1";
// primaryButtonClass: the green button look, used by both buttons on this page.
const primaryButtonClass = "bg-primary text-white rounded-md px-5 py-2.5 text-sm font-semibold disabled:opacity-60";

// Settlement: the page where the user picks a person and gets the leave allowance and the air ticket status from the backend.
function Settlement() {
  // employees: the shared list of people, to fill the "Person" choice list.
  const { employees } = useContext(EmployeesContext);
  const { t } = useTranslation();
  // personId: the database id of the chosen person. It starts empty, because nobody is chosen yet.
  const [personId, setPersonId] = useState("");
  // result: the answer from the backend. It starts as null, because nothing was calculated yet.
  const [result, setResult] = useState(null);
  // endOfService: the second answer from the backend (years of service and end of service money). It starts as null too.
  const [endOfService, setEndOfService] = useState(null);
  // loading: true while we wait for the backend. It starts as false.
  const [loading, setLoading] = useState(false);

  // handleLeave: runs when the user presses the leave button. It asks only the leave address and saves the answer in result.
  async function handleLeave() {
    // If nobody is chosen, stop here. The backend needs a person id.
    if (personId === "") return;
    // loading true: the buttons are locked while we wait.
    setLoading(true);
    // try and catch: if the backend refuses or is off, the code jumps to catch and the user sees a red message.
    try {
      const data = await getLeaveAllowance(personId);
      setResult(data);
    } catch {
      toast.error(t("peoplePage.errorToast"));
    } finally {
      // finally runs always, so the buttons are opened again after success or error.
      setLoading(false);
    }
  }

  // handleEndOfService: runs when the user presses the end of service button. It asks only the end of service address and saves the answer in endOfService.
  async function handleEndOfService() {
    if (personId === "") return;
    setLoading(true);
    try {
      const data = await getEndOfService(personId);
      setEndOfService(data);
    } catch {
      toast.error(t("peoplePage.errorToast"));
    } finally {
      setLoading(false);
    }
  }

  // info: the person's facts (employeeInfo) from whichever answer came first. Both answers have the same employeeInfo.
  const info = result?.employeeInfo ?? endOfService?.employeeInfo;
  // chosenPerson: the full record of the person the answer belongs to, found in the shared list by the Employee ID. We need it for the Role, because the backend answer does not have it.
  const chosenPerson = info && employees.find((employee) => employee.employeeId === info.employeeId);
  // money: writes a number with 2 decimals and commas (12,950.00), like the design.
  const money = (value) => value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <div>
      <h1 className="font-bold text-2xl">{t("settlements")}</h1>
      <p className="text-soft text-sm mt-1">{t("settlementPage.subtitle")}</p>

      {/* Person: the choice list. Its value is the chosen person's database id. */}
      <div className="mt-6 max-w-120">
        <label htmlFor="person" className={labelClass}>
          {t("offerLetterPage.person")}
        </label>
        <select id="person" className={inputClass} value={personId} onChange={(e) => setPersonId(e.target.value)}>
          <option value="">{t("offerLetterPage.choosePerson")}</option>
          {employees.map((person) => (
            <option key={person.id} value={person.id}>
              {person.firstName} {person.lastName} ({person.employeeId})
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {/* disabled: while the server is working, both buttons are locked, so the user cannot press them twice. */}
        <button onClick={handleLeave} disabled={loading} className={primaryButtonClass}>
          {t("settlementPage.leaveAllowance")}
        </button>
        <button onClick={handleEndOfService} disabled={loading} className={primaryButtonClass}>
          {t("settlementPage.endOfService")}
        </button>
      </div>

      {/* Strip: facts about the person the answer belongs to. It shows after any of the two buttons was pressed. */}
      {info && (
        <div className="mt-8 grid grid-cols-2 md:flex md:flex-wrap gap-x-12 gap-y-4 bg-paper rounded-lg px-5 py-4">
          <div>
            <small className="block text-soft text-xs">{t("settlementPage.role")}</small>
            {chosenPerson?.jobTitle}
          </div>
          <div>
            <small className="block text-soft text-xs">{t("settlementPage.joined")}</small>
            {info.hireDate.slice(0, 10)}
          </div>
          <div>
            <small className="block text-soft text-xs">{t("settlementPage.basicSalary")}</small>
            {t("settlementPage.amount", { amount: info.basicSalary.toLocaleString() })}
          </div>
          <div>
            <small className="block text-soft text-xs">{t("settlementPage.timeWithCompany")}</small>
            {endOfService ? t("settlementPage.years", { years: endOfService.yearsOfService }) : "-"}
          </div>
        </div>
      )}

      {/* Two boxes: side by side on a computer, one under the other on a phone. Each box fills only after its own button was pressed. */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-line">
        {/* Left box: the leave allowance. It opens with the result state. */}
        <section className="pt-8">
          <h2 className="font-bold text-xl">{t("settlementPage.leaveAllowance")}</h2>
          {result && (
            <>
              <p className="mt-3 text-4xl font-bold text-primary">{t("settlementPage.amount", { amount: money(result.calculationResult.leaveAllowanceAmount) })}</p>
              <p className="mt-3 text-soft">{t("settlementPage.leaveWhy")}</p>
              <p className="mt-4 font-semibold text-primary">{result.calculationResult.airTicketStatus}</p>
            </>
          )}
        </section>

        {/* Right box: the end of service. It opens with the endOfService state. */}
        <section className="pt-8 md:border-s md:border-line md:ps-8">
          <h2 className="font-bold text-xl">{t("settlementPage.endOfService")}</h2>
          {endOfService && (
            <>
              <p className="mt-3 text-4xl font-bold text-primary">{t("settlementPage.amount", { amount: money(endOfService.endOfServiceBenefits) })}</p>
              <p className="mt-3 text-soft">{t("settlementPage.endWhy", { years: endOfService.yearsOfService })}</p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default Settlement;
