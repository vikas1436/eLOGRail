
import { useState } from "react";
import { Save, RotateCcw, Plus, Trash2, Search } from "lucide-react";

import {
  readStorage,
  saveRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_customer_master";

const states = [
  ["01", "Jammu and Kashmir"],
  ["02", "Himachal Pradesh"],
  ["03", "Punjab"],
  ["04", "Chandigarh"],
  ["05", "Uttarakhand"],
  ["06", "Haryana"],
  ["07", "Delhi"],
  ["08", "Rajasthan"],
  ["09", "Uttar Pradesh"],
  ["097", "JAPAN"],
  ["10", "Bihar"],
  ["11", "Sikkim"],
  ["12", "Arunachal Pradesh"],
  ["13", "Nagaland"],
  ["14", "Manipur"],
  ["15", "Mizoram"],
  ["16", "Tripura"],
  ["17", "Meghalaya"],
  ["18", "Assam"],
  ["19", "West Bengal"],
  ["20", "Jharkhand"],
  ["21", "Orissa"],
  ["22", "Chhattisgarh"],
  ["23", "Madhya Pradesh"],
  ["24", "Gujarat"],
  ["25", "Daman and Diu"],
  ["26", "Dadra and Nagar Haveli"],
  ["27", "Maharashtra"],
  ["28", "Andhra Pradesh"],
  ["29", "Karnataka"],
  ["30", "Goa"],
  ["31", "Lakshadweep"],
  ["32", "Kerala"],
  ["33", "Tamil Nadu"],
  ["34", "Puducherry"],
  ["35", "Andaman and Nicobar Islands"],
  ["36", "TELANGANA"],
  ["37", "ANDHRA PRADESH NEW"],
  ["38", "LADAKH"],
];

const customerTypes = [
  "CHA",
  "Consignee",
  "Consignor",
  "Forwarder",
  "Liner Agent",
  "RAIL OPERATER",
  "Shipper",
  "Shipping Line",
];

const initialForm = {
  customerCode: "",
  customerName: "",
  address: "",
  emailCommercial: "",
  emailJKTI: "",
  contactNo: "",
  mobileSMS: "",
  openingBalance: "",

  paymentTerms: "Immediate",
  minimumPDABalance: "",
  creditPeriod: "",
  creditLimit: "",
  accountsMapCode: "",
  isBillingParty: "",
  discountCondition: "",
  discount: "",
  active: true,
  state: "",
  gstin: "",
};

const initialCustomerType = {
  customerType: "",
  serviceTaxNo: "",
  tanNo: "",
  panNo: "",
  billingAddress: "",
  city: "",
  pin: "",
  applicableTDS: "",
  state: "",
  gstin: "",
  tallyCustomerName: "",
};

const inputClass =
  "w-full h-9 rounded border border-gray-300 bg-white px-2 text-[13px] text-gray-800 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-1 block text-[13px] font-semibold text-gray-700";

function Field({ label, required = false, children }) {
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

function Section({ title, children }) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="border-b border-gray-200 bg-gray-100 px-3 py-2">
        <h3 className="text-sm font-bold text-gray-800">{title}</h3>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-3 p-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {children}
      </div>
    </div>
  );
}

function StateOptions() {
  return (
    <>
      <option value="">--Select State--</option>
      {states.map(([code, name]) => (
        <option key={code} value={`${code}-${name}`}>
          {code}-{name}
        </option>
      ))}
    </>
  );
}

export default function CustomerMaster() {
  const [form, setForm] = useState(initialForm);

  const [customerTypesList, setCustomerTypesList] = useState([
    { ...initialCustomerType },
  ]);

  const [message, setMessage] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("");

  const savedCustomers = readStorage(STORAGE_KEY, []);

  const filteredCustomers = savedCustomers.filter((customer) =>
    `${customer.customerCode} ${customer.customerName}`
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };

  const handleTypeChange = (index, field, value) => {
    setCustomerTypesList((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );

    setMessage("");
  };

  const addCustomerType = () => {
    setCustomerTypesList((prev) => [
      ...prev,
      { ...initialCustomerType },
    ]);
  };

  const removeCustomerType = (index) => {
    setCustomerTypesList((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const handleReset = () => {
    setForm({ ...initialForm });
    setCustomerTypesList([{ ...initialCustomerType }]);
    setSearchText("");
    setSelectedCustomer("");
    setMessage("");
  };

  const loadCustomer = (code) => {
    const customer = savedCustomers.find(
      (item) => item.customerCode === code
    );

    if (!customer) return;

    setForm({
      ...initialForm,
      ...customer,
    });

    setCustomerTypesList(
      customer.customerTypesList?.length
        ? customer.customerTypesList
        : [{ ...initialCustomerType }]
    );

    setSelectedCustomer(code);
    setMessage("Customer details loaded successfully.");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.customerCode.trim()) {
      setMessage("Please enter Customer Code.");
      return;
    }

    if (!form.customerName.trim()) {
      setMessage("Please enter Customer Name.");
      return;
    }

    if (!form.address.trim()) {
      setMessage("Please enter Address.");
      return;
    }

    if (!form.emailCommercial.trim()) {
      setMessage("Please enter Commercial Email Id.");
      return;
    }

    if (!form.contactNo.trim()) {
      setMessage("Please enter Contact No.");
      return;
    }

    if (!form.mobileSMS.trim()) {
      setMessage("Please enter Mobile No. (SMS).");
      return;
    }

    const invalidType = customerTypesList.some(
      (item) => !item.customerType || !item.panNo.trim()
    );

    if (invalidType) {
      setMessage("Please select Customer Type and enter PAN No. in every row.");
      return;
    }

    const existingCustomer = savedCustomers.find(
      (item) =>
        item.customerCode.trim().toLowerCase() ===
        form.customerCode.trim().toLowerCase()
    );

    const record = {
      ...form,
      customerCode: form.customerCode.trim(),
      customerName: form.customerName.trim(),
      customerTypesList,
      id: existingCustomer?.id,
    };

    saveRecord(STORAGE_KEY, record, "customerCode");

    setSelectedCustomer(record.customerCode);
    setMessage("Customer details saved successfully.");
  };

  return (
    <div className="w-full space-y-3 text-gray-700">

      {/* CUSTOMER SEARCH */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <div className="border-b border-gray-200 bg-gray-100 px-3 py-2">
          <h3 className="text-sm font-bold text-gray-800">
            Customer Details Pending List
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-2">

          <Field label="Search Customer by Name">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className={`${inputClass} pl-9`}
                placeholder="Search Customer by Name or Code"
              />
            </div>
          </Field>

          <Field label="Select Existing Customer">
            <select
              value={selectedCustomer}
              onChange={(e) => loadCustomer(e.target.value)}
              className={inputClass}
            >
              <option value="">--Select Customer--</option>

              {filteredCustomers.map((customer) => (
                <option
                  key={customer.customerCode}
                  value={customer.customerCode}
                >
                  {customer.customerCode} - {customer.customerName}
                </option>
              ))}
            </select>
          </Field>

        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-3">

        {/* CUSTOMER DETAILS */}
        <Section title="Customer Details">

          <Field label="Customer Code" required>
            <input
              name="customerCode"
              value={form.customerCode}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Customer Code"
              required
            />
          </Field>

          <Field label="Customer Name" required>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Customer Name"
              required
            />
          </Field>

          <Field label="Address" required>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Address"
              required
            />
          </Field>

          <Field label="Email Id (Commercial)" required>
            <input
              type="email"
              name="emailCommercial"
              value={form.emailCommercial}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Commercial Email"
              required
            />
          </Field>

          <Field label="Email Id JKTI">
            <input
              type="email"
              name="emailJKTI"
              value={form.emailJKTI}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter JKTI Email"
            />
          </Field>

          <Field label="Contact No." required>
            <input
              type="tel"
              name="contactNo"
              value={form.contactNo}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Contact No."
              required
            />
          </Field>

          <Field label="Mobile No. (SMS)" required>
            <input
              type="tel"
              name="mobileSMS"
              value={form.mobileSMS}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Mobile No."
              required
            />
          </Field>

          <Field label="Opening Balance for Current Fin. Year">
            <input
              type="number"
              name="openingBalance"
              value={form.openingBalance}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Opening Balance"
            />
          </Field>

        </Section>

        {/* PAYMENT AND BILLING DETAILS */}
        <Section title="Payment & Billing Details">

          <Field label="Payment Terms">
            <div className="flex h-9 flex-wrap items-center gap-4">
              {["Immediate", "Credit", "PDA"].map((term) => (
                <label
                  key={term}
                  className="flex cursor-pointer items-center gap-1.5 text-[13px]"
                >
                  <input
                    type="radio"
                    name="paymentTerms"
                    value={term}
                    checked={form.paymentTerms === term}
                    onChange={handleChange}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {term}
                </label>
              ))}
            </div>
          </Field>

          <Field label="Minimum PDA Balance (in Rs.)">
            <input
              type="number"
              name="minimumPDABalance"
              value={form.minimumPDABalance}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Minimum PDA Balance"
            />
          </Field>

          <Field label="Credit Period (in Days)">
            <input
              type="number"
              name="creditPeriod"
              value={form.creditPeriod}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Credit Period"
            />
          </Field>

          <Field label="Credit Limit (in Rs.)">
            <input
              type="number"
              name="creditLimit"
              value={form.creditLimit}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Credit Limit"
            />
          </Field>

          <Field label="Accounts Map Code">
            <input
              name="accountsMapCode"
              value={form.accountsMapCode}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Accounts Map Code"
            />
          </Field>

          <Field label="Is Billing Party" required>
            <select
              name="isBillingParty"
              value={form.isBillingParty}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">--Select--</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </Field>

          <Field label="Discount Condition">
            <select
              name="discountCondition"
              value={form.discountCondition}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">----Select----</option>
              <option value="Percentage Discount on Rail Freight">
                Percentage Discount on Rail Freight
              </option>
              <option value="Flat Discount">Flat Discount</option>
            </select>
          </Field>

          <Field label="Discount">
            <input
              type="number"
              name="discount"
              value={form.discount}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter Discount"
            />
          </Field>

          <Field label="State">
            <select
              name="state"
              value={form.state}
              onChange={handleChange}
              className={inputClass}
            >
              <StateOptions />
            </select>
          </Field>

          <Field label="GSTIN">
            <input
              name="gstin"
              value={form.gstin}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter GSTIN"
            />
          </Field>

          <div className="flex items-center pt-5">
            <label className="flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-gray-700">
              <input
                type="checkbox"
                name="active"
                checked={form.active}
                onChange={handleChange}
                className="h-4 w-4 accent-blue-600"
              />
              Active
            </label>
          </div>

        </Section>

        {/* CUSTOMER TYPE DETAILS */}
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-gray-100 px-3 py-2">
            <h3 className="text-sm font-bold text-gray-800">
              Customer Type Details
            </h3>

            <button
              type="button"
              onClick={addCustomerType}
              className="flex h-8 items-center gap-2 rounded bg-blue-600 px-3 text-[13px] font-semibold text-white hover:bg-blue-700"
            >
              <Plus size={16} />
              Add Row
            </button>
          </div>

          <div className="overflow-x-auto p-3">

            <table className="w-full min-w-[1500px] border-collapse text-left text-[13px]">

              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="border border-gray-200 px-2 py-2">Customer Type *</th>
                  <th className="border border-gray-200 px-2 py-2">Service Tax No.</th>
                  <th className="border border-gray-200 px-2 py-2">TAN No.</th>
                  <th className="border border-gray-200 px-2 py-2">PAN No. *</th>
                  <th className="border border-gray-200 px-2 py-2">Billing Address</th>
                  <th className="border border-gray-200 px-2 py-2">City</th>
                  <th className="border border-gray-200 px-2 py-2">Pin</th>
                  <th className="border border-gray-200 px-2 py-2">Applicable TDS %</th>
                  <th className="border border-gray-200 px-2 py-2">State</th>
                  <th className="border border-gray-200 px-2 py-2">GSTIN</th>
                  <th className="border border-gray-200 px-2 py-2">Tally Customer Name</th>
                  <th className="border border-gray-200 px-2 py-2 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {customerTypesList.map((item, index) => (
                  <tr key={index}>

                    <td className="border border-gray-200 p-1">
                      <select
                        value={item.customerType}
                        onChange={(e) =>
                          handleTypeChange(index, "customerType", e.target.value)
                        }
                        className={inputClass}
                        required
                      >
                        <option value="">----Select----</option>
                        {customerTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </td>

                    {[
                      ["serviceTaxNo", "Service Tax No."],
                      ["tanNo", "TAN No."],
                      ["panNo", "PAN No."],
                      ["billingAddress", "Billing Address"],
                      ["city", "City"],
                      ["pin", "Pin"],
                      ["applicableTDS", "Applicable TDS %"],
                    ].map(([field, placeholder]) => (
                      <td key={field} className="border border-gray-200 p-1">
                        <input
                          type={field === "applicableTDS" ? "number" : "text"}
                          value={item[field]}
                          onChange={(e) =>
                            handleTypeChange(index, field, e.target.value)
                          }
                          className={inputClass}
                          placeholder={placeholder}
                          required={field === "panNo"}
                        />
                      </td>
                    ))}

                    <td className="border border-gray-200 p-1">
                      <select
                        value={item.state}
                        onChange={(e) =>
                          handleTypeChange(index, "state", e.target.value)
                        }
                        className={inputClass}
                      >
                        <StateOptions />
                      </select>
                    </td>

                    <td className="border border-gray-200 p-1">
                      <input
                        value={item.gstin}
                        onChange={(e) =>
                          handleTypeChange(index, "gstin", e.target.value)
                        }
                        className={inputClass}
                        placeholder="GSTIN"
                      />
                    </td>

                    <td className="border border-gray-200 p-1">
                      <input
                        value={item.tallyCustomerName}
                        onChange={(e) =>
                          handleTypeChange(index, "tallyCustomerName", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Tally Customer Name"
                      />
                    </td>

                    <td className="border border-gray-200 p-1 text-center">
                      <button
                        type="button"
                        onClick={() => removeCustomerType(index)}
                        disabled={customerTypesList.length === 1}
                        className="rounded p-2 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                        title="Remove Row"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-wrap items-center gap-2">

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded bg-blue-600 px-4 text-[13px] font-semibold text-white hover:bg-blue-700"
          >
            <Save size={16} />
            Save
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex h-9 items-center gap-2 rounded border border-gray-300 bg-white px-4 text-[13px] font-semibold text-gray-700 hover:bg-gray-100"
          >
            <RotateCcw size={16} />
            Reset
          </button>

        </div>

        {message && (
          <p className="text-[13px] font-medium text-blue-600">
            {message}
          </p>
        )}

        <p className="text-[12px] text-gray-500">
          <span className="text-red-500">*</span> Mandatory fields
        </p>

      </form>
    </div>
  );
}
