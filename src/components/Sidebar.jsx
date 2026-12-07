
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

// =========================================
// SLUG GENERATOR
// =========================================

export const createSlug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// =========================================
// SETUP MODULES
// =========================================

export const setupItems = [
  { name: "Company Details", icon: Building2 },
  { name: "Tax Head Creation", icon: FileText },
  { name: "Tax Head Group", icon: Layers },
  { name: "Role Creation", icon: ShieldCheck },
  { name: "User Master", icon: Users },
  { name: "Email Configuration", icon: Mail },
  { name: "Rake Maintenance", icon: Train },
  { name: "Vendor Services", icon: Truck },
  { name: "Service Mode", icon: Layers },
  { name: "Service Group", icon: Package },
  { name: "Terminal Location Mapping", icon: MapPin },
  { name: "Customer Services", icon: Users },
  { name: "Change Password", icon: Lock },
  { name: "Master Maintenance", icon: Database },
  { name: "User Master", icon: Users },
];

// =========================================
// MASTER MODULES
// =========================================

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

// =========================================
// SIDEBAR COMPONENT
// =========================================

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
        onClick={closeAll}
        className={`group flex min-h-8 items-center gap-1 rounded-lg px-3 py-1.5 text-[13px] transition ${
          active
            ? "bg-blue-50 font-semibold text-blue-700"
            : "text-slate-600 hover:bg-slate-100 hover:text-blue-700"
        }`}
      >
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
            active
              ? "bg-blue-100 text-blue-700"
              : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"
          }`}
        >
          <Icon size={16} />
        </span>

        <span className="min-w-0 flex-1 truncate">
          {item.name}
        </span>

        <ArrowRight
          size={14}
          className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-500"
        />
      </Link>
    );
  };

  return (
    <div className="relative flex w-full max-w-2xl items-center justify-center gap-2">

      {/* ALL BUTTON */}
      <button
        type="button"
        onClick={() => {
          setIsAllOpen((prev) => !prev);
          setIsSearchOpen(false);
        }}
        className={`flex h-10 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition ${
          isAllOpen
            ? "border-blue-600 bg-blue-600 text-white"
            : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
        }`}
      >
        <Grid3X3 size={17} />
        <span>All</span>

        <ChevronDown
          size={15}
          className={`transition-transform ${
            isAllOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* GLOBAL SEARCH */}
      <div className="relative flex h-10 min-w-0 max-w-md flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
        <Search size={17} className="shrink-0 text-slate-400" />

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
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />

        {searchText && (
          <button
            type="button"
            onClick={() => {
              setSearchText("");
              setIsSearchOpen(false);
            }}
            className="shrink-0 text-slate-400 hover:text-red-500"
            title="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* SEARCH BACKDROP */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsSearchOpen(false)}
        />
      )}

      {/* SEARCH RESULTS */}
      {isSearchOpen && (
        <div className="absolute left-0 right-0 top-12 z-50 mx-auto max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">

          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
            <span className="text-sm font-semibold text-slate-700">
              Search Results
            </span>

            <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
              {filteredItems.length} Results
            </span>
          </div>

          <div className="max-h-[65vh] overflow-y-auto p-2">
            {filteredItems.length ? (
              filteredItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={`${item.section}-${item.name}`}
                    to={item.path}
                    onClick={closeAll}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-blue-50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                      <Icon size={17} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <strong className="block truncate text-sm font-medium text-slate-700">
                        {item.name}
                      </strong>

                      <span className="text-xs text-slate-400">
                        {item.section}
                      </span>
                    </div>

                    <ArrowRight size={15} className="text-slate-400" />
                  </Link>
                );
              })
            ) : (
              <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                <Search size={25} className="text-slate-300" />

                <strong className="text-sm text-slate-600">
                  No module found
                </strong>

                <span className="text-xs text-slate-400">
                  Try another module name.
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DRAWER BACKDROP */}
      {isAllOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]"
          onClick={closeAll}
        />
      )}

      {/* LEFT SIDE MODULE DRAWER */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[340px] max-w-[90vw] flex-col border-r border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isAllOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* DRAWER HEADER */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <LayoutGrid size={20} />
            </span>

            <div>
              <h3 className="text-base font-bold text-slate-800">
                All Modules
              </h3>

              <p className="text-xs text-slate-500">
                Navigate your workspace
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAll}
            title="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <X size={19} />
          </button>
        </div>

        {/* DRAWER CONTENT */}
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">

          {/* SETUP */}
          <section>
            <div className="mb-2 flex items-center gap-3 rounded-lg bg-blue-50/70 px-2 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <Building2 size={17} />
              </span>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-slate-800">
                  Setup
                </h4>

                <span className="text-[11px] text-slate-500">
                  Configuration & Settings
                </span>
              </div>

              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-blue-700">
                {setupItems.length}
              </span>
            </div>

            <div className="space-y-0">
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
          <section>
            <div className="mb-2 flex items-center gap-3 rounded-lg bg-indigo-50/70 px-2 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                <Database size={17} />
              </span>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-slate-800">
                  Masters
                </h4>

                <span className="text-[11px] text-slate-500">
                  Master Data Management
                </span>
              </div>

              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700">
                {masterItems.length}
              </span>
            </div>

            <div className="space-y-0">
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

        {/* DRAWER FOOTER */}
        <div className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-3">
          <span className="text-[11px] font-medium text-slate-500">
            eLOGRail Enterprise ERP
          </span>

          <span className="text-[11px] font-semibold text-blue-700">
            {allItems.length} Modules
          </span>
        </div>
      </aside>
    </div>
  );
}

export default Sidebar;
