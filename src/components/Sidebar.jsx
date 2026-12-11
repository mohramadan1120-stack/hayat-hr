import { NavLink } from "react-router-dom";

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
      <aside className="bg-paper border-r border-line w-60">
        <nav className="flex-col flex gap-3  p-8 text-soft text-sm">
          {links.map((item) => (
            <NavLink className={({ isActive }) => (isActive ? "cursor-pointer text-ink font-semibold" : "cursor-pointer")} to={item.to} key={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
