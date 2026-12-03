
import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Grid3X3,
  ChevronDown,
  Search,
  X,
  ArrowRight,
  Building2,
  FileText,
  Layers,
  ShieldCheck,
  Users,
  Mail,
  Train,
  Truck,
  Package,
  MapPin,
  Lock,
  Database,
  CreditCard,
  Route,
  LayoutGrid,
} from "lucide-react";

export const createSlug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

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
  { name: "Master Maintenance", icon: Database },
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
  { name: "State Code Master", icon: MapPin },
];

function Sidebar() {
  const location = useLocation();

  const [isAllOpen, setIsAllOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const allItems = useMemo(
    () => [
      ...setupItems.map((item) => ({
        ...item,
        section: "Setup",
        path: `/setup/${createSlug(item.name)}`,
      })),
      ...masterItems.map((item) => ({
        ...item,
        section: "Masters",
        path: `/masters/${createSlug(item.name)}`,
      })),
    ],
    []
  );

  const filteredItems = allItems.filter((item) =>
    item.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  const closeAll = () => {
    setIsAllOpen(false);
    setIsSearchOpen(false);
  };

  const renderModule = (item) => {
    const Icon = item.icon;
    const active = location.pathname === item.path;

    return (
      <Link
        key={`${item.section}-${item.name}`}
        to={item.path}
        className={`side-module-link ${active ? "active" : ""}`}
        onClick={closeAll}
      >
        <span className="side-module-icon">
          <Icon size={17} />
        </span>

        <span className="side-module-name">{item.name}</span>

        <ArrowRight size={15} className="side-module-arrow" />
      </Link>
    );
  };

  return (
    <div className="top-navigation-menu">
      {/* ALL BUTTON */}
      <button
        type="button"
        className={`top-all-button ${isAllOpen ? "active" : ""}`}
        onClick={() => {
          setIsAllOpen((prev) => !prev);
          setIsSearchOpen(false);
        }}
      >
        <Grid3X3 size={17} />
        <span>All</span>
        <ChevronDown
          size={15}
          className={`all-menu-arrow ${isAllOpen ? "rotated" : ""}`}
        />
      </button>

      {/* GLOBAL SEARCH */}
      <div className="top-global-search">
        <Search size={18} className="top-search-icon" />

        <input
          type="text"
          placeholder="Search all modules..."
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setIsSearchOpen(Boolean(e.target.value.trim()));
            setIsAllOpen(false);
          }}
          onFocus={() => {
            if (searchText.trim()) setIsSearchOpen(true);
          }}
        />

        {searchText && (
          <button
            type="button"
            className="top-search-clear"
            onClick={() => {
              setSearchText("");
              setIsSearchOpen(false);
            }}
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* SEARCH RESULTS */}
      {isSearchOpen && (
        <>
          <div
            className="top-search-backdrop"
            onClick={() => setIsSearchOpen(false)}
          />

          <div className="top-global-search-results">
            <div className="search-result-heading">
              <span>Search Results</span>
              <span className="search-result-count">
                {filteredItems.length} Results
              </span>
            </div>

            <div className="top-search-result-list">
              {filteredItems.length ? (
                filteredItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={`${item.section}-${item.name}`}
                      to={item.path}
                      className="global-search-result"
                      onClick={closeAll}
                    >
                      <span className="search-result-icon">
                        <Icon size={17} />
                      </span>

                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.section}</span>
                      </div>

                      <ArrowRight size={15} />
                    </Link>
                  );
                })
              ) : (
                <div className="no-search-result">
                  <Search size={24} />
                  <strong>No module found</strong>
                  <span>Try another module name.</span>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* RIGHT DRAWER BACKDROP */}
      {isAllOpen && (
        <div
          className="side-drawer-backdrop"
          onClick={closeAll}
        />
      )}

      {/* RIGHT SIDE MODULE DRAWER */}
      <aside className={`side-module-drawer ${isAllOpen ? "open" : ""}`}>
        <div className="side-drawer-header">
          <div className="side-drawer-heading">
            <span className="side-drawer-heading-icon">
              <LayoutGrid size={20} />
            </span>

            <div>
              <h3>All Modules</h3>
              <p>Navigate your workspace</p>
            </div>
          </div>

          <button
            type="button"
            className="side-drawer-close"
            onClick={closeAll}
            title="Close"
          >
            <X size={19} />
          </button>
        </div>

        <div className="side-drawer-content">
          {/* SETUP */}
          <section className="side-drawer-section">
            <div className="side-drawer-section-heading">
              <span className="drawer-section-icon setup">
                <Building2 size={17} />
              </span>

              <div>
                <h4>Setup</h4>
                <span>Configuration & Settings</span>
              </div>

              <span className="drawer-section-count">
                {setupItems.length}
              </span>
            </div>

            <div className="side-module-list">
              {setupItems.map((item) =>
                renderModule({
                  ...item,
                  section: "Setup",
                  path: `/setup/${createSlug(item.name)}`,
                })
              )}
            </div>
          </section>

          {/* MASTERS */}
          <section className="side-drawer-section">
            <div className="side-drawer-section-heading">
              <span className="drawer-section-icon masters">
                <Database size={17} />
              </span>

              <div>
                <h4>Masters</h4>
                <span>Master Data Management</span>
              </div>

              <span className="drawer-section-count">
                {masterItems.length}
              </span>
            </div>

            <div className="side-module-list">
              {masterItems.map((item) =>
                renderModule({
                  ...item,
                  section: "Masters",
                  path: `/masters/${createSlug(item.name)}`,
                })
              )}
            </div>
          </section>
        </div>

        <div className="side-drawer-footer">
          <span>eLOGRail Enterprise ERP</span>
          <span>{allItems.length} Modules</span>
        </div>
      </aside>
    </div>
  );
}

export default Sidebar;
