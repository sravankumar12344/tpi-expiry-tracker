import { NavLink } from "react-router-dom";

const navClass = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-brand-500 text-white" : "text-slate-700 hover:bg-slate-200"
  }`;

export default function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-slate-800">TPI Expiry Monitoring System</h1>
        <nav className="flex gap-2 flex-wrap justify-end">
          <NavLink to="/" className={navClass}>
            Dashboard
          </NavLink>
          <NavLink to="/upload" className={navClass}>
            Upload Excel
          </NavLink>
          <NavLink to="/add-entry" className={navClass}>
            Add Entry
          </NavLink>
          <NavLink to="/expiry" className={navClass}>
            Expiry List
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
