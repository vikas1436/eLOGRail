import { useEffect, useState } from "react";
import {
  Building2,
  Upload,
  Save,
  RotateCcw,
  FileText,
  Eye,
  X,
} from "lucide-react";
import { readStorage } from "./setupUtils";

const initialForm = {
  companyCode: "",
  companyName: "",
  pan: "",
  tan: "",
  serviceTaxRegNo: "",
  financeMapCode: "",
  contactPerson: "",
  contactNumber: "",
  emailId: "",
  registeredAddress: "",
  companyWebsite: "",
  city: "",
  ciNo: "",
  state: "",
  country: "India",
  pin: "",
  documentType: "Import",
  logo: null,
};

const COMPANY_DOCUMENTS = [
  { key: "panCard", label: "PAN Card", required: true },
  { key: "gstCertificate", label: "GST Registration Certificate", required: false },
  { key: "addressProof", label: "Registered Office Address Proof", required: true },
  { key: "tanLetter", label: "TAN Allotment Letter", required: false },
];

const COMPANY_DOC_DB = "eLOGRailCompanyDocuments";
const COMPANY_DOC_STORE = "documents";

function openCompanyDocumentDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(COMPANY_DOC_DB, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(COMPANY_DOC_STORE)) {
        db.createObjectStore(COMPANY_DOC_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveCompanyDocumentBlob(key, file) {
  const db = await openCompanyDocumentDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(COMPANY_DOC_STORE, "readwrite");
    transaction.objectStore(COMPANY_DOC_STORE).put(file, key);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getCompanyDocumentBlob(key) {
  const db = await openCompanyDocumentDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(COMPANY_DOC_STORE, "readonly");
    const request = transaction.objectStore(COMPANY_DOC_STORE).get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

async function deleteCompanyDocumentBlob(key) {
  const db = await openCompanyDocumentDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(COMPANY_DOC_STORE, "readwrite");
    transaction.objectStore(COMPANY_DOC_STORE).delete(key);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

export default function CompanyDetails() {
  const [form, setForm] = useState(() => ({
    ...initialForm,
    ...readStorage("elograil_company_details", {}),
    logo: null,
  }));

  const [logoName, setLogoName] = useState("");
  const [message, setMessage] = useState("");
  const [companyDocuments, setCompanyDocuments] = useState({});

  useEffect(() => {
    let active = true;

    const loadDocuments = async () => {
      const metadata = readStorage("elograil_company_document_meta", {});
      const loaded = {};

      try {
        for (const [key, details] of Object.entries(metadata)) {
          const blob = await getCompanyDocumentBlob(key);
          if (blob) {
            loaded[key] = {
              ...details,
              url: URL.createObjectURL(blob),
            };
          }
        }
        if (active) setCompanyDocuments(loaded);
        else Object.values(loaded).forEach((doc) => URL.revokeObjectURL(doc.url));
      } catch (error) {
        console.error("Unable to load company documents:", error);
      }
    };

    loadDocuments();
    return () => {
      active = false;
    };
  }, []);

  const handleCompanyDocument = async (key, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
    if (!allowedTypes.includes(file.type)) {
      setMessage("Please upload a PDF, JPG or PNG document.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Each company document must be 5 MB or less.");
      e.target.value = "";
      return;
    }

    try {
      await saveCompanyDocumentBlob(key, file);
      setCompanyDocuments((prev) => {
        if (prev[key]?.url) URL.revokeObjectURL(prev[key].url);
        return {
          ...prev,
          [key]: {
            name: file.name,
            type: file.type,
            size: file.size,
            url: URL.createObjectURL(file),
          },
        };
      });
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Unable to upload document. Please try again.");
    }
    e.target.value = "";
  };

  const removeCompanyDocument = async (key) => {
    try {
      await deleteCompanyDocumentBlob(key);
      setCompanyDocuments((prev) => {
        if (prev[key]?.url) URL.revokeObjectURL(prev[key].url);
        const updated = { ...prev };
        delete updated[key];
        return updated;
      });
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Unable to remove document.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage("");
  };

  const handleLogo = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setMessage("Please select a PNG, JPG or WEBP logo.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Logo size must be less than 2 MB.");
      e.target.value = "";
      return;
    }

    setForm((prev) => ({ ...prev, logo: file }));
    setLogoName(file.name);
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const required = [
      "companyCode",
      "companyName",
      "pan",
      "tan",
      "serviceTaxRegNo",
      "contactPerson",
      "registeredAddress",
      "pin",
    ];

    if (required.some((key) => !String(form[key] || "").trim())) {
      setMessage("Please fill all mandatory fields.");
      return;
    }

    if (!companyDocuments.panCard || !companyDocuments.addressProof) {
      setMessage("Please upload the mandatory PAN Card and Registered Office Address Proof.");
      return;
    }

    try {
      localStorage.setItem(
        "elograil_company_details",
        JSON.stringify({ ...form, logo: null })
      );

      const documentMetadata = Object.fromEntries(
        Object.entries(companyDocuments).map(([key, doc]) => [
          key,
          { name: doc.name, type: doc.type, size: doc.size },
        ])
      );
      localStorage.setItem(
        "elograil_company_document_meta",
        JSON.stringify(documentMetadata)
      );

      setMessage("Company Details saved successfully.");
    } catch {
      setMessage("Unable to save company details.");
    }
  };

  const handleReset = async () => {
    setForm(initialForm);
    setLogoName("");
    setMessage("");

    try {
      await Promise.all(
        Object.keys(companyDocuments).map((key) => deleteCompanyDocumentBlob(key))
      );
      Object.values(companyDocuments).forEach((doc) => {
        if (doc.url) URL.revokeObjectURL(doc.url);
      });
      setCompanyDocuments({});
      localStorage.removeItem("elograil_company_document_meta");
    } catch (error) {
      console.error(error);
      setMessage("Company form reset, but some uploaded files could not be cleared.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Building2 size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Company Details</h2>
            <p className="mt-1 text-xs text-slate-500">Enter and manage your company information</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            onClick={handleReset}
          >
            <RotateCcw size={16} /> Reset
          </button>
          <button type="submit" className="inline-flex h-9 items-center gap-2 rounded-lg bg-blue-600 px-3 text-xs font-semibold text-white transition hover:bg-blue-700">
            <Save size={16} /> Save Details
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-4 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Company Information</h3>
            <p className="mt-1 text-xs text-slate-500">Basic registration and contact information</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_230px]">
          <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["companyCode", "Company Code", true],
              ["companyName", "Company Name", true],
              ["pan", "PAN", true],
              ["tan", "TAN", true],
              ["serviceTaxRegNo", "Service Tax Reg No", true],
              ["financeMapCode", "Finance Map Code"],
              ["contactPerson", "Contact Person", true],
              ["contactNumber", "Contact Number"],
              ["emailId", "Email ID"],
              ["registeredAddress", "Registered Address", true],
              ["companyWebsite", "Company Website"],
              ["ciNo", "CI No"],
              ["pin", "Pin", true],
            ].map(([name, label, required]) => (
              <div className="flex min-w-0 flex-col gap-1.5" key={name}>
                <label className="text-xs font-medium text-slate-600">
                  {label} {required && <span className="text-red-500">*</span>}
                </label>
                <input
                  name={name}
                  value={form[name] || ""}
                  onChange={handleChange}
                  placeholder={`Enter ${label}`}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                  required={!!required}
                  type={
                    name === "emailId"
                      ? "email"
                      : name === "contactNumber"
                      ? "tel"
                      : name === "companyWebsite"
                      ? "url"
                      : "text"
                  }
                />
              </div>
            ))}

            <div className="flex min-w-0 flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">City</label>
              <select name="city" value={form.city} onChange={handleChange} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-blue-400">
                <option value="">Select City</option>
                {["New Delhi", "Mumbai", "Surat", "Noida"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">State</label>
              <select name="state" value={form.state} onChange={handleChange} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-blue-400">
                <option value="">Select State</option>
                {["Delhi", "Maharashtra", "Gujarat", "Uttar Pradesh"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>

            <div className="flex min-w-0 flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">Country</label>
              <select name="country" value={form.country} onChange={handleChange} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-blue-400">
                <option value="India">India</option>
                <option value="USA">USA</option>
              </select>
            </div>

            <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
              <label>Logo</label>
              <label className="flex h-10 cursor-pointer items-center gap-2 overflow-hidden rounded-lg border border-dashed border-blue-300 bg-blue-50 px-3 text-xs font-medium text-blue-700 hover:bg-blue-100">
                <Upload size={19} />
                <span>{logoName || "Choose Company Logo"}</span>
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp"
                  className="hidden"
                  onChange={handleLogo}
                />
              </label>
              <small>PNG, JPG or WEBP (Max 2 MB)</small>
            </div>
          </div>

          <aside className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <h3 className="text-sm font-semibold text-slate-800">Select Document Type</h3>
            <p className="mt-1 text-xs text-slate-500">Select the applicable company document category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Import", "Export", "Domestic"].map((type) => (
                <label
                  key={type}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    form.documentType === type
                      ? "border-blue-400 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="documentType"
                    value={type}
                    checked={form.documentType === type}
                    onChange={handleChange}
                  />
                  <span className="hidden"></span>
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </aside>
        </div>

        {/* COMPANY DOCUMENT UPLOADS */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Company Documents</h3>
              <p className="mt-1 text-xs text-slate-500">
                Upload company certificates and address proof (PDF, JPG or PNG; maximum 5 MB each)
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
              {Object.keys(companyDocuments).length} / 4 Uploaded
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {COMPANY_DOCUMENTS.map((docType) => {
              const uploaded = companyDocuments[docType.key];
              return (
                <div
                  key={docType.key}
                  className="min-w-0 rounded-lg border border-slate-200 bg-white p-3"
                >
                  <div className="mb-3 flex items-start gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <FileText size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-700">{docType.label}</p>
                      <p className={`mt-1 text-[10px] font-semibold ${docType.required ? "text-red-600" : "text-slate-400"}`}>
                        {docType.required ? "Mandatory *" : "If applicable"}
                      </p>
                    </div>
                  </div>

                  {uploaded ? (
                    <div className="rounded-md bg-emerald-50 px-2.5 py-2">
                      <p className="truncate text-[11px] font-medium text-emerald-800" title={uploaded.name}>
                        {uploaded.name}
                      </p>
                      <p className="mt-0.5 text-[10px] text-emerald-700">
                        {(uploaded.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <a
                          href={uploaded.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:underline"
                        >
                          <Eye size={13} /> Preview
                        </a>
                        <button
                          type="button"
                          onClick={() => removeCompanyDocument(docType.key)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline"
                        >
                          <X size={13} /> Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="rounded-md border border-dashed border-slate-200 px-2 py-2 text-center text-[11px] text-slate-400">
                      No document uploaded
                    </p>
                  )}

                  <label className="mt-2 flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2 text-[11px] font-semibold text-blue-700 transition hover:bg-blue-100">
                    <Upload size={13} />
                    {uploaded ? "Replace Document" : "Upload Document"}
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                      className="hidden"
                      onChange={(e) => handleCompanyDocument(docType.key, e)}
                    />
                  </label>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span><strong>*</strong> Mandatory field</span>
          {message && <span className="font-medium text-blue-700">{message}</span>}
        </div>
      </div>
    </form>
  );
}
