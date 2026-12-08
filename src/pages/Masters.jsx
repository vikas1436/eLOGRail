
import { useParams } from "react-router-dom";
import { Database } from "lucide-react";
import { masterItems, createSlug } from "../components/Sidebar";

import ContainerMaster from "./masters/ContainerMaster";
import WagonMaster from "./masters/WagonMaster";
import RakeMaster from "./masters/RakeMaster";
import BaseDepotMaster from "./masters/BaseDepotMaster";
import TerminalMaster from "./masters/TerminalMaster";
import CustomerMaster from "./masters/CustomerMaster";



const MASTER_MODULES = {
  "Container Master": ContainerMaster,
  "Wagon Master": WagonMaster,
  "Rake Master": RakeMaster,
  "Base Depot Master": BaseDepotMaster,
  "Terminal Master": TerminalMaster,
  "Customer Master": CustomerMaster,
};

export default function Masters() {
  const { slug } = useParams();

  const selectedItem = masterItems.find(
    (item) => createSlug(item.name) === slug
  );

  if (!selectedItem) return null;

  const ModuleComponent = MASTER_MODULES[selectedItem.name];

  return (
    <div className="w-full min-h-full bg-slate-50 p-4 md:p-5">

      {/* MASTER PAGE HEADER */}
      <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-200 pb-4">

        <div className="flex items-center gap-3">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Database size={29} strokeWidth={1.8} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              {selectedItem.name}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage and maintain {selectedItem.name} information.
            </p>
          </div>

        </div>

        <div className="shrink-0 pt-3 text-xs font-medium text-slate-500">
          <span className="font-bold text-red-500">*</span> mandatory field
        </div>

      </div>

      {/* MASTER FORM */}
      <div className="w-full">

        {ModuleComponent ? (
          <ModuleComponent name={selectedItem.name} />
        ) : (
          <div className="flex min-h-40 items-center justify-center rounded-lg border border-slate-200 bg-white">
            <p className="text-sm text-slate-400">
              {selectedItem.name} form is not created yet.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}
