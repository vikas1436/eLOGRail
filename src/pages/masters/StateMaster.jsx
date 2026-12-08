
import { useState } from "react";
import {
  Save,
  RotateCcw,
  Edit,
  Trash2,
  X,
  Eye,
  MapPin,
} from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const STORAGE_KEY = "elograil_state_master";

const stateOptions = [
  ["01", "Jammu and Kashmir"],
  ["02", "Himachal Pradesh"],
  ["03", "Punjab"],
  ["04", "Chandigarh"],
  ["05", "Uttarakhand"],
  ["06", "Haryana"],
  ["07", "Delhi"],
  ["08", "Rajasthan"],
  ["09", "Uttar Pradesh"],
  ["097", "JAPAN"],
  ["10", "Bihar"],
  ["11", "Sikkim"],
  ["12", "Arunachal Pradesh"],
  ["13", "Nagaland"],
  ["14", "Manipur"],
  ["15", "Mizoram"],
  ["16", "Tripura"],
  ["17", "Meghalaya"],
  ["18", "Assam"],
  ["19", "West Bengal"],
  ["20", "Jharkhand"],
  ["21", "Orissa"],
  ["22", "Chhattisgarh"],
  ["23", "Madhya Pradesh"],
  ["24", "Gujarat"],
  ["25", "Daman and Diu"],
  ["26", "Dadra and Nagar Haveli"],
  ["27", "Maharashtra"],
  ["28", "Andhra Pradesh"],
  ["29", "Karnataka"],
  ["30", "Goa"],
  ["31", "Lakshadweep"],
  ["32", "Kerala"],
  ["33", "Tamil Nadu"],
  ["34", "Puducherry"],
  ["35", "Andaman and Nicobar Islands"],
  ["36", "TELANGANA"],
  ["37", "ANDHRA PRADESH NEW"],
  ["38", "LADAKH"],
];

const emptyForm = {
  stateCode: "",
  stateName: "",
  stateType: "",
  branchAddress: "",
  gstin: "",
};

const inputClass =
  "box-border h-9 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 text-[13px] text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-1.5 block text-[13px] font-medium text-slate-700";

export default function StateMaster() {
  const [records, setRecords] = useState(() => {
    const saved = readStorage(STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showRecords, setShowRecords] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const persistRecords = (updatedRecords) => {
    setRecords(updatedRecords);
    writeStorage(STORAGE_KEY, updatedRecords);
  };

  // Select a state from right-side navigation
  const selectState = (code, name) => {
    const existing = records.find(
      (record) => record.stateCode === code
    );

    if (existing) {
      setForm({
        stateCode: existing.stateCode || code,
        stateName: existing.stateName || name,
        stateType: existing.stateType || "",
        branchAddress: existing.branchAddress || "",
        gstin: existing.gstin || "",
      });

      setEditingId(existing.id);
    } else {
      setForm({
        ...emptyForm,
        stateCode: code,
        stateName: name,
      });

      setEditingId(null);
    }
  };

  // Save or Update
  const handleSave = (e) => {
    e.preventDefault();

    if (!form.stateCode.trim()) {
      alert("Please enter State Code.");
      return;
    }

    if (!form.stateName.trim()) {
      alert("Please enter State Name.");
      return;
    }

    const duplicate = records.find(
      (record) =>
        String(record.stateCode).toLowerCase() ===
          form.stateCode.trim().toLowerCase() &&
        record.id !== editingId
    );

    if (duplicate) {
      alert("This State Code already exists.");
      return;
    }

    let updatedRecords;

    if (editingId !== null) {
      updatedRecords = records.map((record) =>
        record.id === editingId
          ? { ...form, id: editingId }
          : record
      );

      alert("State updated successfully.");
    } else {
      updatedRecords = [
        ...records,
        {
          ...form,
          id: generateId(records),
        },
      ];

      alert("State saved successfully.");
    }

    persistRecords(updatedRecords);
    handleReset();
  };

  // Reset form
  const handleReset = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  // Edit record
  const handleEdit = (record) => {
    setForm({
      stateCode: record.stateCode || "",
      stateName: record.stateName || "",
      stateType: record.stateType || "",
      branchAddress: record.branchAddress || "",
      gstin: record.gstin || "",
    });

    setEditingId(record.id);
    setShowRecords(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete record
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this state?")) {
      return;
    }

    persistRecords(
      records.filter((record) => record.id !== id)
    );

    if (editingId === id) {
      handleReset();
    }
  };

  return (
    <div className="w-full min-w-0 space-y-4 text-[13px] text-slate-700">

      {/* MAIN TWO COLUMN LAYOUT */}
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">

        {/* LEFT SIDE - STATE FORM */}
        <form
          onSubmit={handleSave}
          className="min-w-0 rounded-lg border border-slate-200 bg-white p-4"
        >

          <div className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">

            {/* State Code */}
            <div className="min-w-0">
              <label className={labelClass}>
                State Code <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.stateCode}
                onChange={(e) =>
                  updateField("stateCode", e.target.value)
                }
                placeholder="Enter State Code"
                className={inputClass}
              />
            </div>

            {/* State Name */}
            <div className="min-w-0">
              <label className={labelClass}>
                State Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.stateName}
                onChange={(e) =>
                  updateField("stateName", e.target.value)
                }
                placeholder="Enter State Name"
                className={inputClass}
              />
            </div>

            {/* State Type */}
            <div className="min-w-0">
              <label className={labelClass}>
                State Type
              </label>

              <input
                type="text"
                value={form.stateType}
                onChange={(e) =>
                  updateField("stateType", e.target.value)
                }
                placeholder="Enter State Type"
                className={inputClass}
              />
            </div>

            {/* Branch Address */}
            <div className="min-w-0">
              <label className={labelClass}>
                Branch Address
              </label>

              <input
                type="text"
                value={form.branchAddress}
                onChange={(e) =>
                  updateField("branchAddress", e.target.value)
                }
                placeholder="Enter Branch Address"
                className={inputClass}
              />
            </div>

            {/* GSTIN */}
            <div className="min-w-0">
              <label className={labelClass}>
                GSTIN
              </label>

              <input
                type="text"
                value={form.gstin}
                onChange={(e) =>
                  updateField("gstin", e.target.value.toUpperCase())
                }
                placeholder="Enter GSTIN"
                maxLength={15}
                className={inputClass}
              />
            </div>

          </div>

          {/* FORM BUTTONS */}
          <div className="mt-4 flex flex-wrap gap-2">

            <button
              type="submit"
              className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 text-[13px] font-medium text-white hover:bg-blue-700"
            >
              <Save size={15} />
              {editingId !== null ? "Update" : "Save"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[13px] hover:bg-slate-50"
            >
              <RotateCcw size={15} />
              Reset
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={handleReset}
                className="flex h-9 items-center gap-2 rounded-md border border-red-300 px-4 text-[13px] text-red-600 hover:bg-red-50"
              >
                <X size={15} />
                Cancel Edit
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowRecords(!showRecords)}
              className="flex h-9 items-center gap-2 rounded-md border border-slate-300 px-4 text-[13px] hover:bg-slate-50"
            >
              <Eye size={15} />
              {showRecords ? "Hide Records" : "View Records"}
            </button>

          </div>
        </form>

        {/* RIGHT SIDE - STATE NAVIGATION */}
        <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-3">

          <div className="mb-3 flex items-center gap-2">
            <MapPin size={16} className="text-blue-600" />

            <h3 className="text-[14px] font-semibold text-slate-800">
              State Navigation
            </h3>
          </div>

          <div className="max-h-[420px] overflow-y-auto rounded-md border border-slate-200 p-2">

            <div className="flex flex-col gap-1">

              {stateOptions.map(([code, name]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => selectState(code, name)}
                  className={`w-full rounded px-2.5 py-2 text-left text-[12px] transition hover:bg-blue-50 hover:text-blue-700 ${
                    form.stateCode === code
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "text-slate-600"
                  }`}
                >
                  {code}-{name}
                </button>
              ))}

            </div>
          </div>
        </div>

      </div>

      {/* SAVED RECORDS */}
      {showRecords && (
        <div className="w-full rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

            <h3 className="text-[14px] font-semibold text-slate-800">
              State Records
            </h3>

            <span className="text-[12px] text-slate-500">
              Total Records: {records.length}
            </span>

          </div>

          <div className="w-full overflow-x-auto">

            <table className="w-full min-w-[750px] border-collapse text-left text-[12px]">

              <thead>
                <tr className="bg-slate-100">

                  {[
                    "Sr. No",
                    "State Code",
                    "State Name",
                    "State Type",
                    "Branch Address",
                    "GSTIN",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap border border-slate-200 px-3 py-2 font-semibold"
                    >
                      {heading}
                    </th>
                  ))}

                </tr>
              </thead>

              <tbody>

                {records.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="border border-slate-200 px-3 py-8 text-center text-slate-500"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  records.map((record, index) => (
                    <tr
                      key={record.id}
                      className="hover:bg-slate-50"
                    >

                      <td className="border border-slate-200 px-3 py-2">
                        {index + 1}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {record.stateCode}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {record.stateName}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {record.stateType}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {record.branchAddress}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {record.gstin}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">

                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            onClick={() => handleEdit(record)}
                            title="Edit"
                            className="rounded p-1.5 text-blue-600 hover:bg-blue-50"
                          >
                            <Edit size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(record.id)}
                            title="Delete"
                            className="rounded p-1.5 text-red-600 hover:bg-red-50"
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
      )}

      <div className="text-[12px] text-red-600">
        * Mandatory field
      </div>

    </div>
  );
}
