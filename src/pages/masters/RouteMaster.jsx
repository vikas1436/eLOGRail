
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  Plus,
  X,
} from "lucide-react";
import { readStorage, saveRecord, deleteRecord } from "./masterUtils";

const STORAGE_KEY = "elograil_route_master";

const terminalOptions = [
  "ARIK", "BVL", "C", "CTCS", "CTKR", "CWCJ", "CWCN",
  "DDL", "DEL", "DGFJ", "DGRN", "DKN", "DOZ", "DRTA",
  "GDGH", "GME", "GTIL", "HCGH", "HDCG", "HO", "HPGH",
  "HTPP", "HTSD", "IBBM", "ICDD", "ICOD", "ICPH", "IDBR",
  "IGCS", "ISNL", "JBPI", "JNPT", "JSLK", "KIIP", "KPCA",
  "KRCA", "MATP", "MBV", "MDCC", "MDPT", "MHPL", "MJOG",
  "MKIG", "MKPP", "MTDM", "MUAT", "MVI", "MVAA", "NCLW",
  "NGT", "NLOD", "NSG", "NSH", "NSICT", "PDLL", "PDPL",
  "PIDN", "PLPC", "PMKM", "PPSP", "SMBX", "TICD", "USA",
  "VDI", "VEN", "VZM", "VZP",
];

const routeOptions = [
  "ARIK-MATP", "BVL-MVAA", "C-VZP", "CWCJ-JNPT", "CWCN-MKPP",
  "DGFJ-GME", "DGFJ-JNPT", "DGFJ-MUAT", "DGFJ-MVAA",
  "DGFJ-NLOD", "DGRN-MATP", "DGRN-MDCC", "DKN-KPCA",
  "GDGH-MATP", "GME-DGFJ", "GME-MUAT", "GME-MVAA",
  "HCGH-MATP", "HCGH-MDCC", "HCGH-PPSP", "HDCG-IDBR",
  "HPGH-MDCC", "HTPP-MATP", "HTPP-MDCC", "HTSD-MKPP",
  "IBBM-MDCC", "IBBM-MKPP", "IDBR-C", "IDBR-HDCG",
  "IDBR-VZP", "JBPI-MATP", "JBPI-PPSP", "JNPT-MATP",
  "JNPT-MDPT", "JNPT-MKPP", "JNPT-PIDN", "KIIP-HTPP",
  "KIIP-MATP", "KPCA-DKN", "KRCA-JNPT", "MATP-DGRN",
  "MATP-GTIL", "MATP-HCGH", "MATP-HPGH", "MATP-IDBR",
  "MATP-JBPI", "MATP-JNPT", "MATP-MBV", "MATP-MDCC",
  "MATP-MDPT", "MATP-MHPL", "MATP-MVI", "MATP-NCLW",
  "MATP-NSICT", "MATP-PLPC", "MATP-PPSP", "MATP-SMBX",
  "MATP-VZP", "MBV-MATP", "MBV-PLPC", "MBV-PPSP",
  "MDCC-CWCJ", "MDCC-DGFJ", "MDCC-DGRN", "MDCC-DKN",
  "MDCC-HCGH", "MDCC-JBPI", "MDCC-JNPT", "MDCC-NGT",
  "MDCC-PLPC", "MDPT-GDGH", "MDPT-HTPP", "MDPT-KIIP",
  "MDPT-MATP", "MDPT-MBV", "MDPT-MKPP", "MDPT-NCLW",
  "MDPT-PPSP", "MHPL-MATP", "MKPP-GTIL", "MKPP-IBBM",
  "MKPP-JNPT", "MKPP-KIIP", "MKPP-MDPT", "MKPP-NSG",
  "MKPP-PPSP", "MTDM-MVAA", "MUAT-DGFJ", "MUAT-GME",
  "MUAT-MTDM", "MUAT-NGT", "MUAT-PPSP", "MUAT-VDI",
  "MVAA-DGFJ", "MVAA-GME", "MVAA-MTDM", "MVAA-NGT",
  "MVAA-VDI", "MVI-MDCC", "MVI-PPSP", "NCLW-MATP",
  "NGT-MUAT", "NLOD-BVL", "NLOD-DGFJ", "NLOD-MTDM",
  "NLOD-NGT", "NLOD-VDI", "NLOD-VZM", "NSH-MKPP",
  "PIDN-MATP", "PLPC-IBBM", "PLPC-ISNL", "PLPC-MATP",
  "PPSP-DGRN", "PPSP-HCGH", "PPSP-IBBM", "PPSP-JBPI",
  "PPSP-MATP", "PPSP-MBV", "PPSP-MDPT", "PPSP-PLPC",
  "USA-DEL", "VDI-MUAT", "VDI-MVAA", "VDI-NLOD",
  "VZM-MVAA", "VZP-IDBR", "VZP-MATP",
];

const initialForm = {
  fromTerminal: "",
  toTerminal: "",
  routeType: "",
  billableDistance: "",
  connectToRBS: false,
  actualDistance: "",
  routeName: "",
  trainNoPrefix: "",
  beginningNumber: "",
  averageTime: "",
  subRoutes: Array(10).fill(""),
};

const inputClass =
  "w-full h-9 px-3 border border-gray-300 rounded-md text-[13px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 bg-white";

const labelClass = "block text-[12px] font-medium text-gray-700 mb-1";

export default function RouteMaster() {
  const [form, setForm] = useState({ ...initialForm });
  const [records, setRecords] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const filteredRecords = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return records;

    return records.filter((item) =>
      [
        item.routeName,
        item.fromTerminal,
        item.toTerminal,
        item.routeType,
      ].some((field) => String(field || "").toLowerCase().includes(value))
    );
  }, [records, search]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateSubRoute = (index, value) => {
    setForm((prev) => {
      const updated = [...prev.subRoutes];
      updated[index] = value;
      return { ...prev, subRoutes: updated };
    });
  };

  const resetForm = () => {
    setForm({ ...initialForm, subRoutes: Array(10).fill("") });
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const requiredFields = [
      ["fromTerminal", "From Terminal"],
      ["toTerminal", "To Terminal"],
      ["routeType", "Route Type"],
      ["billableDistance", "Billable Distance"],
      ["actualDistance", "Actual Distance"],
      ["routeName", "Route Name"],
      ["trainNoPrefix", "Train No. Prefix"],
      ["beginningNumber", "Beginning Number"],
      ["averageTime", "Average Time"],
    ];

    for (const [field, label] of requiredFields) {
      if (String(form[field]).trim() === "") {
        alert(`${label} is mandatory.`);
        return;
      }
    }

    if (form.fromTerminal === form.toTerminal) {
      alert("From Terminal and To Terminal cannot be the same.");
      return;
    }

    const numericFields = [
      ["billableDistance", "Billable Distance"],
      ["actualDistance", "Actual Distance"],
      ["beginningNumber", "Beginning Number"],
      ["averageTime", "Average Time"],
    ];

    for (const [field, label] of numericFields) {
      if (!Number.isFinite(Number(form[field])) || Number(form[field]) < 0) {
        alert(`${label} must be a valid non-negative number.`);
        return;
      }
    }

    const duplicate = records.find(
      (item) =>
        item.routeName?.toLowerCase() === form.routeName.trim().toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("This Route Name already exists.");
      return;
    }

    const record = {
      ...form,
      routeName: form.routeName.trim(),
      trainNoPrefix: form.trainNoPrefix.trim(),
      billableDistance: Number(form.billableDistance),
      actualDistance: Number(form.actualDistance),
      beginningNumber: Number(form.beginningNumber),
      averageTime: Number(form.averageTime),
    };

    const updated = saveRecord(
      STORAGE_KEY,
      editingId ? { ...record, id: editingId } : record,
      "routeName"
    );

    setRecords(updated);
    alert(editingId ? "Route updated successfully." : "Route saved successfully.");
    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      ...initialForm,
      ...item,
      subRoutes: item.subRoutes || Array(10).fill(""),
    });
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this route?")) return;

    const updated = deleteRecord(STORAGE_KEY, "id", id);
    setRecords(updated);

    if (editingId === id) resetForm();
  };

  return (
    <div className="w-full p-4 md:p-5 bg-gray-50 min-h-screen text-[13px]">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="px-5 py-3 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-gray-800">
            Route Master
          </h2>
          {editingId && (
            <span className="text-[12px] text-blue-600 font-medium">
              Editing Route
            </span>
          )}
        </div>

        <form onSubmit={handleSave} className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-4">
            <div>
              <label className={labelClass}>From Terminal <span className="text-red-500">*</span></label>
              <select
                className={inputClass}
                value={form.fromTerminal}
                onChange={(e) => updateField("fromTerminal", e.target.value)}
              >
                <option value="">----Select----</option>
                {terminalOptions.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>To Terminal <span className="text-red-500">*</span></label>
              <select
                className={inputClass}
                value={form.toTerminal}
                onChange={(e) => updateField("toTerminal", e.target.value)}
              >
                <option value="">----Select----</option>
                {terminalOptions.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Route Type <span className="text-red-500">*</span></label>
              <select
                className={inputClass}
                value={form.routeType}
                onChange={(e) => updateField("routeType", e.target.value)}
              >
                <option value="">----Select----</option>
                <option value="GENERAL">GENERAL</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Billable Distance (KM) <span className="text-red-500">*</span></label>
              <input
                type="number"
                min="0"
                step="any"
                className={inputClass}
                value={form.billableDistance}
                onChange={(e) => updateField("billableDistance", e.target.value)}
              />
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-2 h-9 text-[13px] text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.connectToRBS}
                  onChange={(e) => updateField("connectToRBS", e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
                Connect to RBS
              </label>
            </div>

            <div>
              <label className={labelClass}>Actual Distance (KM) <span className="text-red-500">*</span></label>
              <input
                type="number"
                min="0"
                step="any"
                className={inputClass}
                value={form.actualDistance}
                onChange={(e) => updateField("actualDistance", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>Route Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                className={inputClass}
                placeholder="Enter Route Name"
                value={form.routeName}
                onChange={(e) => updateField("routeName", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>Train No. Prefix <span className="text-red-500">*</span></label>
              <input
                type="text"
                className={inputClass}
                placeholder="Enter Train No. Prefix"
                value={form.trainNoPrefix}
                onChange={(e) => updateField("trainNoPrefix", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>Beginning Number <span className="text-red-500">*</span></label>
              <input
                type="number"
                min="0"
                className={inputClass}
                value={form.beginningNumber}
                onChange={(e) => updateField("beginningNumber", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>Average Time (Hours) <span className="text-red-500">*</span></label>
              <input
                type="number"
                min="0"
                step="any"
                className={inputClass}
                value={form.averageTime}
                onChange={(e) => updateField("averageTime", e.target.value)}
              />
            </div>
          </div>

          <div className="mt-6 border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-[14px] text-gray-800">
                Sub Route Mapping
              </h3>
              <span className="text-[11px] text-gray-500">
                Select up to 10 sub routes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {form.subRoutes.map((route, index) => (
                <div key={index}>
                  <label className={labelClass}>Sub Route {index + 1}</label>
                  <select
                    className={inputClass}
                    value={route}
                    onChange={(e) => updateSubRoute(index, e.target.value)}
                  >
                    <option value="">----Select----</option>
                    {routeOptions.map((item, optionIndex) => (
                      <option key={`${item}-${optionIndex}`} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-end mt-6 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex items-center gap-2 px-5 h-9 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              <Save size={15} />
              {editingId ? "Update" : "Save"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-2 px-5 h-9 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
        </form>
      </div>

      <div className="mt-5 bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="px-5 py-3 border-b border-gray-200 flex flex-wrap gap-3 justify-between items-center">
          <h3 className="font-semibold text-[14px] text-gray-800">
            Route Records ({filteredRecords.length})
          </h3>

          <div className="relative w-full sm:w-72">
            <Search
              size={16}
              className="absolute left-3 top-2.5 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search route..."
              className={`${inputClass} pl-9`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3">Route Name</th>
                <th className="px-4 py-3">From</th>
                <th className="px-4 py-3">To</th>
                <th className="px-4 py-3">Route Type</th>
                <th className="px-4 py-3">Billable KM</th>
                <th className="px-4 py-3">Actual KM</th>
                <th className="px-4 py-3">RBS</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-gray-500">
                    No route records found.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((item) => (
                  <tr key={item.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{item.routeName}</td>
                    <td className="px-4 py-3">{item.fromTerminal}</td>
                    <td className="px-4 py-3">{item.toTerminal}</td>
                    <td className="px-4 py-3">{item.routeType}</td>
                    <td className="px-4 py-3">{item.billableDistance}</td>
                    <td className="px-4 py-3">{item.actualDistance}</td>
                    <td className="px-4 py-3">{item.connectToRBS ? "Yes" : "No"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                          className="p-1.5 rounded text-blue-600 hover:bg-blue-50"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          title="Delete"
                          className="p-1.5 rounded text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
