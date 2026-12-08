
import { useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
} from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const STORAGE_KEY = "elograil_exempted_commodity";

const serviceOptions = [
  "ACCESS CHARGES - EMPTY",
  "Additional Rail Freight",
  "BSS Charges",
  "CONSIGNMENT FEES FOR METI JAPAN",
  "Cargo handling services",
  "Consultancy Services",
  "Container repair and Maintenance",
  "Custom clearance charges",
  "FUMIGATION CHARGES",
  "Handling Charges",
  "LIFT OFF/ON CHARGES (EMPTY)",
  "Management and Business Consultancy Services",
  "PORT CONGESTION SURCHARGE",
  "Port Handling Charges",
  "Rail Freight",
  "Rail Freight (Non Taxable)",
  "Rail Freight Empty 5%",
  "RailFreight",
  "Rake Rent Charges",
  "SLOT CHARGES",
  "TERMINAL ACCESS CHARGES",
  "TERMINAL HANDLING CHARGES",
  "TERMINAL HANDLING CHARGES - EMPTY",
  "TERMINAL SERVICE CHARGES - EMPTY",
  "TERMINAL SERVICE CHARGES - LOADED",
  "TRAVELLING CHARGES JAPAN",
  "TXR CHARGES",
  "Terminal Service Charges",
  "Transportation Charges",
  "Transportation Charges (Reimbursement Charges)",
];

const initialForm = {
  exemptedCommodityCode: "",
  exemptedCommodityName: "",
  service: "",
  status: "",
};

export default function ExemptedCommodity() {
  const [form, setForm] = useState(initialForm);

  const [records, setRecords] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );

  const [searchCode, setSearchCode] = useState("");
  const [editingId, setEditingId] = useState(null);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSearch = () => {
    const code = searchCode.trim().toLowerCase();

    if (!code) {
      alert("Please enter Exempted Commodity Code to search.");
      return;
    }

    const found = records.find(
      (item) =>
        item.exemptedCommodityCode?.trim().toLowerCase() === code
    );

    if (!found) {
      alert("No record found.");
      return;
    }

    setForm({
      exemptedCommodityCode: found.exemptedCommodityCode || "",
      exemptedCommodityName: found.exemptedCommodityName || "",
      service: found.service || "",
      status: found.status || "",
    });

    setEditingId(found.id);
  };

  const handleReset = () => {
    setForm({ ...initialForm });
    setSearchCode("");
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.exemptedCommodityCode.trim()) {
      alert("Please enter Exempted Commodity Code.");
      return;
    }

    if (!form.exemptedCommodityName.trim()) {
      alert("Please enter Exempted Commodity Name.");
      return;
    }

    const duplicate = records.find(
      (item) =>
        item.exemptedCommodityCode?.trim().toLowerCase() ===
          form.exemptedCommodityCode.trim().toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("This Exempted Commodity Code already exists.");
      return;
    }

    const recordData = {
      ...form,
      exemptedCommodityCode: form.exemptedCommodityCode.trim(),
      exemptedCommodityName: form.exemptedCommodityName.trim(),
    };

    let updatedRecords;

    if (editingId !== null) {
      updatedRecords = records.map((item) =>
        item.id === editingId
          ? { ...recordData, id: editingId }
          : item
      );
    } else {
      updatedRecords = [
        ...records,
        {
          ...recordData,
          id: generateId(records),
        },
      ];
    }

    writeStorage(STORAGE_KEY, updatedRecords);
    setRecords(updatedRecords);

    alert(
      editingId !== null
        ? "Record updated successfully."
        : "Record saved successfully."
    );

    handleReset();
  };

  const inputClass =
    "h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-[13px] outline-none focus:border-blue-500";

  const labelClass =
    "mb-1 block text-[13px] font-medium text-slate-700";

  return (
    <div className="w-full space-y-4 text-[13px] text-slate-700">

      <form onSubmit={handleSave} className="space-y-4">

        {/* Main Details */}
        <div className="rounded-lg border border-slate-200 bg-white p-4">

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

            {/* Left Side */}
            <div className="space-y-3">

              <div>
                <label className={labelClass}>
                  Exempted Commodity Code
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <input
                  type="text"
                  value={form.exemptedCommodityCode}
                  onChange={(e) =>
                    updateField("exemptedCommodityCode", e.target.value)
                  }
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Exempted Commodity Name
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <input
                  type="text"
                  value={form.exemptedCommodityName}
                  onChange={(e) =>
                    updateField("exemptedCommodityName", e.target.value)
                  }
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Service</label>

                <select
                  value={form.service}
                  onChange={(e) =>
                    updateField("service", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">--Select--</option>

                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Status</label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    updateField("status", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">--Select--</option>
                  <option value="Exempted">Exempted</option>
                  <option value="Applicable">Applicable</option>
                </select>
              </div>

            </div>

            {/* Right Side Search */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">

              <label className="mb-3 block text-[13px] font-semibold text-slate-700">
                Search Details By Exempted Commodity Code
              </label>

              <div className="flex flex-wrap items-center gap-2">

                <input
                  type="text"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSearch();
                    }
                  }}
                  placeholder="Enter Commodity Code"
                  className={`${inputClass} min-w-0 flex-1`}
                />

                <button
                  type="button"
                  onClick={handleSearch}
                  className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 text-[13px] font-medium text-white hover:bg-blue-700"
                >
                  <Search size={15} />
                  Search
                </button>

              </div>
            </div>

          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-2">

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 text-[13px] font-medium text-white hover:bg-blue-700"
          >
            <Save size={15} />
            Save
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[13px] hover:bg-slate-50"
          >
            <RotateCcw size={15} />
            Reset
          </button>

        </div>

      </form>

      {/* Mandatory Note */}
      <div className="text-[12px] text-red-600">
        * Mandatory field
      </div>

    </div>
  );
}
