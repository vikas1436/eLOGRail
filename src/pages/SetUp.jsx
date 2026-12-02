
import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  Building2,
  Upload,
  Save,
  RotateCcw,
  FileText,
  FolderTree,
} from "lucide-react";

import { setupItems, createSlug } from "../components/Sidebar";

const initialCompanyForm = {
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
};

const defaultTaxHeads = [
  "Transportation of Goods by Road",
  "SGST",
  "IGST",
  "Custom Clearance",
  "CGST",
];

function getSavedCompany() {
  try {
    const saved = localStorage.getItem("elograil_company_details");
    return saved
      ? { ...initialCompanyForm, ...JSON.parse(saved) }
      : initialCompanyForm;
  } catch {
    return initialCompanyForm;
  }
}

function getSavedTaxHeads() {
  try {
    const saved = localStorage.getItem("elograil_tax_heads");

    return saved
      ? JSON.parse(saved)
      : defaultTaxHeads.map((name, index) => ({
          id: index + 1,
          taxHeadName: name,
          accountsMapCode: "",
        }));
  } catch {
    return defaultTaxHeads.map((name, index) => ({
      id: index + 1,
      taxHeadName: name,
      accountsMapCode: "",
    }));
  }
}

export default function SetUp() {
  const { slug } = useParams();

  const selectedItem = setupItems.find(
    (item) => createSlug(item.name) === slug
  );

  // COMPANY DETAILS STATES
  const [companyForm, setCompanyForm] = useState(getSavedCompany);
  const [logoFile, setLogoFile] = useState(null);
  const [logoName, setLogoName] = useState("");
  const [companyMessage, setCompanyMessage] = useState("");

  // TAX HEAD STATES
  const [taxHeads, setTaxHeads] = useState(getSavedTaxHeads);
  const [taxForm, setTaxForm] = useState({
    taxHeadName: "",
    accountsMapCode: "",
  });
  const [selectedTaxId, setSelectedTaxId] = useState(null);
  const [taxMessage, setTaxMessage] = useState("");

  if (!selectedItem) {
    return null;
  }

  // COMPANY FORM CHANGE
  const handleCompanyChange = (e) => {
    const { name, value } = e.target;

    setCompanyForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setCompanyMessage("");
  };

  // LOGO UPLOAD
  const handleLogo = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setCompanyMessage("Please select PNG, JPG or WEBP file.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setCompanyMessage("Logo size must be less than 2 MB.");
      e.target.value = "";
      return;
    }

    setLogoFile(file);
    setLogoName(file.name);
    setCompanyMessage("");
  };

  // SAVE COMPANY DETAILS
  const handleCompanySave = (e) => {
    e.preventDefault();

    const requiredFields = [
      "companyCode",
      "companyName",
      "pan",
      "tan",
      "serviceTaxRegNo",
      "contactPerson",
      "registeredAddress",
      "pin",
    ];

    const missing = requiredFields.find(
      (field) => !String(companyForm[field] || "").trim()
    );

    if (missing) {
      setCompanyMessage("Please fill all mandatory fields.");
      return;
    }

    try {
      localStorage.setItem(
        "elograil_company_details",
        JSON.stringify(companyForm)
      );

      setCompanyMessage("Company details saved successfully.");
    } catch (error) {
      console.error(error);
      setCompanyMessage("Unable to save company details.");
    }
  };

  // RESET COMPANY FORM
  const handleCompanyReset = () => {
    setCompanyForm(initialCompanyForm);
    setLogoFile(null);
    setLogoName("");
    setCompanyMessage("");
  };

  // TAX FORM CHANGE
  const handleTaxChange = (e) => {
    const { name, value } = e.target;

    setTaxForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setTaxMessage("");
  };

  // SAVE / UPDATE TAX HEAD
  const handleTaxSave = (e) => {
    e.preventDefault();

    if (
      !taxForm.taxHeadName.trim() ||
      !taxForm.accountsMapCode.trim()
    ) {
      setTaxMessage("Please fill all mandatory fields.");
      return;
    }

    let updatedHeads;

    if (selectedTaxId !== null) {
      updatedHeads = taxHeads.map((item) =>
        item.id === selectedTaxId
          ? { ...item, ...taxForm }
          : item
      );
    } else {
      updatedHeads = [
        ...taxHeads,
        {
          id: Date.now(),
          ...taxForm,
        },
      ];
    }

    try {
      localStorage.setItem(
        "elograil_tax_heads",
        JSON.stringify(updatedHeads)
      );

      setTaxHeads(updatedHeads);
      setTaxForm({
        taxHeadName: "",
        accountsMapCode: "",
      });
      setSelectedTaxId(null);
      setTaxMessage("Tax Head saved successfully.");
    } catch (error) {
      console.error(error);
      setTaxMessage("Unable to save Tax Head.");
    }
  };

  // SELECT TAX HEAD
  const handleTaxSelect = (item) => {
    setSelectedTaxId(item.id);

    setTaxForm({
      taxHeadName: item.taxHeadName,
      accountsMapCode: item.accountsMapCode,
    });

    setTaxMessage("");
  };

  // NEW TAX HEAD
  const handleNewTax = () => {
    setSelectedTaxId(null);

    setTaxForm({
      taxHeadName: "",
      accountsMapCode: "",
    });

    setTaxMessage("");
  };

  return (
    <div className="setup-page">

      {/* =================================
          COMPANY DETAILS
      ================================= */}

      {selectedItem.name === "Company Details" && (
        <form onSubmit={handleCompanySave}>

          <div className="company-page-header">
            <div className="company-heading">
              <div className="company-heading-icon">
                <Building2 size={22} />
              </div>

              <div>
                <h2>Company Details</h2>
                <p>Enter and manage your company information</p>
              </div>
            </div>

            <div className="company-header-actions">
              <button
                type="button"
                className="company-reset-button"
                onClick={handleCompanyReset}
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                type="submit"
                className="company-save-button"
              >
                <Save size={16} />
                Save Details
              </button>
            </div>
          </div>

          <div className="company-form-card">

            <div className="company-section-heading">
              <div>
                <h3>Company Information</h3>
                <p>Basic registration and contact information</p>
              </div>
            </div>

            <div className="company-form-layout">

              <div className="company-fields-grid">

                <div className="company-field">
                  <label>Company Code <span>*</span></label>
                  <input
                    name="companyCode"
                    value={companyForm.companyCode}
                    onChange={handleCompanyChange}
                    placeholder="Enter company code"
                    required
                  />
                </div>

                <div className="company-field">
                  <label>Company Name <span>*</span></label>
                  <input
                    name="companyName"
                    value={companyForm.companyName}
                    onChange={handleCompanyChange}
                    placeholder="Enter company name"
                    required
                  />
                </div>

                <div className="company-field">
                  <label>PAN <span>*</span></label>
                  <input
                    name="pan"
                    value={companyForm.pan}
                    onChange={handleCompanyChange}
                    placeholder="Enter PAN number"
                    required
                  />
                </div>

                <div className="company-field">
                  <label>TAN <span>*</span></label>
                  <input
                    name="tan"
                    value={companyForm.tan}
                    onChange={handleCompanyChange}
                    placeholder="Enter TAN number"
                    required
                  />
                </div>

                <div className="company-field">
                  <label>Service Tax Reg No <span>*</span></label>
                  <input
                    name="serviceTaxRegNo"
                    value={companyForm.serviceTaxRegNo}
                    onChange={handleCompanyChange}
                    placeholder="Enter service tax registration number"
                    required
                  />
                </div>

                <div className="company-field">
                  <label>Finance Map Code</label>
                  <input
                    name="financeMapCode"
                    value={companyForm.financeMapCode}
                    onChange={handleCompanyChange}
                    placeholder="Enter finance map code"
                  />
                </div>

                <div className="company-field">
                  <label>Contact Person <span>*</span></label>
                  <input
                    name="contactPerson"
                    value={companyForm.contactPerson}
                    onChange={handleCompanyChange}
                    placeholder="Enter contact person"
                    required
                  />
                </div>

                <div className="company-field">
                  <label>Contact Number</label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={companyForm.contactNumber}
                    onChange={handleCompanyChange}
                    placeholder="Enter contact number"
                  />
                </div>

                <div className="company-field">
                  <label>Email ID</label>
                  <input
                    type="email"
                    name="emailId"
                    value={companyForm.emailId}
                    onChange={handleCompanyChange}
                    placeholder="Enter email address"
                  />
                </div>

                <div className="company-field">
                  <label>Registered Address <span>*</span></label>
                  <input
                    name="registeredAddress"
                    value={companyForm.registeredAddress}
                    onChange={handleCompanyChange}
                    placeholder="Enter registered address"
                    required
                  />
                </div>

                <div className="company-field">
                  <label>Company Website</label>
                  <input
                    type="url"
                    name="companyWebsite"
                    value={companyForm.companyWebsite}
                    onChange={handleCompanyChange}
                    placeholder="https://example.com"
                  />
                </div>

                <div className="company-field">
                  <label>City</label>
                  <select
                    name="city"
                    value={companyForm.city}
                    onChange={handleCompanyChange}
                  >
                    <option value="">Select City</option>
                    <option value="New Delhi">New Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Surat">Surat</option>
                    <option value="Noida">Noida</option>
                  </select>
                </div>

                <div className="company-field">
                  <label>CI No</label>
                  <input
                    name="ciNo"
                    value={companyForm.ciNo}
                    onChange={handleCompanyChange}
                    placeholder="Enter CI number"
                  />
                </div>

                <div className="company-field">
                  <label>State</label>
                  <select
                    name="state"
                    value={companyForm.state}
                    onChange={handleCompanyChange}
                  >
                    <option value="">Select State</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                  </select>
                </div>

                <div className="company-field">
                  <label>Country</label>
                  <select
                    name="country"
                    value={companyForm.country}
                    onChange={handleCompanyChange}
                  >
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                  </select>
                </div>

                <div className="company-field">
                  <label>Pin <span>*</span></label>
                  <input
                    name="pin"
                    value={companyForm.pin}
                    onChange={handleCompanyChange}
                    placeholder="Enter PIN code"
                    required
                  />
                </div>

                <div className="company-field company-logo-field">
                  <label>Logo</label>

                  <label className="company-logo-upload">
                    <Upload size={19} />
                    <span>
                      {logoName || "Choose Company Logo"}
                    </span>

                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg,.webp"
                      onChange={handleLogo}
                    />
                  </label>

                  <small>PNG, JPG or WEBP (Max 2 MB)</small>
                </div>

              </div>

              <aside className="document-type-panel">
                <h3>Select Document Type</h3>
                <p>Select the applicable company document category</p>

                <div className="document-type-options">
                  {["Import", "Export", "Domestic"].map((type) => (
                    <label
                      key={type}
                      className={`document-type-option ${
                        companyForm.documentType === type ? "active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="documentType"
                        value={type}
                        checked={companyForm.documentType === type}
                        onChange={handleCompanyChange}
                      />

                      <span className="document-radio"></span>
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </aside>

            </div>

            <div className="company-form-footer">
              <span><strong>*</strong> Mandatory field</span>

              {companyMessage && (
                <span className="company-form-message">
                  {companyMessage}
                </span>
              )}
            </div>

          </div>
        </form>
      )}

      {/* =================================
          TAX HEAD CREATION
      ================================= */}

      {selectedItem.name === "Tax Head Creation" && (
        <div className="tax-head-page">

          <div className="tax-head-header">
            <div>
              <h2>Tax Head Master</h2>
              <p>Create and manage tax head information</p>
            </div>

            <button
              type="button"
              className="tax-new-button"
              onClick={handleNewTax}
            >
              + New Tax Head
            </button>
          </div>

          <div className="tax-head-layout">

            <div className="tax-form-card">
              <div className="tax-card-heading">
                <h3>
                  {selectedTaxId ? "Edit Tax Head" : "Tax Head Details"}
                </h3>
                <p>Enter tax head and accounts mapping information</p>
              </div>

              <form onSubmit={handleTaxSave}>

                <div className="tax-field">
                  <label>Tax Head Name <span>*</span></label>
                  <input
                    name="taxHeadName"
                    value={taxForm.taxHeadName}
                    onChange={handleTaxChange}
                    placeholder="Enter tax head name"
                    required
                  />
                </div>

                <div className="tax-field">
                  <label>Accounts Map Code <span>*</span></label>
                  <input
                    name="accountsMapCode"
                    value={taxForm.accountsMapCode}
                    onChange={handleTaxChange}
                    placeholder="Enter accounts map code"
                    required
                  />
                </div>

                <div className="tax-form-actions">
                  <button
                    type="button"
                    className="tax-clear-button"
                    onClick={handleNewTax}
                  >
                    Clear
                  </button>

                  <button type="submit" className="tax-save-button">
                    {selectedTaxId ? "Update Tax Head" : "Save Tax Head"}
                  </button>
                </div>

                {taxMessage && (
                  <p className="tax-message">{taxMessage}</p>
                )}

                <div className="tax-mandatory-note">
                  <span>*</span> Mandatory field
                </div>

              </form>
            </div>

            <div className="tax-tree-card">
              <div className="tax-card-heading">
                <h3>Tax Head List</h3>
                <p>Select a tax head to view or edit its details</p>
              </div>

              <div className="tax-tree-list">

                <div className="tax-tree-root">
                  <span className="tax-tree-folder">▾</span>
                  <strong>Tax Heads</strong>
                  <span className="tax-tree-count">{taxHeads.length}</span>
                </div>

                {taxHeads.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`tax-tree-item ${
                      selectedTaxId === item.id ? "selected" : ""
                    }`}
                    onClick={() => handleTaxSelect(item)}
                  >
                    <span className="tax-tree-branch">├</span>
                    <FileText size={15} className="tax-tree-icon" />
                    <span className="tax-tree-name">
                      {item.taxHeadName}
                    </span>
                    <span className="tax-tree-arrow">›</span>
                  </button>
                ))}

                {taxHeads.length === 0 && (
                  <p className="tax-empty">No tax heads available.</p>
                )}

              </div>
            </div>

          </div>
        </div>
      )}

      {/* =================================
          OTHER SETUP MODULES
      ================================= */}

      {selectedItem.name !== "Company Details" &&
        selectedItem.name !== "Tax Head Creation" && (
          <div className="module-workspace">
            <div className="module-page-heading">
              <FolderTree size={21} />
              <h2>{selectedItem.name}</h2>
            </div>
          </div>
        )}

    </div>
  );
}
