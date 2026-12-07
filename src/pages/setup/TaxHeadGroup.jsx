import { useState } from "react";
import { Save, Plus, Trash2, FolderTree, Edit } from "lucide-react";
import { getDefaultTaxHeads, readStorage } from "./setupUtils";

const createEmptyTaxGroup = () => ({
  taxGroupCode: "",
  validFrom: "",
  validTo: "",
  rows: Array.from({ length: 12 }, () => ({
    taxHead: "",
    percentage: "",
  })),
});

export default function TaxHeadGroup() {
  const [taxHeads] = useState(() =>
    readStorage("elograil_tax_heads", getDefaultTaxHeads())
  );

  const [taxGroups, setTaxGroups] = useState(() =>
    readStorage("elograil_tax_groups", [])
  );

  const [groupForm, setGroupForm] = useState(createEmptyTaxGroup);
  const [editingGroup, setEditingGroup] = useState(null);
  const [groupMessage, setGroupMessage] = useState("");

  const saveTaxGroups = (updated) => {
    setTaxGroups(updated);
    localStorage.setItem("elograil_tax_groups", JSON.stringify(updated));
  };

  const updateGroupField = (e) => {
    const { name, value } = e.target;
    setGroupForm((prev) => ({ ...prev, [name]: value }));
    setGroupMessage("");
  };

  const updateGroupRow = (index, field, value) => {
    setGroupForm((prev) => ({
      ...prev,
      rows: prev.rows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      ),
    }));
  };

  const addGroupRow = () => {
    setGroupForm((prev) => ({
      ...prev,
      rows: [...prev.rows, { taxHead: "", percentage: "" }],
    }));
  };

  const removeGroupRow = (index) => {
    setGroupForm((prev) => ({
      ...prev,
      rows: prev.rows.filter((_, i) => i !== index),
    }));
  };

  const clearGroup = () => {
    setGroupForm(createEmptyTaxGroup());
    setEditingGroup(null);
    setGroupMessage("");
  };

  const editGroup = (group) => {
    setGroupForm({
      taxGroupCode: group.taxGroupCode,
      validFrom: group.validFrom,
      validTo: group.validTo,
      rows: group.rows?.length
        ? group.rows
        : [{ taxHead: "", percentage: "" }],
    });
    setEditingGroup(group.id);
    setGroupMessage("");
  };

  const saveGroup = (e) => {
    e.preventDefault();

    if (
      !groupForm.taxGroupCode.trim() ||
      !groupForm.validFrom ||
      !groupForm.validTo
    ) {
      setGroupMessage("Please fill all mandatory fields.");
      return;
    }

    if (groupForm.validTo < groupForm.validFrom) {
      setGroupMessage("Valid To must be after Valid From.");
      return;
    }

    const filledRows = groupForm.rows.filter(
      (row) => row.taxHead || row.percentage !== ""
    );

    const invalidRow = filledRows.some(
      (row) =>
        !row.taxHead ||
        row.percentage === "" ||
        Number(row.percentage) < 0 ||
        Number(row.percentage) > 100
    );

    if (invalidRow) {
      setGroupMessage(
        "Please select Tax Head and enter percentage between 0 and 100."
      );
      return;
    }

    const duplicate = taxGroups.some(
      (group) =>
        group.taxGroupCode.toLowerCase() ===
          groupForm.taxGroupCode.trim().toLowerCase() &&
        group.id !== editingGroup
    );

    if (duplicate) {
      setGroupMessage("This Tax Group Code already exists.");
      return;
    }

    const record = {
      ...groupForm,
      taxGroupCode: groupForm.taxGroupCode.trim(),
      rows: filledRows,
      id: editingGroup || Date.now(),
    };

    const updated = editingGroup
      ? taxGroups.map((group) =>
          group.id === editingGroup ? record : group
        )
      : [...taxGroups, record];

    saveTaxGroups(updated);
    clearGroup();
    setGroupMessage("Tax Group saved successfully.");
  };

  const deleteGroup = (id) => {
    if (!window.confirm("Delete this Tax Group?")) return;
    saveTaxGroups(taxGroups.filter((group) => group.id !== id));
  };

  return (
    <div className="w-full space-y-4 pb-6">
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-50 py-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Tax Head Group</h2>
          <p className="mt-1 text-xs text-slate-500">Create and manage tax groups with applicable percentages</p>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 2xl:grid-cols-[minmax(0,1fr)_320px]">
        <form className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" onSubmit={saveGroup}>
          <h3>{editingGroup ? "Update Tax Group" : "Tax Group Information"}</h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <div className="flex min-w-0 flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">Tax Group Code <span className="text-red-500">*</span></label>
              <input
                name="taxGroupCode"
                value={groupForm.taxGroupCode}
                onChange={updateGroupField}
                placeholder="Enter Tax Group Code"
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                required
              />
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">Valid From <span className="text-red-500">*</span></label>
              <input
                type="date"
                name="validFrom"
                value={groupForm.validFrom}
                onChange={updateGroupField}
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
                required
              />
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">Valid To <span className="text-red-500">*</span></label>
              <input
                type="date"
                name="validTo"
                value={groupForm.validTo}
                min={groupForm.validFrom || undefined}
                onChange={updateGroupField}
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
                required
              />
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 [&>h3]:text-sm [&>h3]:font-semibold [&>h3]:text-slate-800">
              <h3>Tax Head Details</h3>
              <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-100" onClick={addGroupRow}>
                <Plus size={15} /> Add Row
              </button>
            </div>

            <div className="w-full overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs [&_th]:sticky [&_th]:top-0 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-3 [&_th]:font-semibold [&_th]:text-slate-600 [&_td]:border-t [&_td]:border-slate-100 [&_td]:px-3 [&_td]:py-2 [&_input]:h-9 [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-slate-200 [&_input]:px-2 [&_input]:outline-none [&_input:focus]:border-blue-400 [&_select]:h-9 [&_select]:w-full [&_select]:rounded-md [&_select]:border [&_select]:border-slate-200 [&_select]:bg-white [&_select]:px-2 [&_select]:outline-none [&_select:focus]:border-blue-400">
                <thead>
                  <tr>
                    <th className="text-left">Tax Head</th>
                    <th className="text-left">Tax Percentage (%)</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {groupForm.rows.map((row, index) => (
                    <tr key={index}>
                      <td>
                        <select
                          value={row.taxHead}
                          onChange={(e) =>
                            updateGroupRow(index, "taxHead", e.target.value)
                          }
                        >
                          <option value="">Select Tax Head</option>
                          {taxHeads.map((head) => (
                            <option key={head.id} value={head.taxHeadName}>
                              {head.taxHeadName}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          value={row.percentage}
                          placeholder="0.00"
                          onChange={(e) =>
                            updateGroupRow(index, "percentage", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600"
                          onClick={() => removeGroupRow(index)}
                          title="Remove row"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
            <button type="button" className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100" onClick={clearGroup}>
              Clear
            </button>
            <button type="submit" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700">
              <Save size={15} /> {editingGroup ? "Update Tax Group" : "Save Tax Group"}
            </button>
          </div>

          {groupMessage && <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">{groupMessage}</p>}
          <p className="text-xs text-slate-400">* Mandatory fields</p>
        </form>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm 2xl:sticky 2xl:top-20">
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3 text-blue-700 [&>h3]:flex-1 [&>h3]:text-sm [&>h3]:font-semibold [&>h3]:text-slate-800 [&>span]:rounded-full [&>span]:bg-blue-100 [&>span]:px-2.5 [&>span]:py-1 [&>span]:text-xs [&>span]:font-semibold [&>span]:text-blue-700">
            <FolderTree size={19} />
            <h3>Saved Tax Groups</h3>
            <span>{taxGroups.length}</span>
          </div>

          <div className="max-h-[520px] space-y-1 overflow-y-auto p-3">
            {taxGroups.map((group) => (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-3 text-sm hover:border-blue-100 hover:bg-blue-50/50 [&_strong]:block [&_strong]:font-semibold [&_strong]:text-slate-700 [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_small]:text-slate-400 [&>div:last-child]:flex [&>div:last-child]:gap-1 [&_button]:flex [&_button]:h-8 [&_button]:w-8 [&_button]:items-center [&_button]:justify-center [&_button]:rounded-md [&_button]:text-slate-400 [&_button:hover]:bg-blue-100 [&_button:hover]:text-blue-700" key={group.id}>
                <div>
                  <strong>{group.taxGroupCode}</strong>
                  <small>
                    {group.validFrom} to {group.validTo}
                  </small>
                </div>
                <div>
                  <button type="button" onClick={() => editGroup(group)} title="Edit">
                    <Edit size={15} />
                  </button>
                  <button type="button" onClick={() => deleteGroup(group.id)} title="Delete">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}

            {taxGroups.length === 0 && (
              <p className="px-3 py-8 text-center text-xs text-slate-400">No Tax Groups saved yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
