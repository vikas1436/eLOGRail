
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  Landmark,
} from "lucide-react";
import {
  readStorage,
  saveRecord,
  deleteRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_bank_master";

const bankOptions = [
  "STATE BANK OF INDIA",
  "PUNJAB NATIONAL BANK",
  "IDBI BANK",
  "ICICI BANK",
];

const initialForm = {
  bankCode: "",
  bankName: "",
};

export default function BankMaster() {
  const [form, setForm] = useState(initialForm);
  const [records, setRecords] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const filteredRecords = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return records;

    return records.filter(
      (item) =>
        String(item.bankCode || "").toLowerCase().includes(value) ||
        String(item.bankName || "").toLowerCase().includes(value)
    );
  }, [records, search]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const bankCode = form.bankCode.trim();
    const bankName = form.bankName.trim();

    if (!bankCode || !bankName) {
      alert("Please fill all mandatory fields.");
      return;
    }

    const duplicate = records.find(
      (item) =>
        String(item.bankCode).toLowerCase() === bankCode.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("Bank Code already exists.");
      return;
    }

    const record = {
      id: editingId || undefined,
      bankCode,
      bankName,
    };

    const updatedRecords = saveRecord(
      STORAGE_KEY,
      record,
      "bankCode"
    );

    setRecords(updatedRecords);
    alert(editingId ? "Bank details updated successfully." : "Bank details saved successfully.");
    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      bankCode: item.bankCode || "",
      bankName: item.bankName || "",
    });

    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (item) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${item.bankName}?`
    );

    if (!confirmDelete) return;

    const updatedRecords = deleteRecord(
      STORAGE_KEY,
      "bankCode",
      item.bankCode
    );

    setRecords(updatedRecords);

    if (editingId === item.id) {
      resetForm();
    }
  };

  return (
    <div className="w-full space-y-4 text-[13px] text-slate-700">
      {/* Page Heading */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
          <Landmark size={19} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Bank Master
          </h2>
          <p className="text-xs text-slate-500">
            Create and manage bank details
          </p>
        </div>
      </div>

      {/* Bank Form */}
      <form
        onSubmit={handleSave}
        className="rounded-lg border border-slate-200 bg-white shadow-sm"
      >
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="font-semibold text-slate-700">
            Bank Details
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
          {/* Bank Code */}
          <div>
            <label className="mb-1.5 block font-medium">
              Bank Code <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="bankCode"
              value={form.bankCode}
              onChange={handleChange}
              placeholder="Enter Bank Code"
              maxLength={30}
              required
              className="h-9 w-full rounded-md border border-slate-300 px-3 text-[13px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Bank Name */}
          <div>
            <label className="mb-1.5 block font-medium">
              Bank Name <span className="text-red-500">*</span>
            </label>

            <select
              name="bankName"
              value={form.bankName}
              onChange={handleChange}
              required
              className="h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-[13px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">-- Select Bank --</option>

              {bankOptions.map((bank) => (
                <option key={bank} value={bank}>
                  {bank}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3">
          <button
            type="button"
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 font-medium text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw size={15} />
            Reset
          </button>

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-5 font-medium text-white hover:bg-blue-700"
          >
            <Save size={15} />
            {editingId ? "Update" : "Save"}
          </button>
        </div>
      </form>

      {/* Bank List */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="font-semibold text-slate-700">
            Bank List
            <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700">
              {records.length}
            </span>
          </h3>

          <div className="relative w-full sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bank..."
              className="h-9 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-[13px] outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left">
            <thead className="bg-slate-100 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Bank Code</th>
                <th className="px-4 py-3 font-semibold">Bank Name</th>
                <th className="px-4 py-3 text-center font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 font-medium">
                      {item.bankCode}
                    </td>

                    <td className="px-4 py-3">
                      {item.bankName}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                          className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Edit2 size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Delete"
                          className="rounded-md p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    No bank records found.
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
