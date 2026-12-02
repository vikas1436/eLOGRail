
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Settings,
  Database,
  Building2,
  Receipt,
  Users,
  Shield,
  UserPlus,
  Mail,
  Train,
  Truck,
  Layers,
  MapPin,
  Lock,
  Wrench,
  Container,
  Route,
  Wallet,
  Package,
  FileText,
  Boxes,
  ClipboardList,
  Landmark,
  CircleDollarSign,
  Tags,
  Warehouse,
  Network,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

// SETUP MODULES
export const setupItems = [
  { name: "Company Details", icon: Building2 },
  { name: "Tax Head Creation", icon: Receipt },
  { name: "Tax Head Group", icon: Layers },
  { name: "Role Creation", icon: Shield },
  { name: "User Creation", icon: UserPlus },
  { name: "Email Configuration", icon: Mail },
  { name: "Rake Maintenance", icon: Train },
  { name: "Vendor Services", icon: Truck },
  { name: "Service Mode", icon: Settings },
  { name: "Service Group", icon: Layers },
  { name: "Terminal Location Mapping", icon: MapPin },
  { name: "Customer Services", icon: Users },
  { name: "Change Password", icon: Lock },
  { name: "Master Maintenance", icon: Wrench },
];

// MASTER MODULES
export const masterItems = [
  { name: "Container Master", icon: Container },
  { name: "Wagon Master", icon: Train },
  { name: "Rake Master", icon: Truck },
  { name: "Base Depot Master", icon: Warehouse },
  { name: "Terminal Master", icon: MapPin },
  { name: "Customer Master", icon: Users },
  { name: "Vendor Master", icon: UserPlus },
  { name: "Wagon Type Master", icon: Layers },
  { name: "Route Master", icon: Route },
  { name: "Bank Master", icon: Landmark },
  { name: "Commodity Master", icon: Package },
  { name: "Haulage Charges", icon: CircleDollarSign },
  { name: "Damage Code Master", icon: Tags },
  { name: "Brake Van", icon: Train },
  { name: "Route Station Details", icon: Network },
  { name: "Exempted Commodity", icon: FileText },
  { name: "Inventory Management", icon: Boxes },
  { name: "Change Request", icon: ClipboardList },
  { name: "Customer Discount Master", icon: Receipt },
  { name: "State Code Master", icon: MapPin },
];

export const createSlug = (name) =>
  name.toLowerCase().trim().replace(/\s+/g, "-");

export default function Sidebar() {
  const [activeMenu, setActiveMenu] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarRef = useRef(null);
  const location = useLocation();

  const menuData = {
    setup: {
      title: "SetUp",
      subtitle: "Configure your workspace",
      items: setupItems,
      path: "/setup",
    },
    masters: {
      title: "Masters",
      subtitle: "Manage master records",
      items: masterItems,
      path: "/masters",
    },
  };

  const toggleMenu = (menu) => {
    setActiveMenu((previous) => previous === menu ? "" : menu);
  };

  // Close popup when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setActiveMenu("");
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveMenu("");
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close popup after page navigation
  useEffect(() => {
    setActiveMenu("");
    setMobileOpen(false);
  }, [location.pathname]);

  const selectedMenu = menuData[activeMenu];

  return (
    <div className="sidebar-shell" ref={sidebarRef}>
      {/* MOBILE HEADER */}
      <div className="mobile-sidebar-header">
        <button
          className="mobile-menu-button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <span>eLOGRail</span>
      </div>

      {/* SIDEBAR */}
      <aside className={`app-sidebar ${mobileOpen ? "mobile-visible" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">
            <Train size={23} />
          </div>

          <div className="brand-text">
            <h2>eLOGRail</h2>
            <span>Enterprise ERP System</span>
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <nav className="sidebar-navigation">
          <button
            className={`sidebar-main-button ${
              activeMenu === "setup" ? "active" : ""
            }`}
            onClick={() => toggleMenu("setup")}
          >
            <Settings size={19} />
            <span>SetUp</span>
            <ChevronRight
              className={`main-menu-arrow ${
                activeMenu === "setup" ? "rotated" : ""
              }`}
              size={17}
            />
          </button>

          <button
            className={`sidebar-main-button ${
              activeMenu === "masters" ? "active" : ""
            }`}
            onClick={() => toggleMenu("masters")}
          >
            <Database size={19} />
            <span>Masters</span>
            <ChevronRight
              className={`main-menu-arrow ${
                activeMenu === "masters" ? "rotated" : ""
              }`}
              size={17}
            />
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-bottom-icon">
            <Shield size={17} />
          </div>

          <div>
            <strong>System Portal</strong>
            <span>Version 1.0</span>
          </div>
        </div>
      </aside>

      {/* FLOATING POPUP */}
      {selectedMenu && (
        <div className="module-popup">
          <div className="module-popup-header">
            <div>
              <h3>{selectedMenu.title}</h3>
              <p>{selectedMenu.subtitle}</p>
            </div>

            <button
              className="popup-close-button"
              onClick={() => setActiveMenu("")}
              aria-label="Close popup"
            >
              <X size={19} />
            </button>
          </div>

          <div className="module-popup-count">
            <span>AVAILABLE MODULES</span>
            <span>{selectedMenu.items.length} Modules</span>
          </div>

          <div className="module-popup-list">
            {selectedMenu.items.map((item) => {
              const Icon = item.icon;
              const slug = createSlug(item.name);

              return (
                <NavLink
                  key={item.name}
                  to={`${selectedMenu.path}/${slug}`}
                  className={({ isActive }) =>
                    `module-popup-item ${isActive ? "selected" : ""}`
                  }
                  onClick={() => {
                    setActiveMenu("");
                    setMobileOpen(false);
                  }}
                >
                  <div className="module-item-icon">
                    <Icon size={18} />
                  </div>

                  <span>{item.name}</span>

                  <ChevronRight
                    className="module-item-arrow"
                    size={16}
                  />
                </NavLink>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
