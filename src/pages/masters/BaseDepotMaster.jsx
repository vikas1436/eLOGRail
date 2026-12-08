
import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";

const initialForm = {
  depotId: "",
  depotName: "",
};

const inputClass =
  "w-full h-7 rounded border border-gray-300 bg-white px-2 text-[11px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-0.5 block text-[10px] font-semibold text-gray-600";

export default function BaseDepotMaster() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage("");
  };

  const handleReset = () => {
    setForm(initialForm);
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.depotName.trim()) {
      setMessage("Please select Depot Name.");
      return;
    }

    const savedData = JSON.parse(
      localStorage.getItem("elograil_base_depot_master") || "[]"
    );

    const record = {
      depotId: form.depotId.trim(),
      depotName: form.depotName,
    };

    const existingIndex = savedData.findIndex(
      (item) =>
        item.depotName.toLowerCase() ===
        record.depotName.toLowerCase()
    );

    if (existingIndex >= 0) {
      savedData[existingIndex] = record;
    } else {
      savedData.push(record);
    }

    localStorage.setItem(
      "elograil_base_depot_master",
      JSON.stringify(savedData)
    );

    setMessage("Base Depot details saved successfully.");
  };

  return (
    <div className="w-full space-y-2 text-gray-700">
      <div className="flex items-center justify-between border-b border-gray-200 pb-1">
        <h2 className="text-sm font-bold text-gray-800">
          Base Depot Master
        </h2>
      </div>

      <form onSubmit={handleSave} className="space-y-2">
        <div className="overflow-hidden rounded border border-gray-200 bg-white">
          <div className="border-b border-gray-200 bg-gray-100 px-2 py-1">
            <h3 className="text-[11px] font-bold text-gray-700">
              Base Depot Details
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-x-2 gap-y-2 p-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            <div>
              <label className={labelClass}>Depot Id</label>
              <input
                type="text"
                name="depotId"
                value={form.depotId}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter Depot Id"
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>
                Depot Name <span className="text-red-500">*</span>
              </label>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  name="depotName"
                  value={form.depotName}
                  readOnly
                  className={inputClass}
                  placeholder="Select Depot Name"
                />

                <label className="flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-medium">
                  <input
                    type="radio"
                    name="depotOption"
                    checked={form.depotName === "ACTL"}
                    onChange={() =>
                      handleChange({
                        target: {
                          name: "depotName",
                          value: "ACTL",
                        },
                      })
                    }
                    className="h-3 w-3 cursor-pointer accent-blue-600"
                  />
                  ACTL
                </label>

                <label className="flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-medium">
                  <input
                    type="radio"
                    name="depotOption"
                    checked={form.depotName === "DEMO"}
                    onChange={() =>
                      handleChange({
                        target: {
                          name: "depotName",
                          value: "DEMO",
                        },
                      })
                    }
                    className="h-3 w-3 cursor-pointer accent-blue-600"
                  />
                  DEMO
                </label>
              </div>
            </div>

          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="flex h-7 items-center gap-1 rounded bg-blue-600 px-3 text-[11px] font-semibold text-white hover:bg-blue-700"
          >
            <Save size={13} />
            Save
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex h-7 items-center gap-1 rounded border border-gray-300 bg-white px-3 text-[11px] font-semibold text-gray-700 hover:bg-gray-100"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>

        {message && (
          <p className="text-[11px] font-medium text-blue-600">
            {message}
          </p>
        )}

        <p className="text-[10px] text-gray-500">
          <span className="text-red-500">*</span> Mandatory field
        </p>
      </form>
    </div>
  );
}
