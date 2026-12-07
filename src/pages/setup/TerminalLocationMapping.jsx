import { useState } from "react";
import { readStorage } from "./setupUtils";

const TERMINAL_MAPPING_OPTIONS = [
  "ARIK-ARSHIYARAILINFRASTRUCTURELIMITED",
  "BVL-Bikkavolu",
  "C-Kidderpore Docks",
  "CTCS-CONCOR TERMINAL AT SHALIMAR (KGP DIV)",
  "CTKR-CONCOR Terminal KOPT Coal Dock Road",
  "CWCJ-M/s. DP World Multimodal Logistics Pvt.Ltd-Jakhwad",
  "CWCN-LONI",
  "DDL-ICDDhandari Kalan",
  "DEL-DELHI",
  "DGFJ-BDRCL's Dahej",
  "DGRN-DFCCIL Gati Shakti Multi-Modal Cargo Terminal at N",
  "DKN-DEVANGONTHI",
  "DOZ-Daurai",
  "DRTA-DRONAGIRI Rail Terminal",
  "GDGH-GATEWAY RAIL FREIGHT Ltd PFT(B/F)",
  "GME-Gumandev",
  "GTIL-GTIL",
  "HCGH-M/S Hasti petro chemical & Shipping Pvt Ltd",
  "HDCG-HALDIA DOCK COMP. GENL",
  "HO-HEADOFFICE",
  "HPGH-M/S HASTI PETRO CHEMICAL & SHIPPING LTD GATI SHAKTI",
  "HTPP-Hind terminals Pvt. Ltd",
  "IBBM-M/S Boxtrans Logistic Service Pvt. Ltd",
  "ICDD-Inland Container Depot,Dadri",
  "ICOD-Inland Container Depot Okhla",
  "ICPH-Inland Container Depot /PHILLAUR",
  "IDBR-ICD BIRGANJ",
  "IGCS-CONCOR siding at Irugur",
  "ISNL-Innovative B2B Logistics Solutions Ltd.",
  "JBPI-M/s JM Baxi Ports & Logistics Pvt.Ltd.",
  "JNPT-J NEHRU PORT TRUST",
  "JSLK-JINDAL STEEL AND POWER LIMITED",
  "KIIP-Kribhco infrastructure limited PALI",
  "KPCA-KAMARAJAR PORT LTD CONTAINER TERMINAL PRIVATE LTD",
  "KRCA-KARACHIYA YARD",
  "MATP-Associated Container Terminals Limited",
  "MBV-MIRZAPUR",
  "MDCC-MUNDRA PORTCONTAINER TERMINAL",
  "MHPL-M/s Hasti petro chemical & shipping ltd at sanand",
  "MJOG-Jubiliant LIFE SCIENCES LTD.SDG.",
  "MKIG-M/S KRIBHCO INFRASTRUCTURE LTD SIDING",
  "MKPP-MKPP",
  "MTDM-Mettur Dam",
  "MUAT-Private Siding of M/s Utkal Alumina International",
  "MVAA-Private Siding of M/s Vedanta Limited",
  "MVI-Morbi",
  "NCLW-M/s. NAVKAR Corporation Ltd.",
  "NGT-Nagappattinam JN.",
  "NLOD-NALCO SIDING DAMANJODI",
  "NSG-NSIGT",
  "NSH-NHAVASEVA",
  "NSICT-NSICT",
  "PDLL-ADANI",
  "PDPL-CHUNGHE KALAN",
  "PIDN-M/s Pegasus Inland Container Depot Pvt. Ltd. GCT",
  "PLPC-M/S Pristine Mega Logistics Park Pvt. Ltd. (PFT)",
  "PMKM-M/s Kribhco Infrastructure Ltd PFT",
  "PPSP-PIPAVAV PORT",
  "SMBX-Samba railway station (SMBX) Jammu",
  "TICD-Inland Container Depot Tuglakabad",
  "USA-SAN FRANCISCO",
  "VDI-VELDURTI",
  "VEN-VERNA",
  "VZM-Vizianagaram Jn",
  "VZP-Visakhapatnam Port",
];

const TERMINAL_LOCATION_OPTIONS = [
  "ACTL-ACTL",
  "MBV-MIRZAPUR",
];

const createEmptyTerminalMapping = () => ({
  terminal: "",
  locations: [],
});

export default function TerminalLocationMapping() {
  const [terminalMappingForm, setTerminalMappingForm] = useState(
    createEmptyTerminalMapping()
  );

  const [terminalMappings, setTerminalMappings] = useState(() =>
    readStorage("elograil_terminal_location_mappings", [])
  );

  const [editingTerminalMapping, setEditingTerminalMapping] = useState(null);
  const [terminalMappingMessage, setTerminalMappingMessage] = useState("");

  const updateTerminalMappingField = (field, value) => {
    setTerminalMappingForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleTerminalLocation = (location) => {
    setTerminalMappingForm((prev) => ({
      ...prev,
      locations: prev.locations.includes(location)
        ? prev.locations.filter((item) => item !== location)
        : [...prev.locations, location],
    }));
  };

  const resetTerminalMappingForm = () => {
    setTerminalMappingForm(createEmptyTerminalMapping());
    setEditingTerminalMapping(null);
    setTerminalMappingMessage("");
  };

  const saveTerminalMapping = () => {
    if (!terminalMappingForm.terminal) {
      setTerminalMappingMessage("Please select a Terminal.");
      return;
    }

    if (terminalMappingForm.locations.length === 0) {
      setTerminalMappingMessage("Please select at least one Location.");
      return;
    }

    let updatedMappings;

    if (editingTerminalMapping) {
      updatedMappings = terminalMappings.map((item) =>
        item.id === editingTerminalMapping
          ? { ...item, ...terminalMappingForm }
          : item
      );
    } else {
      const newMapping = {
        id: `TLM${Date.now()}`,
        ...terminalMappingForm,
      };

      updatedMappings = [...terminalMappings, newMapping];
    }

    setTerminalMappings(updatedMappings);
    localStorage.setItem(
      "elograil_terminal_location_mappings",
      JSON.stringify(updatedMappings)
    );

    setTerminalMappingMessage("Terminal-Location Mapping saved successfully.");
    resetTerminalMappingForm();
  };

  const editTerminalMapping = (mapping) => {
    setTerminalMappingForm({
      terminal: mapping.terminal,
      locations: [...mapping.locations],
    });

    setEditingTerminalMapping(mapping.id);
    setTerminalMappingMessage("");
  };

  const deleteTerminalMapping = (id) => {
    if (!window.confirm("Are you sure you want to delete this mapping?")) {
      return;
    }

    const updatedMappings = terminalMappings.filter(
      (item) => item.id !== id
    );

    setTerminalMappings(updatedMappings);

    localStorage.setItem(
      "elograil_terminal_location_mappings",
      JSON.stringify(updatedMappings)
    );

    if (editingTerminalMapping === id) {
      resetTerminalMappingForm();
    }
  };

  return (
    <div className="space-y-5">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Terminal-Location Mapping
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Map terminals with their respective locations
          </p>
        </div>

        <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
          Terminal Mapping
        </span>
      </div>

      {/* FORM */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 border-b border-slate-100 pb-3">
          <h3 className="font-semibold text-slate-800">
            Mapping Information
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* TERMINAL */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Terminal <span className="text-red-500">*</span>
            </label>

            <select
              value={terminalMappingForm.terminal}
              onChange={(e) =>
                updateTerminalMappingField("terminal", e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-500"
            >
              <option value="">---- Select Terminal ----</option>

              {TERMINAL_MAPPING_OPTIONS.map((terminal) => (
                <option key={terminal} value={terminal}>
                  {terminal}
                </option>
              ))}
            </select>
          </div>

          {/* SELECTED LOCATION COUNT */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Selected Locations
            </label>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700">
              {terminalMappingForm.locations.length} Location(s) Selected
            </div>
          </div>
        </div>

        {/* LOCATION CHECKBOXES */}
        <div className="mt-6">
          <label className="mb-3 block text-sm font-semibold text-slate-700">
            Location <span className="text-red-500">*</span>
          </label>

          <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            {TERMINAL_LOCATION_OPTIONS.map((location) => (
              <label
                key={location}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <input
                  type="checkbox"
                  checked={terminalMappingForm.locations.includes(location)}
                  onChange={() => toggleTerminalLocation(location)}
                  className="h-4 w-4 accent-blue-600"
                />

                <span className="font-medium">{location}</span>
              </label>
            ))}
          </div>
        </div>

        {/* MESSAGE */}
        {terminalMappingMessage && (
          <p className="mt-4 text-sm font-medium text-blue-600">
            {terminalMappingMessage}
          </p>
        )}

        {/* BUTTONS */}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={saveTerminalMapping}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {editingTerminalMapping ? "Update Mapping" : "Save Mapping"}
          </button>

          <button
            type="button"
            onClick={resetTerminalMappingForm}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>
        </div>
      </div>

      {/* EXISTING MAPPINGS */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="font-semibold text-slate-800">
            Existing Terminal-Location Mappings
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">Terminal</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {terminalMappings.length > 0 ? (
                terminalMappings.map((mapping) => (
                  <tr key={mapping.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-700">
                      {mapping.terminal}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {mapping.locations.map((location) => (
                          <span
                            key={location}
                            className="rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700"
                          >
                            {location}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => editTerminalMapping(mapping)}
                          className="rounded-md bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteTerminalMapping(mapping.id)}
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
                    colSpan="3"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    No Terminal-Location Mapping Found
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
