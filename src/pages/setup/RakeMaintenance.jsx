import { useState } from "react";
import { readStorage } from "./setupUtils";

const createEmptyExam = () => ({
  examId: "",
  examType: "",
  validityDays: "",
  validityKm: "",
});

export default function RakeMaintenance() {
  const [examForm, setExamForm] = useState(createEmptyExam());

  const [examRecords, setExamRecords] = useState(() =>
    readStorage("elograil_rake_maintenance", [])
  );

  const [examMessage, setExamMessage] = useState("");
  const [editingExamId, setEditingExamId] = useState(null);

  const updateExamField = (field, value) => {
    setExamForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetExamForm = () => {
    setExamForm(createEmptyExam());
    setEditingExamId(null);
    setExamMessage("");
  };

  const saveExam = () => {
    if (
      !examForm.examType.trim() ||
      !examForm.validityDays ||
      !examForm.validityKm
    ) {
      setExamMessage("Please fill all mandatory fields.");
      return;
    }

    let updatedRecords;

    if (editingExamId !== null) {
      updatedRecords = examRecords.map((item) =>
        item.examId === editingExamId
          ? { ...examForm, examId: editingExamId }
          : item
      );
    } else {
      const nextNumber =
        examRecords.reduce((max, item) => {
          const number = Number(
            String(item.examId).replace("EXAM", "")
          );
          return Math.max(max, number || 0);
        }, 0) + 1;

      const newRecord = {
        ...examForm,
        examId: `EXAM${String(nextNumber).padStart(3, "0")}`,
      };

      updatedRecords = [...examRecords, newRecord];
    }

    setExamRecords(updatedRecords);
    localStorage.setItem(
      "elograil_rake_maintenance",
      JSON.stringify(updatedRecords)
    );

    setExamMessage("Rake Maintenance saved successfully.");
    setExamForm(createEmptyExam());
    setEditingExamId(null);
  };

  const editExam = (record) => {
    setExamForm({
      ...record,
    });
    setEditingExamId(record.examId);
    setExamMessage("");
  };

  const deleteExam = (examId) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    const updatedRecords = examRecords.filter(
      (item) => item.examId !== examId
    );

    setExamRecords(updatedRecords);
    localStorage.setItem(
      "elograil_rake_maintenance",
      JSON.stringify(updatedRecords)
    );

    setExamMessage("Record deleted successfully.");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Rake Maintenance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage rake examination and validity details
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Exam ID
            </label>
            <input
              type="text"
              value={
                editingExamId ||
                `EXAM${String(
                  examRecords.reduce((max, item) => {
                    const num = Number(
                      String(item.examId).replace("EXAM", "")
                    );
                    return Math.max(max, num || 0);
                  }, 0) + 1
                ).padStart(3, "0")}`
              }
              disabled
              className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Exam Type <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={examForm.examType}
              onChange={(e) =>
                updateExamField("examType", e.target.value)
              }
              placeholder="Enter Exam Type"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Validity (in days) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              value={examForm.validityDays}
              onChange={(e) =>
                updateExamField("validityDays", e.target.value)
              }
              placeholder="Enter validity in days"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Validity (in KM) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              value={examForm.validityKm}
              onChange={(e) =>
                updateExamField("validityKm", e.target.value)
              }
              placeholder="Enter validity in KM"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
            />
          </div>
        </div>

        {examMessage && (
          <p className="mt-4 text-sm font-medium text-blue-600">
            {examMessage}
          </p>
        )}

        <div className="mt-5 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={resetExamForm}
            className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={saveExam}
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {editingExamId ? "Update" : "Save"}
          </button>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          * Mandatory field
        </p>
      </div>

      {/* EXISTING RECORDS */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="font-semibold text-slate-800">
            Existing Rake Maintenance Records
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Exam ID</th>
                <th className="px-4 py-3">Exam Type</th>
                <th className="px-4 py-3">Validity (Days)</th>
                <th className="px-4 py-3">Validity (KM)</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {examRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    No records found
                  </td>
                </tr>
              ) : (
                examRecords.map((record) => (
                  <tr key={record.examId}>
                    <td className="px-4 py-3 font-medium">
                      {record.examId}
                    </td>
                    <td className="px-4 py-3">
                      {record.examType}
                    </td>
                    <td className="px-4 py-3">
                      {record.validityDays}
                    </td>
                    <td className="px-4 py-3">
                      {record.validityKm}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => editExam(record)}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteExam(record.examId)}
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
