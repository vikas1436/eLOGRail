
import { useState } from "react";
import { Save, RotateCcw, Plus, Trash2 } from "lucide-react";

const rakeOptions = [
  ["RK-109", "Active"],
  ["DLI-04", "Active"],
  ["DLI-05-", "Active"],
  ["TXDP-08", "Active"],
  ["RK-93", "Active"],
  ["RK-89", "Active"],
  ["RK-56", "Active"],
  ["AD-19", "Active"],
  ["TWHT-07", "Active"],
  ["RK-31", "Active"],
  ["ARIL-16 (PRIS-12)", "Active"],
  ["SMART-02", "Active"],
  ["TXBT-07", "Active"],
  ["TXBT-12", "Active"],
  ["AD-01", "Active"],
  ["TWHT-01", "Active"],
  ["AD-06", "Active"],
  ["RK-58", "Active"],
  ["RK-03", "Active"],
  ["RK-79", "Active"],
  ["ARIL-03", "Active"],
  ["TWHT-13", "Active"],
  ["RK-46", "Active"],
  ["AD-11", "Active"],
  ["TWIIL-05", "Active"],
  ["NMP-10", "Active"],
  ["RK-54", "Active"],
  ["RK-09", "Active"],
  ["RK-22", "Active"],
  ["RK-19", "Active"],
  ["ARIL-18(PRIS-14)", "Active"],
  ["SMART-01", "Active"],
  ["NMP-16", "Active"],
  ["RK-01", "Active"],
  ["PML-01", "Active"],
  ["SMART-04(PLPC-11)", "Active"],
  ["RK-02", "Active"],
  ["JKTI-02", "Active"],
  ["TTRL-01", "Active"],
  ["ARIL-17(PRIS-13)", "Active"],
  ["TXBT-09", "Active"],
  ["TWHT-11", "Active"],
  ["ARIL-10", "Active"],
  ["ARIL-04", "Active"],
  ["TWIIL-04", "Active"],
  ["TXBT-10", "Active"],
  ["TTRL-02", "Active"],
  ["TWIIL-03", "Active"],
  ["SMART-06 (PRIS-20)", "Active"],
  ["RK-07", "Active"],
  ["TWIIL-07", "Active"],
  ["TWIIL-02", "Active"],
  ["TWIIL-08", "Active"],
  ["TXBT-13", "Active"],
  ["TWIIL-06", "Active"],
  ["TWIIL-09", "Active"],
  ["ARIL-14", "Active"],
  ["TWIIL-01", "Active"],
  ["JKTI-01", "Active"],
  ["JKTI-03", "Active"],
  ["DPTX-02", "Active"],
  ["TWHT-10", "Active"],
  ["RK-45", "Active"],
  ["TXHT-02", "Active"],
  ["TWHT-03", "Active"],
  ["TXBT-18", "Active"],
  ["ARIL-15(PRIS-11)", "Active"],
  ["RK-10", "Active"],
  ["TXBT-02", "Active"],
  ["JKTI-04", "Active"],
  ["RK-59", "Active"],
  ["SM-03", "Active"],
  ["TXBT-16", "Active"],
  ["RK-26", "Active"],
  ["KRIL-07", "Active"],
  ["DLI-05", "Active"],
  ["ARIL-01(PRIS-02)", "Active"],
  ["TXBT-21", "Active"],
  ["ARIL-07", "Active"],
  ["RK-78", "Active"],
  ["SM-07", "Active"],
  ["RK-51", "Active"],
  ["RK-133", "Active"],
  ["JMB-01", "Active"],
  ["TXJMB-02", "Active"],
  ["TXDP-11", "Active"],
  ["CWC-R-15", "Active"],
  ["RK-157", "Active"],
  ["KRIL-05", "Active"],
  ["N-04", "Active"],
  ["TXDP-07", "Active"],
  ["RK-05", "Active"],
  ["TXBT-14", "Active"],
  ["TXDP-27", "Active"],
  ["TWIL-011", "Expire"],
  ["TXHT-06", "Expire"],
  ["TXBT-01", "Expire"],
  ["AFTO-01", "Expire"],
  ["AD-04", "Expire"],
  ["RK-12", "Expire"],
  ["AD-05", "Expire"],
  ["RK-41", "Expire"],
  ["RK-08", "Expire"],
  ["RK-04", "Expire"],
  ["ARIL-12", "Expire"],
  ["KRIL-04", "Expire"],
  ["TXHT-07", "Expire"],
  ["SMART-05", "Expire"],
  ["TWHT-06", "Expire"],
  ["TXBT-08", "Expire"],
  ["TXB2B-09", "Expire"],
  ["TXBT-04", "Expire"],
  ["TXDP-05", "Expire"],
  ["AD-08", "Expire"],
  ["AD-07", "Expire"],
  ["TXBT-05", "Expire"],
  ["B2B-10", "Expire"],
  ["TXDP-01", "Expire"],
  ["AD-03", "Expire"],
  ["AD-09", "Expire"],
];

const initialForm = {
  rakeName: "RK-109",
  owner: "JKTR",
  operator: "JKTR",
  compositionMin: "45",
  compositionMax: "48",
  purchaseDate: "2010-06-15",
  commDate: "2010-07-15",
  rohMonths: "6",
  pohMonths: "12",
  leaseFrom: "2025-02-02",
  leaseTo: "2026-02-01",
  leaseLoc: "PPSP",
  handoverAt: "PPSP",
  examDate: "2025-09-24",
  balanceKm: "8100",
  status: "Active",
  baseDepot: "MKPP",
  brakeVan: "",
  changeBrakeVan: "",
  foisRakeId: "",
};

const initialUnits = Array.from({ length: 9 }, (_, index) => ({
  unitNo: `RK-109/${index + 1}`,
  loadability: "310",
}));

const inputClass =
  "w-full h-7 rounded border border-gray-300 bg-white px-2 text-[11px] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100";

const labelClass =
  "mb-0.5 block text-[10px] font-semibold text-gray-600";

function Field({ label, required = false, children }) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="overflow-hidden rounded border border-gray-200 bg-white">
      <div className="border-b border-gray-200 bg-gray-100 px-2 py-1">
        <h3 className="text-[11px] font-bold text-gray-700">{title}</h3>
      </div>
      <div className="grid grid-cols-1 gap-x-2 gap-y-2 p-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {children}
      </div>
    </div>
  );
}

export default function RakeMaster() {
  const [form, setForm] = useState(initialForm);
  const [units, setUnits] = useState(initialUnits);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage("");
  };

  const handleUnitChange = (index, field, value) => {
    setUnits((prev) =>
      prev.map((unit, i) =>
        i === index ? { ...unit, [field]: value } : unit
      )
    );
    setMessage("");
  };

  const addUnit = () => {
    setUnits((prev) => [
      ...prev,
      { unitNo: "", loadability: "" },
    ]);
  };

  const removeUnit = (index) => {
    setUnits((prev) => prev.filter((_, i) => i !== index));
  };

  const handleReset = () => {
    setForm(initialForm);
    setUnits(initialUnits);
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (Number(form.compositionMin) > Number(form.compositionMax)) {
      setMessage("Minimum composition cannot be greater than maximum.");
      return;
    }

    if (new Date(form.leaseFrom) > new Date(form.leaseTo)) {
      setMessage("Lease From Date cannot be after Lease To Date.");
      return;
    }

    const missingUnit = units.some(
      (unit) => !unit.unitNo.trim() || !unit.loadability.trim()
    );

    if (missingUnit) {
      setMessage("Please fill all Unit No. and Loadability fields.");
      return;
    }

    const savedData = JSON.parse(
      localStorage.getItem("elograil_rake_master") || "[]"
    );

    const record = {
      ...form,
      units,
    };

    const existingIndex = savedData.findIndex(
      (item) => item.rakeName === form.rakeName
    );

    if (existingIndex >= 0) {
      savedData[existingIndex] = record;
    } else {
      savedData.push(record);
    }

    localStorage.setItem(
      "elograil_rake_master",
      JSON.stringify(savedData)
    );

    setMessage("Rake details saved successfully.");
  };

  return (
    <div className="w-full space-y-2 text-gray-700">
      <div className="flex items-center justify-between border-b border-gray-200 pb-1">
        <h2 className="text-sm font-bold text-gray-800">Rake Master</h2>
      </div>

      <form onSubmit={handleSave} className="space-y-2">

        <Section title="Rake Details">
          <Field label="Rake Name" required>
            <select
              name="rakeName"
              value={form.rakeName}
              onChange={handleChange}
              className={inputClass}
              required
            >
              {rakeOptions.map(([name, status]) => (
                <option key={name} value={name}>
                  {name} - {status}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Owner">
            <select
              name="owner"
              value={form.owner}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="JKTR">JKTR</option>
            </select>
          </Field>

          <Field label="Operator">
            <select
              name="operator"
              value={form.operator}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="JKTR">JKTR</option>
            </select>
          </Field>

          <Field label="Rake Composition - Min" required>
            <input
              type="number"
              name="compositionMin"
              value={form.compositionMin}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Rake Composition - Max" required>
            <input
              type="number"
              name="compositionMax"
              value={form.compositionMax}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Purchase Date" required>
            <input
              type="date"
              name="purchaseDate"
              value={form.purchaseDate}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Comm. Date" required>
            <input
              type="date"
              name="commDate"
              value={form.commDate}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="ROH (Months)" required>
            <input
              type="number"
              name="rohMonths"
              value={form.rohMonths}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="POH (Months)" required>
            <input
              type="number"
              name="pohMonths"
              value={form.pohMonths}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Lease From" required>
            <input
              type="date"
              name="leaseFrom"
              value={form.leaseFrom}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Lease To" required>
            <input
              type="date"
              name="leaseTo"
              value={form.leaseTo}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Lease Loc" required>
            <input
              type="text"
              name="leaseLoc"
              value={form.leaseLoc}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Handover At" required>
            <input
              type="text"
              name="handoverAt"
              value={form.handoverAt}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Exam Date" required>
            <input
              type="date"
              name="examDate"
              value={form.examDate}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Balance KM" required>
            <input
              type="number"
              name="balanceKm"
              value={form.balanceKm}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Status">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Active">Active</option>
              <option value="Expire">Expire</option>
            </select>
          </Field>

          <Field label="Base Depot">
            <input
              type="text"
              name="baseDepot"
              value={form.baseDepot}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>

          <Field label="Brake Van">
            <input
              type="text"
              name="brakeVan"
              value={form.brakeVan}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>

          <Field label="Change Brake Van">
            <input
              type="text"
              name="changeBrakeVan"
              value={form.changeBrakeVan}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>

          <Field label="FOIS Rake Id">
            <input
              type="text"
              name="foisRakeId"
              value={form.foisRakeId}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
        </Section>

        <div className="overflow-hidden rounded border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 bg-gray-100 px-2 py-1">
            <h3 className="text-[11px] font-bold text-gray-700">
              Unit Details
            </h3>

            <button
              type="button"
              onClick={addUnit}
              className="flex h-6 items-center gap-1 rounded bg-blue-600 px-2 text-[10px] font-semibold text-white hover:bg-blue-700"
            >
              <Plus size={12} />
              Add Unit
            </button>
          </div>

          <div className="overflow-x-auto p-2">
            <table className="w-full min-w-[350px] border-collapse text-left text-[11px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-200 px-2 py-1">
                    Unit No.
                  </th>
                  <th className="border border-gray-200 px-2 py-1">
                    Loadability (in MT)
                  </th>
                  <th className="w-12 border border-gray-200 px-2 py-1 text-center">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {units.map((unit, index) => (
                  <tr key={index}>
                    <td className="border border-gray-200 p-1">
                      <input
                        type="text"
                        value={unit.unitNo}
                        onChange={(e) =>
                          handleUnitChange(index, "unitNo", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Enter Unit No."
                        required
                      />
                    </td>

                    <td className="border border-gray-200 p-1">
                      <input
                        type="number"
                        value={unit.loadability}
                        onChange={(e) =>
                          handleUnitChange(index, "loadability", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Enter Loadability"
                        required
                      />
                    </td>

                    <td className="border border-gray-200 p-1 text-center">
                      <button
                        type="button"
                        onClick={() => removeUnit(index)}
                        className="rounded p-1 text-red-500 hover:bg-red-50"
                        title="Remove Unit"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="flex h-7 items-center gap-1 rounded bg-blue-600 px-3 text-[11px] font-semibold text-white hover:bg-blue-700"
          >
            <Save size={13} />
            Save
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex h-7 items-center gap-1 rounded border border-gray-300 bg-white px-3 text-[11px] font-semibold text-gray-700 hover:bg-gray-100"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>

        {message && (
          <p className="text-[11px] font-medium text-blue-600">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
