
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  X,
} from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const STORAGE_KEY = "elograil_damage_code_master";

const damageCategories = [
  "DAMAGE BY TRANSPORTER",
  "DAMAGE BY CUSTOMER",
  "DAMAGE BY SURVEYOR",
  "DAMAGE IN YARD",
  "DAMAGE ON GATE",
  "SOUND",
];

const initialForm = {
  damageCode: "",
  damageDescription: "",
  categories: [],
};

export default function DamageCodeMaster() {
  const [form, setForm] = useState(initialForm);

  const [records, setRecords] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showList, setShowList] = useState(false);

  const filteredRecords = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return records;

    return records.filter(
      (item) =>
        item.damageCode?.toLowerCase().includes(value) ||
        item.damageDescription?.toLowerCase().includes(value)
    );
  }, [records, search]);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleCategory = (category) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((item) => item !== category)
        : [...prev.categories, category],
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.damageCode.trim()) {
      alert("Please enter Damage Code.");
      return;
    }

    if (!form.damageDescription.trim()) {
      alert("Please enter Damage Description.");
      return;
    }

    const duplicate = records.find(
      (item) =>
        item.damageCode.trim().toLowerCase() ===
          form.damageCode.trim().toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("Damage Code already exists.");
      return;
    }

    let updatedRecords;

    if (editingId !== null) {
      updatedRecords = records.map((item) =>
        item.id === editingId
          ? { ...form, id: editingId }
          : item
      );
    } else {
      updatedRecords = [
        ...records,
        {
          ...form,
          id: generateId(records),
        },
      ];
    }

    writeStorage(STORAGE_KEY, updatedRecords);
    setRecords(updatedRecords);

    resetForm();

    alert("Damage Master saved successfully.");
  };

  const handleEdit = (item) => {
    setForm({
      damageCode: item.damageCode || "",
      damageDescription: item.damageDescription || "",
      categories: item.categories || [],
    });

    setEditingId(item.id);
    setShowList(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    const updatedRecords = records.filter(
      (item) => item.id !== id
    );

    writeStorage(STORAGE_KEY, updatedRecords);
    setRecords(updatedRecords);

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="w-full space-y-4 text-[13px] text-slate-700">

      {/* Damage Details Form */}
      <form onSubmit={handleSave} className="space-y-4">

        <div className="rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-4 border-b border-slate-100 pb-2">
            <h3 className="font-semibold text-slate-700">
              Damage Details
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* Damage Code */}
            <div>
              <label className="mb-1 block font-medium">
                Damage Code <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.damageCode}
                onChange={(e) =>
                  updateField("damageCode", e.target.value)
                }
                placeholder="Enter Damage Code"
                className="h-9 w-full rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* Damage Description */}
            <div>
              <label className="mb-1 block font-medium">
                Damage Description{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.damageDescription}
                onChange={(e) =>
                  updateField("damageDescription", e.target.value)
                }
                placeholder="Enter Damage Description"
                className="h-9 w-full rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500"
                required
              />
            </div>

          </div>
        </div>

        {/* Damage Categories */}
        <div className="rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-3 border-b border-slate-100 pb-2">
            <h3 className="font-semibold text-slate-700">
              Damage Categories
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">

            {damageCategories.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 hover:bg-slate-50"
              >
                <input
                  type="checkbox"
                  checked={form.categories.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="h-4 w-4 accent-blue-600"
                />

                <span className="text-[12px] font-medium">
                  {category}
                </span>
              </label>
            ))}

          </div>
        </div>

        {/* Save and Reset Buttons */}
        <div className="flex flex-wrap items-center gap-2">

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 text-white hover:bg-blue-700"
          >
            <Save size={15} />
            {editingId !== null ? "Update" : "Save"}
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 hover:bg-slate-50"
          >
            <RotateCcw size={15} />
            Reset
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="flex h-9 items-center gap-2 rounded-md border border-red-200 px-4 text-red-600 hover:bg-red-50"
            >
              <X size={15} />
              Cancel Edit
            </button>
          )}

        </div>

      </form>

      {/* View Records Button - Below Save / Reset */}
      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => setShowList(!showList)}
          className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[12px] hover:bg-slate-50"
        >
          <Search size={15} />
          {showList ? "Hide Records" : "View Records"}
        </button>
      </div>

      {/* Records List */}
      {showList && (
        <div className="rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

            <h3 className="font-semibold text-slate-700">
              Damage Master Records
            </h3>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Damage Code / Description"
              className="h-9 w-full rounded-md border border-slate-300 px-3 text-[12px] outline-none focus:border-blue-500 sm:w-64"
            />

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[650px] border-collapse text-left">

              <thead>
                <tr className="bg-slate-100 text-slate-700">

                  <th className="border border-slate-200 px-3 py-2">
                    Damage Code
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Damage Description
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Categories
                  </th>

                  <th className="border border-slate-200 px-3 py-2 text-center">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {filteredRecords.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="border border-slate-200 py-5 text-center text-slate-500"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50"
                    >

                      <td className="border border-slate-200 px-3 py-2">
                        {item.damageCode}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.damageDescription}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.categories?.join(", ") || "-"}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">

                        <div className="flex justify-center gap-2">

                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            title="Edit"
                            className="rounded p-1.5 text-blue-600 hover:bg-blue-50"
                          >
                            <Edit2 size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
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

    </div>
  );
}
