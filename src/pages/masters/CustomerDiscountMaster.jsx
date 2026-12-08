
import { useEffect, useState } from "react";
import {
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Edit,
  Eye,
  X,
} from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const CUSTOMER_STORAGE_KEY = "elograil_customer_master";
const STORAGE_KEY = "elograil_customer_discount_master";

const emptyRow = {
  service: "",
  docType: "",
  size: "",
  status: "",
  commodityType: "",
  commodity: "",
  discountType: "",
  fromTerminal: "",
  toTerminal: "",
  fromRange: "",
  toRange: "",
  discount: "",
  dateFrom: "",
  dateTo: "",
};

const inputClass =
  "box-border h-9 w-full min-w-[100px] rounded-md border border-slate-300 bg-white px-2 text-[12px] text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-1.5 block text-[13px] font-medium text-slate-700";

const columns = [
  { key: "service", label: "Service" },
  { key: "docType", label: "Doc. Type" },
  { key: "size", label: "Size" },
  { key: "status", label: "Status" },
  { key: "commodityType", label: "Commodity Type" },
  { key: "commodity", label: "Commodity" },
  { key: "discountType", label: "Discount Type" },
  { key: "fromTerminal", label: "From Terminal" },
  { key: "toTerminal", label: "To Terminal" },
  { key: "fromRange", label: "From Range" },
  { key: "toRange", label: "To Range" },
  { key: "discount", label: "Discount" },
  { key: "dateFrom", label: "Date From" },
  { key: "dateTo", label: "Date To" },
];

// Supports common customer-name field names
function getCustomerName(customer) {
  return (
    customer.customerName ||
    customer.customer_name ||
    customer.CustomerName ||
    customer.name ||
    customer.companyName ||
    customer.company_name ||
    customer.customer ||
    ""
  );
}

export default function CustomerDiscountMaster() {
  const [customers, setCustomers] = useState([]);
  const [records, setRecords] = useState(() => {
    const saved = readStorage(STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [customerName, setCustomerName] = useState("");
  const [rows, setRows] = useState([{ ...emptyRow }]);
  const [editingId, setEditingId] = useState(null);
  const [showRecords, setShowRecords] = useState(false);

  // Load previously saved customers from Customer Master
  useEffect(() => {
    const savedCustomers = readStorage(
      CUSTOMER_STORAGE_KEY,
      []
    );

    setCustomers(
      Array.isArray(savedCustomers) ? savedCustomers : []
    );
  }, []);

  const customerOptions = customers
    .map((customer) => getCustomerName(customer))
    .filter(Boolean)
    .filter((name, index, array) => array.indexOf(name) === index);

  const updateRow = (index, field, value) => {
    setRows((previous) =>
      previous.map((row, rowIndex) =>
        rowIndex === index
          ? { ...row, [field]: value }
          : row
      )
    );
  };

  const addRow = () => {
    setRows((previous) => [
      ...previous,
      { ...emptyRow },
    ]);
  };

  const removeRow = (index) => {
    setRows((previous) => {
      if (previous.length === 1) {
        return [{ ...emptyRow }];
      }

      return previous.filter((_, rowIndex) => rowIndex !== index);
    });
  };

  const resetForm = () => {
    setCustomerName("");
    setRows([{ ...emptyRow }]);
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!customerName) {
      alert("Please select Customer Name.");
      return;
    }

    const recordData = {
      customerName,
      rows,
    };

    let updatedRecords;

    if (editingId !== null) {
      updatedRecords = records.map((record) =>
        record.id === editingId
          ? { ...record, ...recordData }
          : record
      );

      alert("Customer Discount updated successfully.");
    } else {
      const newRecord = {
        id: generateId(records),
        ...recordData,
      };

      updatedRecords = [...records, newRecord];

      alert("Customer Discount saved successfully.");
    }

    setRecords(updatedRecords);
    writeStorage(STORAGE_KEY, updatedRecords);

    resetForm();
  };

  const handleEdit = (record) => {
    setCustomerName(record.customerName || "");

    setRows(
      Array.isArray(record.rows) && record.rows.length
        ? record.rows.map((row) => ({
            ...emptyRow,
            ...row,
          }))
        : [{ ...emptyRow }]
    );

    setEditingId(record.id);
    setShowRecords(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    const updatedRecords = records.filter(
      (record) => record.id !== id
    );

    setRecords(updatedRecords);
    writeStorage(STORAGE_KEY, updatedRecords);

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="w-full min-w-0 space-y-4 text-[13px] text-slate-700">

      {/* CUSTOMER DISCOUNT FORM */}
      <form
        onSubmit={handleSave}
        className="w-full rounded-lg border border-slate-200 bg-white p-4"
      >

        {/* Customer Name */}
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="min-w-0">
            <label className={labelClass}>
              Customer Name <span className="text-red-500">*</span>
            </label>

            <select
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className={inputClass}
            >
              <option value="">---Select---</option>

              {customerOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

            {customers.length === 0 && (
              <p className="mt-1 text-[11px] text-amber-600">
                No saved customers found in Customer Master.
              </p>
            )}
          </div>
        </div>

        {/* DISCOUNT DETAILS TABLE */}
        <div className="w-full overflow-x-auto rounded-md border border-slate-200">

          <table className="w-full min-w-[1900px] border-collapse text-left text-[12px]">

            <thead>
              <tr className="bg-slate-100">
                <th className="w-12 border border-slate-200 px-2 py-3 text-center">
                  Sr.
                </th>

                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="min-w-[125px] border border-slate-200 px-2 py-3 font-semibold"
                  >
                    {column.label}
                  </th>
                ))}

                <th className="w-16 border border-slate-200 px-2 py-3 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50">

                  <td className="border border-slate-200 px-2 py-2 text-center">
                    {index + 1}
                  </td>

                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="border border-slate-200 p-1.5"
                    >
                      <input
                        type={
                          ["dateFrom", "dateTo"].includes(column.key)
                            ? "date"
                            : [
                                "fromRange",
                                "toRange",
                                "discount",
                              ].includes(column.key)
                            ? "number"
                            : "text"
                        }
                        min={
                          [
                            "fromRange",
                            "toRange",
                            "discount",
                          ].includes(column.key)
                            ? "0"
                            : undefined
                        }
                        value={row[column.key]}
                        onChange={(e) =>
                          updateRow(
                            index,
                            column.key,
                            e.target.value
                          )
                        }
                        className="box-border h-9 w-full min-w-[110px] rounded border border-slate-300 bg-white px-2 text-[12px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                      />
                    </td>
                  ))}

                  <td className="border border-slate-200 px-2 py-2 text-center">
                    <button
                      type="button"
                      onClick={() => removeRow(index)}
                      title="Remove Row"
                      className="rounded p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* ADD ROW */}
        <div className="mt-3">
          <button
            type="button"
            onClick={addRow}
            className="flex h-8 items-center gap-1.5 rounded-md border border-blue-300 px-3 text-[12px] font-medium text-blue-600 hover:bg-blue-50"
          >
            <Plus size={14} />
            Add Row
          </button>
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
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[13px] hover:bg-slate-50"
          >
            <RotateCcw size={15} />
            Reset
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="flex h-9 items-center gap-2 rounded-md border border-red-300 px-4 text-[13px] text-red-600 hover:bg-red-50"
            >
              <X size={15} />
              Cancel Edit
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowRecords((previous) => !previous)}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[13px] hover:bg-slate-50"
          >
            <Eye size={15} />
            {showRecords ? "Hide Records" : "View Records"}
          </button>

        </div>
      </form>

      {/* SAVED RECORDS */}
      {showRecords && (
        <div className="w-full rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[14px] font-semibold text-slate-800">
              Customer Discount Records
            </h3>

            <span className="text-[12px] text-slate-500">
              Total Records: {records.length}
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[650px] border-collapse text-left text-[12px]">

              <thead>
                <tr className="bg-slate-100">
                  {[
                    "Sr. No",
                    "Customer Name",
                    "Total Rows",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border border-slate-200 px-3 py-2 font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {records.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="border border-slate-200 px-3 py-8 text-center text-slate-500"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  records.map((record, index) => (
                    <tr key={record.id} className="hover:bg-slate-50">

                      <td className="border border-slate-200 px-3 py-2">
                        {index + 1}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {record.customerName}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {record.rows?.length || 0}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            onClick={() => handleEdit(record)}
                            title="Edit"
                            className="rounded p-1.5 text-blue-600 hover:bg-blue-50"
                          >
                            <Edit size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(record.id)}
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

      <div className="text-[12px] text-red-600">
        * Mandatory field
      </div>

    </div>
  );
}
