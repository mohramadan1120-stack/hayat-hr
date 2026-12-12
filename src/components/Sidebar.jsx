import { NavLink } from "react-router-dom";

// Sidebar shows a link for every page and highlights the page the user is on.
function Sidebar() {
  const links = [
    { label: "Overview", to: "/" },
    { label: "People", to: "/people" },
    { label: "Attendance", to: "/attendance" },
    { label: "Settlements", to: "/settlements" },
    { label: "Offer letters", to: "/offer-letters" },
    { label: "Settings", to: "/settings" },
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
