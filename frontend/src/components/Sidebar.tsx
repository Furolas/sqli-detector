import { NavLink } from "react-router-dom";

import {
  ShieldCheck,
  Search,
  FileText,
  BarChart3,
  History,
} from "lucide-react";

const menuItems = [
  { path: "/", label: "Sorgu Analizi", icon: Search },
  { path: "/result", label: "Analiz Sonucu", icon: FileText },
  { path: "/models", label: "Model Performansı", icon: BarChart3 },
  { path: "/history", label: "Analiz Geçmişi", icon: History },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <ShieldCheck size={30} />
        <h2>SQLi Detector</h2>
      </div>

      <nav className="navigation">
        {menuItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}