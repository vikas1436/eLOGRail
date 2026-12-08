
import { useParams } from "react-router-dom";
import { Database } from "lucide-react";
import { masterItems, createSlug } from "../components/Sidebar";

import ContainerMaster from "./masters/ContainerMaster";
import WagonMaster from "./masters/WagonMaster";
import RakeMaster from "./masters/RakeMaster";
import BaseDepotMaster from "./masters/BaseDepotMaster";
import TerminalMaster from "./masters/TerminalMaster";
import CustomerMaster from "./masters/CustomerMaster";
import VendorMaster from "./masters/VendorMaster";
import WagonTypeMaster from "./masters/WagonTypeMaster";
import RouteMaster from "./masters/RouteMaster";
import BankMaster from "./masters/BankMaster";
import CommodityMaster from "./masters/CommodityMaster";
import HaulageCharges from "./masters/HaulageCharges";
import DamageCodeMaster from "./masters/DamageCodeMaster";
import BrakeVan from "./masters/BrakeVan";
import RouteStationDetails from "./masters/RouteStationDetails";
import ExemptedCommodity from "./masters/ExemptedCommodity";
import InventoryManagement from "./masters/InventoryManagement";
import ChangeRequest from "./masters/ChangeRequest";
import CustomerDiscountMaster from "./masters/CustomerDiscountMaster";
import StateMaster from "./masters/StateMaster";

const MASTER_MODULES = {
  "Container Master": ContainerMaster,
  "Wagon Master": WagonMaster,
  "Rake Master": RakeMaster,
  "Base Depot Master": BaseDepotMaster,
  "Terminal Master": TerminalMaster,
  "Customer Master": CustomerMaster,
  "Vendor Master": VendorMaster,
  "Wagon Type Master": WagonTypeMaster,
  "Route Master": RouteMaster,
  "Bank Master": BankMaster,
  "Commodity Master": CommodityMaster,
  "Haulage Charges": HaulageCharges,
  "Damage Code Master": DamageCodeMaster,
  "Brake Van": BrakeVan,
  "Route Station Details": RouteStationDetails,
  "Exempted Commodity": ExemptedCommodity,
  "Inventory Management": InventoryManagement,
  "Change Request": ChangeRequest,
  "Customer Discount Master": CustomerDiscountMaster,
  "State Master": StateMaster,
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
