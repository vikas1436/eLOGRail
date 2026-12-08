
import { useMemo, useRef, useState } from "react";
import {
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Search,
  Edit2,
  Upload,
  Download,
  FileSpreadsheet,
} from "lucide-react";
import {
  readStorage,
  saveRecord,
  deleteRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_haulage_charges";

const RC5_URL =
  "http://115.124.127.54/JKTIPL1/Master/HaulageChargesRC5.csv";

const UPLOAD_FORMAT_URL =
  "http://115.124.127.54/JKTIPL1/Master/HaulageChargesRC32.csv";

const rateColumns = [
  { name: "20 Loaded", fields: ["0-10", "10-20", "20-26", "26-30", "Above 30"] },
  { name: "40 Loaded", fields: ["0-20", "20-40", "40-52", "52-60", "Above 60"] },
  { name: "Empty", fields: ["20", "40"] },
  { name: "BreakVan", fields: ["Wagon"] },
];

const rateFieldNames = rateColumns.flatMap((group) =>
  group.fields.map((field) => `${group.name}_${field}`)
);

const createRateRow = () => ({
  id: `${Date.now()}-${Math.random()}`,
  from: "",
  to: "",
  ...Object.fromEntries(rateFieldNames.map((field) => [field, ""])),
});

const initialForm = {
  fromDate: "",
  toDate: "",
  surcharge: "",
  haulageType: "",
  fileName: "",
  rates: [createRateRow()],
};

const inputClass =
  "h-8 w-full min-w-[75px] rounded border border-slate-300 px-2 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

function parseCSVLine(line) {
  const result = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (insideQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === "," && !insideQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
}

function parseCSV(text) {
  return text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map(parseCSVLine);
}

export default function HaulageCharges() {
  const [form, setForm] = useState(initialForm);
  const [records, setRecords] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [uploadMessage, setUploadMessage] = useState("");
  const fileRef = useRef(null);

  const filteredRecords = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return records;

    return records.filter((item) =>
      [
        item.haulageType,
        item.fromDate,
        item.toDate,
        item.fileName,
      ].some((field) =>
        String(field || "").toLowerCase().includes(value)
      )
    );
  }, [records, search]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRateChange = (rowId, field, value) => {
    setForm((prev) => ({
      ...prev,
      rates: prev.rates.map((row) =>
        row.id === rowId ? { ...row, [field]: value } : row
      ),
    }));
  };

  const addRateRow = () => {
    setForm((prev) => ({
      ...prev,
      rates: [...prev.rates, createRateRow()],
    }));
  };

  const removeRateRow = (rowId) => {
    setForm((prev) => ({
      ...prev,
      rates:
        prev.rates.length > 1
          ? prev.rates.filter((row) => row.id !== rowId)
          : prev.rates,
    }));
  };

  const resetForm = () => {
    setForm({
      ...initialForm,
      rates: [createRateRow()],
    });
    setEditingId(null);
    setUploadMessage("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      alert("Please select a CSV file.");
      e.target.value = "";
      return;
    }

    try {
      const text = await file.text();
      const rows = parseCSV(text);

      if (rows.length < 2) {
        alert("CSV file does not contain rate data.");
        return;
      }

      const dataRows = rows.slice(1);
      const importedRates = dataRows.map((cells, index) => {
        const row = createRateRow();

        row.from = cells[0] || "";
        row.to = cells[1] || "";

        rateFieldNames.forEach((field, fieldIndex) => {
          row[field] = cells[fieldIndex + 2] || "";
        });

        row.id = `import-${Date.now()}-${index}`;
        return row;
      });

      setForm((prev) => ({
        ...prev,
        fileName: file.name,
        rates: importedRates.length ? importedRates : [createRateRow()],
      }));

      setUploadMessage(
        `${importedRates.length} rate rows imported from ${file.name}`
      );
    } catch {
      alert("Unable to read the selected CSV file.");
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.fromDate || !form.toDate || !form.haulageType) {
      alert("Please fill From Date, To Date and Haulage Type.");
      return;
    }

    if (form.fromDate > form.toDate) {
      alert("From Date cannot be after To Date.");
      return;
    }

    if (
      form.surcharge !== "" &&
      (Number(form.surcharge) < 0 || Number(form.surcharge) > 100)
    ) {
      alert("Surcharge must be between 0 and 100.");
      return;
    }

    const hasInvalidRange = form.rates.some(
      (row) =>
        row.from === "" ||
        row.to === "" ||
        Number(row.from) > Number(row.to)
    );

    if (hasInvalidRange) {
      alert("Please enter valid From and To distance ranges.");
      return;
    }

    const updatedRecords = saveRecord(
      STORAGE_KEY,
      {
        ...form,
        id: editingId || undefined,
      },
      "id"
    );

    setRecords(updatedRecords);
    alert(editingId ? "Haulage charges updated." : "Haulage charges saved.");
    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      ...item,
      rates: (item.rates || []).map((row) => ({
        ...row,
        id: `${Date.now()}-${Math.random()}`,
      })),
    });

    setEditingId(item.id);
    setUploadMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (item) => {
    if (!window.confirm("Delete this haulage charge record?")) return;

    const updatedRecords = deleteRecord(STORAGE_KEY, "id", item.id);
    setRecords(updatedRecords);

    if (editingId === item.id) resetForm();
  };

  return (
    <div className="w-full space-y-4 text-[13px] text-slate-700">
      {/* Heading */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
          <FileSpreadsheet size={19} />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Haulage Charges
          </h2>
          <p className="text-xs text-slate-500">
            Manage haulage rates and distance-wise charges
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        {/* Date and Type Details */}
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
            <h3 className="font-semibold">Haulage Details</h3>

            <div className="flex flex-wrap gap-3">
              <a
                href={RC5_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
              >
                <Download size={14} />
                Get RC-5 Document Format
              </a>

              <a
                href={UPLOAD_FORMAT_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
              >
                <Download size={14} />
                Get Haulage Upload Document Format
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block font-medium">
                From Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="fromDate"
                value={form.fromDate}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">
                To Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="toDate"
                value={form.toDate}
                onChange={handleChange}
                required
                min={form.fromDate || undefined}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">
                Surcharge %
              </label>
              <input
                type="number"
                name="surcharge"
                value={form.surcharge}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.01"
                placeholder="Enter Surcharge %"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">
                Haulage Type <span className="text-red-500">*</span>
              </label>
              <select
                name="haulageType"
                value={form.haulageType}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">-- Select --</option>
                <option value="RC-41">RC-41</option>
                <option value="RC-5">RC-5</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block font-medium">
                File Location
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <label className="flex h-8 cursor-pointer items-center gap-2 rounded border border-slate-300 bg-slate-50 px-3 hover:bg-slate-100">
                  <Upload size={14} />
                  Choose CSV File
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".csv,text/csv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <span className="max-w-full truncate text-xs text-slate-500">
                  {form.fileName || "No file selected"}
                </span>
              </div>

              {uploadMessage && (
                <p className="mt-1 text-xs text-green-700">
                  {uploadMessage}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Rate Table */}
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
            <h3 className="font-semibold">Distance Range & Rate Details</h3>

            <button
              type="button"
              onClick={addRateRow}
              className="flex h-8 items-center gap-1 rounded-md bg-blue-600 px-3 text-xs font-medium text-white hover:bg-blue-700"
            >
              <Plus size={14} />
              Add Distance Range
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1450px] border-collapse text-center text-[11px]">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th
                    rowSpan={2}
                    className="border border-slate-200 px-2 py-2"
                  >
                    Distance From
                  </th>
                  <th
                    rowSpan={2}
                    className="border border-slate-200 px-2 py-2"
                  >
                    Distance To
                  </th>

                  {rateColumns.map((group) => (
                    <th
                      key={group.name}
                      colSpan={group.fields.length}
                      className="border border-slate-200 px-2 py-2 font-bold"
                    >
                      {group.name}
                    </th>
                  ))}

                  <th rowSpan={2} className="border border-slate-200 px-2 py-2">
                    Action
                  </th>
                </tr>

                <tr className="bg-slate-50 text-slate-600">
                  {rateColumns.flatMap((group) =>
                    group.fields.map((field) => (
                      <th
                        key={`${group.name}-${field}`}
                        className="border border-slate-200 px-2 py-2"
                      >
                        {field}
                      </th>
                    ))
                  )}
                </tr>
              </thead>

              <tbody>
                {form.rates.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="border border-slate-200 p-1">
                      <input
                        type="number"
                        min="0"
                        value={row.from}
                        onChange={(e) =>
                          handleRateChange(row.id, "from", e.target.value)
                        }
                        placeholder="From"
                        className={`${inputClass} min-w-[80px] text-center`}
                        required
                      />
                    </td>

                    <td className="border border-slate-200 p-1">
                      <input
                        type="number"
                        min="0"
                        value={row.to}
                        onChange={(e) =>
                          handleRateChange(row.id, "to", e.target.value)
                        }
                        placeholder="To"
                        className={`${inputClass} min-w-[80px] text-center`}
                        required
                      />
                    </td>

                    {rateColumns.flatMap((group) =>
                      group.fields.map((field) => {
                        const key = `${group.name}_${field}`;

                        return (
                          <td
                            key={key}
                            className="border border-slate-200 p-1"
                          >
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              value={row[key]}
                              onChange={(e) =>
                                handleRateChange(row.id, key, e.target.value)
                              }
                              placeholder="0.00"
                              className={`${inputClass} min-w-[90px] text-right`}
                            />
                          </td>
                        );
                      })
                    )}

                    <td className="border border-slate-200 p-1">
                      <button
                        type="button"
                        onClick={() => removeRateRow(row.id)}
                        disabled={form.rates.length === 1}
                        title="Remove row"
                        className="rounded p-2 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-500">
            Use horizontal scrolling to view all rate columns.
          </div>
        </section>

        {/* Form Buttons */}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 font-medium hover:bg-slate-100"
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

      {/* Saved Records */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="font-semibold">
            Saved Haulage Charges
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search haulage..."
              className="h-9 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-xs outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-xs">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="px-3 py-3">From Date</th>
                <th className="px-3 py-3">To Date</th>
                <th className="px-3 py-3">Haulage Type</th>
                <th className="px-3 py-3">Surcharge %</th>
                <th className="px-3 py-3">File</th>
                <th className="px-3 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length ? (
                filteredRecords.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-3 py-3">{item.fromDate}</td>
                    <td className="px-3 py-3">{item.toDate}</td>
                    <td className="px-3 py-3">{item.haulageType}</td>
                    <td className="px-3 py-3">{item.surcharge || "-"}</td>
                    <td className="max-w-[160px] truncate px-3 py-3">
                      {item.fileName || "-"}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                          className="rounded p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Edit2 size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Delete"
                          className="rounded p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-4 py-8 text-center text-slate-400">
                    No haulage records found.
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
