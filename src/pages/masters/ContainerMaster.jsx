
import { useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Download,
  ArrowLeftRight,
} from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const STORAGE_KEY = "elograil_container_master";

const initialForm = {
  id: "",
  category: "Domestic",
  customer: "",
  terminal: "",
  containerNumber: "",
  size: "",
  containerType: "",
  tareWeight: "",
  carryingCapacity: "",
  ownLease: "",
  purchaseDate: "",
  leaseName: "",
  leaseFromDate: "",
  leaseToDate: "",
  remarks: "",
  damageType: "SOUND",
  contStatus: "",
  file: null,
};

export default function ContainerMaster() {
  const [form, setForm] = useState({ ...initialForm });
  const [searchValue, setSearchValue] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const inputClass =
    "w-full h-8 rounded border border-slate-300 bg-white px-2.5 text-xs text-slate-700 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

  // UPDATED LABEL FONT SIZE
  const labelClass =
    "mb-1 block text-[13px] font-semibold text-slate-700";

  const buttonClass =
    "inline-flex h-8 items-center gap-1.5 rounded px-4 text-xs font-medium transition";

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));

    setMessage("");
  };

  const handleReset = () => {
    setForm({ ...initialForm });
    setSearchValue("");
    setMessage("");

    const fileInput = document.getElementById("container-file");
    if (fileInput) fileInput.value = "";
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.containerNumber.trim()) {
      setMessageType("error");
      setMessage("Please enter Container Number.");
      return;
    }

    const savedContainers = readStorage(STORAGE_KEY, []);
    const containerNumber = form.containerNumber.trim();

    const existing = savedContainers.find(
      (item) =>
        item.containerNumber?.toLowerCase() ===
        containerNumber.toLowerCase()
    );

    const record = {
      ...form,
      id: form.id || existing?.id || generateId(savedContainers),
      containerNumber,
      file:
        form.file instanceof File
          ? form.file.name
          : form.file || "",
    };

    const updatedContainers = existing
      ? savedContainers.map((item) =>
          item.containerNumber?.toLowerCase() ===
          containerNumber.toLowerCase()
            ? { ...record, id: existing.id }
            : item
        )
      : [...savedContainers, record];

    writeStorage(STORAGE_KEY, updatedContainers);

    setForm(record);
    setMessageType("success");
    setMessage(
      existing
        ? "Container details updated successfully!"
        : "Container details saved successfully!"
    );
  };

  const handleSearch = () => {
    if (!searchValue.trim()) {
      setMessageType("error");
      setMessage("Please enter Container Number to search.");
      return;
    }

    const savedContainers = readStorage(STORAGE_KEY, []);

    const found = savedContainers.find(
      (item) =>
        item.containerNumber?.toLowerCase() ===
        searchValue.trim().toLowerCase()
    );

    if (found) {
      setForm({
        ...initialForm,
        ...found,
        file: null,
      });

      setMessageType("success");
      setMessage("Container record found successfully.");
    } else {
      setMessageType("error");
      setMessage("Container not found.");
    }
  };

  const handleDownloadFormat = () => {
    const csv =
      "Container Number,Size,Container Type,Tare Weight,Carrying Capacity\n";

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Container_Upload_Format.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const Field = ({
    label,
    name,
    required = false,
    type = "text",
    children,
  }) => (
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children || (
        <input
          className={inputClass}
          type={type}
          name={name}
          value={form[name] || ""}
          onChange={handleChange}
          required={required}
          min={type === "number" ? "0" : undefined}
          step={type === "number" ? "any" : undefined}
        />
      )}
    </div>
  );

  const SelectField = ({
    label,
    name,
    required = false,
    options = [],
    placeholder = "----Select----",
  }) => (
    <Field label={label} name={name} required={required}>
      <select
        className={inputClass}
        name={name}
        value={form[name] || ""}
        onChange={handleChange}
        required={required}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );

  const Section = ({ title, children }) => (
    <section className="overflow-hidden rounded-md border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5">
        <h3 className="text-xs font-semibold text-slate-800">
          {title}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 p-3 md:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </section>
  );

  return (
    <form onSubmit={handleSave} className="w-full space-y-3 pb-5">

      {/* SEARCH CONTAINER */}
      <section className="rounded-md border border-slate-200 bg-white p-3">
        <div className="mb-2 flex items-center gap-2">
          <Search size={15} className="text-blue-600" />
          <h3 className="text-xs font-semibold text-slate-800">
            Search Container
          </h3>
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <div className="w-full max-w-sm">
            <label className={labelClass}>
              Container Number
            </label>

            <input
              className={inputClass}
              placeholder="Enter Container Number"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSearch();
                }
              }}
            />
          </div>

          <button
            type="button"
            onClick={handleSearch}
            className={`${buttonClass} bg-slate-800 text-white hover:bg-slate-700`}
          >
            <Search size={13} />
            Search
          </button>
        </div>
      </section>

      {/* CATEGORY */}
      <div className="flex flex-wrap items-center gap-6 rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
        {["Domestic", "Cabotage"].map((item) => (
          <label
            key={item}
            className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700"
          >
            <input
              type="radio"
              name="category"
              value={item}
              checked={form.category === item}
              onChange={handleChange}
              className="h-3.5 w-3.5 accent-blue-600"
            />
            {item}
          </label>
        ))}
      </div>

      {/* CUSTOMER & TERMINAL */}
      <Section title="Customer & Terminal Details">
        <SelectField
          label="Customer"
          name="customer"
          required
          placeholder="--Select Customer--"
        />

        <SelectField
          label="Terminal"
          name="terminal"
          required
          placeholder="--Select Terminal--"
        />
      </Section>

      {/* CONTAINER INFORMATION */}
      <Section title="Container Information">
        <Field
          label="Container Number"
          name="containerNumber"
          required
        />

        <SelectField
          label="Size"
          name="size"
          required
          options={["20 FT", "40 FT", "45 FT"]}
        />

        <SelectField
          label="Container Type"
          name="containerType"
          required
        />

        <Field
          label="Tare Weight (in MT)"
          name="tareWeight"
          required
          type="number"
        />

        <Field
          label="Carrying Capacity (in MT)"
          name="carryingCapacity"
          required
          type="number"
        />

        <SelectField
          label="Own / Lease"
          name="ownLease"
          required
          options={["Own", "Lease"]}
        />
      </Section>

      {/* PURCHASE & LEASE */}
      <Section title="Purchase & Lease Details">
        <Field
          label="Purchase Date"
          name="purchaseDate"
          type="date"
        />

        <SelectField
          label="Lease Name"
          name="leaseName"
        />

        <Field
          label="Lease From Date"
          name="leaseFromDate"
          type="date"
        />

        <Field
          label="Lease To Date"
          name="leaseToDate"
          type="date"
        />

        <Field
          label="Remarks"
          name="remarks"
        />
      </Section>

      {/* CONTAINER STATUS */}
      <Section title="Container Status Details">
        <SelectField
          label="Damage Type"
          name="damageType"
          options={["SOUND"]}
        />

        <SelectField
          label="Cont Status"
          name="contStatus"
        />
      </Section>

      {/* DOCUMENT UPLOAD */}
      <section className="rounded-md border border-slate-200 bg-white p-3">
        <h3 className="mb-2 text-xs font-semibold text-slate-800">
          Container Document Upload
        </h3>

        <label className={labelClass}>
          File Location
        </label>

        <input
          id="container-file"
          type="file"
          name="file"
          onChange={handleChange}
          className="w-full text-xs text-slate-600 file:mr-3 file:rounded file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-700"
        />

        {form.file && typeof form.file === "string" && (
          <p className="mt-1 text-[10px] text-slate-500">
            Saved File: {form.file}
          </p>
        )}

        {form.file instanceof File && (
          <p className="mt-1 text-[10px] text-slate-500">
            Selected File: {form.file.name}
          </p>
        )}

        <button
          type="button"
          onClick={handleDownloadFormat}
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-800"
        >
          <Download size={13} />
          Get Upload Containers Document Format
        </button>
      </section>

      {/* ACTION BUTTONS */}
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-2">
        <button
          type="submit"
          className={`${buttonClass} bg-blue-600 text-white hover:bg-blue-700`}
        >
          <Save size={13} />
          Save
        </button>

        <button
          type="button"
          onClick={handleReset}
          className={`${buttonClass} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`}
        >
          <RotateCcw size={13} />
          Reset
        </button>

        <button
          type="button"
          onClick={() => {
            setMessageType("info");
            setMessage("Handover functionality will be connected next.");
          }}
          className={`${buttonClass} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`}
        >
          <ArrowLeftRight size={13} />
          Handover
        </button>
      </div>

      {/* MESSAGE */}
      {message && (
        <p
          className={`rounded border px-3 py-2 text-xs ${
            messageType === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : messageType === "info"
              ? "border-slate-200 bg-slate-50 text-slate-600"
              : "border-blue-100 bg-blue-50 text-blue-700"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
