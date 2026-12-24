import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EmployeesContext } from "../context/EmployeesContext";
import { updateEmployee, addEmployee } from "../api";
import toast from "react-hot-toast";

// teamNames turns the team key from the form (like "peopleAndCulture") back into the full team text (like "People and Culture"), so the new person is saved the same way as the other people.
const teamNames = { finance: "Finance", peopleAndCulture: "People and Culture", technology: "Technology", operations: "Operations", sales: "Sales" };
// teamKeys connects the team text from the data to the translation key. so the same team text can be compared with the dropdown value and translated
const teamKeys = { Finance: "finance", "People and Culture": "peopleAndCulture", "Human Resources": "peopleAndCulture", Technology: "technology", IT: "technology", Operations: "operations", Sales: "sales" };
// inputClass and labelClass hold the shared styles of the form boxes and labels, so every field looks the same and the style is easy to change.
const inputClass = "border-line border rounded-md bg-content px-3 h-9.5 text-ink w-full";
const labelClass = "block text-sm font-semibold mb-1";
// sectionClass is the style of the section titles (Personal details, Job, ...).
const sectionClass = "font-bold text-xl mt-8 border-t border-line pt-6";

// getNextEmployeeId: looks at all the Employee IDs (like "E104"), finds the biggest number, and gives back the next ID (like "E106").
function getNextEmployeeId(employees) {
  // Cut the first letter of each ID, and turn the rest into a real number: "E105" becomes 105.
  const numbers = employees.map((employee) => Number(employee.employeeId.slice(1)));
  // Math.max finds the biggest number in the list. The three dots open the list into separate numbers.
  const biggest = Math.max(0, ...numbers);
  return "E" + (biggest + 1);
}

// AddPerson: the page where the user fills in the details of a new employee.
function AddPerson() {
  const { employees, setEmployees } = useContext(EmployeesContext);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const personToEdit = employees.find((employee) => employee.id === Number(id));

  // One state for each box of the form. When we edit, the start value comes from the person; when we add, it is empty.
  const [employeeId, setEmployeeId] = useState(personToEdit ? personToEdit.employeeId : getNextEmployeeId(employees));
  // When the list of people arrives or changes, and we are adding a new person, fill the Employee ID with the next number.
  useEffect(() => {
    if (!personToEdit) {
      setEmployeeId(getNextEmployeeId(employees));
    }
  }, [employees, personToEdit]);

  const [firstName, setFirstName] = useState(personToEdit ? personToEdit.firstName : "");
  const [lastName, setLastName] = useState(personToEdit ? personToEdit.lastName : "");
  const [email, setEmail] = useState(personToEdit?.email ?? "");
  const [phoneNumber, setPhoneNumber] = useState(personToEdit?.phoneNumber ?? "");
  const [jobTitle, setJobTitle] = useState(personToEdit ? personToEdit.jobTitle : "");
  const [team, setTeam] = useState(personToEdit ? teamKeys[personToEdit.departmentName] : "finance");
  const [hireDate, setHireDate] = useState(personToEdit?.hireDate?.slice(0, 10) ?? "");
  const [basicSalary, setBasicSalary] = useState(personToEdit ? personToEdit.basicSalary : "");
  const [houseAllowance, setHouseAllowance] = useState(personToEdit?.houseAllowance ?? "");
  const [vehicleAllowance, setVehicleAllowance] = useState(personToEdit?.vehicleAllowance ?? "");
  const [foodAllowance, setFoodAllowance] = useState(personToEdit?.foodAllowance ?? "");
  const [mobileAllowance, setMobileAllowance] = useState(personToEdit?.mobileAllowance ?? "");
  const [commission, setCommission] = useState(personToEdit?.commission ?? "");
  const [otherAllowance, setOtherAllowance] = useState(personToEdit?.otherAllowance ?? "");
  const [lastReturnFromLeaveDate, setLastReturnFromLeaveDate] = useState(personToEdit?.lastReturnFromLeaveDate?.slice(0, 10) ?? "");
  const [airTicketCycleYears, setAirTicketCycleYears] = useState(personToEdit?.airTicketCycleYears ?? 1);
  const [lastTicketGivenDate, setLastTicketGivenDate] = useState(personToEdit?.lastTicketGivenDate?.slice(0, 10) ?? "");

  // handleSave: copies all the form answers into one object (personData), then replaces the old card (Edit) or adds a new person (Add), and goes back to People. The names match the backend fields.
  async function handleSave() {
    const personData = {
      employeeId,
      firstName,
      lastName,
      email,
      phoneNumber,
      jobTitle,
      departmentName: teamNames[team],
      hireDate,
      basicSalary: Number(basicSalary),
      houseAllowance: Number(houseAllowance),
      vehicleAllowance: Number(vehicleAllowance),
      foodAllowance: Number(foodAllowance),
      mobileAllowance: Number(mobileAllowance),
      commission: Number(commission),
      otherAllowance: Number(otherAllowance),
      lastReturnFromLeaveDate: lastReturnFromLeaveDate || null,
      airTicketCycleYears: Number(airTicketCycleYears),
      lastTicketGivenDate: lastTicketGivenDate || null,
    };
    // try and catch: the code in try runs normally. If the backend is off or refuses, JavaScript jumps to catch, and we show a red message instead of failing silently.
    try {
      // Edit road: tell the backend first, wait for it, then update the list and stop.
      if (personToEdit) {
        await updateEmployee(personToEdit.id, { ...personToEdit, ...personData });
        setEmployees(employees.map((employee) => (employee.id === personToEdit.id ? { ...employee, ...personData } : employee)));
        toast.success(t("peoplePage.updatedToast"));
        navigate("/people");
        return;
      }
      // Add road: tell the backend first, wait for it, then add the saved person to the list. The saved person has the real id from the database.
      const savedPerson = await addEmployee(personData);
      setEmployees([...employees, savedPerson]);
      toast.success(t("peoplePage.addedToast"));
      navigate("/people");
    } catch {
      // Something failed (for example the backend is off): show a red message and stay on the form, so the user keeps his answers.
      toast.error(t("peoplePage.errorToast"));
    }
  }
  return (
    <>
      {/* Link back to the People page */}
      <Link to="/people" className="text-primary font-semibold">
        {t("peoplePage.backToPeople")}
      </Link>
      {/* The title changes: "Edit person" when we hold a person, "Add a person" when we do not */}
      <h1 className="font-bold text-2xl mt-4">{personToEdit ? t("peoplePage.editPerson") : t("peoplePage.addPerson")}</h1>

      {/* Section 1: Personal details */}
      <h2 className={sectionClass}>{t("peoplePage.personalDetails")}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div>
          <label className={labelClass}>{t("peoplePage.firstName")} *</label>
          <input className={inputClass} type="text" value={firstName} onChange={(event) => setFirstName(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.lastName")} *</label>
          <input className={inputClass} type="text" value={lastName} onChange={(event) => setLastName(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.employeeId")} *</label>
          <input className={inputClass} type="text" value={employeeId} onChange={(event) => setEmployeeId(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.email")}</label>
          <input className={inputClass} type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.phoneNumber")}</label>
          <input className={inputClass} type="text" value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} />
        </div>
      </div>

      {/* Section 2: Job */}
      <h2 className={sectionClass}>{t("peoplePage.job")}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div>
          <label className={labelClass}>{t("peoplePage.jobTitle")} *</label>
          <input className={inputClass} type="text" value={jobTitle} onChange={(event) => setJobTitle(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.team")} *</label>
          <select className={inputClass} value={team} onChange={(event) => setTeam(event.target.value)}>
            <option value="finance">{t("peoplePage.teams.finance")}</option>
            <option value="peopleAndCulture">{t("peoplePage.teams.peopleAndCulture")}</option>
            <option value="technology">{t("peoplePage.teams.technology")}</option>
            <option value="operations">{t("peoplePage.teams.operations")}</option>
            <option value="sales">{t("peoplePage.teams.sales")}</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.hireDate")} *</label>
          <input className={inputClass} type="date" value={hireDate} onChange={(event) => setHireDate(event.target.value)} />
        </div>
      </div>

      {/* Section 3: Monthly pay */}
      <h2 className={sectionClass}>{t("peoplePage.monthlyPay")}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div>
          <label className={labelClass}>{t("peoplePage.basicSalary")} *</label>
          <input className={inputClass} type="number" value={basicSalary} onChange={(event) => setBasicSalary(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.houseAllowance")}</label>
          <input className={inputClass} type="number" value={houseAllowance} onChange={(event) => setHouseAllowance(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.vehicleAllowance")}</label>
          <input className={inputClass} type="number" value={vehicleAllowance} onChange={(event) => setVehicleAllowance(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.foodAllowance")}</label>
          <input className={inputClass} type="number" value={foodAllowance} onChange={(event) => setFoodAllowance(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.mobileAllowance")}</label>
          <input className={inputClass} type="number" value={mobileAllowance} onChange={(event) => setMobileAllowance(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.commission")}</label>
          <input className={inputClass} type="number" value={commission} onChange={(event) => setCommission(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.otherAllowance")}</label>
          <input className={inputClass} type="number" value={otherAllowance} onChange={(event) => setOtherAllowance(event.target.value)} />
        </div>
      </div>

      {/* Section 4: Leave and air ticket */}
      <h2 className={sectionClass}>{t("peoplePage.leaveAndTicket")}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div>
          <label className={labelClass}>{t("peoplePage.lastReturnFromLeave")}</label>
          <input className={inputClass} type="date" value={lastReturnFromLeaveDate} onChange={(event) => setLastReturnFromLeaveDate(event.target.value)} />
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.ticketCycle")}</label>
          <select className={inputClass} value={airTicketCycleYears} onChange={(event) => setAirTicketCycleYears(event.target.value)}>
            <option value={1}>{t("peoplePage.everyYears", { years: 1 })}</option>
            <option value={2}>{t("peoplePage.everyYears", { years: 2 })}</option>
            <option value={3}>{t("peoplePage.everyYears", { years: 3 })}</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>{t("peoplePage.lastTicketGiven")}</label>
          <input className={inputClass} type="date" value={lastTicketGivenDate} onChange={(event) => setLastTicketGivenDate(event.target.value)} />
        </div>
      </div>

      {/* Save and Cancel buttons */}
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
