import { useState } from "react";
import { Save, FolderTree, Edit, Trash2 } from "lucide-react";
import { getDefaultTaxHeads, readStorage } from "./setupUtils";

export default function TaxHeadCreation() {
  const [taxHeads, setTaxHeads] = useState(() =>
    readStorage("elograil_tax_heads", getDefaultTaxHeads())
  );

  const [taxHeadForm, setTaxHeadForm] = useState({
    taxHeadName: "",
    accountsMapCode: "",
  });

  const [editingTaxHead, setEditingTaxHead] = useState(null);
  const [taxHeadMessage, setTaxHeadMessage] = useState("");

  const saveTaxHeads = (updated) => {
    setTaxHeads(updated);
    localStorage.setItem("elograil_tax_heads", JSON.stringify(updated));
  };

  const handleTaxHeadSave = (e) => {
    e.preventDefault();

    if (!taxHeadForm.taxHeadName.trim()) {
      setTaxHeadMessage("Tax Head Name is required.");
      return;
    }

    let updated;

    if (editingTaxHead !== null) {
      updated = taxHeads.map((item) =>
        item.id === editingTaxHead
          ? { ...item, ...taxHeadForm }
          : item
      );
    } else {
      updated = [
        ...taxHeads,
        {
          id: Date.now(),
          ...taxHeadForm,
        },
      ];
    }

    saveTaxHeads(updated);
    setTaxHeadForm({ taxHeadName: "", accountsMapCode: "" });
    setEditingTaxHead(null);
    setTaxHeadMessage("Tax Head saved successfully.");
  };

  const editTaxHead = (item) => {
    setTaxHeadForm({
      taxHeadName: item.taxHeadName,
      accountsMapCode: item.accountsMapCode || "",
    });
    setEditingTaxHead(item.id);
    setTaxHeadMessage("");
  };

  const deleteTaxHead = (id) => {
    if (!window.confirm("Delete this Tax Head?")) return;
    saveTaxHeads(taxHeads.filter((item) => item.id !== id));
  };

  const clearTaxHead = () => {
    setTaxHeadForm({ taxHeadName: "", accountsMapCode: "" });
    setEditingTaxHead(null);
    setTaxHeadMessage("");
  };

  return (
    <div className="w-full space-y-4 pb-6">
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-50 py-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Tax Head Creation</h2>
          <p className="mt-1 text-xs text-slate-500">Create and manage tax heads</p>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]">
        <form className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" onSubmit={handleTaxHeadSave}>
          <h3>{editingTaxHead ? "Update Tax Head" : "Create Tax Head"}</h3>

          <div className="flex min-w-0 flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">Tax Head Name <span className="text-red-500">*</span></label>
            <input
              value={taxHeadForm.taxHeadName}
              onChange={(e) =>
                setTaxHeadForm((prev) => ({
                  ...prev,
                  taxHeadName: e.target.value,
                }))
              }
              placeholder="Enter Tax Head Name"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
              required
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">Accounts Map Code</label>
            <input
              value={taxHeadForm.accountsMapCode}
              onChange={(e) =>
                setTaxHeadForm((prev) => ({
                  ...prev,
                  accountsMapCode: e.target.value,
                }))
              }
              placeholder="Enter Accounts Map Code"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
            <button type="button" className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100" onClick={clearTaxHead}>
              Clear
            </button>
            <button type="submit" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700">
              <Save size={15} /> {editingTaxHead ? "Update" : "Save"}
            </button>
          </div>
          {taxHeadMessage && <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">{taxHeadMessage}</p>}
        </form>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3 text-blue-700 [&>h3]:flex-1 [&>h3]:text-sm [&>h3]:font-semibold [&>h3]:text-slate-800 [&>span]:rounded-full [&>span]:bg-blue-100 [&>span]:px-2.5 [&>span]:py-1 [&>span]:text-xs [&>span]:font-semibold [&>span]:text-blue-700">
            <FolderTree size={19} />
            <h3>Tax Head List</h3>
            <span>{taxHeads.length}</span>
          </div>

          <div className="max-h-[520px] space-y-1 overflow-y-auto p-3">
            {taxHeads.map((item) => (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-2.5 text-sm text-slate-700 hover:border-blue-100 hover:bg-blue-50/50 [&>div]:flex [&>div]:items-center [&>div]:gap-1 [&_button]:flex [&_button]:h-8 [&_button]:w-8 [&_button]:items-center [&_button]:justify-center [&_button]:rounded-md [&_button]:text-slate-400 [&_button]:transition [&_button:hover]:bg-blue-100 [&_button:hover]:text-blue-700" key={item.id}>
                <span>{item.taxHeadName}</span>
                <div>
                  <button type="button" onClick={() => editTaxHead(item)} title="Edit">
                    <Edit size={15} />
                  </button>
                  <button type="button" onClick={() => deleteTaxHead(item.id)} title="Delete">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
            {taxHeads.length === 0 && <p className="px-3 py-8 text-center text-xs text-slate-400">No Tax Heads found.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
