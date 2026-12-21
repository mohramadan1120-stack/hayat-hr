import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

// Sidebar: shows a link to every page, with names from the dictionary, and highlights the current page.
function Sidebar({ isOpen, onClose }) {
  const { t } = useTranslation();
  const links = [
    { label: t("overview"), to: "/" },
    { label: t("people"), to: "/people" },
    { label: t("attendance"), to: "/attendance" },
    { label: t("settlements"), to: "/settlements" },
    { label: t("offerLetters"), to: "/offer-letters" },
    { label: t("settings"), to: "/settings" },
  ];
  return (
    <>
      <aside className={`bg-paper border-e border-line w-60 fixed inset-y-0 start-0 z-20 md:static md:block ${isOpen ? "block" : "hidden"}`}>
        {/* The close button (X). It shows only on phones and closes the menu. */}
        <div className="md:hidden flex justify-end p-4 pb-0">
          <button onClick={onClose} className="size-9.5 border-line border rounded-md flex items-center justify-center cursor-pointer bg-content text-ink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-col gap-3 p-8 text-soft text-sm">
          {links.map((item) => (
            // isActive is true for the current page, so only that links gets the clay bar
            <NavLink onClick={onClose} className={({ isActive }) => (isActive ? "cursor-pointer text-ink font-semibold border-s-3 border-clay ps-3" : "cursor-pointer border-s-3 border-transparent ps-3")} to={item.to} key={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
