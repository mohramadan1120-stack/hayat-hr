import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

// Sidebar: shows a link to every page, with names from the dictionary, and highlights the current page.
function Sidebar() {
  const { t } = useTranslation();
  const links = [
    { label: t("overview"), to: "/" },
    { label: t("people"), to: "/people" },
    { label: t("attendance"), to: "/attendance" },
    { label: t("settlements"), to: "/settlements" },
    { label: t("offer letters"), to: "/offer-letters" },
    { label: t("settings"), to: "/settings" },
  ];
  return (
    <>
      <aside className="bg-paper border-e border-line w-60">
        <nav className="flex-col flex gap-3  p-8 text-soft text-sm">
          {links.map((item) => (
            // isActive is true for the current page, so only that links gets the clay bar
            <NavLink className={({ isActive }) => (isActive ? "cursor-pointer text-ink font-semibold border-s-3 border-clay ps-3" : "cursor-pointer border-s-3 border-transparent ps-3")} to={item.to} key={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
