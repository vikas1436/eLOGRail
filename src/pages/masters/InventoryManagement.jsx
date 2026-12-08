
import { useMemo, useState } from "react";
import { Search, RotateCcw } from "lucide-react";
import { readStorage } from "./masterUtils";

const STORAGE_KEY = "elograil_inventory_management";

// Task Options
const taskOptions = [
  "Handover container at specific Terminal",
  "Add handedover container into Inventory at specific Terminal",
  "Move container to TEMP Terminal",
  "Move container from TEMP Terminal to specific Terminal",
  "Identify Cabotage Containers",
];

// Owner Options
const ownerOptions = [
  "SELF",
  "IR",
  "AVNEET ROAD LINES",
  "TEST TRANSPORT COMPANY",
  "SHUBHAM LOGISTICS",
  "ADANI PORTS AND SPECIAL ECONOMIC ZONE LIMITED",
  "ADANI TRACKS MANAGEMENT SERVICES PRIVATE LIMITED",
  "ASSOCIATED CONTAINER TERMINALS LIMITED-HR",
  "CONCARE MARINE SERVICES PVT. LTD.",
  "HIND CARRIERS PRIVATE LIMITED",
  "CTO NORTH WESTERN RAILWAY",
  "CTO- NORTHERN RAILWAY",
  "CTO-WESTERN RAILWAY",
  "MARATHON ELECTRIC INDIA PVT LTD",
  "HYLINE LOGISTICS PRIVATE LIMITED",
];

// Initial Filters
const initialFilters = {
  task: "",
  owner: "All",
  customer: "",
  containerNo: "",
  terminal: "All",
  location: "",
};

const inputClass =
  "h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-[13px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-1 block text-[13px] font-medium text-slate-700";

// Get unique values from records
function getUniqueOptions(records, fields) {
  const values = [];

  records.forEach((record) => {
    fields.forEach((field) => {
      const value = record?.[field];

      if (
        value &&
        typeof value === "string" &&
        !values.includes(value.trim())
      ) {
        values.push(value.trim());
      }
    });
  });

  return values.sort((a, b) => a.localeCompare(b));
}

export default function InventoryManagement() {
  const [records] = useState(() => {
    const data = readStorage(STORAGE_KEY, []);
    return Array.isArray(data) ? data : [];
  });

  // Terminal Options
  const terminalOptions = useMemo(
    () =>
      getUniqueOptions(records, [
        "terminal",
        "terminalName",
        "terminalCode",
      ]),
    [records]
  );

  // Customer Options
  const customerOptions = useMemo(
    () =>
      getUniqueOptions(records, [
        "customer",
        "customerName",
      ]),
    [records]
  );

  // Location Options
  const locationOptions = useMemo(
    () =>
      getUniqueOptions(records, [
        "location",
        "locationName",
      ]),
    [records]
  );

  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  // Update Filter
  const updateFilter = (field, value) => {
    setFilters((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Search
  const handleSearch = () => {
    if (!filters.task) {
      alert("Please select Task to Execute.");
      return;
    }

    setAppliedFilters({ ...filters });
  };

  // Reset
  const handleReset = () => {
    setFilters({ ...initialFilters });
    setAppliedFilters({ ...initialFilters });
  };

  // Calculate Ageing
  const calculateAgeing = (landedDate) => {
    if (!landedDate) return "";

    const date = new Date(landedDate);

    if (Number.isNaN(date.getTime())) return "";

    const today = new Date();

    date.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const days = Math.floor(
      (today.getTime() - date.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    return days >= 0 ? days : 0;
  };

  // Filter Records
  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const taskMatch =
        !appliedFilters.task ||
        item.task === appliedFilters.task;

      const ownerMatch =
        appliedFilters.owner === "All" ||
        item.owner === appliedFilters.owner;

      const terminalMatch =
        appliedFilters.terminal === "All" ||
        item.terminal === appliedFilters.terminal;

      const customerMatch =
        !appliedFilters.customer ||
        item.customer === appliedFilters.customer;

      const locationMatch =
        !appliedFilters.location ||
        item.location === appliedFilters.location;

      const containerMatch =
        !appliedFilters.containerNo ||
        String(item.containerNo || "")
          .toLowerCase()
          .includes(
            appliedFilters.containerNo.toLowerCase()
          );

      return (
        taskMatch &&
        ownerMatch &&
        terminalMatch &&
        customerMatch &&
        locationMatch &&
        containerMatch
      );
    });
  }, [records, appliedFilters]);

  return (
    <div className="w-full space-y-4 text-[13px] text-slate-700">

      {/* FILTER SECTION */}
      <div className="rounded-lg border border-slate-200 bg-white p-4">

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {/* Select Task to Execute */}
          <div>
            <label className={labelClass}>
              Select Task to Execute
              <span className="ml-1 text-red-500">*</span>
            </label>

            <select
              value={filters.task}
              onChange={(e) =>
                updateFilter("task", e.target.value)
              }
              className={inputClass}
            >
              <option value="">--Select--</option>

              {taskOptions.map((task) => (
                <option key={task} value={task}>
                  {task}
                </option>
              ))}
            </select>
          </div>

          {/* Owner */}
          <div>
            <label className={labelClass}>
              Owner
            </label>

            <select
              value={filters.owner}
              onChange={(e) =>
                updateFilter("owner", e.target.value)
              }
              className={inputClass}
            >
              <option value="All">----All----</option>

              {ownerOptions.map((owner) => (
                <option key={owner} value={owner}>
                  {owner}
                </option>
              ))}
            </select>
          </div>

          {/* Customer */}
          <div>
            <label className={labelClass}>
              Customer
            </label>

            <select
              value={filters.customer}
              onChange={(e) =>
                updateFilter("customer", e.target.value)
              }
              className={inputClass}
            >
              <option value="">--Select Customer--</option>

              {customerOptions.map((customer) => (
                <option key={customer} value={customer}>
                  {customer}
                </option>
              ))}
            </select>
          </div>

          {/* Container No */}
          <div>
            <label className={labelClass}>
              Container No
            </label>

            <input
              type="text"
              value={filters.containerNo}
              onChange={(e) =>
                updateFilter("containerNo", e.target.value)
              }
              placeholder="Enter Container No"
              className={inputClass}
            />
          </div>

          {/* Terminal */}
          <div>
            <label className={labelClass}>
              Terminal
            </label>

            <select
              value={filters.terminal}
              onChange={(e) =>
                updateFilter("terminal", e.target.value)
              }
              className={inputClass}
            >
              <option value="All">----All----</option>

              {terminalOptions.map((terminal) => (
                <option key={terminal} value={terminal}>
                  {terminal}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className={labelClass}>
              Location
            </label>

            <select
              value={filters.location}
              onChange={(e) =>
                updateFilter("location", e.target.value)
              }
              className={inputClass}
            >
              <option value="">--Select Location--</option>

              {locationOptions.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* SEARCH AND RESET BUTTONS */}
        <div className="mt-4 flex flex-wrap gap-2">

          <button
            type="button"
            onClick={handleSearch}
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 font-medium text-white hover:bg-blue-700"
          >
            <Search size={15} />
            Search
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 hover:bg-slate-50"
          >
            <RotateCcw size={15} />
            Reset
          </button>

        </div>
      </div>

      {/* INVENTORY TABLE */}
      <div className="rounded-lg border border-slate-200 bg-white p-4">

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

          <h3 className="font-semibold text-slate-700">
            Inventory Details
          </h3>

          <span className="text-[12px] text-slate-500">
            Total Records: {filteredRecords.length}
          </span>

        </div>

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[1150px] border-collapse text-left">

            <thead>
              <tr className="bg-slate-100 text-slate-700">

                {[
                  "Sr. No",
                  "Cont No",
                  "Owner",
                  "Size",
                  "Type",
                  "Landed Date",
                  "Ageing",
                  "Terminal",
                  "Status",
                  "Lease From",
                  "Lease To",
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

              {filteredRecords.length === 0 ? (

                <tr>
                  <td
                    colSpan={11}
                    className="border border-slate-200 px-3 py-8 text-center text-slate-500"
                  >
                    No inventory records found.
                  </td>
                </tr>

              ) : (

                filteredRecords.map((item, index) => (

                  <tr
                    key={item.id ?? index}
                    className="hover:bg-slate-50"
                  >

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {index + 1}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.containerNo}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.owner}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.size}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.type}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.landedDate}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.ageing ?? calculateAgeing(item.landedDate)}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.terminal}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.status}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.leaseFrom}
                    </td>

                    <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {item.leaseTo}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>
        </div>
      </div>

      {/* MANDATORY NOTE */}
      <div className="text-[12px] text-red-600">
        * Mandatory field
      </div>

    </div>
  );
}
