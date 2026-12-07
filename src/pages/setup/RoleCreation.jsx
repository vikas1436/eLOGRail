import { useState } from "react";
import { Save } from "lucide-react";
import { readStorage } from "./setupUtils";

const ROLE_MENU_ITEMS = [
  "Container Inventory",
  "Train Position",
  "Setup",
  "Chassis Stuffing",
  "Masters",
  "Sales",
  "Rail",
  "Terminal",
  "Company Details",
  "Booking",
  "Road",
  "Invoicing",
  "Other CTO",
  "Reports",
  "Tax Head Creation",
  "Tax Head Group",
  "Role Creation",
  "User Master",
  "Email Configuration",
  "Container Master",
  "Customer Profile Creation",
  "Sales Call Log Monitoring",
  "Rate Master",
  "Rate Approval",
  "Cost Approval",
  "Rake Examination",
  "Rake Planning",
  "Train Load Plan",
  "Rake Arrival & Departure",
  "Domestic Booking",
  "Domestic Forwarding Note",
  "Exim Booking",
  "Rake Discharging",
  "Exim Forwarding Note",
  "IWB Generation",
  "Loaded Container Gate Out",
  "Gate In Pass",
  "Credit Control Definition",
  "Service Request - Cost",
  "Train Tally Sheet",
  "Wagon Master",
  "Rake Master",
  "Base Depot Master",
  "Terminal Master",
  "Rake Maintenance",
  "Vendor Services",
  "Service Mode",
  "Service Group",
  "Customer Master",
  "Vendor Master",
  "Terminal Service Charges",
  "Transportation Rate",
  "Master",
  "Booking Cancel Report",
  "Booking Report Container Wise",
  "Brokerage Report",
  "Container Pendency Report",
  "Container Inventory Report",
  "Customer Ledger Report",
  "Gate In Out Container",
  "Gate In Pendency Report",
  "Invoice Pending",
  "Invoice Report",
  "Rake Wise Revenue",
  "Rake Wise Expense",
  "Rate Summary Report",
  "Sales Revenue Register",
  "Sales Win Loss",
  "Service Request Generated",
  "Terminal Location Mapping",
  "Wagon Type Master",
  "Customer Classification",
  "Vendor Category",
  "Container Empty Declaration",
  "Train Position Updation",
  "Wagon Attachment-Detachment",
  "Service Request Train - Invoice",
  "Invoice Generation Train Wise",
  "Service Request Booking - Invoice",
  "Invoice Generation Booking Wise",
  "Invoice Generation - Cabotage",
  "Rate Detail Report",
  "Route Master",
  "Bank Master",
  "Payment Collection",
  "Commodity Master",
  "Service Request Pending",
  "Service Charges Approval",
  "Cost Booking",
  "Stuff JobOrder Pendency",
  "Terminal Position - Domestic",
  "Booking Cancelation",
  "Movement By Road",
  "Repo By Other CTO",
  "Terminal Position - Exim",
  "Transportation Rate Approval",
  "Customer Services",
  "Change Password",
  "Haulage Charges",
  "Train Position Report",
  "Train Summary Report",
  "Advance Rake Planning",
  "Vendor Rate Master - Tpt",
  "Wagon Days",
  "Damage Code Master",
  "Brake Van",
  "Train Position Upload",
  "Route Station Details",
  "Service Tax Collected",
  "Ageing Report",
  "Rake Turn Around Report",
  "Exempted Commodity",
  "Business Plan",
  "Haulage Calculator",
  "Inventory Management",
  "DashBoard",
  "Container Gate In Out",
  "Container Position Report",
  "TXR Details",
  "Movement History - Rake",
  "Movement History - Container",
  "Provisional Report",
  "MIS Report",
  "Provision Amount",
  "Lease",
  "Cont Lease Booking",
  "Container Lease Details",
  "Master Maintenance",
  "Rake Planning",
  "Profit Loss Report",
  "Business Analysis",
  "Rake Execution Report",
  "Rake Efficiency Report",
  "Terminal Rake Report",
  "Commodity Master Report",
  "Customer Master Report",
  "Tax Group Report",
  "Terminal Master Report",
  "Vendor Master Report",
  "Cabotage Booking",
  "User Login History",
  "Container Transaction",
  "Change Request",
  "Edit Forwarding Note",
  "Service Request Cancellation",
  "Bulk Upload Container",
  "Credit Note Report",
  "Customer Discount Master",
  "Ledger Statement",
  "Search CR Note",
  "Search Cancelled Invoice",
  "TP Upload",
  "TP Pendency Report",
  "Sales Voucher Approval",
  "Purchase Voucher Approval",
  "Bond Data",
  "MIS",
  "Rake Income",
  "Invoice Generation - Other CTO",
  "Process",
  "Sales >> Call Log (Optional)",
  "Sales >> Customer Profile (Optional)",
  "Master>>Customer Master",
  "Sales>>Rate Master",
  "Sales >> Rate Approval",
  "Booking >> Exim Booking",
  "Booking >> Exim Forwarding Note",
  "Road>>Job Order Generation (Optional)",
  "Road>>Gate Pass (Optional)",
  "Road>>Container Gate In Out (Optional)",
  "Terminal >>Rake Arrival",
  "Rail >> Rake Examination (Optional)",
  "Rail >> Wagon Attachment-Detachment (Optional)",
  "Rail >> Rake Planning",
  "Rail >> Train Load Plan",
  "Rail >> Train Tally Sheet",
  "Terminal >> Rake Departure",
  "Invoice >> Service Request Booking-Invoice",
  "Invoice >> Invoice Generation Booking Wise",
  "State Code Master",
  "Line Wise Volume",
  "Booking Report",
  "Debit Note Report",
  "Purchase Report",
  "Booking History Report",
  "Change Remark",
  "Invoice Dispatch Update",
  "Credit Note",
  "Debit Note",
  "Wagon Matching",
  "Manual RR Data Upload",
  "Manual Wagon Matching",
  "Multi RR",
  "Manual Multi RR Data Upload",
  "Manual - Multi RR",
  "Transhipment Plan",
];

const DEFAULT_ROLE_NAMES = [
  "ADMIN",
  "ADMINISTRATOR",
  "Director",
  "FBD_USER",
  "FINANCE",
  "FINANCE_HEAD",
  "MANAGEMENT",
  "New Role",
  "OPERATION",
  "PORT",
  "RAIL",
  "SALES",
];

const createEmptyPermissions = () =>
  ROLE_MENU_ITEMS.map((menu, index) => ({
    id: index,
    menu,
    add: false,
    edit: false,
    search: false,
  }));

export default function RoleCreation() {
  const [roleNames, setRoleNames] = useState(() =>
    readStorage("elograil_role_names", DEFAULT_ROLE_NAMES)
  );

  const [selectedRole, setSelectedRole] = useState("ADMIN");
  const [newRoleName, setNewRoleName] = useState("");

  const [rolePermissions, setRolePermissions] = useState(() =>
    createEmptyPermissions()
  );

  const [roleMessage, setRoleMessage] = useState("");

  const loadRole = (roleName) => {
    setSelectedRole(roleName);
    setNewRoleName("");

    const savedRoles = readStorage("elograil_roles", {});
    const savedPermissions = savedRoles[roleName];

    setRolePermissions(
      savedPermissions?.length
        ? savedPermissions
        : createEmptyPermissions()
    );

    setRoleMessage("");
  };

  const handleRolePermission = (index, field, checked) => {
    setRolePermissions((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: checked } : item
      )
    );
    setRoleMessage("");
  };

  const handleRoleSave = (e) => {
    e.preventDefault();

    const finalRoleName =
      selectedRole === "New Role"
        ? newRoleName.trim()
        : selectedRole;

    if (!finalRoleName) {
      setRoleMessage("Please enter Role Name.");
      return;
    }

    const savedRoles = readStorage("elograil_roles", {});

    savedRoles[finalRoleName] = rolePermissions;

    const updatedNames = roleNames.includes(finalRoleName)
      ? roleNames
      : [...roleNames.filter((name) => name !== "New Role"), finalRoleName, "New Role"];

    try {
      localStorage.setItem("elograil_roles", JSON.stringify(savedRoles));
      localStorage.setItem("elograil_role_names", JSON.stringify(updatedNames));

      setRoleNames(updatedNames);
      setSelectedRole(finalRoleName);
      setNewRoleName("");
      setRoleMessage("Role permissions saved successfully.");
    } catch (error) {
      console.error(error);
      setRoleMessage("Unable to save role permissions.");
    }
  };

  const resetRolePermissions = () => {
    setRolePermissions(createEmptyPermissions());
    setRoleMessage("");
  };

  return (
    <div className="w-full space-y-4 pb-6">
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-50 py-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Role Creation</h2>
          <p className="mt-1 text-xs text-slate-500">Create roles and assign menu permissions</p>
        </div>
      </div>

      <form className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" onSubmit={handleRoleSave}>
        <div className="mb-6 grid grid-cols-1 items-end gap-3 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">Role Name <span className="text-red-500">*</span></label>

            <select
              value={selectedRole}
              onChange={(e) => loadRole(e.target.value)}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              {roleNames.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          {selectedRole === "New Role" && (
            <div className="flex min-w-0 flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">Enter New Role Name <span className="text-red-500">*</span></label>
              <input
                value={newRoleName}
                onChange={(e) => setNewRoleName(e.target.value)}
                placeholder="Enter new role name"
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
              />
            </div>
          )}
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:text-slate-800 [&_p]:mt-1 [&_p]:text-xs [&_p]:text-slate-500 [&>span]:rounded-full [&>span]:bg-blue-50 [&>span]:px-3 [&>span]:py-1.5 [&>span]:text-xs [&>span]:font-semibold [&>span]:text-blue-700">
          <div>
            <h3>Menu Permissions</h3>
            <p>Select permissions for each menu description</p>
          </div>
          <span>{ROLE_MENU_ITEMS.length} Menus</span>
        </div>

        <div className="max-h-[560px] w-full overflow-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[520px] border-collapse text-xs [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-3 [&_th]:text-center [&_th]:font-semibold [&_th]:text-slate-600 [&_th:first-child]:w-[65%] [&_th:first-child]:text-left [&_td]:border-t [&_td]:border-slate-100 [&_td]:px-3 [&_td]:py-2 [&_td]:text-center [&_td:first-child]:text-left [&_td]:text-slate-600 [&_tbody_tr:hover]:bg-blue-50/50 [&_input]:h-4 [&_input]:w-4 [&_input]:accent-blue-600">
            <thead>
              <tr>
                <th>Menu Description <span className="text-red-500">*</span></th>
                <th>Add</th>
                <th>Edit</th>
                <th>Search</th>
              </tr>
            </thead>

            <tbody>
              {rolePermissions.map((item, index) => (
                <tr key={item.id}>
                  <td className="whitespace-nowrap">{item.menu}</td>

                  {["add", "edit", "search"].map((field) => (
                    <td key={field}>
                      <input
                        type="checkbox"
                        checked={!!item[field]}
                        onChange={(e) =>
                          handleRolePermission(
                            index,
                            field,
                            e.target.checked
                          )
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            * Mandatory field
          </span>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
              onClick={resetRolePermissions}
            >
              Reset
            </button>

            <button type="submit" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700">
              <Save size={15} />
              Save Role
            </button>
          </div>
        </div>

        {roleMessage && (
          <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">{roleMessage}</p>
        )}
      </form>
    </div>
  );
}
