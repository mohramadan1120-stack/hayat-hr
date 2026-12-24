import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { EmployeesContext } from "../context/EmployeesContext";

// Overview: a small dashboard. The numbers are made from the shared people list, so it needs no new request to the backend.
function Overview() {
  const { t } = useTranslation();
  // employees: the shared list of people, the same one the People page uses.
  const { employees } = useContext(EmployeesContext);

  // totalPeople: how many people are in the list.
  const totalPeople = employees.length;
  // teamCount: a Set keeps every value only once, so its size is the number of different teams. filter(Boolean) throws away empty names.
  const teamCount = new Set(employees.map((e) => e.departmentName).filter(Boolean)).size;
  // now: today's date, to compare with the hire dates.
  const now = new Date();
  // hiredThisMonth: filter keeps the people hired in the same year and the same month as today.
  const hiredThisMonth = employees.filter((e) => {
    const hired = new Date(e.hireDate);
    return hired.getFullYear() === now.getFullYear() && hired.getMonth() === now.getMonth();
  }).length;

  // recentPeople: the 3 newest people. [...employees] makes a copy, so sort does not change the shared list. The biggest id is the newest.
  const recentPeople = [...employees].sort((a, b) => b.id - a.id).slice(0, 3);

  // cards: the three number cards. labelKey is a translation key, and value is the number to show.
  const cards = [
    { labelKey: "overviewPage.totalPeople", value: totalPeople },
    { labelKey: "overviewPage.teams", value: teamCount },
    { labelKey: "overviewPage.hiredThisMonth", value: hiredThisMonth },
  ];

  return (
    <div>
      <h1 className="font-bold text-2xl">{t("overview")}</h1>
      <p className="text-soft text-sm mt-1">{t("overviewPage.subtitle")}</p>

      {/* The number cards: one under the other on a phone, three side by side on bigger screens. */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.labelKey} className="border border-line rounded-md bg-paper p-4">
            <p className="text-soft text-sm">{t(card.labelKey)}</p>
            <p className="font-bold text-3xl mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Recently added: the 3 newest people. */}
      <h2 className="font-bold text-xl mt-8">{t("overviewPage.recentlyAdded")}</h2>
      <div className="mt-4 border border-line rounded-md divide-y divide-line">
        {/* If there are no people yet, show a short message. */}
        {recentPeople.length === 0 && <p className="p-4 text-soft text-sm">{t("overviewPage.noPeople")}</p>}
        {recentPeople.map((person) => (
          <div key={person.id} className="flex items-center gap-3 p-3 md:p-4">
            {/* The avatar circle shows the first letter of the first name. */}
            <span className="size-9 shrink-0 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">{person.firstName[0]}</span>
            <div className="min-w-0">
              <p className="font-semibold truncate">
                {person.firstName} {person.lastName}
              </p>
              <p className="text-soft text-xs truncate">
                {person.jobTitle} · {person.departmentName}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Overview;
