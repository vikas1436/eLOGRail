import { useState } from "react";
import { readStorage } from "./setupUtils";

const SERVICE_MODE_NAMES = [
  "CFS",
  "CHASSIS TO CHASSIS",
  "CHASSIS TO DOOR",
  "CHASSIS TO TERMINAL",
  "DOOR TO CHASSIS",
  "DOOR TO DOOR",
  "DOOR TO TERMINAL",
  "FACTORY",
  "FACTORY TO PORT",
  "FREIGHT",
  "HUB AND SPOKE",
  "PORT TO DOOR",
  "PORT TO TERMINAL",
  "RECO",
  "TERMINAL",
  "TERMINAL TO CHASSIS",
  "TERMINAL TO DOOR",
  "TERMINAL TO PORT",
  "TERMINAL TO TERMINAL",
];

const createEmptyServiceMode = () => ({
  serviceModeId: "",
  serviceMode: "",
  documentTypeMode: "",
});

export default function ServiceMode() {
  const [serviceModeForm, setServiceModeForm] = useState(
    createEmptyServiceMode()
  );

  const [serviceModeRecords, setServiceModeRecords] = useState(() =>
    readStorage("elograil_service_modes", [])
  );

  const [editingServiceModeId, setEditingServiceModeId] = useState(null);
  const [serviceModeMessage, setServiceModeMessage] = useState("");

  const updateServiceModeField = (field, value) => {
    setServiceModeForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetServiceModeForm = () => {
    setServiceModeForm(createEmptyServiceMode());
    setEditingServiceModeId(null);
    setServiceModeMessage("");
  };

  const saveServiceMode = () => {
    if (!serviceModeForm.serviceMode.trim()) {
      setServiceModeMessage("Please select Service Mode.");
      return;
    }

    const duplicate = serviceModeRecords.some(
      (item) =>
        item.serviceMode.toLowerCase() ===
          serviceModeForm.serviceMode.toLowerCase() &&
        item.serviceModeId !== editingServiceModeId
    );

    if (duplicate) {
      setServiceModeMessage("This Service Mode already exists.");
      return;
    }

    let updatedRecords;

    if (editingServiceModeId !== null) {
      updatedRecords = serviceModeRecords.map((item) =>
        item.serviceModeId === editingServiceModeId
          ? { ...serviceModeForm, serviceModeId: editingServiceModeId }
          : item
      );
    } else {
      const nextNumber =
        serviceModeRecords.reduce((max, item) => {
          const number = Number(
            String(item.serviceModeId).replace("SM", "")
          );
          return Math.max(max, number || 0);
        }, 0) + 1;

      const newRecord = {
        ...serviceModeForm,
        serviceModeId: `SM${String(nextNumber).padStart(3, "0")}`,
      };

      updatedRecords = [...serviceModeRecords, newRecord];
    }

    setServiceModeRecords(updatedRecords);
    localStorage.setItem(
      "elograil_service_modes",
      JSON.stringify(updatedRecords)
    );

    setServiceModeMessage("Service Mode saved successfully.");
    resetServiceModeForm();
  };

  const editServiceMode = (record) => {
    setServiceModeForm({ ...record });
    setEditingServiceModeId(record.serviceModeId);
    setServiceModeMessage("");
  };

  const deleteServiceMode = (serviceModeId) => {
    if (!window.confirm("Are you sure you want to delete this Service Mode?")) {
      return;
    }

    const updatedRecords = serviceModeRecords.filter(
      (item) => item.serviceModeId !== serviceModeId
    );

    setServiceModeRecords(updatedRecords);
    localStorage.setItem(
      "elograil_service_modes",
      JSON.stringify(updatedRecords)
    );

    setServiceModeMessage("Service Mode deleted successfully.");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Service Mode
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Create and manage service mode details
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Service Mode ID
            </label>
            <input
              type="text"
              disabled
              value={
                editingServiceModeId ||
                `SM${String(
                  serviceModeRecords.reduce((max, item) => {
                    const num = Number(
                      String(item.serviceModeId).replace("SM", "")
                    );
                    return Math.max(max, num || 0);
                  }, 0) + 1
                ).padStart(3, "0")}`
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Service Mode <span className="text-red-500">*</span>
            </label>
            <select
              value={serviceModeForm.serviceMode}
              onChange={(e) =>
                updateServiceModeField("serviceMode", e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="">----Select----</option>
              {SERVICE_MODE_NAMES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Document Type Mode
            </label>
            <select
              value={serviceModeForm.documentTypeMode}
              onChange={(e) =>
                updateServiceModeField("documentTypeMode", e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="">----Select----</option>
              <option value="DOMESTIC">DOMESTIC</option>
              <option value="EXPORT">EXPORT</option>
              <option value="IMPORT">IMPORT</option>
            </select>
          </div>
        </div>

        {serviceModeMessage && (
          <p className="mt-4 text-sm font-medium text-blue-600">
            {serviceModeMessage}
          </p>
        )}

        <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={resetServiceModeForm}
            className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={saveServiceMode}
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {editingServiceModeId ? "Update" : "Save"}
          </button>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          * Mandatory field
        </p>
      </div>

      {/* AVAILABLE SERVICE MODES */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-slate-800">
          Available Service Modes
        </h3>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SERVICE_MODE_NAMES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() =>
                updateServiceModeField("serviceMode", mode)
              }
              className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                serviceModeForm.serviceMode === mode
                  ? "border-blue-300 bg-blue-50 font-medium text-blue-700"
                  : "border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* SAVED SERVICE MODE RECORDS */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="font-semibold text-slate-800">
            Saved Service Modes
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Service Mode ID</th>
                <th className="px-4 py-3">Service Mode</th>
                <th className="px-4 py-3">Document Type Mode</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {serviceModeRecords.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-4 py-8 text-center text-slate-400">
                    No records found
                  </td>
                </tr>
              ) : (
                serviceModeRecords.map((record) => (
                  <tr key={record.serviceModeId}>
                    <td className="px-4 py-3 font-medium">
                      {record.serviceModeId}
                    </td>
                    <td className="px-4 py-3">
                      {record.serviceMode}
                    </td>
                    <td className="px-4 py-3">
                      {record.documentTypeMode || "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => editServiceMode(record)}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteServiceMode(record.serviceModeId)}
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
