import { useState } from "react";
import { Database, Search, Save, RotateCcw } from "lucide-react";
import { readStorage } from "./setupUtils";

const COMMODITY_OPTIONS = [
  "EMPTY",
  "AUTO PARTS",
  "CHEMICALS",
  "ELECTRONICS",
  "FOOD GRAINS",
  "GENERAL CARGO",
  "MACHINERY",
  "STEEL COILS",
  "TEXTILES",
];

const LOCATION_OPTIONS = [
  "ACTL-ACTL",
  "MBV-MIRZAPUR",
  "ICDD-Inland Container Depot,Dadri",
  "TICD-Inland Container Depot Tuglakabad",
  "JNPT-J NEHRU PORT TRUST",
  "MDCC-MUNDRA PORTCONTAINER TERMINAL",
];

const TERMINAL_OPTIONS = [
  "MATP-Associated Container Terminals Limited",
  "MKPP-MKPP",
  "JNPT-J NEHRU PORT TRUST",
  "MDCC-MUNDRA PORTCONTAINER TERMINAL",
  "ICDD-Inland Container Depot,Dadri",
  "TICD-Inland Container Depot Tuglakabad",
  "PPSP-PIPAVAV PORT",
];

const BILLING_PARTY_OPTIONS = [
  "ABC LOGISTICS PVT LTD",
  "CONCOR INDIA LTD",
  "MAERSK LINE INDIA",
  "MSC AGENCY (INDIA) PVT LTD",
  "ONE LINE INDIA",
  "TATA STEEL LTD",
];

const BILLING_CONDITION_OPTIONS = [
  "PREPAID",
  "TO PAY",
  "CREDIT",
  "PAID AT ORIGIN",
  "PAID AT DESTINATION",
];

const CONSIGNOR_OPTIONS = [
  "BHARAT FORGE LTD",
  "HERO MOTOCORP LTD",
  "JINDAL STEEL & POWER LTD",
  "MARUTI SUZUKI INDIA LTD",
  "RELIANCE INDUSTRIES LTD",
  "TATA MOTORS LTD",
];

const CONSIGNEE_OPTIONS = [
  "ALSTOM TRANSPORT",
  "CATERPILLAR INC",
  "GLOBAL IMPEX LLC",
  "HYUNDAI MOBIS",
  "SAMSUNG HEAVY INDUSTRIES",
  "SIEMENS MOBILITY",
];

const FORWARDER_OPTIONS = [
  "DHL GLOBAL FORWARDING",
  "EXPEDITORS INTERNATIONAL",
  "KUEHNE + NAGEL",
  "MAERSK LOGISTICS",
  "NIPPON EXPRESS",
  "SCHENKER INDIA PVT LTD",
];

const INITIAL_RECORDS = [
  {
    bookingNo: "BK001",
    contNo: "MSCU1234567",
    tareWt: "2250",
    cargoWt: "18500",
    commodity: "EMPTY",
    location: "ACTL-ACTL",
    terminal: "MATP-Associated Container Terminals Limited",
    billingCondition: "PREPAID",
    billingParty: "MSC AGENCY (INDIA) PVT LTD",
    forwarder: "KUEHNE + NAGEL",
    consignor: "MARUTI SUZUKI INDIA LTD",
    consignee: "GLOBAL IMPEX LLC",
  },
  {
    bookingNo: "BK002",
    contNo: "ONEU7654321",
    tareWt: "2300",
    cargoWt: "21400",
    commodity: "STEEL COILS",
    location: "MBV-MIRZAPUR",
    terminal: "JNPT-J NEHRU PORT TRUST",
    billingCondition: "CREDIT",
    billingParty: "TATA STEEL LTD",
    forwarder: "DHL GLOBAL FORWARDING",
    consignor: "JINDAL STEEL & POWER LTD",
    consignee: "SIEMENS MOBILITY",
  },
];

const createEmptySection1 = () => ({
  bookingNo: "",
  contNo: "",
  currentTareWt: "",
  currentCargoWt: "",
  currentCommodity: "",
  currentLocation: "",
  commodity: "EMPTY",
  tareWt: "",
  cargoWt: "",
  location: "",
});

const createEmptySection2 = () => ({
  contNo: "",
  currentTareWt: "",
  currentCargoWt: "",
  currentBookingNo: "",
  currentTerminal: "",
  newContNo: "",
  terminal: "",
});

const createEmptySection3 = () => ({
  bookingNo: "",
  currentBillingCondition: "",
  currentBillingParty: "",
  currentForwarder: "",
  currentConsignor: "",
  currentConsignee: "",
  billingParty: "",
  billingCondition: "",
  consignor: "",
  consignee: "",
  forwarder: "",
});

export default function MasterMaintenance() {
  const [records, setRecords] = useState(() =>
    readStorage("elograil_master_maintenance_records", INITIAL_RECORDS)
  );

  // Section 1: Booking No & Cont No -> Commodity / Weight / Location
  const [sec1, setSec1] = useState(createEmptySection1);
  const [sec1Msg, setSec1Msg] = useState("");

  // Section 2: Cont No -> Terminal
  const [sec2, setSec2] = useState(createEmptySection2);
  const [sec2Msg, setSec2Msg] = useState("");

  // Section 3: Booking No -> Billing Details
  const [sec3, setSec3] = useState(createEmptySection3);
  const [sec3Msg, setSec3Msg] = useState("");

  const persistRecords = (updated) => {
    setRecords(updated);
    localStorage.setItem(
      "elograil_master_maintenance_records",
      JSON.stringify(updated)
    );
  };

  // --- SECTION 1 HANDLERS ---
  const searchSection1 = () => {
    const bNo = sec1.bookingNo.trim().toLowerCase();
    const cNo = sec1.contNo.trim().toLowerCase();

    if (!bNo || !cNo) {
      setSec1Msg("Please enter Booking No and Cont No to search.");
      return;
    }

    const match = records.find(
      (r) =>
        r.bookingNo.toLowerCase() === bNo &&
        r.contNo.toLowerCase() === cNo
    );

    if (!match) {
      setSec1Msg("No matching Booking No and Cont No record found.");
      return;
    }

    setSec1((prev) => ({
      ...prev,
      bookingNo: match.bookingNo,
      contNo: match.contNo,
      currentTareWt: match.tareWt,
      currentCargoWt: match.cargoWt,
      currentCommodity: match.commodity,
      currentLocation: match.location,
      commodity: match.commodity || "EMPTY",
      tareWt: match.tareWt,
      cargoWt: match.cargoWt,
      location: match.location,
    }));
    setSec1Msg("Record loaded.");
  };

  const updateSection1 = (e) => {
    e.preventDefault();
    const bNo = sec1.bookingNo.trim();
    const cNo = sec1.contNo.trim();

    if (!bNo || !cNo) {
      setSec1Msg("Please fill mandatory Booking No and Cont No.");
      return;
    }

    const existingIndex = records.findIndex(
      (r) =>
        r.bookingNo.toLowerCase() === bNo.toLowerCase() &&
        r.contNo.toLowerCase() === cNo.toLowerCase()
    );

    let updatedRecord;
    let updatedList;

    if (existingIndex >= 0) {
      const existing = records[existingIndex];
      updatedRecord = {
        ...existing,
        commodity: sec1.commodity || existing.commodity || "EMPTY",
        tareWt: sec1.tareWt !== "" ? sec1.tareWt : existing.tareWt,
        cargoWt: sec1.cargoWt !== "" ? sec1.cargoWt : existing.cargoWt,
        location: sec1.location || existing.location,
      };
      updatedList = records.map((item, idx) =>
        idx === existingIndex ? updatedRecord : item
      );
    } else {
      updatedRecord = {
        bookingNo: bNo,
        contNo: cNo,
        tareWt: sec1.tareWt,
        cargoWt: sec1.cargoWt,
        commodity: sec1.commodity || "EMPTY",
        location: sec1.location,
        terminal: "",
        billingCondition: "",
        billingParty: "",
        forwarder: "",
        consignor: "",
        consignee: "",
      };
      updatedList = [...records, updatedRecord];
    }

    persistRecords(updatedList);
    setSec1((prev) => ({
      ...prev,
      currentTareWt: updatedRecord.tareWt,
      currentCargoWt: updatedRecord.cargoWt,
      currentCommodity: updatedRecord.commodity,
      currentLocation: updatedRecord.location,
    }));
    setSec1Msg("Container weight, commodity & location updated successfully.");
  };

  const resetSection1 = () => {
    setSec1(createEmptySection1());
    setSec1Msg("");
  };

  // --- SECTION 2 HANDLERS ---
  const searchSection2 = () => {
    const cNo = sec2.contNo.trim().toLowerCase();

    if (!cNo) {
      setSec2Msg("Please enter Cont No to search.");
      return;
    }

    const match = records.find((r) => r.contNo.toLowerCase() === cNo);

    if (!match) {
      setSec2Msg("No matching Cont No record found.");
      return;
    }

    setSec2({
      contNo: match.contNo,
      currentTareWt: match.tareWt,
      currentCargoWt: match.cargoWt,
      currentBookingNo: match.bookingNo,
      currentTerminal: match.terminal,
      newContNo: match.contNo,
      terminal: match.terminal,
    });
    setSec2Msg("Container details loaded.");
  };

  const updateSection2 = (e) => {
    e.preventDefault();
    const cNo = sec2.contNo.trim();

    if (!cNo) {
      setSec2Msg("Please enter mandatory Cont No.");
      return;
    }

    const existingIndex = records.findIndex(
      (r) => r.contNo.toLowerCase() === cNo.toLowerCase()
    );

    if (existingIndex < 0) {
      setSec2Msg("Container record not found. Search an existing Cont No first.");
      return;
    }

    const existing = records[existingIndex];
    const updatedRecord = {
      ...existing,
      contNo: sec2.newContNo.trim() || existing.contNo,
      terminal: sec2.terminal || existing.terminal,
    };

    const updatedList = records.map((item, idx) =>
      idx === existingIndex ? updatedRecord : item
    );

    persistRecords(updatedList);
    setSec2((prev) => ({
      ...prev,
      contNo: updatedRecord.contNo,
      currentBookingNo: updatedRecord.bookingNo,
      currentTareWt: updatedRecord.tareWt,
      currentCargoWt: updatedRecord.cargoWt,
      currentTerminal: updatedRecord.terminal,
      newContNo: updatedRecord.contNo,
    }));
    setSec2Msg("Container terminal updated successfully.");
  };

  const resetSection2 = () => {
    setSec2(createEmptySection2());
    setSec2Msg("");
  };

  // --- SECTION 3 HANDLERS ---
  const searchSection3 = () => {
    const bNo = sec3.bookingNo.trim().toLowerCase();

    if (!bNo) {
      setSec3Msg("Please enter Booking No to search.");
      return;
    }

    const match = records.find((r) => r.bookingNo.toLowerCase() === bNo);

    if (!match) {
      setSec3Msg("No matching Booking No record found.");
      return;
    }

    setSec3({
      bookingNo: match.bookingNo,
      currentBillingCondition: match.billingCondition,
      currentBillingParty: match.billingParty,
      currentForwarder: match.forwarder,
      currentConsignor: match.consignor,
      currentConsignee: match.consignee,
      billingParty: match.billingParty,
      billingCondition: match.billingCondition,
      consignor: match.consignor,
      consignee: match.consignee,
      forwarder: match.forwarder,
    });
    setSec3Msg("Booking billing details loaded.");
  };

  const updateSection3 = (e) => {
    e.preventDefault();
    const bNo = sec3.bookingNo.trim();

    if (!bNo) {
      setSec3Msg("Please enter mandatory Booking No.");
      return;
    }

    const hasMatch = records.some(
      (r) => r.bookingNo.toLowerCase() === bNo.toLowerCase()
    );

    if (!hasMatch) {
      setSec3Msg("Booking record not found. Search an existing Booking No first.");
      return;
    }

    let updatedSnapshot = null;
    const updatedList = records.map((item) => {
      if (item.bookingNo.toLowerCase() !== bNo.toLowerCase()) return item;
      const next = {
        ...item,
        billingParty: sec3.billingParty || item.billingParty,
        billingCondition: sec3.billingCondition || item.billingCondition,
        consignor: sec3.consignor || item.consignor,
        consignee: sec3.consignee || item.consignee,
        forwarder: sec3.forwarder || item.forwarder,
      };
      if (!updatedSnapshot) updatedSnapshot = next;
      return next;
    });

    persistRecords(updatedList);
    if (updatedSnapshot) {
      setSec3((prev) => ({
        ...prev,
        currentBillingCondition: updatedSnapshot.billingCondition,
        currentBillingParty: updatedSnapshot.billingParty,
        currentForwarder: updatedSnapshot.forwarder,
        currentConsignor: updatedSnapshot.consignor,
        currentConsignee: updatedSnapshot.consignee,
      }));
    }
    setSec3Msg("Billing details updated successfully.");
  };

  const resetSection3 = () => {
    setSec3(createEmptySection3());
    setSec3Msg("");
  };

  const loadSampleIntoAllSections = (record) => {
    setSec1({
      bookingNo: record.bookingNo,
      contNo: record.contNo,
      currentTareWt: record.tareWt,
      currentCargoWt: record.cargoWt,
      currentCommodity: record.commodity,
      currentLocation: record.location,
      commodity: record.commodity || "EMPTY",
      tareWt: record.tareWt,
      cargoWt: record.cargoWt,
      location: record.location,
    });
    setSec1Msg("Record loaded.");

    setSec2({
      contNo: record.contNo,
      currentTareWt: record.tareWt,
      currentCargoWt: record.cargoWt,
      currentBookingNo: record.bookingNo,
      currentTerminal: record.terminal,
      newContNo: record.contNo,
      terminal: record.terminal,
    });
    setSec2Msg("Container details loaded.");

    setSec3({
      bookingNo: record.bookingNo,
      currentBillingCondition: record.billingCondition,
      currentBillingParty: record.billingParty,
      currentForwarder: record.forwarder,
      currentConsignor: record.consignor,
      currentConsignee: record.consignee,
      billingParty: record.billingParty,
      billingCondition: record.billingCondition,
      consignor: record.consignor,
      consignee: record.consignee,
      forwarder: record.forwarder,
    });
    setSec3Msg("Booking billing details loaded.");
  };

  return (
    <div className="w-full space-y-5 pb-6">
      {/* HEADER */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Database size={21} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Master Maintenance
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Enter the Booking No to Search.
            </p>
          </div>
        </div>

        <span className="text-xs font-medium text-slate-500">
          <span className="text-red-500">*</span> mandatory field
        </span>
      </div>

      {/* SECTION 1: BOOKING NO & CONT NO (COMMODITY / WEIGHT / LOCATION) */}
      <form
        onSubmit={updateSection1}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Container Commodity, Weight &amp; Location Update
          </h3>
        </div>

        {/* Search & Current Values */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Booking No <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={sec1.bookingNo}
              onChange={(e) => {
                setSec1((prev) => ({ ...prev, bookingNo: e.target.value }));
                setSec1Msg("");
              }}
              placeholder="Enter Booking No"
              required
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Cont No <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={sec1.contNo}
                onChange={(e) => {
                  setSec1((prev) => ({ ...prev, contNo: e.target.value }));
                  setSec1Msg("");
                }}
                placeholder="Enter Cont No"
                required
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
              />
              <button
                type="button"
                onClick={searchSection1}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-100"
              >
                <Search size={14} /> Search
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Tare Wt
            </label>
            <input
              type="text"
              value={sec1.currentTareWt}
              readOnly
              placeholder="Current Tare Wt"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Cargo Wt
            </label>
            <input
              type="text"
              value={sec1.currentCargoWt}
              readOnly
              placeholder="Current Cargo Wt"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Commodity
            </label>
            <input
              type="text"
              value={sec1.currentCommodity}
              readOnly
              placeholder="Current Commodity"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Location
            </label>
            <input
              type="text"
              value={sec1.currentLocation}
              readOnly
              placeholder="Current Location"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>
        </div>

        {/* Editable Update Fields */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Commodity
            </label>
            <select
              value={sec1.commodity}
              onChange={(e) =>
                setSec1((prev) => ({ ...prev, commodity: e.target.value }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              {COMMODITY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Tare Wt
            </label>
            <input
              type="number"
              min="0"
              value={sec1.tareWt}
              onChange={(e) =>
                setSec1((prev) => ({ ...prev, tareWt: e.target.value }))
              }
              placeholder="Enter Tare Wt"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Cargo Wt
            </label>
            <input
              type="number"
              min="0"
              value={sec1.cargoWt}
              onChange={(e) =>
                setSec1((prev) => ({ ...prev, cargoWt: e.target.value }))
              }
              placeholder="Enter Cargo Wt"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Location
            </label>
            <select
              value={sec1.location}
              onChange={(e) =>
                setSec1((prev) => ({ ...prev, location: e.target.value }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              <option value="">----Select----</option>
              {LOCATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {sec1Msg && (
          <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            {sec1Msg}
          </p>
        )}

        <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={resetSection1}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button
            type="submit"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Save size={14} /> Update
          </button>
        </div>
      </form>

      {/* SECTION 2: CONT NO -> TERMINAL */}
      <form
        onSubmit={updateSection2}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Container Terminal Update
          </h3>
        </div>

        {/* Search & Current Values */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-1.5 lg:col-span-2">
            <label className="text-xs font-medium text-slate-600">
              Cont No <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={sec2.contNo}
                onChange={(e) => {
                  setSec2((prev) => ({ ...prev, contNo: e.target.value }));
                  setSec2Msg("");
                }}
                placeholder="Enter Cont No"
                required
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
              />
              <button
                type="button"
                onClick={searchSection2}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-100"
              >
                <Search size={14} /> Search
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Tare Wt
            </label>
            <input
              type="text"
              value={sec2.currentTareWt}
              readOnly
              placeholder="Current Tare Wt"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Cargo Wt
            </label>
            <input
              type="text"
              value={sec2.currentCargoWt}
              readOnly
              placeholder="Current Cargo Wt"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Booking No
            </label>
            <input
              type="text"
              value={sec2.currentBookingNo}
              readOnly
              placeholder="Current Booking No"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-5">
            <label className="text-xs font-medium text-slate-600">
              Terminal
            </label>
            <input
              type="text"
              value={sec2.currentTerminal}
              readOnly
              placeholder="Current Terminal"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>
        </div>

        {/* Editable Update Fields */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Cont No
            </label>
            <input
              type="text"
              value={sec2.newContNo}
              onChange={(e) =>
                setSec2((prev) => ({ ...prev, newContNo: e.target.value }))
              }
              placeholder="Enter Cont No"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Terminal
            </label>
            <select
              value={sec2.terminal}
              onChange={(e) =>
                setSec2((prev) => ({ ...prev, terminal: e.target.value }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              <option value="">----Select----</option>
              {TERMINAL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {sec2Msg && (
          <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            {sec2Msg}
          </p>
        )}

        <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={resetSection2}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button
            type="submit"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Save size={14} /> Update
          </button>
        </div>
      </form>

      {/* SECTION 3: BOOKING NO -> BILLING DETAILS */}
      <form
        onSubmit={updateSection3}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Booking Billing &amp; Party Details Update
          </h3>
        </div>

        {/* Search & Current Values */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Booking No <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={sec3.bookingNo}
                onChange={(e) => {
                  setSec3((prev) => ({ ...prev, bookingNo: e.target.value }));
                  setSec3Msg("");
                }}
                placeholder="Enter Booking No"
                required
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
              />
              <button
                type="button"
                onClick={searchSection3}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-100"
              >
                <Search size={14} /> Search
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Billing Condition
            </label>
            <input
              type="text"
              value={sec3.currentBillingCondition}
              readOnly
              placeholder="Current Billing Condition"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Billing Party
            </label>
            <input
              type="text"
              value={sec3.currentBillingParty}
              readOnly
              placeholder="Current Billing Party"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Forwarder
            </label>
            <input
              type="text"
              value={sec3.currentForwarder}
              readOnly
              placeholder="Current Forwarder"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Consignor
            </label>
            <input
              type="text"
              value={sec3.currentConsignor}
              readOnly
              placeholder="Current Consignor"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Consignee
            </label>
            <input
              type="text"
              value={sec3.currentConsignee}
              readOnly
              placeholder="Current Consignee"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none"
            />
          </div>
        </div>

        {/* Editable Update Fields */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Billing Party
            </label>
            <select
              value={sec3.billingParty}
              onChange={(e) =>
                setSec3((prev) => ({ ...prev, billingParty: e.target.value }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              <option value="">----Select----</option>
              {BILLING_PARTY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              BillingCondition
            </label>
            <select
              value={sec3.billingCondition}
              onChange={(e) =>
                setSec3((prev) => ({
                  ...prev,
                  billingCondition: e.target.value,
                }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              <option value="">----Select----</option>
              {BILLING_CONDITION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Consignor
            </label>
            <select
              value={sec3.consignor}
              onChange={(e) =>
                setSec3((prev) => ({ ...prev, consignor: e.target.value }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              <option value="">----Select----</option>
              {CONSIGNOR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Consignee
            </label>
            <select
              value={sec3.consignee}
              onChange={(e) =>
                setSec3((prev) => ({ ...prev, consignee: e.target.value }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              <option value="">----Select----</option>
              {CONSIGNEE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Forwarder
            </label>
            <select
              value={sec3.forwarder}
              onChange={(e) =>
                setSec3((prev) => ({ ...prev, forwarder: e.target.value }))
              }
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              <option value="">----Select----</option>
              {FORWARDER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {sec3Msg && (
          <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            {sec3Msg}
          </p>
        )}

        <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={resetSection3}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button
            type="submit"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Save size={14} /> Update
          </button>
        </div>
      </form>

      {/* AVAILABLE BOOKING / CONTAINER RECORDS */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Booking &amp; Container Records
          </h3>
          <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
            {records.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="px-4 py-3">Booking No</th>
                <th className="px-4 py-3">Cont No</th>
                <th className="px-4 py-3">Commodity</th>
                <th className="px-4 py-3">Tare / Cargo Wt</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Terminal</th>
                <th className="px-4 py-3">Billing Party</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((rec) => (
                <tr
                  key={`${rec.bookingNo}-${rec.contNo}`}
                  className="hover:bg-blue-50/40"
                >
                  <td className="px-4 py-3 font-semibold text-slate-700">
                    {rec.bookingNo}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700">
                    {rec.contNo}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {rec.commodity || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {rec.tareWt || "-"} / {rec.cargoWt || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {rec.location || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {rec.terminal || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {rec.billingParty || "-"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => loadSampleIntoAllSections(rec)}
                      className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      Load
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
