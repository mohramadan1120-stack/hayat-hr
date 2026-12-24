import { useState, useContext } from "react";
import { useTranslation } from "react-i18next";
import { EmployeesContext } from "../context/EmployeesContext";
import { calculateMonthlyDeductions } from "../api";
import toast from "react-hot-toast";

// Attendance: the page where the user uploads the monthly Excel file and gets each person's deductions from the backend.
function Attendance() {
  // employees: the shared list of people. We send it to the backend with the file, and we use it to find the names.
  const { employees } = useContext(EmployeesContext);
  const { t } = useTranslation();
  // file: the Excel file the user chose. It starts as null, because no file is chosen yet.
  const [file, setFile] = useState(null);
  // results: the answer from the backend, one item for each person. It starts as null, because nothing was calculated yet.
  const [results, setResults] = useState(null);
  // loading: true while we wait for the backend. It starts as false.
  const [loading, setLoading] = useState(false);

  // handleFileChange: runs when the user chooses a file. It saves the first chosen file in the file state.
  function handleFileChange(e) {
    setFile(e.target.files[0]);
  }

  // handleCalculate: runs when the user presses the button. It sends the file and the people list to the backend, and saves the answer.
  async function handleCalculate() {
    // If no file is chosen, stop here. The backend needs the Excel file.
    if (file === null) return;
    // loading true: the button shows "Calculating..." and is locked.
    setLoading(true);
    // try and catch: if the backend refuses or is off, the code jumps to catch and the user sees a red message.
    try {
      // await: wait here until the backend answers.
      const data = await calculateMonthlyDeductions(file, employees);
      // Put the answer in the state, so the page can show it.
      setResults(data);
    } catch {
      toast.error(t("peoplePage.errorToast"));
    } finally {
      // finally runs always, after try or after catch. So the button is opened again in both cases.
      setLoading(false);
    }
  }

  // The three summary numbers are calculated from results, so they need no states of their own.
  // list: the answer, or an empty list if there is no answer yet (results is null).
  const list = results ?? [];
  // peopleChecked: how many people are in the answer.
  const peopleChecked = list.length;
  // totalDeductions: reduce keeps a running total. It starts at 0 and adds the totalDeduction of every person.
  const totalDeductions = list.reduce((sum, item) => sum + item.totalDeduction, 0);
  // totalText: the total with exactly 2 decimals, like 856.33.
  const totalText = totalDeductions.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // totalWarnings: the same running total, but it adds how many warnings each person has.
  const totalWarnings = list.reduce((sum, item) => sum + item.warnings.length, 0);
  // money: shows a number with exactly 2 decimals, like 761.67.
  const money = (value) => value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <div>
      <h1 className="font-bold text-2xl">{t("attendance")}</h1>
      <p className="text-soft text-sm mt-1">{t("attendancePage.subtitle")}</p>

      {/* Step 1: choose the Excel file and press the button. */}
      <section className="mt-6 border-t border-line pt-6">
        <h2 className="font-bold text-xl">{t("attendancePage.step1")}</h2>
        <p className="text-soft text-sm mt-1">{t("attendancePage.fileHint")}</p>

        {/* The file box: it shows the chosen file name. */}
        <div className="mt-4 max-w-120">
          <label htmlFor="attendanceFile" className="block text-sm font-semibold mb-1">
            {t("attendancePage.chooseFile")}
          </label>
          <input id="attendanceFile" type="file" accept=".xlsx,.xls" onChange={handleFileChange} className="w-full border border-line bg-paper text-ink rounded-md px-3 py-2 text-sm" />
          {file && <p className="mt-2 text-soft text-xs">{file.name}</p>}
        </div>

        {/* disabled: while the server is working, the button is locked, so the user cannot press it twice. */}
        <button onClick={handleCalculate} disabled={loading} className="mt-6 bg-primary text-white rounded-md px-5 py-2.5 text-sm font-semibold disabled:opacity-60">
          {loading ? t("attendancePage.calculating") : t("attendancePage.calculate")}
        </button>
      </section>

      {/* Step 2: the results. It shows only after the backend has answered. */}
      {results && (
        <section className="mt-8 border-t border-line pt-6">
          <h2 className="font-bold text-xl">{t("attendancePage.step2")}</h2>

          {/* Summary box: three numbers side by side. */}
          <div className="mt-4 grid grid-cols-3 border border-line rounded-md">
            <div className="p-3 md:p-4">
              <p className="text-soft text-xs">{t("attendancePage.peopleChecked")}</p>
              <p className="font-bold text-lg md:text-xl mt-1">{peopleChecked}</p>
            </div>
            <div className="p-3 md:p-4 border-s border-line">
              <p className="text-soft text-xs">{t("attendancePage.totalDeductions")}</p>
              <p className="font-bold text-lg md:text-xl mt-1">{t("attendancePage.amount", { amount: totalText })}</p>
            </div>
            <div className="p-3 md:p-4 border-s border-line">
              <p className="text-soft text-xs">{t("attendancePage.warnings")}</p>
              <p className="font-bold text-lg md:text-xl mt-1">{totalWarnings}</p>
            </div>
          </div>

          {/* The list: one row (like a folder) for each person. Click a row to open it. */}
          <div className="mt-4 border border-line rounded-md divide-y divide-line">
            {/* List header: the titles of the two columns. */}
            <div className="flex items-center justify-between px-3 md:px-4 py-2 text-xs text-soft font-semibold uppercase">
              <span>{t("attendancePage.person")}</span>
              <span>{t("attendancePage.total")}</span>
            </div>

            {list.map((item) => {
              // person: the person from our people list, found by the same employee ID. The answer has no names, so we need this.
              const person = employees.find((e) => e.employeeId === item.employeeId);
              // affectedDays: only the days with money taken. The backend also sends the OnTime days and the missing punch days, but their amount is 0.
              const affectedDays = item.dailyBreakdown.filter((day) => day.amount > 0);
              return (
                <details key={item.employeeId}>
                  {/* summary: the front of the folder. It is always visible. */}
                  <summary className="flex items-center justify-between gap-3 p-3 md:p-4 cursor-pointer">
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{person ? `${person.firstName} ${person.lastName}` : item.employeeId}</p>
                      <p className="text-soft text-xs">
                        {item.employeeId} · {t("attendancePage.daysAffected", { count: affectedDays.length })}
                        {/* The warning count shows only if this person has warnings. It is brown, like the warning messages inside. */}
                        {item.warnings.length > 0 && <span className="text-clay"> · {t("attendancePage.warningCount", { count: item.warnings.length })}</span>}
                      </p>
                    </div>
                    <p className="font-bold shrink-0">{item.totalDeduction > 0 ? t("attendancePage.amount", { amount: money(item.totalDeduction) }) : t("attendancePage.noDeductions")}</p>
                  </summary>

                  {/* The inside of the folder: the warnings first, then the daily table. */}
                  <div className="px-3 md:px-4 pb-4">
                    {/* Warning messages from the backend, one line for each. */}
                    {item.warnings.map((warning, index) => (
                      <p key={index} className="text-clay text-xs mb-2">
                        {warning}
                      </p>
                    ))}

                    {/* Daily table: only the days where money was taken. overflow-x-auto lets the table scroll sideways on a small phone. */}
                    {affectedDays.length > 0 && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="text-soft text-xs">
                              <th className="text-start font-semibold py-2">{t("attendancePage.date")}</th>
                              <th className="text-start font-semibold py-2">{t("attendancePage.status")}</th>
                              <th className="text-end font-semibold py-2">{t("attendancePage.deduction")}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {affectedDays.map((day) => (
                              <tr key={day.date} className="border-t border-line">
                                {/* The date comes like 2026-08-03T00:00:00, so slice(0, 10) keeps only 2026-08-03. */}
                                <td className="py-2 pe-3 whitespace-nowrap">{day.date.slice(0, 10)}</td>
                                {/* The status code from the backend (like LateL1) is the key of our translation list. */}
                                <td className="py-2 pe-3">{t(`attendancePage.statuses.${day.status}`)}</td>
                                <td className="py-2 text-end whitespace-nowrap">{t("attendancePage.amount", { amount: money(day.amount) })}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default Attendance;
