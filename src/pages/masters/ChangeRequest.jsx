
import { useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit,
  Trash2,
  X,
} from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const STORAGE_KEY = "elograil_change_request";

const taskOptions = [
  "Train Position",
  "Setup",
  "Chassis Stuffing",
  "Masters",
  "Sales",
  "Rail",
  "Terminal",
  "Company Details",
  "Booking",
  "Road",
  "Invoicing",
  "Other CTO",
  "Reports",
  "Tax Head Creation",
  "Tax Head Group",
  "Role Creation",
  "User Creation",
  "Email Configuration",
  "Container Master",
  "Customer Profile Creation",
  "Sales Call Log Monitoring",
  "Rate Master",
  "Rate Approval",
  "Cost Approval",
  "Rake Examination",
  "Rake Planning",
  "Train Load Plan",
  "Rake Arrival & Departure",
  "Domestic Booking",
  "Domestic Forwarding Note",
  "Exim Booking",
  "Rake Discharging",
  "Exim Forwarding Note",
  "IWB Generation",
  "Loaded Container Gate Out",
  "Service Request - Cost",
  "Train Tally Sheet",
  "Wagon Master",
  "Rake Master",
  "Base Depot Master",
  "Terminal Master",
  "Rake Maintenance",
  "Vendor Services",
  "Service Mode",
  "Service Group",
  "Customer Master",
  "Vendor Master",
  "Terminal Service Charges",
  "Transportation Rate",
  "Master",
  "Booking Cancel Report",
  "Booking Report Container Wise",
  "Brokerage Report",
  "Container Pendency Report",
  "Container Inventory Report",
  "Customer Ledger Report",
  "Gate In Out Container",
  "Gate In Pendency Report",
  "Invoice Pending",
  "Invoice Report",
  "Rake Wise Revenue",
  "Rake Wise Expense",
  "Rate Summary Report",
  "Sales Revenue Register",
  "Service Request Generated",
  "Terminal Location Mapping",
  "Wagon Type Master",
  "Container Empty Declaration",
  "Train Position Updation",
  "Wagon Attachment-Detachment",
  "Service Request Train - Invoice",
  "Invoice Generation Train Wise",
  "Service Request Booking - Invoice",
  "Invoice Generation Booking Wise",
  "Invoice Generation - Cabotage",
  "Rate Detail Report",
  "Route Master",
  "Bank Master",
  "Payment Collection",
  "Commodity Master",
  "Service Request Pending",
  "Service Charges Approval",
  "Cost Booking",
  "Booking Cancelation",
  "Movement By Road",
  "Repo By Other CTO",
  "Transportation Rate Approval",
  "Customer Services",
  "Change Password",
  "Haulage Charges",
  "Train Position Report",
  "Train Summary Report",
  "Vendor Rate Master - Tpt",
  "Damage Code Master",
  "Brake Van",
  "Route Station Details",
  "Ageing Report",
  "Rake Turn Around Report",
  "Exempted Commodity",
  "Business Plan",
  "Haulage Calculator",
  "Inventory Management",
  "DashBoard",
  "Container Gate In Out",
  "TXR Details",
  "Movement History - Rake",
  "Movement History - Container",
  "Provisional Report",
  "MIS Report",
  "Provision Amount",
  "Master Maintenance",
  "Rake Planning",
  "Profit Loss Report",
  "Rake Efficiency Report",
  "Commodity Master Report",
  "Customer Master Report",
  "Tax Group Report",
  "Terminal Master Report",
  "Vendor Master Report",
  "Cabotage Booking",
  "User Login History",
  "Change Request",
  "Edit Forwarding Note",
  "Service Request Cancellation",
  "Credit Note Report",
  "Customer Discount Master",
  "Ledger Statement",
  "Search CR Note",
  "Search Cancelled Invoice",
  "TP Upload",
  "TP Pendency Report",
  "Sales Voucher Approval",
  "Purchase Voucher Approval",
  "Credit Note Voucher Approval",
  "Bond Data",
  "MIS",
  "Rake Income",
  "Invoice Generation - Other CTO",
  "Process",
  "Sales >> Call Log (Optional)",
  "Sales >> Customer Profile (Optional)",
  "Master>>Customer Master",
  "Sales>>Rate Master",
  "Sales >> Rate Approval",
  "Booking >> Exim Booking",
  "Booking >> Exim Forwarding Note",
  "Road>>Job Order Generation (Optional)",
  "Road>>Gate Pass (Optional)",
  "Road>>Container Gate In Out (Optional)",
  "Terminal >>Rake Arrival",
  "Rail >> Rake Examination (Optional)",
  "Rail >> Wagon Attachment-Detachment (Optional)",
  "Rail >> Rake Planning",
  "Rail >> Train Load Plan",
  "Rail >> Train Tally Sheet",
  "Terminal >> Rake Departure",
  "Invoice >> Service Request Booking-Invoice",
  "Invoice >> Invoice Generation Booking Wise",
  "State Code Master",
  "Line Wise Volume",
  "Booking Report",
  "Debit Note Report",
  "Purchase Report",
  "Booking History Report",
  "Change Remark",
  "Invoice Dispatch Update",
  "Credit Note",
  "Debit Note",
  "Wagon Matching",
  "Manual RR Data Upload",
  "Manual Wagon Matching",
  "Multi RR",
  "Manual Multi RR Data Upload",
  "Manual - Multi RR",
  "Transhipment Plan",
];

const statusOptions = [
  "Open",
  "Under Development",
  "Under Discussion",
  "Under Testing",
  "Close",
];

const emptyForm = {
  task: "",
  openDate: "",
  status: "",
  closeDate: "",
  description: "",
};

// All single-line fields have identical dimensions
const inputClass =
  "box-border block h-9 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 text-[13px] leading-normal text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-1.5 block text-[13px] font-medium text-slate-700";

export default function ChangeRequest() {
  const [records, setRecords] = useState(() => {
    const saved = readStorage(STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTask, setSearchTask] = useState("");
  const [showRecords, setShowRecords] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const persistRecords = (updatedRecords) => {
    setRecords(updatedRecords);
    writeStorage(STORAGE_KEY, updatedRecords);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.task) {
      alert("Please select Task.");
      return;
    }

    if (!form.status) {
      alert("Please select Status.");
      return;
    }

    if (editingId !== null) {
      const updatedRecords = records.map((item) =>
        item.id === editingId
          ? { ...form, id: editingId }
          : item
      );

      persistRecords(updatedRecords);
      alert("Record updated successfully.");
    } else {
      const newRecord = {
        ...form,
        id: generateId(records),
      };

      persistRecords([...records, newRecord]);
      alert("Record saved successfully.");
    }

    setForm(emptyForm);
    setEditingId(null);
  };

  const handleReset = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (record) => {
    setForm({
      task: record.task || "",
      openDate: record.openDate || "",
      status: record.status || "",
      closeDate: record.closeDate || "",
      description: record.description || "",
    });

    setEditingId(record.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    persistRecords(
      records.filter((item) => item.id !== id)
    );

    if (editingId === id) {
      handleReset();
    }
  };

  const filteredRecords = records.filter((item) => {
    return (
      !searchTask ||
      item.task?.toLowerCase().includes(searchTask.toLowerCase())
    );
  });

  const handleSearch = () => {
    setShowRecords(true);
  };

  const handleSearchReset = () => {
    setSearchTask("");
    setShowRecords(false);
  };

  return (
    <div className="w-full min-w-0 space-y-4 text-[13px] text-slate-700">

      {/* CHANGE REQUEST FORM */}
      <form
        onSubmit={handleSave}
        className="box-border w-full rounded-lg border border-slate-200 bg-white p-4"
      >

        <div className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">

          {/* Task */}
          <div className="min-w-0">
            <label className={labelClass}>
              Task <span className="text-red-500">*</span>
            </label>

            <select
              value={form.task}
              onChange={(e) => updateField("task", e.target.value)}
              className={inputClass}
            >
              <option value="">---Select---</option>

              {taskOptions.map((task, index) => (
                <option key={`${task}-${index}`} value={task}>
                  {task}
                </option>
              ))}
            </select>
          </div>

          {/* Open Date */}
          <div className="min-w-0">
            <label className={labelClass}>
              Open Date
            </label>

            <input
              type="date"
              value={form.openDate}
              onChange={(e) => updateField("openDate", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Status */}
          <div className="min-w-0">
            <label className={labelClass}>
              Status <span className="text-red-500">*</span>
            </label>

            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
              className={inputClass}
            >
              <option value="">--Select--</option>

              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Close Date */}
          <div className="min-w-0">
            <label className={labelClass}>
              Close Date
            </label>

            <input
              type="date"
              value={form.closeDate}
              onChange={(e) => updateField("closeDate", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div className="min-w-0 md:col-span-2">
            <label className={labelClass}>
              Description
            </label>

            <textarea
              value={form.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
              placeholder="Enter Description"
              rows={4}
              className="box-border block h-[100px] min-h-[100px] max-h-[100px] w-full min-w-0 resize-none rounded-md border border-slate-300 bg-white px-3 py-2 text-left text-[13px] leading-5 text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
            />
          </div>

        </div>

        {/* FORM BUTTONS */}
        <div className="mt-4 flex flex-wrap gap-2">

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 text-[13px] font-medium text-white hover:bg-blue-700"
          >
            <Save size={15} />
            {editingId !== null ? "Update" : "Save"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[13px] hover:bg-slate-50"
          >
            <RotateCcw size={15} />
            Reset
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={handleReset}
              className="flex h-9 items-center gap-2 rounded-md border border-red-300 px-4 text-[13px] text-red-600 hover:bg-red-50"
            >
              <X size={15} />
              Cancel Edit
            </button>
          )}

        </div>
      </form>

      {/* SEARCH SECTION */}
      <div className="box-border w-full rounded-lg border border-slate-200 bg-white p-4">

        <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-2">

          <div className="min-w-0">
            <label className={labelClass}>
              Search Details By Task
            </label>

            <select
              value={searchTask}
              onChange={(e) => setSearchTask(e.target.value)}
              className={inputClass}
            >
              <option value="">--All Tasks--</option>

              {taskOptions.map((task, index) => (
                <option key={`${task}-${index}`} value={task}>
                  {task}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSearch}
              className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 text-[13px] font-medium text-white hover:bg-blue-700"
            >
              <Search size={15} />
              Search
            </button>

            <button
              type="button"
              onClick={handleSearchReset}
              className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[13px] hover:bg-slate-50"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>

        </div>

        {/* RECORDS TABLE */}
        {showRecords && (
          <div className="mt-4 w-full overflow-x-auto">

            <div className="mb-3 text-[12px] text-slate-500">
              Total Records: {filteredRecords.length}
            </div>

            <table className="w-full min-w-[850px] border-collapse text-left text-[12px]">

              <thead>
                <tr className="bg-slate-100">
                  {[
                    "Sr. No",
                    "Task",
                    "Open Date",
                    "Status",
                    "Close Date",
                    "Description",
                    "Action",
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
                      colSpan={7}
                      className="border border-slate-200 px-3 py-8 text-center text-slate-500"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50">

                      <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                        {index + 1}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.task}
                      </td>

                      <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                        {item.openDate}
                      </td>

                      <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                        {item.status}
                      </td>

                      <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                        {item.closeDate}
                      </td>

                      <td className="max-w-[250px] whitespace-pre-wrap break-words border border-slate-200 px-3 py-2">
                        {item.description}
                      </td>

                      <td className="whitespace-nowrap border border-slate-200 px-3 py-2">
                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            className="rounded p-1.5 text-blue-600 hover:bg-blue-50"
                            title="Edit"
                          >
                            <Edit size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="rounded p-1.5 text-red-600 hover:bg-red-50"
                            title="Delete"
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
        )}

      </div>

      <div className="text-[12px] text-red-600">
        * Mandatory field
      </div>

    </div>
  );
}
