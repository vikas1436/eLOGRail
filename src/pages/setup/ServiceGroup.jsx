import { useState } from "react";
import { readStorage } from "./setupUtils";

const SERVICE_GROUP_OPTIONS = [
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

const createEmptyServiceGroup = () => ({
  serviceGroupName: "",
  services: [],
});

export default function ServiceGroup() {
  const [serviceGroupForm, setServiceGroupForm] = useState(
    createEmptyServiceGroup()
  );

  const [serviceGroupRecords, setServiceGroupRecords] = useState(() =>
    readStorage("elograil_service_groups", [])
  );

  const [editingServiceGroupId, setEditingServiceGroupId] = useState(null);
  const [serviceGroupMessage, setServiceGroupMessage] = useState("");

  const updateServiceGroupName = (value) => {
    setServiceGroupForm((prev) => ({
      ...prev,
      serviceGroupName: value,
    }));
  };

  const toggleGroupService = (service) => {
    setServiceGroupForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
  };

  const resetServiceGroupForm = () => {
    setServiceGroupForm(createEmptyServiceGroup());
    setEditingServiceGroupId(null);
    setServiceGroupMessage("");
  };

  const saveServiceGroup = () => {
    if (!serviceGroupForm.serviceGroupName.trim()) {
      setServiceGroupMessage("Please enter Service Group Name.");
      return;
    }

    if (serviceGroupForm.services.length === 0) {
      setServiceGroupMessage("Please select at least one Service.");
      return;
    }

    const duplicate = serviceGroupRecords.some(
      (item) =>
        item.serviceGroupName.toLowerCase() ===
          serviceGroupForm.serviceGroupName.trim().toLowerCase() &&
        item.id !== editingServiceGroupId
    );

    if (duplicate) {
      setServiceGroupMessage("Service Group Name already exists.");
      return;
    }

    let updatedRecords;

    if (editingServiceGroupId !== null) {
      updatedRecords = serviceGroupRecords.map((item) =>
        item.id === editingServiceGroupId
          ? { ...serviceGroupForm, id: editingServiceGroupId }
          : item
      );
    } else {
      const newRecord = {
        ...serviceGroupForm,
        id: `SG${Date.now()}`,
      };

      updatedRecords = [...serviceGroupRecords, newRecord];
    }

    setServiceGroupRecords(updatedRecords);

    localStorage.setItem(
      "elograil_service_groups",
      JSON.stringify(updatedRecords)
    );

    setServiceGroupMessage("Service Group saved successfully.");
    resetServiceGroupForm();
  };

  const editServiceGroup = (record) => {
    setServiceGroupForm({
      serviceGroupName: record.serviceGroupName,
      services: [...record.services],
    });

    setEditingServiceGroupId(record.id);
    setServiceGroupMessage("");
  };

  const deleteServiceGroup = (id) => {
    if (!window.confirm("Are you sure you want to delete this Service Group?")) {
      return;
    }

    const updatedRecords = serviceGroupRecords.filter(
      (item) => item.id !== id
    );

    setServiceGroupRecords(updatedRecords);

    localStorage.setItem(
      "elograil_service_groups",
      JSON.stringify(updatedRecords)
    );

    setServiceGroupMessage("Service Group deleted successfully.");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* FORM */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Service Group
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Create and manage service groups
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Service Group Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              value={serviceGroupForm.serviceGroupName}
              onChange={(e) => updateServiceGroupName(e.target.value)}
              placeholder="Enter Service Group Name"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Service <span className="text-red-500">*</span>
              <span className="ml-2 text-xs font-normal text-slate-500">
                ({serviceGroupForm.services.length} selected)
              </span>
            </label>

            <div className="grid max-h-80 grid-cols-1 gap-2 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2">
              {SERVICE_GROUP_OPTIONS.map((service) => (
                <label
                  key={service}
                  className={`flex cursor-pointer items-start gap-2 rounded-md border p-2 text-sm transition ${
                    serviceGroupForm.services.includes(service)
                      ? "border-blue-300 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={serviceGroupForm.services.includes(service)}
                    onChange={() => toggleGroupService(service)}
                    className="mt-0.5 accent-blue-600"
                  />

                  <span>{service}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {serviceGroupMessage && (
          <p className="mt-4 text-sm font-medium text-blue-600">
            {serviceGroupMessage}
          </p>
        )}

        <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={resetServiceGroupForm}
            className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={saveServiceGroup}
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {editingServiceGroupId ? "Update" : "Save"}
          </button>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          * Mandatory field
        </p>
      </div>

      {/* SAVED SERVICE GROUPS */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="font-semibold text-slate-800">
            Existing Service Groups
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Service Group Name</th>
                <th className="px-4 py-3">Services</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {serviceGroupRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan="3"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    No Service Groups found
                  </td>
                </tr>
              ) : (
                serviceGroupRecords.map((record) => (
                  <tr key={record.id}>
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {record.serviceGroupName}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex max-w-md flex-wrap gap-1">
                        {record.services.map((service) => (
                          <span
                            key={service}
                            className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => editServiceGroup(record)}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteServiceGroup(record.id)}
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
