
import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";

import {
  readStorage,
  saveRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_base_depot_master";

const initialForm = {
  depotId: "",
  depotName: "",
};

const inputClass =
  "w-full h-9 rounded border border-gray-300 bg-white px-2 text-[13px] text-gray-800 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-1 block text-[13px] font-semibold text-gray-700";

export default function BaseDepotMaster() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleDepotSelect = (value) => {
    setForm((prev) => ({
      ...prev,
      depotName: value,
    }));

    setMessage("");
  };

  const handleReset = () => {
    setForm({ ...initialForm });
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.depotName.trim()) {
      setMessage("Please select Depot Name.");
      return;
    }

    const savedData = readStorage(STORAGE_KEY, []);

    const existingRecord = savedData.find(
      (item) =>
        item.depotName?.trim().toLowerCase() ===
        form.depotName.trim().toLowerCase()
    );

    const record = {
      ...form,
      depotId: form.depotId.trim(),
      id: existingRecord?.id,
    };

    saveRecord(STORAGE_KEY, record, "depotName");

    setMessage("Base Depot details saved successfully.");
  };

  return (
    <div className="w-full space-y-3 text-gray-700">

      <form onSubmit={handleSave} className="space-y-3">

        {/* BASE DEPOT DETAILS */}
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">

          <div className="border-b border-gray-200 bg-gray-100 px-3 py-2">
            <h3 className="text-sm font-bold text-gray-800">
              Base Depot Details
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-x-4 gap-y-3 p-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {/* DEPOT ID */}
            <div>
              <label className={labelClass}>
                Depot Id
              </label>

              <input
                type="text"
                name="depotId"
                value={form.depotId}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter Depot Id"
              />
            </div>

            {/* DEPOT NAME */}
            <div className="sm:col-span-2">
              <label className={labelClass}>
                Depot Name
                <span className="ml-1 text-red-500">*</span>
              </label>

              <div className="flex flex-wrap items-center gap-4">

                <div className="min-w-[180px] flex-1">
                  <input
                    type="text"
                    name="depotName"
                    value={form.depotName}
                    readOnly
                    className={inputClass}
                    placeholder="Select Depot Name"
                    required
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-gray-700">
                  <input
                    type="radio"
                    name="depotOption"
                    checked={form.depotName === "ACTL"}
                    onChange={() => handleDepotSelect("ACTL")}
                    className="h-4 w-4 cursor-pointer accent-blue-600"
                  />
                  ACTL
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-gray-700">
                  <input
                    type="radio"
                    name="depotOption"
                    checked={form.depotName === "DEMO"}
                    onChange={() => handleDepotSelect("DEMO")}
                    className="h-4 w-4 cursor-pointer accent-blue-600"
                  />
                  DEMO
                </label>

              </div>
            </div>

          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap items-center gap-2">

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded bg-blue-600 px-4 text-[13px] font-semibold text-white hover:bg-blue-700"
          >
            <Save size={16} />
            Save
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex h-9 items-center gap-2 rounded border border-gray-300 bg-white px-4 text-[13px] font-semibold text-gray-700 hover:bg-gray-100"
          >
            <RotateCcw size={16} />
            Reset
          </button>

        </div>

        {/* MESSAGE */}
        {message && (
          <p className="text-[13px] font-medium text-blue-600">
            {message}
          </p>
        )}

        <p className="text-[12px] text-gray-500">
          <span className="text-red-500">*</span> Mandatory field
        </p>

      </form>
    </div>
  );
}