
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
} from "lucide-react";

import {
  readStorage,
  saveRecord,
  deleteRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_wagon_type_master";

const wagonTypeOptions = [
  "BLCA",
  "BLCAM",
  "BLCB",
  "BLCBM",
  "BLLA",
  "BLLB",
  "BVZI",
];

const initialForm = {
  wagonType: "",
  carryingCapacity: "",
  tareWeight: "",
  loadTolerance: "",
  chargeableWeight: "",
};

const inputClass =
  "h-9 w-full rounded-md border border-gray-300 bg-white px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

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

export default function WagonTypeMaster() {
  const [form, setForm] = useState(initialForm);

  const [wagonTypes, setWagonTypes] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );

  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const filteredRecords = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return wagonTypes;

    return wagonTypes.filter((item) =>
      item.wagonType?.toLowerCase().includes(value)
    );
  }, [wagonTypes, search]);

  const updateField = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const resetForm = () => {
    setForm({ ...initialForm });
    setEditing(false);
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    const requiredFields = [
      ["wagonType", "Wagon Type"],
      ["carryingCapacity", "Carrying Capacity"],
      ["tareWeight", "Tare Weight"],
      ["loadTolerance", "Load Tolerance"],
      ["chargeableWeight", "Chargeable Weight"],
    ];

    for (const [key, label] of requiredFields) {
      if (String(form[key]).trim() === "") {
        setMessage(`${label} is required.`);
        return;
      }
    }

    const numericFields = [
      ["carryingCapacity", "Carrying Capacity"],
      ["tareWeight", "Tare Weight"],
      ["loadTolerance", "Load Tolerance"],
      ["chargeableWeight", "Chargeable Weight"],
    ];

    for (const [key, label] of numericFields) {
      const value = Number(form[key]);

      if (!Number.isFinite(value) || value < 0) {
        setMessage(`${label} must be a valid non-negative number.`);
        return;
      }
    }

    const duplicate = wagonTypes.find(
      (item) =>
        item.wagonType?.trim().toLowerCase() ===
          form.wagonType.trim().toLowerCase() &&
        item.id !== form.id
    );

    if (duplicate) {
      setMessage("Wagon Type already exists.");
      return;
    }

    const record = {
      ...form,
      wagonType: form.wagonType.trim().toUpperCase(),
      carryingCapacity: Number(form.carryingCapacity),
      tareWeight: Number(form.tareWeight),
      loadTolerance: Number(form.loadTolerance),
      chargeableWeight: Number(form.chargeableWeight),
      id: form.id,
    };

    const updated = saveRecord(
      STORAGE_KEY,
      record,
      "wagonType"
    );

    setWagonTypes(updated);
    resetForm();
    setMessage("Wagon Type saved successfully.");
  };

  const handleEdit = (item) => {
    setForm({
      ...initialForm,
      ...item,
    });

    setEditing(true);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (wagonType) => {
    if (!window.confirm("Are you sure you want to delete this Wagon Type?")) {
      return;
    }

    const updated = deleteRecord(
      STORAGE_KEY,
      "wagonType",
      wagonType
    );

    setWagonTypes(updated);
    setMessage("Wagon Type deleted successfully.");

    if (
      form.wagonType.trim().toLowerCase() ===
      wagonType.trim().toLowerCase()
    ) {
      resetForm();
    }
  };

  return (
    <div className="space-y-4 text-[13px]">

      {/* WAGON TYPE FORM */}

      <form
        onSubmit={handleSave}
        className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Wagon Type Details
            </h3>

            <p className="mt-1 text-[11px] text-gray-400">
              Fields marked with * are mandatory
            </p>
          </div>

          {editing && (
            <span className="rounded bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-700">
              Editing Wagon Type
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2 xl:grid-cols-3">

          <Field label="Wagon Type" required>
            <select
              className={inputClass}
              value={form.wagonType}
              onChange={(e) =>
                updateField("wagonType", e.target.value)
              }
            >
              <option value="">Select Wagon Type</option>

              {wagonTypeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Carrying Capacity (MT)" required>
            <input
              type="number"
              min="0"
              step="any"
              className={inputClass}
              value={form.carryingCapacity}
              onChange={(e) =>
                updateField("carryingCapacity", e.target.value)
              }
              placeholder="Enter Carrying Capacity"
            />
          </Field>

          <Field label="Tare Weight (MT)" required>
            <input
              type="number"
              min="0"
              step="any"
              className={inputClass}
              value={form.tareWeight}
              onChange={(e) =>
                updateField("tareWeight", e.target.value)
              }
              placeholder="Enter Tare Weight"
            />
          </Field>

          <Field label="Load Tolerance (MT)" required>
            <input
              type="number"
              min="0"
              step="any"
              className={inputClass}
              value={form.loadTolerance}
              onChange={(e) =>
                updateField("loadTolerance", e.target.value)
              }
              placeholder="Enter Load Tolerance"
            />
          </Field>

          <Field label="Chargeable Weight (MT)" required>
            <input
              type="number"
              min="0"
              step="any"
              className={inputClass}
              value={form.chargeableWeight}
              onChange={(e) =>
                updateField("chargeableWeight", e.target.value)
              }
              placeholder="Enter Chargeable Weight"
            />
          </Field>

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
            {editing ? "Update Wagon Type" : "Save Wagon Type"}
          </button>

        </div>
      </form>

      {/* WAGON TYPE LIST */}

      <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">

        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Wagon Type List
            </h3>

            <p className="mt-1 text-[11px] text-gray-400">
              Total Records: {wagonTypes.length}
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
              placeholder="Search Wagon Type"
            />
          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] border-collapse text-left text-[12px]">

            <thead>
              <tr className="bg-gray-50 text-gray-600">
                <th className="border border-gray-200 px-3 py-2">
                  Wagon Type
                </th>

                <th className="border border-gray-200 px-3 py-2">
                  Carrying Capacity (MT)
                </th>

                <th className="border border-gray-200 px-3 py-2">
                  Tare Weight (MT)
                </th>

                <th className="border border-gray-200 px-3 py-2">
                  Load Tolerance (MT)
                </th>

                <th className="border border-gray-200 px-3 py-2">
                  Chargeable Weight (MT)
                </th>

                <th className="border border-gray-200 px-3 py-2 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((item) => (
                  <tr
                    key={item.id || item.wagonType}
                    className="hover:bg-gray-50"
                  >
                    <td className="border border-gray-200 px-3 py-2 font-medium">
                      {item.wagonType}
                    </td>

                    <td className="border border-gray-200 px-3 py-2">
                      {item.carryingCapacity}
                    </td>

                    <td className="border border-gray-200 px-3 py-2">
                      {item.tareWeight}
                    </td>

                    <td className="border border-gray-200 px-3 py-2">
                      {item.loadTolerance}
                    </td>

                    <td className="border border-gray-200 px-3 py-2">
                      {item.chargeableWeight}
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
                          onClick={() =>
                            handleDelete(item.wagonType)
                          }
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
                    colSpan="6"
                    className="border border-gray-200 px-3 py-6 text-center text-gray-400"
                  >
                    No Wagon Type records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </section>
    </div>
  );
}
