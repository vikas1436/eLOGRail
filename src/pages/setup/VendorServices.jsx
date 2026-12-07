import { useState } from "react";
import { readStorage } from "./setupUtils";

const VENDOR_SERVICE_NAMES = [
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

const createEmptyVendorService = () => ({
  serviceCode: "",
  serviceName: "",
  taxGroup: "IGST-THC",
  accountsMapCode: "",
  uom: "CONTAINER",
});

export default function VendorServices() {
  const [vendorServiceForm, setVendorServiceForm] = useState({
    serviceCode: "GRO",
    serviceName: "CTO GROUND RENT 18%",
    taxGroup: "IGST-THC",
    accountsMapCode: "100",
    uom: "CONTAINER",
  });

  const [vendorServices, setVendorServices] = useState(() =>
    readStorage("elograil_vendor_services", [])
  );

  const [editingVendorService, setEditingVendorService] = useState(null);
  const [vendorServiceMessage, setVendorServiceMessage] = useState("");

  const updateVendorServiceField = (field, value) => {
    setVendorServiceForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetVendorServiceForm = () => {
    setVendorServiceForm(createEmptyVendorService());
    setEditingVendorService(null);
    setVendorServiceMessage("");
  };

  const saveVendorService = () => {
    const { serviceCode, serviceName, taxGroup } = vendorServiceForm;

    if (
      !serviceCode.trim() ||
      !serviceName.trim() ||
      !taxGroup.trim()
    ) {
      setVendorServiceMessage("Please fill all mandatory fields.");
      return;
    }

    const updatedServices = editingVendorService
      ? vendorServices.map((item) =>
          item.serviceCode === editingVendorService
            ? { ...vendorServiceForm }
            : item
        )
      : [...vendorServices, { ...vendorServiceForm }];

    setVendorServices(updatedServices);

    localStorage.setItem(
      "elograil_vendor_services",
      JSON.stringify(updatedServices)
    );

    setVendorServiceMessage("Vendor Service saved successfully.");
    resetVendorServiceForm();
  };

  const editVendorService = (record) => {
    setVendorServiceForm({ ...record });
    setEditingVendorService(record.serviceCode);
    setVendorServiceMessage("");
  };

  const deleteVendorService = (serviceCode) => {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    const updatedServices = vendorServices.filter(
      (item) => item.serviceCode !== serviceCode
    );

    setVendorServices(updatedServices);

    localStorage.setItem(
      "elograil_vendor_services",
      JSON.stringify(updatedServices)
    );

    setVendorServiceMessage("Vendor Service deleted successfully.");
  };

  const selectVendorServiceName = (name) => {
    setVendorServiceForm((prev) => ({
      ...prev,
      serviceName: name,
    }));
    setVendorServiceMessage("");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Vendor Services
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Create and manage vendor service details
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Service Code <span className="text-red-500">*</span>
            </label>
            <input
              value={vendorServiceForm.serviceCode}
              onChange={(e) =>
                updateVendorServiceField("serviceCode", e.target.value)
              }
              placeholder="Enter Service Code"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Service Name <span className="text-red-500">*</span>
            </label>
            <select
              value={vendorServiceForm.serviceName}
              onChange={(e) =>
                updateVendorServiceField("serviceName", e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">Select Service Name</option>
              {VENDOR_SERVICE_NAMES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Tax Group <span className="text-red-500">*</span>
            </label>
            <input
              value={vendorServiceForm.taxGroup}
              onChange={(e) =>
                updateVendorServiceField("taxGroup", e.target.value)
              }
              placeholder="Enter Tax Group"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Accounts Map Code
            </label>
            <input
              value={vendorServiceForm.accountsMapCode}
              onChange={(e) =>
                updateVendorServiceField("accountsMapCode", e.target.value)
              }
              placeholder="Enter Accounts Map Code"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              UOM
            </label>
            <select
              value={vendorServiceForm.uom}
              onChange={(e) =>
                updateVendorServiceField("uom", e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="CONTAINER">CONTAINER</option>
            </select>
          </div>
        </div>

        {vendorServiceMessage && (
          <p className="mt-4 text-sm font-medium text-blue-600">
            {vendorServiceMessage}
          </p>
        )}

        <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={resetVendorServiceForm}
            className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={saveVendorService}
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {editingVendorService ? "Update" : "Save"}
          </button>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          * Mandatory field
        </p>
      </div>

      {/* VENDOR SERVICE LIST */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-slate-800">
          Available Vendor Services
        </h3>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {VENDOR_SERVICE_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => selectVendorServiceName(name)}
              className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                vendorServiceForm.serviceName === name
                  ? "border-blue-300 bg-blue-50 font-medium text-blue-700"
                  : "border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* SAVED VENDOR SERVICES */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="font-semibold text-slate-800">
            Saved Vendor Services
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Service Code</th>
                <th className="px-4 py-3">Service Name</th>
                <th className="px-4 py-3">Tax Group</th>
                <th className="px-4 py-3">Accounts Map Code</th>
                <th className="px-4 py-3">UOM</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {vendorServices.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-4 py-8 text-center text-slate-400">
                    No saved services found
                  </td>
                </tr>
              ) : (
                vendorServices.map((record) => (
                  <tr key={record.serviceCode}>
                    <td className="px-4 py-3">{record.serviceCode}</td>
                    <td className="px-4 py-3">{record.serviceName}</td>
                    <td className="px-4 py-3">{record.taxGroup}</td>
                    <td className="px-4 py-3">{record.accountsMapCode}</td>
                    <td className="px-4 py-3">{record.uom}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => editVendorService(record)}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteVendorService(record.serviceCode)}
                          className="font-medium text-red-600 hover:underline"
                        >
                          Delete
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
    </div>
  );
}
