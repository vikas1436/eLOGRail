
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  Plus,
} from "lucide-react";

import {
  readStorage,
  saveRecord,
  deleteRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_terminal_master";

const stationOptions = [
  ["ARIK", "ARSHIYARAILINFRASTRUCTURELIMITED"],
  ["BVL", "Bikkavolu"],
  ["C", "Kidderpore Docks"],
  ["CTCS", "CONCOR TERMINAL AT SHALIMAR (KGP DIV)"],
  ["CTKR", "CONCOR Terminal KOPT Coal Dock Road"],
  ["CWCJ", "M/s. DP World Multimodal Logistics Pvt.Ltd-Jakhwad"],
  ["CWCN", "LONI"],
  ["DDL", "ICD Dhandari Kalan"],
  ["DEL", "DELHI"],
  ["DGFJ", "BDRCL's Dahej"],
  ["DGRN", "DFCCIL Gati Shakti Multi-Modal Cargo Terminal at N"],
  ["DKN", "DEVANGONTHI"],
  ["DOZ", "Daurai"],
  ["DRTA", "DRONAGIRI Rail Terminal"],
  ["GDGH", "GATEWAY RAIL FREIGHT Ltd PFT(B/F)"],
  ["GME", "Gumandev"],
  ["GTIL", "GTIL"],
  ["HCGH", "M/S Hasti petro chemical & Shipping Pvt Ltd"],
  ["HDCG", "HALDIA DOCK COMP. GENL"],
  ["HO", "HEADOFFICE"],
  ["HPGH", "M/S HASTI PETRO CHEMICAL & SHIPPING LTD GATI SHAKTI M"],
  ["HTPP", "Hind terminals Pvt. Ltd"],
  ["IBBM", "M/S Boxtrans Logistic Service Pvt. Ltd"],
  ["ICDD", "Inland Container Depot, Dadri"],
  ["ICOD", "Inland Container Depot Okhla"],
  ["ICPH", "Inland Container Depot / PHILLAUR"],
  ["IDBR", "ICD BIRGANJ"],
  ["IGCS", "CONCOR siding at Irugur"],
  ["ISNL", "Innovative B2B Logistics Solutions Ltd."],
  ["JBPI", "M/s JM Baxi Ports & Logistics Pvt. Ltd."],
  ["JNPT", "J NEHRU PORT TRUST"],
  ["JSLK", "JINDAL STEEL AND POWER LIMITED"],
  ["KIIP", "Kribhco infrastructure limited PALI"],
  ["KPCA", "KAMARAJAR PORT LTD CONTAINER TERMINAL PRIVATE LTD"],
  ["KRCA", "KARACHIYA YARD"],
  ["MATP", "Associated Container Terminals Limited"],
  ["MBV", "MIRZAPUR"],
  ["MDCC", "MUNDRA PORT CONTAINER TERMINAL"],
  ["MHPL", "M/s Hasti petro chemical & shipping ltd at sanand"],
  ["MJOG", "Jubiliant LIFE SCIENCES LTD.SDG."],
  ["MKIG", "M/S KRIBHCO INFRASTRUCTURE LTD SIDING"],
  ["MKPP", "MKPP"],
  ["MTDM", "Mettur Dam"],
  ["MUAT", "Private Siding of M/s Utkal Alumina International"],
  ["MVAA", "Private Siding of M/s Vedanta Limited"],
  ["MVI", "Morbi"],
  ["NCLW", "M/s. NAVKAR Corporation Ltd."],
  ["NGT", "Nagappattinam JN."],
  ["NLOD", "NALCO SIDING DAMANJODI"],
  ["NSG", "NSIGT"],
  ["NSH", "NHAVASEVA"],
  ["NSICT", "NSICT"],
  ["PDLL", "ADANI"],
  ["PDPL", "CHUNGHE KALAN"],
  ["PIDN", "M/s Pegasus Inland Container Depot Pvt. Ltd. GCT"],
  ["PLPC", "M/S Pristine Mega Logistics Park Pvt. Ltd. (PFT)"],
  ["PMKM", "M/s Kribhco Infrastructure Ltd PFT"],
  ["PPSP", "PIPAVAV PORT"],
  ["SMBX", "Samba railway station (SMBX) Jammu"],
  ["TICD", "Inland Container Depot Tuglakabad"],
  ["USA", "SAN FRANCISCO"],
  ["VDI", "VELDURTI"],
  ["VEN", "VERNA"],
  ["VZM", "Vizianagaram Jn"],
  ["VZP", "Visakhapatnam Port"],
];

const initialForm = {
  terminalCode: "",
  terminalName: "",
  address: "",
  emailCommercial: "",
  emailOperational: "",
  contactNo: "",
  owner: "",
  terminalType: "",
  servingStationCode: "",
  distanceFromStation: "",
  railwayZone: "",
  railwayDivision: "",
  bondAmount: "",
};

const inputClass =
  "w-full h-9 rounded-md border border-gray-300 bg-white px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass = "mb-1 block text-[12px] font-medium text-gray-600";

function Field({ label, required, children }) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function TerminalMaster() {
  const [form, setForm] = useState(initialForm);
  const [terminals, setTerminals] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const filteredTerminals = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return terminals;

    return terminals.filter(
      (item) =>
        item.terminalCode?.toLowerCase().includes(value) ||
        item.terminalName?.toLowerCase().includes(value)
    );
  }, [terminals, search]);

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage("");
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditing(false);
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    const requiredFields = [
      ["terminalCode", "Terminal Code"],
      ["terminalName", "Terminal Name"],
      ["address", "Address"],
      ["emailCommercial", "Email Id (Commercial)"],
      ["emailOperational", "Email Id (Operational)"],
      ["contactNo", "Contact No"],
      ["railwayDivision", "Railway Division"],
    ];

    for (const [key, label] of requiredFields) {
      if (!String(form[key] || "").trim()) {
        setMessage(`${label} is required.`);
        return;
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.emailCommercial)) {
      setMessage("Please enter a valid Commercial Email Id.");
      return;
    }

    if (!emailPattern.test(form.emailOperational)) {
      setMessage("Please enter a valid Operational Email Id.");
      return;
    }

    const duplicate = terminals.find(
      (item) =>
        item.terminalCode?.toLowerCase() ===
          form.terminalCode.trim().toLowerCase() &&
        item.id !== form.id
    );

    if (duplicate) {
      setMessage("Terminal Code already exists.");
      return;
    }

    const record = {
      ...form,
      terminalCode: form.terminalCode.trim().toUpperCase(),
      terminalName: form.terminalName.trim(),
      id: form.id,
    };

    const updated = saveRecord(
      STORAGE_KEY,
      record,
      "terminalCode"
    );

    setTerminals(updated);
    setMessage("Terminal details saved successfully.");
    resetForm();
  };

  const handleEdit = (item) => {
    setForm({ ...initialForm, ...item });
    setEditing(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (terminalCode) => {
    if (!window.confirm("Are you sure you want to delete this terminal?")) {
      return;
    }

    const updated = deleteRecord(
      STORAGE_KEY,
      "terminalCode",
      terminalCode
    );

    setTerminals(updated);
    setMessage("Terminal deleted successfully.");

    if (form.terminalCode === terminalCode) {
      resetForm();
    }
  };

  return (
    <div className="space-y-4 text-[13px]">
      <form
        onSubmit={handleSave}
        className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Terminal Details
            </h3>
            <p className="mt-1 text-[11px] text-gray-400">
              Fields marked with * are mandatory
            </p>
          </div>

          {editing && (
            <span className="rounded bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-700">
              Editing Terminal
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Terminal Code" required>
            <input
              className={inputClass}
              value={form.terminalCode}
              onChange={(e) => updateField("terminalCode", e.target.value)}
              placeholder="Enter Terminal Code"
            />
          </Field>

          <Field label="Terminal Name" required>
            <input
              className={inputClass}
              value={form.terminalName}
              onChange={(e) => updateField("terminalName", e.target.value)}
              placeholder="Enter Terminal Name"
            />
          </Field>

          <Field label="Contact No" required>
            <input
              className={inputClass}
              value={form.contactNo}
              onChange={(e) => updateField("contactNo", e.target.value)}
              placeholder="Enter Contact Number"
            />
          </Field>

          <Field label="Email Id (Commercial)" required>
            <input
              type="email"
              className={inputClass}
              value={form.emailCommercial}
              onChange={(e) =>
                updateField("emailCommercial", e.target.value)
              }
              placeholder="Commercial Email"
            />
          </Field>

          <Field label="Email Id (Operational)" required>
            <input
              type="email"
              className={inputClass}
              value={form.emailOperational}
              onChange={(e) =>
                updateField("emailOperational", e.target.value)
              }
              placeholder="Operational Email"
            />
          </Field>

          <Field label="Owner">
            <input
              className={inputClass}
              value={form.owner}
              onChange={(e) => updateField("owner", e.target.value)}
              placeholder="Enter Owner"
            />
          </Field>

          <Field label="Terminal Type">
            <input
              className={inputClass}
              value={form.terminalType}
              onChange={(e) => updateField("terminalType", e.target.value)}
              placeholder="Enter Terminal Type"
            />
          </Field>

          <Field label="Serving Station Code">
            <select
              className={inputClass}
              value={form.servingStationCode}
              onChange={(e) =>
                updateField("servingStationCode", e.target.value)
              }
            >
              <option value="">Select Serving Station</option>
              {stationOptions.map(([code, name]) => (
                <option key={code} value={code}>
                  {code} - {name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Distance From Serving Station">
            <input
              type="number"
              min="0"
              className={inputClass}
              value={form.distanceFromStation}
              onChange={(e) =>
                updateField("distanceFromStation", e.target.value)
              }
              placeholder="Enter Distance"
            />
          </Field>

          <Field label="Railway Zone">
            <input
              className={inputClass}
              value={form.railwayZone}
              onChange={(e) => updateField("railwayZone", e.target.value)}
              placeholder="Enter Railway Zone"
            />
          </Field>

          <Field label="Railway Division" required>
            <input
              className={inputClass}
              value={form.railwayDivision}
              onChange={(e) =>
                updateField("railwayDivision", e.target.value)
              }
              placeholder="Enter Railway Division"
            />
          </Field>

          <Field label="Bond Amount">
            <input
              type="number"
              min="0"
              className={inputClass}
              value={form.bondAmount}
              onChange={(e) => updateField("bondAmount", e.target.value)}
              placeholder="Enter Bond Amount"
            />
          </Field>

          <div className="md:col-span-2 xl:col-span-3">
            <Field label="Address" required>
              <textarea
                rows={3}
                className="w-full resize-y rounded-md border border-gray-300 bg-white px-3 py-2 text-[13px] text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                placeholder="Enter Complete Address"
              />
            </Field>
          </div>
        </div>

        {message && (
          <div
            className={`mt-3 rounded-md px-3 py-2 text-[12px] ${
              message.includes("successfully")
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {message}
          </div>
        )}

        <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-gray-300 px-4 text-[12px] font-medium text-gray-600 hover:bg-gray-50"
          >
            <RotateCcw size={14} />
            Reset
          </button>

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-5 text-[12px] font-medium text-white hover:bg-blue-700"
          >
            <Save size={14} />
            {editing ? "Update Terminal" : "Save Terminal"}
          </button>
        </div>
      </form>

      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Terminal List
            </h3>
            <p className="mt-1 text-[11px] text-gray-400">
              Total Records: {terminals.length}
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              className={`${inputClass} pl-9`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Terminal Code or Name"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] border-collapse text-left text-[12px]">
            <thead>
              <tr className="bg-gray-50 text-gray-600">
                <th className="border border-gray-200 px-3 py-2">Terminal Code</th>
                <th className="border border-gray-200 px-3 py-2">Terminal Name</th>
                <th className="border border-gray-200 px-3 py-2">Serving Station</th>
                <th className="border border-gray-200 px-3 py-2">Railway Division</th>
                <th className="border border-gray-200 px-3 py-2 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTerminals.length > 0 ? (
                filteredTerminals.map((item) => (
                  <tr key={item.id || item.terminalCode} className="hover:bg-gray-50">
                    <td className="border border-gray-200 px-3 py-2 font-medium">
                      {item.terminalCode}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      {item.terminalName}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      {item.servingStationCode}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      {item.railwayDivision}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                          className="rounded p-1.5 text-blue-600 hover:bg-blue-50"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.terminalCode)}
                          title="Delete"
                          className="rounded p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="border border-gray-200 px-3 py-6 text-center text-gray-400"
                  >
                    No terminal records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}