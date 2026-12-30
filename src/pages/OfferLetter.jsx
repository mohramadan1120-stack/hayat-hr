import { useTranslation } from "react-i18next";
import { useState, useContext } from "react";
import { EmployeesContext } from "../context/EmployeesContext";
import { getOfferLetter } from "../api";
import toast from "react-hot-toast";

// inputClass and labelClass: the same look for every box and label on this page, so we do not repeat long class names.
const inputClass = "w-full border border-line bg-paper text-ink rounded-md px-3 py-2 text-sm";
const labelClass = "block text-sm font-semibold mb-1";
// primaryButtonClass: the green button look. secondaryButtonClass: the white button with a border.
const primaryButtonClass = "bg-primary text-white rounded-md px-5 py-2.5 text-sm font-semibold";
const secondaryButtonClass = "border border-line bg-paper text-ink rounded-md px-3 py-1.5 text-sm font-semibold";

// OfferLetter: the page where the user picks a person, writes the contract details, and gets the offer letter from the backend.
function OfferLetter() {
  // employees: the shared list of people, to fill the "Person" choice list.
  const { employees } = useContext(EmployeesContext);
  const { t } = useTranslation();
  // personId: the database id of the chosen person. It starts empty, because nobody is chosen yet.
  const [personId, setPersonId] = useState("");
  // contractTerms and travelRoute: the two boxes. They start with the same default text as the backend.
  const [contractTerms, setContractTerms] = useState("Standard Terms");
  const [travelRoute, setTravelRoute] = useState("Doha/Home/Doha");
  // letter: the text that comes back from the backend. It starts empty, because no letter was written yet.
  const [letter, setLetter] = useState("");
  const [letterFor, setLetterFor] = useState("");

  // handleWrite: runs when the user presses "Write the letter". It asks the backend for the letter and saves the text in the letter state.
  async function handleWrite() {
    // If nobody is chosen, stop here. The backend needs a person id.
    if (personId === "") return;
    // await: wait here until the backend answers with the letter text.
    const text = await getOfferLetter(personId, contractTerms, travelRoute);
    // Put the text in the state, so the page can show it.
    setLetter(text);
    // person: the person that the letter is written for, found in the shared list by the chosen id. Number() is needed because the list gives text, but the id is a number.
    const person = employees.find((e) => e.id === Number(personId));
    setLetterFor(`${person.firstName} ${person.lastName}`.replaceAll(" ", "-"));
  }

  // handleCopy: copies the letter text to the clipboard, so the user can paste it in Word or in a message.
  async function handleCopy() {
    // If there is no letter yet, there is nothing to copy.
    if (letter === "") return;
    // navigator.clipboard.writeText: the browser's own tool to put text in the clipboard. We wait for it with await.
    await navigator.clipboard.writeText(letter);
    toast.success(t("offerLetterPage.copied"));
  }

  // handleDownload: saves the letter as a text file on the user's computer.
  function handleDownload() {
    // If there is no letter yet, there is nothing to save.
    if (letter === "") return;
    // Blob: a small "file in memory" that holds the letter text.
    const blob = new Blob([letter], { type: "text/plain" });
    // createObjectURL: makes a temporary address for that file.
    const url = URL.createObjectURL(blob);
    // We make a hidden link, tell it the file name, and click it by code.
    const link = document.createElement("a");
    link.href = url;
    link.download = `offer-letter-${letterFor}.txt`;
    link.click();
    // revokeObjectURL: remove the temporary address, because we do not need it anymore.
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <h1 className="font-bold text-2xl">{t("offerLetters")}</h1>
      <p className="text-soft text-sm mt-1">{t("offerLetterPage.subtitle")}</p>

      {/* Two columns on a computer: the form on one side, the preview on the other. On a phone they stack. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {/* First column: the form */}
        <div>
          {/* Person: the choice list. Its value is the chosen person's database id. */}
          <div className="max-w-120">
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

          {/* Contract terms: the text that becomes item 6 in the letter. */}
          <div className="mt-4 max-w-120">
            <label htmlFor="contractTerms" className={labelClass}>
              {t("offerLetterPage.contractTerms")}
            </label>
            <input id="contractTerms" className={inputClass} value={contractTerms} onChange={(e) => setContractTerms(e.target.value)} />
            <small className="block text-soft text-xs mt-1">{t("offerLetterPage.contractHint")}</small>
          </div>

          {/* Travel route: used for the return air ticket in item 7. */}
          <div className="mt-4 max-w-120">
            <label htmlFor="travelRoute" className={labelClass}>
              {t("offerLetterPage.travelRoute")}
            </label>
            <input id="travelRoute" className={inputClass} value={travelRoute} onChange={(e) => setTravelRoute(e.target.value)} />
            <small className="block text-soft text-xs mt-1">{t("offerLetterPage.routeHint")}</small>
          </div>

          {/* Write the letter button: starts handleWrite, which asks the backend. */}
          <button onClick={handleWrite} className={`mt-6 ${primaryButtonClass}`}>
            {t("offerLetterPage.writeLetter")}
          </button>

          {/* Notes: where the letter data comes from, and the letter language. */}
          <p className="text-soft text-xs mt-4 max-w-120">
            {t("offerLetterPage.note")}
            <br />
            {t("offerLetterPage.noteEnglish")}
          </p>
        </div>

        {/* Second column: the preview. min-w-0 lets it shrink, so a long letter line cannot push the page wider. */}
        <div className="min-w-0">
          {/* Preview header: the title on one side, the Copy button on the other side. */}
          <div className="flex items-center justify-between">
            <h2 className="font-bold">{t("offerLetterPage.preview")}</h2>
            <div className="flex gap-2">
              <button onClick={handleCopy} className={secondaryButtonClass}>
                {t("offerLetterPage.copy")}
              </button>
              <button onClick={handleDownload} className="bg-primary text-white rounded-md px-3 py-1.5 text-sm font-semibold">
                {t("offerLetterPage.download")}
              </button>
            </div>
          </div>
          <pre className="mt-2 bg-paper border border-line rounded-md p-4 text-xs font-mono whitespace-pre-wrap min-h-40">{letter || t("offerLetterPage.previewEmpty")}</pre>
        </div>
      </div>
    </div>
  );
}

export default OfferLetter;
