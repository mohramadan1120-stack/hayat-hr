import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Layout from "./components/Layout";
import { Routes, Route } from "react-router-dom";
import People from "./pages/People";
import Attendance from "./pages/Attendance";
import OfferLetter from "./pages/OfferLetter";
import Overview from "./pages/Overview";
import Settings from "./pages/Settings";
import Settlement from "./pages/Settlement";
import AddPerson from "./pages/AddPerson";
import { useState } from "react";
import { Toaster } from "react-hot-toast";

function App() {
  // menuOpen remembers if the phone menu (the drawer) is open. It starts closed (false). Header and Sidebar both need it, so it lives here in their parent.
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster />
      <Header onMenuClick={() => setMenuOpen(true)} />
      <div className="flex flex-1">
        <Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Overview />}></Route>
            <Route path="/offer-letters" element={<OfferLetter />}></Route>
            <Route path="/attendance" element={<Attendance />}></Route>
            <Route path="/people" element={<People />}></Route>
            <Route path="/settings" element={<Settings />}></Route>
            <Route path="/settlements" element={<Settlement />}></Route>
            <Route path="/people/new" element={<AddPerson />}></Route>
            <Route path="/people/:id" element={<AddPerson />}></Route>
          </Route>
        </Routes>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default App;
