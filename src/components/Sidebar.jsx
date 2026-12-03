
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  Settings,
  Database,
  ChevronDown,
  ChevronRight,
  Building2,
  FileText,
  ShieldCheck,
  Users,
  Mail,
  Train,
  Truck,
  MapPin,
  Package,
  CreditCard,
  Route,
  Lock,
  Layers
} from "lucide-react";

export const createSlug = (name) =>
  name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const setupItems = [
  { name: "Company Details", icon: Building2 },
  { name: "Tax Head Creation", icon: FileText },
  { name: "Tax Head Group", icon: Layers },
  { name: "Role Creation", icon: ShieldCheck },
  { name: "User Creation", icon: Users },
  { name: "Email Configuration", icon: Mail },
  { name: "Rake Maintenance", icon: Train },
  { name: "Vendor Services", icon: Truck },
  { name: "Service Mode", icon: Layers },
  { name: "Service Group", icon: Package },
  { name: "Terminal Location Mapping", icon: MapPin },
  { name: "Customer Services", icon: Users },
  { name: "Change Password", icon: Lock },
  { name: "Master Maintenance", icon: Database }
];

export const masterItems = [
  { name: "Container Master", icon: Package },
  { name: "Wagon Master", icon: Train },
  { name: "Rake Master", icon: Train },
  { name: "Base Depot Master", icon: Building2 },
  { name: "Terminal Master", icon: MapPin },
  { name: "Customer Master", icon: Users },
  { name: "Vendor Master", icon: Truck },
  { name: "Wagon Type Master", icon: Layers },
  { name: "Route Master", icon: Route },
  { name: "Bank Master", icon: CreditCard },
  { name: "Commodity Master", icon: Package },
  { name: "Haulage Charges", icon: FileText },
  { name: "Damage Code Master", icon: ShieldCheck },
  { name: "Brake Van", icon: Train },
  { name: "Route Station Details", icon: MapPin },
  { name: "Exempted Commodity", icon: Package },
  { name: "Inventory Management", icon: Database },
  { name: "Change Request", icon: FileText },
  { name: "Customer Discount Master", icon: CreditCard },
  { name: "State Code Master", icon: MapPin }
];

function Sidebar() {
  const location = useLocation();

  // Reload hone par submenu hamesha closed rahega
  const [openMenu, setOpenMenu] = useState("");

  const menuItems =
    openMenu === "setup"
      ? setupItems
      : openMenu === "masters"
      ? masterItems
      : [];

  const toggleMenu = (menu) => {
    setOpenMenu((current) => (current === menu ? "" : menu));
  };

  const handleNavigation = () => {
    setOpenMenu("");
  };

  return (
    <>
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <LayoutDashboard size={23} />
          </div>

          <div className="brand-text">
            <h2>eLOGRail</h2>
            <span>Enterprise Resource Planning</span>
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section-label">MAIN MENU</div>

        <nav className="sidebar-navigation">
          <Link
            to="/"
            className={`sidebar-main-button ${
              location.pathname === "/" ? "active" : ""
            }`}
            onClick={handleNavigation}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </Link>

          <button
            type="button"
            className={`sidebar-main-button ${
              openMenu === "setup" ? "active" : ""
            }`}
            onClick={() => toggleMenu("setup")}
          >
            <Settings size={18} />
            <span>SetUp</span>

            {openMenu === "setup" ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>

          <button
            type="button"
            className={`sidebar-main-button ${
              openMenu === "masters" ? "active" : ""
            }`}
            onClick={() => toggleMenu("masters")}
          >
            <Database size={18} />
            <span>Masters</span>

            {openMenu === "masters" ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-bottom-icon">
            <ShieldCheck size={18} />
          </div>

          <div>
            <strong>eLOGRail ERP</strong>
            <span>Management System</span>
          </div>
        </div>
      </aside>

      {openMenu !== "" && (
        <div className="horizontal-submenu-panel">
          <div className="horizontal-submenu-header">
            <div>
              <h3>
                {openMenu === "setup"
                  ? "SetUp Modules"
                  : "Masters Modules"}
              </h3>

              <p>Select a module to continue</p>
            </div>

            <button
              type="button"
              className="submenu-close"
              onClick={() => setOpenMenu("")}
              title="Close submenu"
            >
              ×
            </button>
          </div>

          <div className="horizontal-submenu-list">
            {menuItems.map((item) => {
              const Icon = item.icon;

              const path = `/${
                openMenu === "setup" ? "setup" : "masters"
              }/${createSlug(item.name)}`;

              const selected = location.pathname === path;

              return (
                <Link
                  key={item.name}
                  to={path}
                  className={`horizontal-submenu-item ${
                    selected ? "selected" : ""
                  }`}
                  onClick={handleNavigation}
                >
                  <Icon size={17} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
