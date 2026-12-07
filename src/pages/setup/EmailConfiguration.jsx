import { useState } from "react";
import { RotateCcw, Save, Edit, Trash2 } from "lucide-react";
import { readStorage } from "./setupUtils";

const EMAIL_TITLES = [
  "Advance Rake Planning",
  "Ageing Report",
  "Bank Master",
  "Base Depot Master",
  "Booking Cancel Report",
  "Booking Cancelation",
  "Booking Report Container Wise",
  "Brake Van",
  "Brokerage Report",
  "Bulk Upload Container",
  "Business Analysis",
  "Business Plan",
  "Cabotage Booking",
  "Change Password",
  "Change Request",
  "Chassis Stuffing",
  "Commodity Master",
  "Commodity Master Report",
  "Company Details",
  "Cont Lease Booking",
  "Container Empty Declaration",
  "Container Gate In Out",
  "Container Inventory",
  "Container Inventory Report",
  "Container Lease Details",
  "Container Master",
  "Container Pendency Report",
  "Container Position Report",
  "Container Transaction",
  "Cost Approval",
  "Cost Booking",
  "Credit Control Definition",
  "Credit Note Report",
  "Customer Classification",
  "Customer Discount Master",
  "Customer Ledger Report",
  "Customer Master",
  "Customer Master Report",
  "Customer Profile Creation",
  "Customer Services",
  "Damage Code Master",
  "DashBoard",
  "Domestic Booking",
  "Domestic Forwarding Note",
  "Edit Forwarding Note",
  "Email Configuration",
  "Exempted Commodity",
  "Exim Booking",
  "Exim Forwarding Note",
  "Gate In Out Container",
  "Gate In Pass",
  "Gate In Pendency Report",
  "Haulage Calculator",
  "Haulage Charges",
  "IWB Generation",
  "Inventory Management",
  "Invoice Dispatch Update",
  "Invoice Generation - Cabotage",
  "Invoice Generation Booking Wise",
  "Invoice Generation Train Wise",
  "Invoice Pending",
  "Invoice Report",
  "Ledger Statement",
  "Loaded Container Gate Out",
  "MIS Report",
  "Master Maintenance",
  "Master>>Customer Master",
  "Movement By Road",
  "Movement History - Container",
  "Movement History - Rake",
  "Payment Collection",
  "Profit Loss Report",
  "Provision Amount",
  "Provisional Report",
  "Rake Arrival & Departure",
  "Rake Discharging",
  "Rake Efficiency Report",
  "Rake Examination",
  "Rake Execution Report",
  "Rake Maintenance",
  "Rake Master",
  "Rake Planning",
  "Rake Turn Around Report",
  "Rake Wise Expense",
  "Rake Wise Revenue",
  "Rate Approval",
  "Rate Master",
  "Rate Summary Report",
  "Repo By Other CTO",
  "Role Creation",
  "Route Master",
  "Route Station Details",
  "Sales Call Log Monitoring",
  "Sales Revenue Register",
  "Sales Win Loss",
  "Search CR Note",
  "Search Cancelled Invoice",
  "Service Charges Approval",
  "Service Group",
  "Service Mode",
  "Service Request - Cost",
  "Service Request Booking - Invoice",
  "Service Request Cancellation",
  "Service Request Generated",
  "Service Request Pending",
  "Service Request Train - Invoice",
  "Service Tax Collected",
  "Stuff JobOrder Pendency",
  "TP Pendency Report",
  "TXR Details",
  "Tax Group Report",
  "Tax Head Creation",
  "Tax Head Group",
  "Terminal Location Mapping",
  "Terminal Master",
  "Terminal Master Report",
  "Terminal Position - Domestic",
  "Terminal Position - Exim",
  "Terminal Rake Report",
  "Terminal Service Charges",
  "Train Load Plan",
  "Train Position",
  "Train Position Report",
  "Train Position Updation",
  "Train Position Upload",
  "Train Summary Report",
  "Train Tally Sheet",
  "Transportation Rate",
  "Transportation Rate Approval",
  "User Creation",
  "User Login History",
  "Vendor Category",
  "Vendor Master",
  "Vendor Master Report",
  "Vendor Rate Master - Tpt",
  "Vendor Services",
  "Wagon Attachment-Detachment",
  "Wagon Days",
  "Wagon Master",
  "Wagon Type Master",
];

const emptyEmailForm = {
  title: "Advance Rake Planning",
  toEmail: "sushil@elogisol.in",
  ccEmail: "sushil@elogisol.in",
  bccEmail: "adarsh.kumar@elogisol.in",
  subject: "JKTI Test Mail",
  body: "",
};

export default function EmailConfiguration() {
  const [emailForm, setEmailForm] = useState(emptyEmailForm);

  const [emailConfigurations, setEmailConfigurations] = useState(() =>
    readStorage("elograil_email_configurations", [])
  );

  const [emailMessage, setEmailMessage] = useState("");

  const updateEmailField = (e) => {
    const { name, value } = e.target;

    setEmailForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setEmailMessage("");
  };

  const saveEmailConfiguration = (e) => {
    e.preventDefault();

    const record = {
      ...emailForm,
      id:
        emailConfigurations.find(
          (item) => item.title === emailForm.title
        )?.id || Date.now(),
    };

    const updated = [
      ...emailConfigurations.filter(
        (item) => item.title !== emailForm.title
      ),
      record,
    ];

    try {
      localStorage.setItem(
        "elograil_email_configurations",
        JSON.stringify(updated)
      );

      setEmailConfigurations(updated);
      setEmailMessage("Email Configuration saved successfully.");
    } catch (error) {
      console.error(error);
      setEmailMessage("Unable to save Email Configuration.");
    }
  };

  const editEmailConfiguration = (item) => {
    setEmailForm({
      ...emptyEmailForm,
      ...item,
    });

    setEmailMessage("");
  };

  const deleteEmailConfiguration = (id) => {
    if (!window.confirm("Delete this Email Configuration?")) return;

    const updated = emailConfigurations.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "elograil_email_configurations",
      JSON.stringify(updated)
    );

    setEmailConfigurations(updated);
    setEmailMessage("Email Configuration deleted.");
  };

  const resetEmailForm = () => {
    setEmailForm(emptyEmailForm);
    setEmailMessage("");
  };

  return (
    <div className="w-full space-y-4 pb-6">
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 py-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Email Configuration
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Configure email recipients and email templates
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={resetEmailForm}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw size={15} /> Reset
          </button>

          <button
            type="submit"
            form="email-configuration-form"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Save size={15} /> Save Configuration
          </button>
        </div>
      </div>

      <form
        id="email-configuration-form"
        onSubmit={saveEmailConfiguration}
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      >
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Email Details
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Enter the email template and recipient information
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* TITLE */}
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="text-xs font-medium text-slate-600">
              Title <span className="text-red-500">*</span>
            </label>

            <select
              name="title"
              value={emailForm.title}
              onChange={updateEmailField}
              required
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400"
            >
              {EMAIL_TITLES.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>

          {/* TO EMAIL */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              To Email ID <span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              name="toEmail"
              value={emailForm.toEmail}
              onChange={updateEmailField}
              placeholder="Enter To Email ID"
              required
              className="h-10 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
            />
          </div>

          {/* CC EMAIL */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Cc Email ID
            </label>

            <input
              type="email"
              name="ccEmail"
              value={emailForm.ccEmail}
              onChange={updateEmailField}
              placeholder="Enter Cc Email ID"
              className="h-10 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
            />
          </div>

          {/* BCC EMAIL */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Bcc Email ID
            </label>

            <input
              type="email"
              name="bccEmail"
              value={emailForm.bccEmail}
              onChange={updateEmailField}
              placeholder="Enter Bcc Email ID"
              className="h-10 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
            />
          </div>

          {/* SUBJECT */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Subject <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="subject"
              value={emailForm.subject}
              onChange={updateEmailField}
              placeholder="Enter Email Subject"
              required
              className="h-10 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
            />
          </div>

          {/* BODY */}
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="text-xs font-medium text-slate-600">
              Body
            </label>

            <textarea
              name="body"
              value={emailForm.body}
              onChange={updateEmailField}
              rows={9}
              placeholder="Enter Email Body..."
              className="w-full resize-y rounded-lg border border-slate-200 p-3 text-xs outline-none focus:border-blue-400"
            />
          </div>
        </div>

        {emailMessage && (
          <p className="mt-4 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            {emailMessage}
          </p>
        )}

        <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400">
          * Mandatory fields
        </div>
      </form>

      {/* SAVED EMAIL CONFIGURATIONS */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Saved Email Configurations
          </h3>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {emailConfigurations.length}
          </span>
        </div>

        <div className="max-h-[400px] overflow-auto">
          <table className="w-full min-w-[650px] border-collapse text-left text-xs">
            <thead className="sticky top-0 bg-slate-100 text-slate-600">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">To Email ID</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {emailConfigurations.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-slate-100 hover:bg-blue-50/50"
                >
                  <td className="px-4 py-3 font-medium text-slate-700">
                    {item.title}
                  </td>

                  <td className="px-4 py-3 text-slate-600">
                    {item.toEmail}
                  </td>

                  <td className="px-4 py-3 text-slate-600">
                    {item.subject}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => editEmailConfiguration(item)}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-blue-600 hover:bg-blue-50"
                        title="Edit"
                      >
                        <Edit size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteEmailConfiguration(item.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-red-500 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {emailConfigurations.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-4 py-8 text-center text-slate-400">
                    No Email Configurations saved yet.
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
