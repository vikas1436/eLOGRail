
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  Package,
} from "lucide-react";
import {
  readStorage,
  saveRecord,
  deleteRecord,
} from "./masterUtils";

const STORAGE_KEY = "elograil_commodity_master";

// Commodity names supplied in your reference.
// Add the remaining names from your legacy list here.
const commodityOptions = [
  "3 CNT PERAMIT MLN",
  "31 PACKAGE(S)15 PALL",
  "31 PACKAGE(S)22 PALL",
  "32 PACKAGE(S)21 PALL",
  "33 PACKAGE(S)23 PALL",
  "33 PACKAGE(S)8 PALLE",
  "34 PACKAGES HARMLESS",
  "3PLY BOX",
  "42 DRUMS OF ZINC DROSS",
  "650GSM PP FELT",
  "71 DRUMS",
  "A/PARTS",
  "ABRASIVE CLOTH AND ABRASIVE PAPER",
  "ABRASIVE GRANULES",
  "ABRASIVE PAPER",
  "ADIPIC DIHYDRAZID",
  "ADULT DIAPER",
  "AGARBATTI",
  "AGRICULTURE PARTS",
  "AIR COOLING SYSTEM",
  "AIR MESH FABRIC",
  "ALLOY STEEL",
  "ALLOY STEEL SCRAP",
  "ALMONDS",
  "ALUMINIUM FOIL",
  "ALUMINIUM HYDROXIDE",
  "ALUMINIUM INGOTS",
  "ALUMINIUM SCRAP",
  "ARMY GOODS",
  "ARTICLE",
  "AUTO PARTS",
  "BAGS",
  "BASE OIL",
  "BATHROOM ACCESSORIES",
  "BEARER SPRING",
  "BICYCLE AND BICYCLE PARTS",
  "BILLET",
  "BISCUIT",
  "BLEACHED HARDWOOD KRAFT PULP",
  "BOARD",
  "BOOKS",
  "BRASS SCRAP",
  "BRICKS",
  "BUCKET",
  "CABLE",
  "CALCIUM CARBONATE",
  "CARBON STEEL",
  "CARPETS",
  "CARTON BOXES",
  "CAST IRON",
  "CHEMICAL",
  "CHEMICAL GOODS",
  "CHEMICAL PRODUCTS",
  "CITRIC ACID",
  "CLEAR FLOAT GLASS",
  "COLD ROLLED",
  "COMPRESSOR",
  "CONSTRUCTION MATERIALS",
  "COPPER HYDROXIDE",
  "COTTON",
  "CRANE",
  "DIESEL ENGINES",
  "DRUMS",
  "ELECTRIC GOODS",
  "FABRIC",
  "FANS",
  "FERTILIZER",
  "FIBER",
  "FINISHED LEATHER",
  "FLOORING PLANKS",
  "FURNITURE",
  "GENERAL",
  "GENERAL CARGO",
  "GLASS",
  "GRANITE SLAB",
  "HARDWARE ITEMS",
  "HOUSE HOLD",
  "HOUSEHOLD",
  "IRON BARS",
  "JCB MACHINE",
  "KRAFT PAPER",
  "LEATHER",
  "LEATHER CHEMICALS",
  "MACHINERY",
  "METAL SCRAP",
  "MILD STEEL",
  "MOTOR",
  "NATURAL HONEY",
  "OFFICE FURNITURE",
  "OTHER PRODUCT",
  "PACKING MATERIAL",
  "PAINT",
  "PAPER",
  "PIPE",
  "PLASTIC FILM",
  "PLASTIC GRANULES",
  "PLYWOOD",
  "POLYESTER FABRIC",
  "POLYPROPYLENE",
  "PVC",
  "RAILWAY EQUIPMENT",
  "RAW COTTON",
  "SCRAP",
  "SHOES",
  "STAINLESS STEEL",
  "STEEL SCRAP",
  "TEXTILE GOODS",
  "TILES",
  "TOOLS",
  "TRACTOR PARTS",
  "TRANSFORMERS",
  "TYRE",
  "WASTE PAPER",
  "WATER PURIFICATION EQUIPMENT",
  "WHEAT",
  "WOODEN FURNITURE",
  "ZINC CARBONATE",
];

const initialForm = {
  commodityName: "",
  commodityGroup: "",
  commodityClassContainer: "",
  commodityClassGoods: "",
  commodityExemptGroup: "",
};

export default function CommodityMaster() {
  const [form, setForm] = useState(initialForm);
  const [records, setRecords] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const filteredRecords = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return records;

    return records.filter((item) =>
      Object.values(item).some((field) =>
        String(field ?? "").toLowerCase().includes(value)
      )
    );
  }, [records, search]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const commodityName = form.commodityName.trim();
    const commodityExemptGroup = form.commodityExemptGroup.trim();

    if (!commodityName || !commodityExemptGroup) {
      alert("Please fill all mandatory fields.");
      return;
    }

    const duplicate = records.find(
      (item) =>
        item.commodityName.toLowerCase() === commodityName.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("Commodity Name already exists.");
      return;
    }

    const updatedRecords = saveRecord(
      STORAGE_KEY,
      {
        id: editingId || undefined,
        ...form,
        commodityName,
        commodityGroup: form.commodityGroup.trim(),
        commodityClassContainer: form.commodityClassContainer.trim(),
        commodityClassGoods: form.commodityClassGoods.trim(),
        commodityExemptGroup,
      },
      "commodityName"
    );

    setRecords(updatedRecords);
    alert(
      editingId
        ? "Commodity updated successfully."
        : "Commodity saved successfully."
    );
    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      commodityName: item.commodityName || "",
      commodityGroup: item.commodityGroup || "",
      commodityClassContainer: item.commodityClassContainer || "",
      commodityClassGoods: item.commodityClassGoods || "",
      commodityExemptGroup: item.commodityExemptGroup || "",
    });

    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (item) => {
    if (
      !window.confirm(
        `Are you sure you want to delete ${item.commodityName}?`
      )
    ) {
      return;
    }

    const updatedRecords = deleteRecord(
      STORAGE_KEY,
      "commodityName",
      item.commodityName
    );

    setRecords(updatedRecords);

    if (editingId === item.id) {
      resetForm();
    }
  };

  const inputClass =
    "h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-[13px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const fields = [
    {
      label: "Commodity Group",
      name: "commodityGroup",
      placeholder: "Enter Commodity Group",
    },
    {
      label: "Commodity Class-Container",
      name: "commodityClassContainer",
      placeholder: "Enter Container Class",
    },
    {
      label: "Commodity Class-Goods",
      name: "commodityClassGoods",
      placeholder: "Enter Goods Class",
    },
    {
      label: "Commodity Exempt-Group",
      name: "commodityExemptGroup",
      placeholder: "Enter Exempt Group",
      required: true,
    },
  ];

  return (
    <div className="w-full space-y-4 text-[13px] text-slate-700">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
          <Package size={19} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Commodity Master
          </h2>
          <p className="text-xs text-slate-500">
            Create and manage commodity details
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
      >
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="font-semibold text-slate-700">
            Commodity Details
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-medium">
              Commodity Name <span className="text-red-500">*</span>
            </label>

            <input
              list="commodity-name-options"
              name="commodityName"
              value={form.commodityName}
              onChange={handleChange}
              placeholder="Search or enter Commodity Name"
              required
              className={inputClass}
            />

            <datalist id="commodity-name-options">
              {commodityOptions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          {fields.map((field) => (
            <div key={field.name}>
              <label className="mb-1.5 block font-medium">
                {field.label}
                {field.required && (
                  <span className="text-red-500"> *</span>
                )}
              </label>

              <input
                type="text"
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.required || false}
                className={inputClass}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3">
          <button
            type="button"
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 font-medium text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw size={15} />
            Reset
          </button>

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-5 font-medium text-white hover:bg-blue-700"
          >
            <Save size={15} />
            {editingId ? "Update" : "Save"}
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="font-semibold text-slate-700">
            Commodity List
            <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700">
              {records.length}
            </span>
          </h3>

          <div className="relative w-full sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search commodity..."
              className="h-9 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-[13px] outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-100 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-3 py-3">Commodity Name</th>
                <th className="px-3 py-3">Commodity Group</th>
                <th className="px-3 py-3">Class-Container</th>
                <th className="px-3 py-3">Class-Goods</th>
                <th className="px-3 py-3">Exempt-Group</th>
                <th className="px-3 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-3 py-3 font-medium">
                      {item.commodityName}
                    </td>
                    <td className="px-3 py-3">
                      {item.commodityGroup || "-"}
                    </td>
                    <td className="px-3 py-3">
                      {item.commodityClassContainer || "-"}
                    </td>
                    <td className="px-3 py-3">
                      {item.commodityClassGoods || "-"}
                    </td>
                    <td className="px-3 py-3">
                      {item.commodityExemptGroup}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                          className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Edit2 size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Delete"
                          className="rounded-md p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    No commodity records found.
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
