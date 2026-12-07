import { useState } from "react";
import { readStorage } from "./setupUtils";

const CUSTOMER_SERVICE_NAMES = [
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

const createEmptyCustomerService = () => ({
  serviceCode: "EM-1",
  serviceName: "ACCESS CHARGES - EMPTY",
  taxGroup: "Service_Tax_Custom Clearance",
  applicableTax: "100",
  accountsMapCode: "10003",
  uom: "CONTAINER",
  interstateServiceName: "",
  intrastateServiceName: "",
});

export default function CustomerServices() {
  const [customerServiceForm, setCustomerServiceForm] = useState(
    createEmptyCustomerService()
  );

  const [customerServices, setCustomerServices] = useState(() =>
    readStorage("elograil_customer_services", [])
  );

  const [editingCustomerService, setEditingCustomerService] = useState(null);
  const [customerServiceMessage, setCustomerServiceMessage] = useState("");

  const updateCustomerServiceField = (field, value) => {
    setCustomerServiceForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetCustomerServiceForm = () => {
    setCustomerServiceForm(createEmptyCustomerService());
    setEditingCustomerService(null);
    setCustomerServiceMessage("");
  };

  const saveCustomerService = () => {
    const {
      serviceCode,
      serviceName,
      taxGroup,
      applicableTax,
      accountsMapCode,
      uom,
    } = customerServiceForm;

    if (
      !serviceCode.trim() ||
      !serviceName ||
      !taxGroup.trim() ||
      !applicableTax.trim() ||
      !accountsMapCode.trim() ||
      !uom.trim()
    ) {
      setCustomerServiceMessage("Please fill all mandatory fields.");
      return;
    }

    const duplicate = customerServices.some(
      (item) =>
        item.serviceCode.toLowerCase() === serviceCode.trim().toLowerCase() &&
        item.id !== editingCustomerService
    );

    if (duplicate) {
      setCustomerServiceMessage("This Service Code already exists.");
      return;
    }

    let updatedServices;

    if (editingCustomerService) {
      updatedServices = customerServices.map((item) =>
        item.id === editingCustomerService
          ? { ...item, ...customerServiceForm }
          : item
      );
    } else {
      updatedServices = [
        ...customerServices,
        {
          id: `CS${Date.now()}`,
          ...customerServiceForm,
        },
      ];
    }

    setCustomerServices(updatedServices);

    localStorage.setItem(
      "elograil_customer_services",
      JSON.stringify(updatedServices)
    );

    resetCustomerServiceForm();
    setCustomerServiceMessage("Customer Service saved successfully.");
  };

  const editCustomerService = (service) => {
    setCustomerServiceForm({
      serviceCode: service.serviceCode || "",
      serviceName: service.serviceName || "",
      taxGroup: service.taxGroup || "",
      applicableTax: service.applicableTax || "",
      accountsMapCode: service.accountsMapCode || "",
      uom: service.uom || "",
      interstateServiceName: service.interstateServiceName || "",
      intrastateServiceName: service.intrastateServiceName || "",
    });

    setEditingCustomerService(service.id);
    setCustomerServiceMessage("");
  };

  const deleteCustomerService = (id) => {
    if (!window.confirm("Are you sure you want to delete this Customer Service?")) {
      return;
    }

    const updatedServices = customerServices.filter(
      (item) => item.id !== id
    );

    setCustomerServices(updatedServices);

    localStorage.setItem(
      "elograil_customer_services",
      JSON.stringify(updatedServices)
    );

    if (editingCustomerService === id) {
      resetCustomerServiceForm();
    }
  };

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Customer Services
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Create and manage customer service details
        </p>
      </div>

      {/* FORM */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-5 border-b border-slate-100 pb-3 font-semibold text-slate-800">
          Service Information
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* SERVICE CODE */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Service Code <span className="text-red-500">*</span>
            </label>
            <input
              value={customerServiceForm.serviceCode}
              onChange={(e) =>
                updateCustomerServiceField("serviceCode", e.target.value)
              }
              placeholder="Enter Service Code"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          {/* SERVICE NAME */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Service Name <span className="text-red-500">*</span>
            </label>
            <select
              value={customerServiceForm.serviceName}
              onChange={(e) =>
                updateCustomerServiceField("serviceName", e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
            >
              <option value="">---- Select Service ----</option>
              {CUSTOMER_SERVICE_NAMES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          {/* TAX GROUP */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Tax Group <span className="text-red-500">*</span>
            </label>
            <input
              value={customerServiceForm.taxGroup}
              onChange={(e) =>
                updateCustomerServiceField("taxGroup", e.target.value)
              }
              placeholder="Enter Tax Group"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          {/* APPLICABLE TAX */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Applicable % on Tax <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={customerServiceForm.applicableTax}
              onChange={(e) =>
                updateCustomerServiceField("applicableTax", e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          {/* ACCOUNTS MAP CODE */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Accounts Map Code <span className="text-red-500">*</span>
            </label>
            <input
              value={customerServiceForm.accountsMapCode}
              onChange={(e) =>
                updateCustomerServiceField("accountsMapCode", e.target.value)
              }
              placeholder="Enter Accounts Map Code"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          {/* UOM */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              UOM <span className="text-red-500">*</span>
            </label>
            <input
              value={customerServiceForm.uom}
              onChange={(e) =>
                updateCustomerServiceField("uom", e.target.value)
              }
              placeholder="Enter UOM"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          {/* INTERSTATE SERVICE NAME */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Interstate Service Name
            </label>
            <input
              value={customerServiceForm.interstateServiceName}
              onChange={(e) =>
                updateCustomerServiceField(
                  "interstateServiceName",
                  e.target.value
                )
              }
              placeholder="Enter Interstate Service Name"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          {/* INTRASTATE SERVICE NAME */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Intrastate Service Name
            </label>
            <input
              value={customerServiceForm.intrastateServiceName}
              onChange={(e) =>
                updateCustomerServiceField(
                  "intrastateServiceName",
                  e.target.value
                )
              }
              placeholder="Enter Intrastate Service Name"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        {/* MESSAGE */}
        {customerServiceMessage && (
          <p className="mt-4 text-sm font-medium text-blue-600">
            {customerServiceMessage}
          </p>
        )}

        {/* BUTTONS */}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={saveCustomerService}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {editingCustomerService ? "Update Service" : "Save Service"}
          </button>

          <button
            type="button"
            onClick={resetCustomerServiceForm}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>
        </div>
      </div>

      {/* EXISTING SERVICES */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="font-semibold text-slate-800">
            Existing Customer Services
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">Service Code</th>
                <th className="px-4 py-3">Service Name</th>
                <th className="px-4 py-3">Tax Group</th>
                <th className="px-4 py-3">Applicable %</th>
                <th className="px-4 py-3">Accounts Map Code</th>
                <th className="px-4 py-3">UOM</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {customerServices.length > 0 ? (
                customerServices.map((service) => (
                  <tr key={service.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">
                      {service.serviceCode}
                    </td>
                    <td className="px-4 py-3">{service.serviceName}</td>
                    <td className="px-4 py-3">{service.taxGroup}</td>
                    <td className="px-4 py-3">{service.applicableTax}%</td>
                    <td className="px-4 py-3">{service.accountsMapCode}</td>
                    <td className="px-4 py-3">{service.uom}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => editCustomerService(service)}
                          className="rounded-md bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCustomerService(service.id)}
                          className="rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    No Customer Services Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
