
import { useMemo, useState } from "react";
import {
  Save,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  X,
  Plus,
  Minus,
} from "lucide-react";

import {
  readStorage,
  writeStorage,
  generateId,
} from "./masterUtils";

const STORAGE_KEY = "elograil_route_station_details";

const routeOptions = `
ARIK-MATP BVL-MVAA C-VZP CWCJ-JNPT CWCN-MKPP DGFJ-GME
DGFJ-JNPT DGFJ-MUAT DGFJ-MVAA DGFJ-NLOD DGRN-MATP
DGRN-MDCC DKN-KPCA GDGH-MATP GME-DGFJ GME-MUAT GME-MVAA
HCGH-MATP HCGH-MDCC HCGH-PPSP HDCG-IDBR HPGH-MDCC
HTPP-MATP HTPP-MDCC HTSD-MKPP IBBM-MDCC IBBM-MKPP
IDBR-C IDBR-HDCG IDBR-VZP JBPI-MATP JBPI-PPSP JNPT-MATP
JNPT-MDPT JNPT-MKPP JNPT-PIDN KIIP-HTPP KIIP-MATP
KPCA-DKN KRCA-JNPT MATP-DGRN MATP-GTIL MATP-HCGH
MATP-HPGH MATP-IDBR MATP-JBPI MATP-JNPT MATP-MBV
MATP-MDCC MATP-MDPT MATP-MHPL MATP-MVI MATP-NCLW
MATP-NSICT MATP-PLPC MATP-PPSP MATP-SMBX MATP-VZP
MBV-MATP MBV-PLPC MBV-PPSP MDCC-CWCJ MDCC-DGFJ
MDCC-DGRN MDCC-DKN MDCC-HCGH MDCC-JBPI MDCC-JNPT
MDCC-NGT MDCC-PLPC MDPT-GDGH MDPT-HTPP MDPT-KIIP
MDPT-MATP MDPT-MBV MDPT-MKPP MDPT-NCLW MDPT-PPSP
MHPL-MATP MKPP-GTIL MKPP-IBBM MKPP-JNPT MKPP-KIIP
MKPP-MDPT MKPP-NSG MKPP-PPSP MTDM-MVAA MUAT-DGFJ
MUAT-GME MUAT-MTDM MUAT-NGT MUAT-PPSP MUAT-VDI
MVAA-DGFJ MVAA-GME MVAA-MTDM MVAA-NGT MVAA-VDI
MVI-MDCC MVI-PPSP NCLW-MATP NGT-MUAT NLOD-BVL
NLOD-DGFJ NLOD-MTDM NLOD-NGT NLOD-VDI NLOD-VZM
NSH-MKPP PIDN-MATP PLPC-IBBM PLPC-ISNL PLPC-MATP
PPSP-DGRN PPSP-HCGH PPSP-IBBM PPSP-JBPI PPSP-MATP
PPSP-MBV PPSP-MDPT PPSP-PLPC USA-DEL VDI-MUAT
VDI-MVAA VDI-NLOD VZM-MVAA VZP-IDBR VZP-MATP
`.trim().split(/\s+/);

const initialStation = () => ({
  stationCode: "",
  stationName: "",
  distanceFromOrigin: "",
  transitTime: "",
});

const initialForm = {
  routeName: "",
  connectToRbs: false,
  billableDistance: "",
  transitTime: "",
  origin: "",
  destination: "",
  stations: Array.from({ length: 10 }, initialStation),
};

export default function RouteStationDetails() {
  const [form, setForm] = useState(initialForm);

  const [records, setRecords] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showList, setShowList] = useState(false);

  const filteredRecords = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return records;

    return records.filter(
      (item) =>
        item.routeName?.toLowerCase().includes(value) ||
        item.origin?.toLowerCase().includes(value) ||
        item.destination?.toLowerCase().includes(value)
    );
  }, [records, search]);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateStation = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      stations: prev.stations.map((station, i) =>
        i === index
          ? { ...station, [field]: value }
          : station
      ),
    }));
  };

  const addStation = () => {
    setForm((prev) => ({
      ...prev,
      stations: [...prev.stations, initialStation()],
    }));
  };

  const removeStation = (index) => {
    setForm((prev) => ({
      ...prev,
      stations: prev.stations.filter((_, i) => i !== index),
    }));
  };

  const resetForm = () => {
    setForm({
      ...initialForm,
      stations: Array.from({ length: 10 }, initialStation),
    });
    setEditingId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.routeName) {
      alert("Please select Route Name.");
      return;
    }

    const validStations = form.stations.filter(
      (station) =>
        station.stationCode.trim() ||
        station.stationName.trim() ||
        station.distanceFromOrigin !== "" ||
        station.transitTime !== ""
    );

    if (validStations.length === 0) {
      alert("Please enter at least one Station Code.");
      return;
    }

    const incompleteStation = validStations.find(
      (station) => !station.stationCode.trim()
    );

    if (incompleteStation) {
      alert("Station Code is required for every entered station row.");
      return;
    }

    const duplicate = records.find(
      (item) =>
        item.routeName === form.routeName &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("Route Station Details already exist for this Route Name.");
      return;
    }

    const cleanedForm = {
      ...form,
      stations: validStations,
    };

    let updatedRecords;

    if (editingId !== null) {
      updatedRecords = records.map((item) =>
        item.id === editingId
          ? { ...cleanedForm, id: editingId }
          : item
      );
    } else {
      updatedRecords = [
        ...records,
        {
          ...cleanedForm,
          id: generateId(records),
        },
      ];
    }

    writeStorage(STORAGE_KEY, updatedRecords);
    setRecords(updatedRecords);

    resetForm();
    alert("Route Station Details saved successfully.");
  };

  const handleEdit = (item) => {
    const stations = (item.stations || []).map((station) => ({
      stationCode: station.stationCode || "",
      stationName: station.stationName || "",
      distanceFromOrigin: station.distanceFromOrigin || "",
      transitTime: station.transitTime || "",
    }));

    while (stations.length < 10) {
      stations.push(initialStation());
    }

    setForm({
      routeName: item.routeName || "",
      connectToRbs: item.connectToRbs || false,
      billableDistance: item.billableDistance || "",
      transitTime: item.transitTime || "",
      origin: item.origin || "",
      destination: item.destination || "",
      stations,
    });

    setEditingId(item.id);
    setShowList(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    const updatedRecords = records.filter(
      (item) => item.id !== id
    );

    writeStorage(STORAGE_KEY, updatedRecords);
    setRecords(updatedRecords);

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="w-full space-y-4 text-[13px] text-slate-700">

      <form onSubmit={handleSave} className="space-y-4">

        {/* Route Information */}
        <div className="rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-4 border-b border-slate-100 pb-2">
            <h3 className="font-semibold text-slate-700">
              Route Information
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

            {/* Route Name */}
            <div className="md:col-span-2">
              <label className="mb-1 block font-medium">
                Route Name <span className="text-red-500">*</span>
              </label>

              <select
                value={form.routeName}
                onChange={(e) =>
                  updateField("routeName", e.target.value)
                }
                className="h-9 w-full rounded-md border border-slate-300 bg-white px-3 outline-none focus:border-blue-500"
                required
              >
                <option value="">--Select--</option>

                {routeOptions.map((route, index) => (
                  <option key={`${route}-${index}`} value={route}>
                    {route}
                  </option>
                ))}
              </select>
            </div>

            {/* Connect to RBS */}
            <div className="flex items-end pb-2">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.connectToRbs}
                  onChange={(e) =>
                    updateField("connectToRbs", e.target.checked)
                  }
                  className="h-4 w-4 accent-blue-600"
                />
                <span className="font-medium">
                  Connect to RBS
                </span>
              </label>
            </div>

            {/* Billable Distance */}
            <div>
              <label className="mb-1 block font-medium">
                Billable Distance
              </label>

              <input
                type="number"
                min="0"
                step="any"
                value={form.billableDistance}
                onChange={(e) =>
                  updateField("billableDistance", e.target.value)
                }
                placeholder="Enter Distance"
                className="h-9 w-full rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Transit Time */}
            <div>
              <label className="mb-1 block font-medium">
                Transit Time (Hrs.)
              </label>

              <input
                type="number"
                min="0"
                step="any"
                value={form.transitTime}
                onChange={(e) =>
                  updateField("transitTime", e.target.value)
                }
                placeholder="Enter Transit Time"
                className="h-9 w-full rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Origin */}
            <div>
              <label className="mb-1 block font-medium">
                Origin
              </label>

              <input
                type="text"
                value={form.origin}
                onChange={(e) =>
                  updateField("origin", e.target.value)
                }
                placeholder="Enter Origin"
                className="h-9 w-full rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Destination */}
            <div>
              <label className="mb-1 block font-medium">
                Destination
              </label>

              <input
                type="text"
                value={form.destination}
                onChange={(e) =>
                  updateField("destination", e.target.value)
                }
                placeholder="Enter Destination"
                className="h-9 w-full rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500"
              />
            </div>

          </div>
        </div>

        {/* Station Details */}
        <div className="rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h3 className="font-semibold text-slate-700">
              Station Details
            </h3>

            <button
              type="button"
              onClick={addStation}
              className="flex h-8 items-center gap-1 rounded-md bg-blue-600 px-3 text-[12px] text-white hover:bg-blue-700"
            >
              <Plus size={14} />
              Add Row
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse text-left">

              <thead>
                <tr className="bg-slate-100 text-slate-700">

                  <th className="w-12 border border-slate-200 px-3 py-2 text-center">
                    #
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Station Code <span className="text-red-500">*</span>
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Station Name
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Distance From Origin
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Transit Time
                  </th>

                  <th className="w-20 border border-slate-200 px-3 py-2 text-center">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>
                {form.stations.map((station, index) => (
                  <tr key={index}>

                    <td className="border border-slate-200 px-3 py-1 text-center">
                      {index + 1}
                    </td>

                    <td className="border border-slate-200 p-1">
                      <input
                        type="text"
                        value={station.stationCode}
                        onChange={(e) =>
                          updateStation(
                            index,
                            "stationCode",
                            e.target.value
                          )
                        }
                        placeholder="Station Code"
                        className="h-8 w-full rounded border border-slate-300 px-2 outline-none focus:border-blue-500"
                      />
                    </td>

                    <td className="border border-slate-200 p-1">
                      <input
                        type="text"
                        value={station.stationName}
                        onChange={(e) =>
                          updateStation(
                            index,
                            "stationName",
                            e.target.value
                          )
                        }
                        placeholder="Station Name"
                        className="h-8 w-full rounded border border-slate-300 px-2 outline-none focus:border-blue-500"
                      />
                    </td>

                    <td className="border border-slate-200 p-1">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={station.distanceFromOrigin}
                        onChange={(e) =>
                          updateStation(
                            index,
                            "distanceFromOrigin",
                            e.target.value
                          )
                        }
                        placeholder="Distance"
                        className="h-8 w-full rounded border border-slate-300 px-2 outline-none focus:border-blue-500"
                      />
                    </td>

                    <td className="border border-slate-200 p-1">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={station.transitTime}
                        onChange={(e) =>
                          updateStation(
                            index,
                            "transitTime",
                            e.target.value
                          )
                        }
                        placeholder="Transit Time"
                        className="h-8 w-full rounded border border-slate-300 px-2 outline-none focus:border-blue-500"
                      />
                    </td>

                    <td className="border border-slate-200 px-2 py-1 text-center">
                      <button
                        type="button"
                        onClick={() => removeStation(index)}
                        disabled={form.stations.length <= 1}
                        title="Remove Row"
                        className="rounded p-1.5 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Minus size={15} />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          <p className="mt-2 text-[11px] text-slate-500">
            Enter Station Code for each station row you use.
          </p>
        </div>

        {/* Save / Reset */}
        <div className="flex flex-wrap items-center gap-2">

          <button
            type="submit"
            className="flex h-9 items-center gap-2 rounded-md bg-blue-600 px-4 text-white hover:bg-blue-700"
          >
            <Save size={15} />
            {editingId !== null ? "Update" : "Save"}
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 hover:bg-slate-50"
          >
            <RotateCcw size={15} />
            Reset
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="flex h-9 items-center gap-2 rounded-md border border-red-200 px-4 text-red-600 hover:bg-red-50"
            >
              <X size={15} />
              Cancel Edit
            </button>
          )}

        </div>

      </form>

      {/* View Records - Below Save / Reset */}
      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => setShowList(!showList)}
          className="flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-[12px] hover:bg-slate-50"
        >
          <Search size={15} />
          {showList ? "Hide Records" : "View Records"}
        </button>
      </div>

      {/* Records List */}
      {showList && (
        <div className="rounded-lg border border-slate-200 bg-white p-4">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

            <h3 className="font-semibold text-slate-700">
              Route Station Details Records
            </h3>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Route / Origin / Destination"
              className="h-9 w-full rounded-md border border-slate-300 px-3 text-[12px] outline-none focus:border-blue-500 sm:w-72"
            />

          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">

              <thead>
                <tr className="bg-slate-100 text-slate-700">

                  <th className="border border-slate-200 px-3 py-2">
                    Route Name
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Billable Distance
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Transit Time
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Origin
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Destination
                  </th>

                  <th className="border border-slate-200 px-3 py-2">
                    Stations
                  </th>

                  <th className="border border-slate-200 px-3 py-2 text-center">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="border border-slate-200 py-5 text-center text-slate-500"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">

                      <td className="border border-slate-200 px-3 py-2">
                        {item.routeName}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.billableDistance || "-"}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.transitTime || "-"}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.origin || "-"}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.destination || "-"}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        {item.stations?.length || 0}
                      </td>

                      <td className="border border-slate-200 px-3 py-2">
                        <div className="flex justify-center gap-2">

                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            title="Edit"
                            className="rounded p-1.5 text-blue-600 hover:bg-blue-50"
                          >
                            <Edit2 size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            title="Delete"
                            className="rounded p-1.5 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={15} />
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
      )}

    </div>
  );
}