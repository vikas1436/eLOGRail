import { useParams } from "react-router-dom";
import { setupItems, createSlug } from "../components/Sidebar";
import CompanyDetails from "./setup/CompanyDetails";
import TaxHeadCreation from "./setup/TaxHeadCreation";
import TaxHeadGroup from "./setup/TaxHeadGroup";
import RoleCreation from "./setup/RoleCreation";
import UserMaster from "./setup/UserMaster";
import EmailConfiguration from "./setup/EmailConfiguration";
import RakeMaintenance from "./setup/RakeMaintenance";
import VendorServices from "./setup/VendorServices";
import ServiceMode from "./setup/ServiceMode";
import ServiceGroup from "./setup/ServiceGroup";
import TerminalLocationMapping from "./setup/TerminalLocationMapping";
import CustomerServices from "./setup/CustomerServices";
import ChangePassword from "./setup/ChangePassword";
import MasterMaintenance from "./setup/MasterMaintenance";

const SETUP_MODULES = {
  "Company Details": CompanyDetails,
  "Tax Head Creation": TaxHeadCreation,
  "Tax Head Group": TaxHeadGroup,
  "Role Creation": RoleCreation,
  "User Master": UserMaster,
  "Email Configuration": EmailConfiguration,
  "Rake Maintenance": RakeMaintenance,
  "Vendor Services": VendorServices,
  "Service Mode": ServiceMode,
  "Service Group": ServiceGroup,
  "Terminal Location Mapping": TerminalLocationMapping,
  "Customer Services": CustomerServices,
  "Change Password": ChangePassword,
  "Master Maintenance": MasterMaintenance,
};

export default function SetUp() {
  const { slug } = useParams();

  const selectedItem = setupItems.find(
    (item) => createSlug(item.name) === slug
  );

  if (!selectedItem) return null;

  const ModuleComponent = SETUP_MODULES[selectedItem.name];

  return (
    <div className="w-full space-y-4 pb-6">
      {ModuleComponent ? (
        <ModuleComponent name={selectedItem.name} />
      ) : (
        <MasterMaintenance name={selectedItem.name} />
      )}
    </div>
  );
}
