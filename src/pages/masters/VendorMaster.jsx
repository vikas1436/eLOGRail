
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  Plus,
  X,
} from "lucide-react";

import {
  readStorage,
  saveRecord,
  deleteRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_vendor_master";

const vendorTypeOptions = [
  "BROKER",
  "HANDLING AGENT",
  "MACHINE HIRING",
  "RAIL TRANSPORTER",
  "ROAD TRANSPORTER",
  "SURVEYOR",
  "TERMINAL OPERATOR",
];

const serviceTypeOptions = [
  "ACTL-ACCESS",
  "ACTL-FUEL CHARGES",
  "ACTL-HANDLING CHARGEDS",
  "ACTL-SERVICE CHARGES",
  "CTO GROUND RENT 18%",
  "CTO OTHER OPERATIONAL EXPENSES",
  "CTO OTHER RAIL HAULAGE CHARGES",
  "CTO RAIL HAULAGE CHARGES @12%",
  "CTO RAIL HAULAGE CHARGES @5%",
  "CTO RAKES RENT",
  "CTO SHUNTING CHARGES",
  "CTO SIDING CHARGES",
  "CTO STABLING CHARGES",
  "CTO SURVEY EXPENSES 18%",
  "CTO TERMINAL ACCESS CHARGES",
  "CTO THC & TSC PASS ON COST",
  "CTO TRANSPORTATION CHARGES",
  "MBV/ DGRN HANDLING",
  "OCTOPUS HANDLING",
  "PIDC",
  "PORT HANDLING CHARGES",
  "PORT SERVICE CHARGES",
  "Port-Survey Charges",
  "Survey Charges",
  "TXR CHARGES",
];

const tdsOptions = [
  "NONE",
  "Sec 194C TDS",
  "Sec 194I TDS - RENT",
];

const bankOptions = [
  "STATE BANK OF INDIA",
  "PUNJAB NATIONAL BANK",
  "IDBI BANK",
  "ICICI BANK",
];

const paymentOptions = ["Cheque", "RTGS", "NEFT"];

const emptyTypeRow = () => ({
  vendorType: "",
  serviceType: "",
  applicableTDS: "",
});

const initialForm = {
  vendorCode: "",
  vendorName: "",
  address: "",
  emailOperation: "",
  emailFinance: "",
  contactNo: "",
  mobileSMS: "",
  fax: "",
  paymentMode: "",
  pan: "",
  tan: "",
  serviceTaxReg: "",
  bankName: "",
  branch: "",
  ifscCode: "",
  accountNumber: "",
  accountsMapCode: "",
  vendorTypes: [
    emptyTypeRow(),
    emptyTypeRow(),
    emptyTypeRow(),
  ],
};

const inputClass =
  "h-9 w-full rounded-md border border-gray-300 bg-white px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-1 block text-[12px] font-medium text-gray-600";

function Field({ label, required, children }) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function VendorMaster() {
  const [form, setForm] = useState(initialForm);
  const [vendors, setVendors] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const filteredVendors = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return vendors;

    return vendors.filter(
      (item) =>
        item.vendorName?.toLowerCase().includes(value) ||
        item.vendorCode?.toLowerCase().includes(value)
    );
  }, [vendors, search]);

  const updateField = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setMessage("");
  };

  const updateTypeRow = (index, name, value) => {
    setForm((prev) => ({
      ...prev,
      vendorTypes: prev.vendorTypes.map((row, i) =>
        i === index ? { ...row, [name]: value } : row
      ),
    }));
    setMessage("");
  };

  const addTypeRow = () => {
    setForm((prev) => ({
      ...prev,
      vendorTypes: [...prev.vendorTypes, emptyTypeRow()],
    }));
  };

  const removeTypeRow = (index) => {
    if (form.vendorTypes.length <= 1) return;

    setForm((prev) => ({
      ...prev,
      vendorTypes: prev.vendorTypes.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const resetForm = () => {
    setForm({
      ...initialForm,
      vendorTypes: [
        emptyTypeRow(),
        emptyTypeRow(),
        emptyTypeRow(),
      ],
    });
    setEditing(false);
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    const requiredFields = [
      ["vendorName", "Vendor Name"],
      ["address", "Address"],
      ["contactNo", "Contact No."],
      ["pan", "PAN"],
    ];

    for (const [key, label] of requiredFields) {
      if (!String(form[key] || "").trim()) {
        setMessage(`${label} is required.`);
        return;
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      form.emailOperation &&
      !emailPattern.test(form.emailOperation)
    ) {
      setMessage("Please enter a valid Operation Email Id.");
      return;
    }

    if (
      form.emailFinance &&
      !emailPattern.test(form.emailFinance)
    ) {
      setMessage("Please enter a valid Finance Email Id.");
      return;
    }

    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;

    if (!panPattern.test(form.pan.trim())) {
      setMessage("Please enter a valid PAN Number.");
      return;
    }

    const duplicate = vendors.find(
      (item) =>
        item.vendorName?.trim().toLowerCase() ===
          form.vendorName.trim().toLowerCase() &&
        item.id !== form.id
    );

    if (duplicate) {
      setMessage("Vendor Name already exists.");
      return;
    }

    if (form.vendorCode.trim()) {
      const duplicateCode = vendors.find(
        (item) =>
          item.vendorCode?.trim().toLowerCase() ===
            form.vendorCode.trim().toLowerCase() &&
          item.id !== form.id
      );

      if (duplicateCode) {
        setMessage("Vendor Code already exists.");
        return;
      }
    }

    const invalidRow = form.vendorTypes.some(
      (row) =>
        !row.vendorType ||
        !row.serviceType ||
        !row.applicableTDS
    );

    if (invalidRow) {
      setMessage(
        "Please select Vendor Type, Service Type and Applicable TDS in every row."
      );
      return;
    }

    const record = {
      ...form,
      vendorName: form.vendorName.trim(),
      vendorCode: form.vendorCode.trim().toUpperCase(),
      pan: form.pan.trim().toUpperCase(),
      ifscCode: form.ifscCode.trim().toUpperCase(),
      id: form.id,
    };

    const updated = saveRecord(
      STORAGE_KEY,
      record,
      "vendorName"
    );

    setVendors(updated);
    resetForm();
    setMessage("Vendor details saved successfully.");
  };

  const handleEdit = (item) => {
    setForm({
      ...initialForm,
      ...item,
      vendorTypes:
        item.vendorTypes?.length > 0
          ? item.vendorTypes
          : [emptyTypeRow(), emptyTypeRow(), emptyTypeRow()],
    });

    setEditing(true);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (vendorName) => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) {
      return;
    }

    const updated = deleteRecord(
      STORAGE_KEY,
      "vendorName",
      vendorName
    );

    setVendors(updated);
    setMessage("Vendor deleted successfully.");

    if (
      form.vendorName.trim().toLowerCase() ===
      vendorName.trim().toLowerCase()
    ) {
      resetForm();
    }
  };

  return (
    <div className="space-y-4 text-[13px]">

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
      >
        {/* VENDOR DETAILS */}

        <section>
          <h3 className="mb-3 border-b border-gray-100 pb-2 text-sm font-semibold text-gray-800">
            Vendor Details
          </h3>

          <div className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Vendor Code">
              <input
                className={inputClass}
                value={form.vendorCode}
                onChange={(e) =>
                  updateField("vendorCode", e.target.value)
                }
                placeholder="Enter Vendor Code"
              />
            </Field>

            <Field label="Vendor Name" required>
              <input
                className={inputClass}
                value={form.vendorName}
                onChange={(e) =>
                  updateField("vendorName", e.target.value)
                }
                placeholder="Enter Vendor Name"
              />
            </Field>

            <Field label="Contact No." required>
              <input
                className={inputClass}
                value={form.contactNo}
                onChange={(e) =>
                  updateField("contactNo", e.target.value)
                }
                placeholder="Enter Contact Number"
              />
            </Field>

            <Field label="Email Id (Operation)">
              <input
                type="email"
                className={inputClass}
                value={form.emailOperation}
                onChange={(e) =>
                  updateField("emailOperation", e.target.value)
                }
                placeholder="Operation Email"
              />
            </Field>

            <Field label="Email Id (Finance)">
              <input
                type="email"
                className={inputClass}
                value={form.emailFinance}
                onChange={(e) =>
                  updateField("emailFinance", e.target.value)
                }
                placeholder="Finance Email"
              />
            </Field>

            <Field label="Mobile No. (SMS)">
              <input
                className={inputClass}
                value={form.mobileSMS}
                onChange={(e) =>
                  updateField("mobileSMS", e.target.value)
                }
                placeholder="Enter Mobile Number"
              />
            </Field>

            <Field label="Fax">
              <input
                className={inputClass}
                value={form.fax}
                onChange={(e) =>
                  updateField("fax", e.target.value)
                }
                placeholder="Enter Fax"
              />
            </Field>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Address" required>
                <textarea
                  rows={3}
                  className="w-full resize-y rounded-md border border-gray-300 px-3 py-2 text-[13px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
                  value={form.address}
                  onChange={(e) =>
                    updateField("address", e.target.value)
                  }
                  placeholder="Enter Complete Address"
                />
              </Field>
            </div>
          </div>
        </section>

        {/* PAYMENT AND BANK DETAILS */}

        <section>
          <h3 className="mb-3 border-b border-gray-100 pb-2 text-sm font-semibold text-gray-800">
            Payment & Bank Details
          </h3>

          <div className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2 xl:grid-cols-3">

            <Field label="Payment Mode">
              <div className="flex h-9 flex-wrap items-center gap-4">
                {paymentOptions.map((option) => (
                  <label
                    key={option}
                    className="flex cursor-pointer items-center gap-1.5 text-[12px] text-gray-700"
                  >
                    <input
                      type="radio"
                      name="paymentMode"
                      value={option}
                      checked={form.paymentMode === option}
                      onChange={(e) =>
                        updateField("paymentMode", e.target.value)
                      }
                      className="accent-blue-600"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </Field>

            <Field label="PAN" required>
              <input
                className={inputClass}
                value={form.pan}
                onChange={(e) =>
                  updateField("pan", e.target.value.toUpperCase())
                }
                placeholder="Enter PAN Number"
                maxLength={10}
              />
            </Field>

            <Field label="TAN">
              <input
                className={inputClass}
                value={form.tan}
                onChange={(e) =>
                  updateField("tan", e.target.value.toUpperCase())
                }
                placeholder="Enter TAN"
              />
            </Field>

            <Field label="Service Tax Reg.">
              <input
                className={inputClass}
                value={form.serviceTaxReg}
                onChange={(e) =>
                  updateField("serviceTaxReg", e.target.value)
                }
                placeholder="Enter Service Tax Registration"
              />
            </Field>

            <Field label="Bank Name">
              <select
                className={inputClass}
                value={form.bankName}
                onChange={(e) =>
                  updateField("bankName", e.target.value)
                }
              >
                <option value="">Select Bank</option>
                {bankOptions.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Branch">
              <input
                className={inputClass}
                value={form.branch}
                onChange={(e) =>
                  updateField("branch", e.target.value)
                }
                placeholder="Enter Branch"
              />
            </Field>

            <Field label="IFSC Code">
              <input
                className={inputClass}
                value={form.ifscCode}
                onChange={(e) =>
                  updateField("ifscCode", e.target.value.toUpperCase())
                }
                placeholder="Enter IFSC Code"
              />
            </Field>

            <Field label="A/C Number">
              <input
                className={inputClass}
                value={form.accountNumber}
                onChange={(e) =>
                  updateField("accountNumber", e.target.value)
                }
                placeholder="Enter Account Number"
              />
            </Field>

            <Field label="Accounts Map Code">
              <input
                className={inputClass}
                value={form.accountsMapCode}
                onChange={(e) =>
                  updateField("accountsMapCode", e.target.value)
                }
                placeholder="Enter Accounts Map Code"
              />
            </Field>
          </div>
        </section>

        {/* VENDOR TYPE DETAILS */}

        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
            <h3 className="text-sm font-semibold text-gray-800">
              Vendor Type Details
            </h3>

            <button
              type="button"
              onClick={addTypeRow}
              className="flex h-8 items-center gap-1.5 rounded-md bg-blue-600 px-3 text-[12px] font-medium text-white hover:bg-blue-700"
            >
              <Plus size={14} />
              Add Row
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] border-collapse text-left text-[12px]">
              <thead>
                <tr className="bg-gray-50 text-gray-700">
                  <th className="border border-gray-200 px-3 py-2">
                    Vendor Type <span className="text-red-500">*</span>
                  </th>
                  <th className="border border-gray-200 px-3 py-2">
                    Service Type <span className="text-red-500">*</span>
                  </th>
                  <th className="border border-gray-200 px-3 py-2">
                    Applicable TDS <span className="text-red-500">*</span>
                  </th>
                  <th className="w-16 border border-gray-200 px-2 py-2 text-center">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {form.vendorTypes.map((row, index) => (
                  <tr key={index}>
                    <td className="border border-gray-200 p-2">
                      <select
                        className={inputClass}
                        value={row.vendorType}
                        onChange={(e) =>
                          updateTypeRow(
                            index,
                            "vendorType",
                            e.target.value
                          )
                        }
                      >
                        <option value="">---ALL---</option>
                        {vendorTypeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="border border-gray-200 p-2">
                      <select
                        className={inputClass}
                        value={row.serviceType}
                        onChange={(e) =>
                          updateTypeRow(
                            index,
                            "serviceType",
                            e.target.value
                          )
                        }
                      >
                        <option value="">---ALL---</option>
                        {serviceTypeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="border border-gray-200 p-2">
                      <select
                        className={inputClass}
                        value={row.applicableTDS}
                        onChange={(e) =>
                          updateTypeRow(
                            index,
                            "applicableTDS",
                            e.target.value
                          )
                        }
                      >
                        <option value="">---ALL---</option>
                        {tdsOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="border border-gray-200 p-2 text-center">
                      <button
                        type="button"
                        onClick={() => removeTypeRow(index)}
                        disabled={form.vendorTypes.length === 1}
                        title="Remove Row"
                        className="rounded p-1.5 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <X size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {message && (
          <div
            className={`rounded-md px-3 py-2 text-[12px] ${
              message.includes("successfully")
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {message}
          </div>
        )}

        {/* BUTTONS */}

        <div className="flex flex-wrap justify-end gap-2 border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-gray-300 px-4 text-[12px] font-medium text-gray-600 hover:bg-gray-50"
          >
            <RotateCcw size={14} />
            Reset
          </button>

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-5 text-[12px] font-medium text-white hover:bg-blue-700"
          >
            <Save size={14} />
            {editing ? "Update Vendor" : "Save Vendor"}
          </button>
        </div>
      </form>

      {/* SEARCH AND VENDOR LIST */}

      <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Vendor List
            </h3>
            <p className="mt-1 text-[11px] text-gray-400">
              Total Records: {vendors.length}
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              className={`${inputClass} pl-9`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Vendor by Name or Code"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-[12px]">
            <thead>
              <tr className="bg-gray-50 text-gray-600">
                <th className="border border-gray-200 px-3 py-2">
                  Vendor Code
                </th>
                <th className="border border-gray-200 px-3 py-2">
                  Vendor Name
                </th>
                <th className="border border-gray-200 px-3 py-2">
                  Contact No.
                </th>
                <th className="border border-gray-200 px-3 py-2">
                  PAN
                </th>
                <th className="border border-gray-200 px-3 py-2 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredVendors.length > 0 ? (
                filteredVendors.map((item) => (
                  <tr
                    key={item.id || item.vendorName}
                    className="hover:bg-gray-50"
                  >
                    <td className="border border-gray-200 px-3 py-2">
                      {item.vendorCode || "-"}
                    </td>
                    <td className="border border-gray-200 px-3 py-2 font-medium">
                      {item.vendorName}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      {item.contactNo}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      {item.pan}
                    </td>
                    <td className="border border-gray-200 px-3 py-2">
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                          className="rounded p-1.5 text-blue-600 hover:bg-blue-50"
                        >
                          <Edit2 size={14} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item.vendorName)}
                          title="Delete"
                          className="rounded p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="border border-gray-200 px-3 py-6 text-center text-gray-400"
                  >
                    No vendor records found.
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
