import { Outlet } from "react-router-dom";

//Layout is the main area next to the Sidebar. the Outlet shows the current page here.
function Layout() {
  return (
    <>
      <div className="flex-1 bg-content text-ink p-8">
        <Outlet />
      </div>
    </>
  );
}

export default Layout;
