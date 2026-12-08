
import { useState } from "react";
import { Save, RotateCcw, Search } from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const STORAGE_KEY = "elograil_wagon_master";

const initialForm = {
  id: "",
  wagonNumber: "",
  wagonType: "",
  rakeNumber: "",
  moduleUnitNo: "",
};

const wagonTypes = [
  "BLCA",
  "BLCAM",
  "BLCB",
  "BLCBM",
  "BLLA",
  "BLLB",
  "BVZI",
];

const rakeNumbers = [
  "RK-109",
  "DLI-04",
  "DLI-05-",
  "TXDP-08",
  "RK-93",
  "RK-89",
  "RK-56",
  "AD-19",
  "TWHT-07",
  "RK-31",
  "ARIL-16 (PRIS-12)",
  "SMART-02",
  "TXBT-07",
  "TXBT-12",
  "AD-01",
  "TWHT-01",
  "AD-06",
  "RK-58",
  "RK-03",
  "RK-79",
  "ARIL-03",
  "TWHT-13",
  "RK-46",
  "AD-11",
  "TWIIL-05",
  "NMP-10",
  "RK-54",
  "RK-09",
  "RK-22",
  "RK-19",
  "ARIL-18(PRIS-14)",
  "SMART-01",
  "NMP-16",
  "RK-01",
  "TWIL-011",
  "PML-01",
  "SMART-04(PLPC-11)",
  "RK-02",
  "JKTI-02",
  "AD-09",
  "TXBT-01",
  "AFTO-01",
  "TTRL-01",
  "AD-04",
  "RK-12",
  "AD-05",
  "RK-41",
  "RK-08",
  "ARIL-17(PRIS-13)",
  "TXBT-09",
  "RK-04",
  "TWHT-11",
  "ARIL-12",
  "ARIL-10",
  "KRIL-04",
  "TXHT-07",
  "SMART-05",
  "ARIL-04",
  "TWIIL-04",
  "TXBT-10",
  "TTRL-02",
  "TWIIL-03",
  "TWHT-06",
  "SMART-06 (PRIS-20)",
  "RK-07",
  "TWIIL-07",
  "TWIIL-02",
  "TXBT-08",
  "TWIIL-08",
  "TXB2B-09",
  "TXBT-04",
  "TXDP-05",
  "TXBT-13",
  "TWIIL-06",
  "TWIIL-09",
  "AD-08",
  "AD-07",
  "TXBT-05",
  "B2B-10",
  "TXDP-01",
  "ARIL-14",
  "TWIIL-01",
  "JKTI-01",
  "AD-03",
  "TXHT-06",
  "JKTI-03",
  "DPTX-02",
  "TWHT-10",
  "RK-45",
  "TXHT-02",
  "TWHT-03",
  "TXBT-18",
  "ARIL-15(PRIS-11)",
  "RK-10",
  "TXBT-02",
  "JKTI-04",
  "RK-59",
  "SM-03",
  "TXBT-16",
  "RK-26",
  "KRIL-07",
  "DLI-05",
  "ARIL-01(PRIS-02)",
  "TXBT-21",
  "ARIL-07",
  "RK-78",
  "SM-07",
  "RK-51",
  "RK-133",
  "JMB-01",
  "TXJMB-02",
  "TXDP-11",
  "CWC-R-15",
  "RK-157",
  "KRIL-05",
  "N-04",
  "TXDP-07",
  "RK-05",
  "TXBT-14",
  "TXDP-27",
];

export default function WagonMaster() {
  const [form, setForm] = useState({ ...initialForm });
  const [searchValue, setSearchValue] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const inputClass =
    "w-full h-8 rounded border border-slate-300 bg-white px-2.5 text-xs text-slate-700 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

  const labelClass =
    "mb-1 block text-[11px] font-semibold text-slate-700";

  const buttonClass =
    "inline-flex h-8 items-center justify-center gap-1.5 rounded px-4 text-xs font-medium transition";

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  // SAVE / UPDATE
  const handleSave = (e) => {
    e.preventDefault();

    if (!form.wagonNumber.trim()) {
      setMessageType("error");
      setMessage("Please enter Wagon Number.");
      return;
    }

    const records = readStorage(STORAGE_KEY, []);

    const wagonNumber = form.wagonNumber.trim();

    const existing = records.find(
      (item) =>
        item.wagonNumber?.toLowerCase() ===
        wagonNumber.toLowerCase()
    );

    const record = {
      ...form,
      id: form.id || existing?.id || generateId(records),
      wagonNumber,
    };

    let updatedRecords;

    if (existing) {
      updatedRecords = records.map((item) =>
        item.id === existing.id
          ? record
          : item
      );
    } else {
      updatedRecords = [...records, record];
    }

    writeStorage(STORAGE_KEY, updatedRecords);

    setForm(record);
    setMessageType("success");

    setMessage(
      existing
        ? "Wagon details updated successfully!"
        : "Wagon details saved successfully!"
    );
  };

  // SEARCH
  const handleSearch = () => {
    if (!searchValue.trim()) {
      setMessageType("error");
      setMessage("Please enter Wagon Number to search.");
      return;
    }

    const records = readStorage(STORAGE_KEY, []);

    const found = records.find(
      (item) =>
        item.wagonNumber?.toLowerCase() ===
        searchValue.trim().toLowerCase()
    );

    if (found) {
      setForm({
        ...initialForm,
        ...found,
      });

      setMessageType("success");
      setMessage("Wagon record found successfully!");
    } else {
      setMessageType("error");
      setMessage("Wagon record not found.");
    }
  };

  // RESET
  const handleReset = () => {
    setForm({ ...initialForm });
    setSearchValue("");
    setMessage("");
  };

  return (
    <form onSubmit={handleSave} className="w-full space-y-3 pb-5">

      {/* SEARCH SECTION */}
      <section className="overflow-hidden rounded-md border border-slate-200 bg-white">

        <div className="border-b border-slate-200 bg-slate-50 px-3 py-2">
          <h3 className="text-xs font-semibold text-slate-800">
            Search Wagon
          </h3>
        </div>

        <div className="flex flex-wrap items-end gap-2 p-3">

          <div className="w-full max-w-sm">
            <label className={labelClass}>
              Wagon Number
            </label>

            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSearch();
                }
              }}
              placeholder="Enter Wagon Number"
              className={inputClass}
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

      {/* WAGON MASTER FORM */}
      <section className="overflow-hidden rounded-md border border-slate-200 bg-white">

        <div className="border-b border-slate-200 bg-slate-50 px-3 py-2">
          <h3 className="text-xs font-semibold text-slate-800">
            Wagon Details
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-x-3 gap-y-3 p-3 sm:grid-cols-2 lg:grid-cols-3">

          {/* WAGON NUMBER */}
          <div>
            <label className={labelClass}>
              Wagon Number <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="wagonNumber"
              value={form.wagonNumber}
              onChange={handleChange}
              placeholder="Enter Wagon Number"
              className={inputClass}
              required
            />
          </div>

          {/* WAGON TYPE */}
          <div>
            <label className={labelClass}>
              Wagon Type
            </label>

            <select
              name="wagonType"
              value={form.wagonType}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">----Select----</option>

              {wagonTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* RAKE NUMBER */}
          <div>
            <label className={labelClass}>
              Rake Number
            </label>

            <select
              name="rakeNumber"
              value={form.rakeNumber}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">--Select--</option>

              {rakeNumbers.map((rake) => (
                <option key={rake} value={rake}>
                  {rake}
                </option>
              ))}
            </select>
          </div>

          {/* MODULE / UNIT NUMBER */}
          <div>
            <label className={labelClass}>
              Module/Unit No
            </label>

            <input
              type="text"
              name="moduleUnitNo"
              value={form.moduleUnitNo}
              onChange={handleChange}
              placeholder="Enter Module/Unit No"
              className={inputClass}
            />
          </div>

        </div>
      </section>

      {/* ACTION BUTTONS */}
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">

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

      </div>

      {/* STATUS MESSAGE */}
      {message && (
        <p
          className={`rounded border px-3 py-2 text-xs ${
            messageType === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-blue-100 bg-blue-50 text-blue-700"
          }`}
        >
          {message}
        </p>
      )}

    </form>
  );
}
