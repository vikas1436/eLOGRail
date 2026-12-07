
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { setupItems, createSlug } from "../components/Sidebar";
import {
  Building2,
  Upload,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Edit,
  FolderTree,
  FileText,
  Eye,
  X,
} from "lucide-react";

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

const defaultTaxHeads = [
  "Transportation of Goods by Road",
  "SGST",
  "IGST",
  "Custom Clearance",
  "CGST",
];


//Roll Creation 
const createEmptyTaxGroup = () => ({
  taxGroupCode: "",
  validFrom: "",
  validTo: "",
  rows: Array.from({ length: 12 }, () => ({
    taxHead: "",
    percentage: "",
  })),
});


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


// EMAIL CONFIGURATION TITLES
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

// USER MASTER OPTIONS
const USER_MASTER_ROLES = [
  "ADMINISTRATOR",
  "ADMIN",
  "PORT",
  "FINANCE",
  "OPERATION",
  "RAIL",
  "SALES",
  "MANAGEMENT",
  "Director",
  "FINANCE_HEAD",
  "FBD_USER",
  "New Role",
];

const USER_MASTER_TERMINALS = [
  "Associated Container Terminals Limited",
  "MKPP",
  "J NEHRU PORT TRUST",
  "MUNDRA PORTCONTAINER TERMINAL",
];

const INITIAL_USER_IDS = [
  "ONE", "MIS", "akant", "amit", "anurag", "Arun", "arvind",
  "Ashish", "ashok", "Austin", "adutta", "Avneet", "bharat",
  "bhavin", "CHANDANMATP", "COSCOSHIP", "Chandank",
  "Chanderpal", "FBDOPS1", "FBDOPS2", "Gajender", "gaurav",
  "Gauravm", "Himanshu", "hitendra", "ISHAN", "jignesh",
  "Karikalan", "MAJHA", "MSCMED", "MJHA", "Mansi", "Mohit",
  "NAVIOSHIP", "nitins", "naveen", "nishant", "POONAM",
  "prabhkaran", "pratichi", "Priyanshu", "rkshukla", "CH0226",
  "rsingh", "rajkumar", "fincon", "rajesh", "Rajeshfin",
  "rajiv", "rakeshs", "Raveesh", "rupesh", "SUPPORT",
  "SUPPORT1", "SURAJ", "sales", "shigeo", "shiro", "sshukla",
  "tadatsugu", "Tanu", "umas", "virendra", "admin",
  "akanksha", "gauravb", "PCHAUDARY", "raj esht",
];

const createEmptyUser = () => ({
  userId: "",
  password: "",
  userName: "",
  emailId: "support@trac1.in",
  department: "OPERATION",
  designation: "CEO",
  userType: "INTERNAL",
  activeUser: true,
  regMA1: false,
  regMA2: false,
  roles: [],
  terminals: [],
});

const createEmptyPermissions = () =>
  ROLE_MENU_ITEMS.map((menu, index) => ({
    id: index,
    menu,
    add: false,
    edit: false,
    search: false,
  }));


function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}


//TERMINAL_MAPPING_OPTIONS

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


//CUSTOMER_SERVICE
const CUSTOMER_SERVICE_NAMES = [
  "ACCESS CHARGES - EMPTY",
  "Additional Rail Freight",
  "BSS Charges",
  "CONSIGNMENT FEES FOR METI JAPAN",
  "Cargo handling services",
  "Consultancy Services",
  "Container repair and Maintenance",
  "Custom clearance charges",
  "FUMIGATION CHARGES",
  "Handling Charges",
  "LIFT OFF/ON CHARGES (EMPTY)",
  "Management and Business Consultancy Services",
  "PORT CONGESTION SURCHARGE",
  "Port Handling Charges",
  "Rail Freight",
  "Rail Freight (Non Taxable)",
  "Rail Freight Empty 5%",
  "RailFreight",
  "Rake Rent Charges",
  "SLOT CHARGES",
  "TERMINAL ACCESS CHARGES",
  "TERMINAL HANDLING CHARGES",
  "TERMINAL HANDLING CHARGES - EMPTY",
  "TERMINAL SERVICE CHARGES - EMPTY",
  "TERMINAL SERVICE CHARGES - LOADED",
  "TRAVELLING CHARGES JAPAN",
  "TXR CHARGES",
  "Terminal Service Charges",
  "Transportation Charges",
  "Transportation Charges (Reimbursement Charges)",
];

const createEmptyCustomerService = () => ({
  serviceCode: "EM-1",
  serviceName: "ACCESS CHARGES - EMPTY",
  taxGroup: "Service_Tax_Custom Clearance",
  applicableTax: "100",
  accountsMapCode: "10003",
  uom: "CONTAINER",
  interstateServiceName: "",
  intrastateServiceName: "",
});


export default function SetUp() {
  const { slug } = useParams();

  const selectedItem = setupItems.find(
    (item) => createSlug(item.name) === slug
  );

  // COMPANY DETAILS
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

  // TAX HEAD CREATION
  const [taxHeads, setTaxHeads] = useState(() =>
    readStorage(
      "elograil_tax_heads",
      defaultTaxHeads.map((name, index) => ({
        id: index + 1,
        taxHeadName: name,
        accountsMapCode: "",
      }))
    )
  );

  const [taxHeadForm, setTaxHeadForm] = useState({
    taxHeadName: "",
    accountsMapCode: "",
  });

  const [editingTaxHead, setEditingTaxHead] = useState(null);
  const [taxHeadMessage, setTaxHeadMessage] = useState("");

  const saveTaxHeads = (updated) => {
    setTaxHeads(updated);
    localStorage.setItem("elograil_tax_heads", JSON.stringify(updated));
  };

  const handleTaxHeadSave = (e) => {
    e.preventDefault();

    if (!taxHeadForm.taxHeadName.trim()) {
      setTaxHeadMessage("Tax Head Name is required.");
      return;
    }

    let updated;

    if (editingTaxHead !== null) {
      updated = taxHeads.map((item) =>
        item.id === editingTaxHead
          ? { ...item, ...taxHeadForm }
          : item
      );
    } else {
      updated = [
        ...taxHeads,
        {
          id: Date.now(),
          ...taxHeadForm,
        },
      ];
    }

    saveTaxHeads(updated);
    setTaxHeadForm({ taxHeadName: "", accountsMapCode: "" });
    setEditingTaxHead(null);
    setTaxHeadMessage("Tax Head saved successfully.");
  };

  const editTaxHead = (item) => {
    setTaxHeadForm({
      taxHeadName: item.taxHeadName,
      accountsMapCode: item.accountsMapCode || "",
    });
    setEditingTaxHead(item.id);
    setTaxHeadMessage("");
  };

  const deleteTaxHead = (id) => {
    if (!window.confirm("Delete this Tax Head?")) return;
    saveTaxHeads(taxHeads.filter((item) => item.id !== id));
  };

  const clearTaxHead = () => {
    setTaxHeadForm({ taxHeadName: "", accountsMapCode: "" });
    setEditingTaxHead(null);
    setTaxHeadMessage("");
  };

  // TAX HEAD GROUP
  const [taxGroups, setTaxGroups] = useState(() =>
    readStorage("elograil_tax_groups", [])
  );

  const [groupForm, setGroupForm] = useState(createEmptyTaxGroup);
  const [editingGroup, setEditingGroup] = useState(null);
  const [groupMessage, setGroupMessage] = useState("");

  const saveTaxGroups = (updated) => {
    setTaxGroups(updated);
    localStorage.setItem("elograil_tax_groups", JSON.stringify(updated));
  };

  const updateGroupField = (e) => {
    const { name, value } = e.target;
    setGroupForm((prev) => ({ ...prev, [name]: value }));
    setGroupMessage("");
  };

  const updateGroupRow = (index, field, value) => {
    setGroupForm((prev) => ({
      ...prev,
      rows: prev.rows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      ),
    }));
  };

  const addGroupRow = () => {
    setGroupForm((prev) => ({
      ...prev,
      rows: [...prev.rows, { taxHead: "", percentage: "" }],
    }));
  };

  const removeGroupRow = (index) => {
    setGroupForm((prev) => ({
      ...prev,
      rows: prev.rows.filter((_, i) => i !== index),
    }));
  };

  const clearGroup = () => {
    setGroupForm(createEmptyTaxGroup());
    setEditingGroup(null);
    setGroupMessage("");
  };

  const editGroup = (group) => {
    setGroupForm({
      taxGroupCode: group.taxGroupCode,
      validFrom: group.validFrom,
      validTo: group.validTo,
      rows: group.rows?.length
        ? group.rows
        : [{ taxHead: "", percentage: "" }],
    });
    setEditingGroup(group.id);
    setGroupMessage("");
  };

  const saveGroup = (e) => {
    e.preventDefault();

    if (
      !groupForm.taxGroupCode.trim() ||
      !groupForm.validFrom ||
      !groupForm.validTo
    ) {
      setGroupMessage("Please fill all mandatory fields.");
      return;
    }

    if (groupForm.validTo < groupForm.validFrom) {
      setGroupMessage("Valid To must be after Valid From.");
      return;
    }

    const filledRows = groupForm.rows.filter(
      (row) => row.taxHead || row.percentage !== ""
    );

    const invalidRow = filledRows.some(
      (row) =>
        !row.taxHead ||
        row.percentage === "" ||
        Number(row.percentage) < 0 ||
        Number(row.percentage) > 100
    );

    if (invalidRow) {
      setGroupMessage(
        "Please select Tax Head and enter percentage between 0 and 100."
      );
      return;
    }

    const duplicate = taxGroups.some(
      (group) =>
        group.taxGroupCode.toLowerCase() ===
          groupForm.taxGroupCode.trim().toLowerCase() &&
        group.id !== editingGroup
    );

    if (duplicate) {
      setGroupMessage("This Tax Group Code already exists.");
      return;
    }

    const record = {
      ...groupForm,
      taxGroupCode: groupForm.taxGroupCode.trim(),
      rows: filledRows,
      id: editingGroup || Date.now(),
    };

    const updated = editingGroup
      ? taxGroups.map((group) =>
          group.id === editingGroup ? record : group
        )
      : [...taxGroups, record];

    saveTaxGroups(updated);
    clearGroup();
    setGroupMessage("Tax Group saved successfully.");
  };

  const deleteGroup = (id) => {
    if (!window.confirm("Delete this Tax Group?")) return;
    saveTaxGroups(taxGroups.filter((group) => group.id !== id));
  };

  // ROLE CREATION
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

  // USER MASTER
  const [userForm, setUserForm] = useState(createEmptyUser);

  const [users, setUsers] = useState(() =>
    readStorage(
      "elograil_user_master",
      INITIAL_USER_IDS.map((userId) => ({
        ...createEmptyUser(),
        userId,
        userName: userId,
      }))
    )
  );

  const [editingUser, setEditingUser] = useState(null);
  const [userMessage, setUserMessage] = useState("");
  const [userSearch, setUserSearch] = useState("");

  const updateUserField = (e) => {
    const { name, value, type, checked } = e.target;

    setUserForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setUserMessage("");
  };

  const toggleUserSelection = (field, value) => {
    setUserForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));

    setUserMessage("");
  };

  const clearUserForm = () => {
    setUserForm(createEmptyUser());
    setEditingUser(null);
    setUserMessage("");
  };

  const saveUser = (e) => {
    e.preventDefault();

    if (
      !userForm.userId.trim() ||
      !userForm.password ||
      !userForm.userName.trim()
    ) {
      setUserMessage("Please fill all mandatory fields.");
      return;
    }

    if (userForm.roles.length === 0) {
      setUserMessage("Please select at least one Role.");
      return;
    }

    if (userForm.terminals.length === 0) {
      setUserMessage("Please select at least one Terminal.");
      return;
    }

    const duplicate = users.some(
      (user) =>
        user.userId.toLowerCase() === userForm.userId.trim().toLowerCase() &&
        user.userId !== editingUser
    );

    if (duplicate) {
      setUserMessage("This User ID already exists.");
      return;
    }

    const record = {
      ...userForm,
      userId: userForm.userId.trim(),
      userName: userForm.userName.trim(),
    };

    const updated = editingUser
      ? users.map((user) =>
          user.userId === editingUser ? record : user
        )
      : [...users, record];

    try {
      localStorage.setItem("elograil_user_master", JSON.stringify(updated));
      setUsers(updated);
      clearUserForm();
      setUserMessage("User saved successfully.");
    } catch (error) {
      console.error(error);
      setUserMessage("Unable to save user.");
    }
  };

  const editUser = (user) => {
    setUserForm({
      ...createEmptyUser(),
      ...user,
      roles: user.roles || [],
      terminals: user.terminals || [],
    });

    setEditingUser(user.userId);
    setUserMessage("");
  };

  const deleteUser = (userId) => {
    if (!window.confirm("Delete this user?")) return;

    const updated = users.filter((user) => user.userId !== userId);

    localStorage.setItem("elograil_user_master", JSON.stringify(updated));
    setUsers(updated);

    if (editingUser === userId) {
      clearUserForm();
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.userId} ${user.userName} ${user.emailId}`
      .toLowerCase()
      .includes(userSearch.toLowerCase())
  );

  // EMAIL CONFIGURATION
const emptyEmailForm = {
  title: "Advance Rake Planning",
  toEmail: "sushil@elogisol.in",
  ccEmail: "sushil@elogisol.in",
  bccEmail: "adarsh.kumar@elogisol.in",
  subject: "JKTI Test Mail",
  body: "",
};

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

{/* RAKE MAINTENANCE */}

const createEmptyExam = () => ({
  examId: "",
  examType: "",
  validityDays: "",
  validityKm: "",
});

const [examForm, setExamForm] = useState(createEmptyExam());

const [examRecords, setExamRecords] = useState(() => {
  return readStorage("elograil_rake_maintenance", []);
});

const [examMessage, setExamMessage] = useState("");

const [editingExamId, setEditingExamId] = useState(null);

const updateExamField = (field, value) => {
  setExamForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};

const resetExamForm = () => {
  setExamForm(createEmptyExam());
  setEditingExamId(null);
  setExamMessage("");
};

const saveExam = () => {
  if (
    !examForm.examType.trim() ||
    !examForm.validityDays ||
    !examForm.validityKm
  ) {
    setExamMessage("Please fill all mandatory fields.");
    return;
  }

  let updatedRecords;

  if (editingExamId !== null) {
    updatedRecords = examRecords.map((item) =>
      item.examId === editingExamId
        ? { ...examForm, examId: editingExamId }
        : item
    );
  } else {
    const nextNumber =
      examRecords.reduce((max, item) => {
        const number = Number(
          String(item.examId).replace("EXAM", "")
        );
        return Math.max(max, number || 0);
      }, 0) + 1;

    const newRecord = {
      ...examForm,
      examId: `EXAM${String(nextNumber).padStart(3, "0")}`,
    };

    updatedRecords = [...examRecords, newRecord];
  }

  setExamRecords(updatedRecords);
  localStorage.setItem(
    "elograil_rake_maintenance",
    JSON.stringify(updatedRecords)
  );

  setExamMessage("Rake Maintenance saved successfully.");
  setExamForm(createEmptyExam());
  setEditingExamId(null);
};

const editExam = (record) => {
  setExamForm({
    ...record,
  });
  setEditingExamId(record.examId);
  setExamMessage("");
};

const deleteExam = (examId) => {
  if (!window.confirm("Are you sure you want to delete this record?")) {
    return;
  }

  const updatedRecords = examRecords.filter(
    (item) => item.examId !== examId
  );

  setExamRecords(updatedRecords);
  localStorage.setItem(
    "elograil_rake_maintenance",
    JSON.stringify(updatedRecords)
  );

  setExamMessage("Record deleted successfully.");
};

{/* VENDOR SERVICE */}

const VENDOR_SERVICE_NAMES = [
  "ACTL-ACCESS",
  "ACTL-FUEL CHARGES",
  "ACTL-HANDLING CHARGEDS",
  "ACTL-SERVICE CHARGES",
  "CTO GROUND RENT 18%",
  "CTO OTHER OPERATIONAL EXPENSES",
  "CTO OTHER RAIL HAULAGE CHARGES",
  "CTO RAIL HAULAGE CHARGES @12%",
  "CTO RAIL HAULAGE CHARGES @5%",
  "CTO RAKES RENT",
  "CTO SHUNTING CHARGES",
  "CTO SIDING CHARGES",
  "CTO STABLING CHARGES",
  "CTO SURVEY EXPENSES 18%",
  "CTO TERMINAL ACCESS CHARGES",
  "CTO THC & TSC PASS ON COST",
  "CTO TRANSPORTATION CHARGES",
  "MBV/ DGRN HANDLING",
  "OCTOPUS HANDLING",
  "PIDC",
  "PORT HANDLING CHARGES",
  "PORT SERVICE CHARGES",
  "Port-Survey Charges",
  "Survey Charges",
  "TXR CHARGES",
];

const createEmptyVendorService = () => ({
  serviceCode: "",
  serviceName: "",
  taxGroup: "IGST-THC",
  accountsMapCode: "",
  uom: "CONTAINER",
});

const [vendorServiceForm, setVendorServiceForm] = useState({
  serviceCode: "GRO",
  serviceName: "CTO GROUND RENT 18%",
  taxGroup: "IGST-THC",
  accountsMapCode: "100",
  uom: "CONTAINER",
});

const [vendorServices, setVendorServices] = useState(() =>
  readStorage("elograil_vendor_services", [])
);

const [editingVendorService, setEditingVendorService] = useState(null);
const [vendorServiceMessage, setVendorServiceMessage] = useState("");

const updateVendorServiceField = (field, value) => {
  setVendorServiceForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};

const resetVendorServiceForm = () => {
  setVendorServiceForm(createEmptyVendorService());
  setEditingVendorService(null);
  setVendorServiceMessage("");
};

const saveVendorService = () => {
  const { serviceCode, serviceName, taxGroup } = vendorServiceForm;

  if (
    !serviceCode.trim() ||
    !serviceName.trim() ||
    !taxGroup.trim()
  ) {
    setVendorServiceMessage("Please fill all mandatory fields.");
    return;
  }

  const updatedServices = editingVendorService
    ? vendorServices.map((item) =>
        item.serviceCode === editingVendorService
          ? { ...vendorServiceForm }
          : item
      )
    : [...vendorServices, { ...vendorServiceForm }];

  setVendorServices(updatedServices);

  localStorage.setItem(
    "elograil_vendor_services",
    JSON.stringify(updatedServices)
  );

  setVendorServiceMessage("Vendor Service saved successfully.");
  resetVendorServiceForm();
};

const editVendorService = (record) => {
  setVendorServiceForm({ ...record });
  setEditingVendorService(record.serviceCode);
  setVendorServiceMessage("");
};

const deleteVendorService = (serviceCode) => {
  if (!window.confirm("Are you sure you want to delete this service?")) {
    return;
  }

  const updatedServices = vendorServices.filter(
    (item) => item.serviceCode !== serviceCode
  );

  setVendorServices(updatedServices);

  localStorage.setItem(
    "elograil_vendor_services",
    JSON.stringify(updatedServices)
  );

  setVendorServiceMessage("Vendor Service deleted successfully.");
};

const selectVendorServiceName = (name) => {
  setVendorServiceForm((prev) => ({
    ...prev,
    serviceName: name,
  }));
  setVendorServiceMessage("");
};

{/* SERVICE_MODE */}
const SERVICE_MODE_NAMES = [
  "CFS",
  "CHASSIS TO CHASSIS",
  "CHASSIS TO DOOR",
  "CHASSIS TO TERMINAL",
  "DOOR TO CHASSIS",
  "DOOR TO DOOR",
  "DOOR TO TERMINAL",
  "FACTORY",
  "FACTORY TO PORT",
  "FREIGHT",
  "HUB AND SPOKE",
  "PORT TO DOOR",
  "PORT TO TERMINAL",
  "RECO",
  "TERMINAL",
  "TERMINAL TO CHASSIS",
  "TERMINAL TO DOOR",
  "TERMINAL TO PORT",
  "TERMINAL TO TERMINAL",
];

const createEmptyServiceMode = () => ({
  serviceModeId: "",
  serviceMode: "",
  documentTypeMode: "",
});

const [serviceModeForm, setServiceModeForm] = useState(
  createEmptyServiceMode()
);

const [serviceModeRecords, setServiceModeRecords] = useState(() =>
  readStorage("elograil_service_modes", [])
);

const [editingServiceModeId, setEditingServiceModeId] = useState(null);
const [serviceModeMessage, setServiceModeMessage] = useState("");

const updateServiceModeField = (field, value) => {
  setServiceModeForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};

const resetServiceModeForm = () => {
  setServiceModeForm(createEmptyServiceMode());
  setEditingServiceModeId(null);
  setServiceModeMessage("");
};

const saveServiceMode = () => {
  if (!serviceModeForm.serviceMode.trim()) {
    setServiceModeMessage("Please select Service Mode.");
    return;
  }

  const duplicate = serviceModeRecords.some(
    (item) =>
      item.serviceMode.toLowerCase() ===
        serviceModeForm.serviceMode.toLowerCase() &&
      item.serviceModeId !== editingServiceModeId
  );

  if (duplicate) {
    setServiceModeMessage("This Service Mode already exists.");
    return;
  }

  let updatedRecords;

  if (editingServiceModeId !== null) {
    updatedRecords = serviceModeRecords.map((item) =>
      item.serviceModeId === editingServiceModeId
        ? { ...serviceModeForm, serviceModeId: editingServiceModeId }
        : item
    );
  } else {
    const nextNumber =
      serviceModeRecords.reduce((max, item) => {
        const number = Number(
          String(item.serviceModeId).replace("SM", "")
        );
        return Math.max(max, number || 0);
      }, 0) + 1;

    const newRecord = {
      ...serviceModeForm,
      serviceModeId: `SM${String(nextNumber).padStart(3, "0")}`,
    };

    updatedRecords = [...serviceModeRecords, newRecord];
  }

  setServiceModeRecords(updatedRecords);
  localStorage.setItem(
    "elograil_service_modes",
    JSON.stringify(updatedRecords)
  );

  setServiceModeMessage("Service Mode saved successfully.");
  resetServiceModeForm();
};

const editServiceMode = (record) => {
  setServiceModeForm({ ...record });
  setEditingServiceModeId(record.serviceModeId);
  setServiceModeMessage("");
};

const deleteServiceMode = (serviceModeId) => {
  if (!window.confirm("Are you sure you want to delete this Service Mode?")) {
    return;
  }

  const updatedRecords = serviceModeRecords.filter(
    (item) => item.serviceModeId !== serviceModeId
  );

  setServiceModeRecords(updatedRecords);
  localStorage.setItem(
    "elograil_service_modes",
    JSON.stringify(updatedRecords)
  );

  setServiceModeMessage("Service Mode deleted successfully.");
};

{/* SERVICE GROUP */}

const SERVICE_GROUP_OPTIONS = [
  "ACCESS CHARGES - EMPTY",
  "Additional Rail Freight",
  "BSS Charges",
  "CONSIGNMENT FEES FOR METI JAPAN",
  "Cargo handling services",
  "Consultancy Services",
  "Container repair and Maintenance",
  "Custom clearance charges",
  "FUMIGATION CHARGES",
  "Handling Charges",
  "LIFT OFF/ON CHARGES (EMPTY)",
  "Management and Business Consultancy Services",
  "PORT CONGESTION SURCHARGE",
  "Port Handling Charges",
  "Rail Freight",
  "Rail Freight (Non Taxable)",
  "Rail Freight Empty 5%",
  "RailFreight",
  "Rake Rent Charges",
  "SLOT CHARGES",
  "TERMINAL ACCESS CHARGES",
  "TERMINAL HANDLING CHARGES",
  "TERMINAL HANDLING CHARGES - EMPTY",
  "TERMINAL SERVICE CHARGES - EMPTY",
  "TERMINAL SERVICE CHARGES - LOADED",
  "TRAVELLING CHARGES JAPAN",
  "TXR CHARGES",
  "Terminal Service Charges",
  "Transportation Charges",
  "Transportation Charges (Reimbursement Charges)",
];

const createEmptyServiceGroup = () => ({
  serviceGroupName: "",
  services: [],
});

const [serviceGroupForm, setServiceGroupForm] = useState(
  createEmptyServiceGroup()
);

const [serviceGroupRecords, setServiceGroupRecords] = useState(() =>
  readStorage("elograil_service_groups", [])
);

const [editingServiceGroupId, setEditingServiceGroupId] = useState(null);
const [serviceGroupMessage, setServiceGroupMessage] = useState("");

const updateServiceGroupName = (value) => {
  setServiceGroupForm((prev) => ({
    ...prev,
    serviceGroupName: value,
  }));
};

const toggleGroupService = (service) => {
  setServiceGroupForm((prev) => ({
    ...prev,
    services: prev.services.includes(service)
      ? prev.services.filter((item) => item !== service)
      : [...prev.services, service],
  }));
};

const resetServiceGroupForm = () => {
  setServiceGroupForm(createEmptyServiceGroup());
  setEditingServiceGroupId(null);
  setServiceGroupMessage("");
};

const saveServiceGroup = () => {
  if (!serviceGroupForm.serviceGroupName.trim()) {
    setServiceGroupMessage("Please enter Service Group Name.");
    return;
  }

  if (serviceGroupForm.services.length === 0) {
    setServiceGroupMessage("Please select at least one Service.");
    return;
  }

  const duplicate = serviceGroupRecords.some(
    (item) =>
      item.serviceGroupName.toLowerCase() ===
        serviceGroupForm.serviceGroupName.trim().toLowerCase() &&
      item.id !== editingServiceGroupId
  );

  if (duplicate) {
    setServiceGroupMessage("Service Group Name already exists.");
    return;
  }

  let updatedRecords;

  if (editingServiceGroupId !== null) {
    updatedRecords = serviceGroupRecords.map((item) =>
      item.id === editingServiceGroupId
        ? { ...serviceGroupForm, id: editingServiceGroupId }
        : item
    );
  } else {
    const newRecord = {
      ...serviceGroupForm,
      id: `SG${Date.now()}`,
    };

    updatedRecords = [...serviceGroupRecords, newRecord];
  }

  setServiceGroupRecords(updatedRecords);

  localStorage.setItem(
    "elograil_service_groups",
    JSON.stringify(updatedRecords)
  );

  setServiceGroupMessage("Service Group saved successfully.");
  resetServiceGroupForm();
};

const editServiceGroup = (record) => {
  setServiceGroupForm({
    serviceGroupName: record.serviceGroupName,
    services: [...record.services],
  });

  setEditingServiceGroupId(record.id);
  setServiceGroupMessage("");
};

const deleteServiceGroup = (id) => {
  if (!window.confirm("Are you sure you want to delete this Service Group?")) {
    return;
  }

  const updatedRecords = serviceGroupRecords.filter(
    (item) => item.id !== id
  );

  setServiceGroupRecords(updatedRecords);

  localStorage.setItem(
    "elograil_service_groups",
    JSON.stringify(updatedRecords)
  );

  setServiceGroupMessage("Service Group deleted successfully.");
};

  // TERMINAL-LOCATION MAPPING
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


    // CUSTOMER SERVICES
  const [customerServiceForm, setCustomerServiceForm] = useState(
    createEmptyCustomerService()
  );

  const [customerServices, setCustomerServices] = useState(() =>
    readStorage("elograil_customer_services", [])
  );

  const [editingCustomerService, setEditingCustomerService] = useState(null);
  const [customerServiceMessage, setCustomerServiceMessage] = useState("");

  const updateCustomerServiceField = (field, value) => {
    setCustomerServiceForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetCustomerServiceForm = () => {
    setCustomerServiceForm(createEmptyCustomerService());
    setEditingCustomerService(null);
    setCustomerServiceMessage("");
  };

  const saveCustomerService = () => {
    const {
      serviceCode,
      serviceName,
      taxGroup,
      applicableTax,
      accountsMapCode,
      uom,
    } = customerServiceForm;

    if (
      !serviceCode.trim() ||
      !serviceName ||
      !taxGroup.trim() ||
      !applicableTax.trim() ||
      !accountsMapCode.trim() ||
      !uom.trim()
    ) {
      setCustomerServiceMessage("Please fill all mandatory fields.");
      return;
    }

    const duplicate = customerServices.some(
      (item) =>
        item.serviceCode.toLowerCase() === serviceCode.trim().toLowerCase() &&
        item.id !== editingCustomerService
    );

    if (duplicate) {
      setCustomerServiceMessage("This Service Code already exists.");
      return;
    }

    let updatedServices;

    if (editingCustomerService) {
      updatedServices = customerServices.map((item) =>
        item.id === editingCustomerService
          ? { ...item, ...customerServiceForm }
          : item
      );
    } else {
      updatedServices = [
        ...customerServices,
        {
          id: `CS${Date.now()}`,
          ...customerServiceForm,
        },
      ];
    }

    setCustomerServices(updatedServices);

    localStorage.setItem(
      "elograil_customer_services",
      JSON.stringify(updatedServices)
    );

    resetCustomerServiceForm();
    setCustomerServiceMessage("Customer Service saved successfully.");
  };

  const editCustomerService = (service) => {
    setCustomerServiceForm({
      serviceCode: service.serviceCode || "",
      serviceName: service.serviceName || "",
      taxGroup: service.taxGroup || "",
      applicableTax: service.applicableTax || "",
      accountsMapCode: service.accountsMapCode || "",
      uom: service.uom || "",
      interstateServiceName: service.interstateServiceName || "",
      intrastateServiceName: service.intrastateServiceName || "",
    });

    setEditingCustomerService(service.id);
    setCustomerServiceMessage("");
  };

  const deleteCustomerService = (id) => {
    if (!window.confirm("Are you sure you want to delete this Customer Service?")) {
      return;
    }

    const updatedServices = customerServices.filter(
      (item) => item.id !== id
    );

    setCustomerServices(updatedServices);

    localStorage.setItem(
      "elograil_customer_services",
      JSON.stringify(updatedServices)
    );

    if (editingCustomerService === id) {
      resetCustomerServiceForm();
    }
  };

  // CHANGE PASSWORD
const [passwordForm, setPasswordForm] = useState({
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const [passwordMessage, setPasswordMessage] = useState("");

const currentAuthUser = JSON.parse(
  localStorage.getItem("elograil_auth_user") || "null"
);

const updatePasswordField = (field, value) => {
  setPasswordForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};

const resetPasswordForm = () => {
  setPasswordForm({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  setPasswordMessage("");
};

const handleChangePassword = (e) => {
  e.preventDefault();

  const savedCredentials = JSON.parse(
    localStorage.getItem("elograil_login_credentials") || "null"
  );

  if (!savedCredentials || !currentAuthUser) {
    setPasswordMessage("User session not found. Please login again.");
    return;
  }

  if (passwordForm.oldPassword !== savedCredentials.password) {
    setPasswordMessage("Old password is incorrect.");
    return;
  }

  if (!passwordForm.newPassword.trim()) {
    setPasswordMessage("Please enter a new password.");
    return;
  }

  if (passwordForm.newPassword.length < 6) {
    setPasswordMessage("New password must be at least 6 characters.");
    return;
  }

  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    setPasswordMessage("New Password and Confirm Password do not match.");
    return;
  }

  if (passwordForm.oldPassword === passwordForm.newPassword) {
    setPasswordMessage("New password must be different from old password.");
    return;
  }

  const updatedCredentials = {
    ...savedCredentials,
    password: passwordForm.newPassword,
  };

  localStorage.setItem(
    "elograil_login_credentials",
    JSON.stringify(updatedCredentials)
  );

  resetPasswordForm();
  setPasswordMessage("Password changed successfully!");
};

  if (!selectedItem) return null;

  return (
    <div className="w-full space-y-4 pb-6">

      {/* COMPANY DETAILS */}
      {selectedItem.name === "Company Details" && (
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
      )}

      {/* TAX HEAD CREATION */}
      {selectedItem.name === "Tax Head Creation" && (
        <div className="w-full space-y-4 pb-6">
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-50 py-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Tax Head Creation</h2>
              <p className="mt-1 text-xs text-slate-500">Create and manage tax heads</p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]">
            <form className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" onSubmit={handleTaxHeadSave}>
              <h3>{editingTaxHead ? "Update Tax Head" : "Create Tax Head"}</h3>

              <div className="flex min-w-0 flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-600">Tax Head Name <span className="text-red-500">*</span></label>
                <input
                  value={taxHeadForm.taxHeadName}
                  onChange={(e) =>
                    setTaxHeadForm((prev) => ({
                      ...prev,
                      taxHeadName: e.target.value,
                    }))
                  }
                  placeholder="Enter Tax Head Name"
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                  required
                />
              </div>

              <div className="flex min-w-0 flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-600">Accounts Map Code</label>
                <input
                  value={taxHeadForm.accountsMapCode}
                  onChange={(e) =>
                    setTaxHeadForm((prev) => ({
                      ...prev,
                      accountsMapCode: e.target.value,
                    }))
                  }
                  placeholder="Enter Accounts Map Code"
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
                <button type="button" className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100" onClick={clearTaxHead}>
                  Clear
                </button>
                <button type="submit" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700">
                  <Save size={15} /> {editingTaxHead ? "Update" : "Save"}
                </button>
              </div>
              {taxHeadMessage && <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">{taxHeadMessage}</p>}
            </form>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3 text-blue-700 [&>h3]:flex-1 [&>h3]:text-sm [&>h3]:font-semibold [&>h3]:text-slate-800 [&>span]:rounded-full [&>span]:bg-blue-100 [&>span]:px-2.5 [&>span]:py-1 [&>span]:text-xs [&>span]:font-semibold [&>span]:text-blue-700">
                <FolderTree size={19} />
                <h3>Tax Head List</h3>
                <span>{taxHeads.length}</span>
              </div>

              <div className="max-h-[520px] space-y-1 overflow-y-auto p-3">
                {taxHeads.map((item) => (
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-2.5 text-sm text-slate-700 hover:border-blue-100 hover:bg-blue-50/50 [&>div]:flex [&>div]:items-center [&>div]:gap-1 [&_button]:flex [&_button]:h-8 [&_button]:w-8 [&_button]:items-center [&_button]:justify-center [&_button]:rounded-md [&_button]:text-slate-400 [&_button]:transition [&_button:hover]:bg-blue-100 [&_button:hover]:text-blue-700" key={item.id}>
                    <span>{item.taxHeadName}</span>
                    <div>
                      <button type="button" onClick={() => editTaxHead(item)} title="Edit">
                        <Edit size={15} />
                      </button>
                      <button type="button" onClick={() => deleteTaxHead(item.id)} title="Delete">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
                {taxHeads.length === 0 && <p className="px-3 py-8 text-center text-xs text-slate-400">No Tax Heads found.</p>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAX HEAD GROUP */}
      {selectedItem.name === "Tax Head Group" && (
        <div className="w-full space-y-4 pb-6">
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-50 py-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Tax Head Group</h2>
              <p className="mt-1 text-xs text-slate-500">Create and manage tax groups with applicable percentages</p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 2xl:grid-cols-[minmax(0,1fr)_320px]">
            <form className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" onSubmit={saveGroup}>
              <h3>{editingGroup ? "Update Tax Group" : "Tax Group Information"}</h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-600">Tax Group Code <span className="text-red-500">*</span></label>
                  <input
                    name="taxGroupCode"
                    value={groupForm.taxGroupCode}
                    onChange={updateGroupField}
                    placeholder="Enter Tax Group Code"
                    className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                    required
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-600">Valid From <span className="text-red-500">*</span></label>
                  <input
                    type="date"
                    name="validFrom"
                    value={groupForm.validFrom}
                    onChange={updateGroupField}
                    className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
                    required
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-600">Valid To <span className="text-red-500">*</span></label>
                  <input
                    type="date"
                    name="validTo"
                    value={groupForm.validTo}
                    min={groupForm.validFrom || undefined}
                    onChange={updateGroupField}
                    className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400"
                    required
                  />
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 [&>h3]:text-sm [&>h3]:font-semibold [&>h3]:text-slate-800">
                  <h3>Tax Head Details</h3>
                  <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-100" onClick={addGroupRow}>
                    <Plus size={15} /> Add Row
                  </button>
                </div>

                <div className="w-full overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full min-w-[560px] border-collapse text-left text-xs [&_th]:sticky [&_th]:top-0 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-3 [&_th]:font-semibold [&_th]:text-slate-600 [&_td]:border-t [&_td]:border-slate-100 [&_td]:px-3 [&_td]:py-2 [&_input]:h-9 [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-slate-200 [&_input]:px-2 [&_input]:outline-none [&_input:focus]:border-blue-400 [&_select]:h-9 [&_select]:w-full [&_select]:rounded-md [&_select]:border [&_select]:border-slate-200 [&_select]:bg-white [&_select]:px-2 [&_select]:outline-none [&_select:focus]:border-blue-400">
                    <thead>
                      <tr>
                        <th className="text-left">Tax Head</th>
                        <th className="text-left">Tax Percentage (%)</th>
                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupForm.rows.map((row, index) => (
                        <tr key={index}>
                          <td>
                            <select
                              value={row.taxHead}
                              onChange={(e) =>
                                updateGroupRow(index, "taxHead", e.target.value)
                              }
                            >
                              <option value="">Select Tax Head</option>
                              {taxHeads.map((head) => (
                                <option key={head.id} value={head.taxHeadName}>
                                  {head.taxHeadName}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              step="0.01"
                              value={row.percentage}
                              placeholder="0.00"
                              onChange={(e) =>
                                updateGroupRow(index, "percentage", e.target.value)
                              }
                            />
                          </td>
                          <td>
                            <button
                              type="button"
                              className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600"
                              onClick={() => removeGroupRow(index)}
                              title="Remove row"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
                <button type="button" className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100" onClick={clearGroup}>
                  Clear
                </button>
                <button type="submit" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700">
                  <Save size={15} /> {editingGroup ? "Update Tax Group" : "Save Tax Group"}
                </button>
              </div>

              {groupMessage && <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">{groupMessage}</p>}
              <p className="text-xs text-slate-400">* Mandatory fields</p>
            </form>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm 2xl:sticky 2xl:top-20">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3 text-blue-700 [&>h3]:flex-1 [&>h3]:text-sm [&>h3]:font-semibold [&>h3]:text-slate-800 [&>span]:rounded-full [&>span]:bg-blue-100 [&>span]:px-2.5 [&>span]:py-1 [&>span]:text-xs [&>span]:font-semibold [&>span]:text-blue-700">
                <FolderTree size={19} />
                <h3>Saved Tax Groups</h3>
                <span>{taxGroups.length}</span>
              </div>

              <div className="max-h-[520px] space-y-1 overflow-y-auto p-3">
                {taxGroups.map((group) => (
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-3 text-sm hover:border-blue-100 hover:bg-blue-50/50 [&_strong]:block [&_strong]:font-semibold [&_strong]:text-slate-700 [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_small]:text-slate-400 [&>div:last-child]:flex [&>div:last-child]:gap-1 [&_button]:flex [&_button]:h-8 [&_button]:w-8 [&_button]:items-center [&_button]:justify-center [&_button]:rounded-md [&_button]:text-slate-400 [&_button:hover]:bg-blue-100 [&_button:hover]:text-blue-700" key={group.id}>
                    <div>
                      <strong>{group.taxGroupCode}</strong>
                      <small>
                        {group.validFrom} to {group.validTo}
                      </small>
                    </div>
                    <div>
                      <button type="button" onClick={() => editGroup(group)} title="Edit">
                        <Edit size={15} />
                      </button>
                      <button type="button" onClick={() => deleteGroup(group.id)} title="Delete">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}

                {taxGroups.length === 0 && (
                  <p className="px-3 py-8 text-center text-xs text-slate-400">No Tax Groups saved yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}



      {/* ROLE CREATION */}
      {selectedItem.name === "Role Creation" && (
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
      )}


    {/* USER MASTER */}
      {selectedItem.name === "User Master" && (
        <div className="w-full space-y-4 pb-6">
          <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 py-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">User Master</h2>
              <p className="mt-1 text-xs text-slate-500">
                Create and manage system users
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearUserForm}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                <RotateCcw size={15} /> Reset
              </button>

              <button
                type="submit"
                form="user-master-form"
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <Save size={15} /> {editingUser ? "Update User" : "Save User"}
              </button>
            </div>
          </div>

          <form
            id="user-master-form"
            onSubmit={saveUser}
            className="space-y-4"
          >
            {/* USER INFORMATION */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-4 border-b border-slate-100 pb-3 text-sm font-semibold text-slate-800">
                User Information
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["userId", "User ID", true],
                  ["password", "Password", true],
                  ["userName", "User Name", true],
                  ["emailId", "Email ID", false],
                  ["department", "Department", false],
                  ["designation", "Designation", false],
                  ["userType", "User Type", false],
                ].map(([name, label, required]) => (
                  <div key={name} className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-600">
                      {label}
                      {required && <span className="text-red-500"> *</span>}
                    </label>

                    <input
                      name={name}
                      type={
                        name === "password"
                          ? "password"
                          : name === "emailId"
                          ? "email"
                          : "text"
                      }
                      value={userForm[name]}
                      onChange={updateUserField}
                      placeholder={`Enter ${label}`}
                      required={required}
                      className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-5 border-t border-slate-100 pt-4">
                {[
                  ["activeUser", "Active User"],
                  ["regMA1", "Reg. MA 1"],
                  ["regMA2", "Reg. MA 2"],
                ].map(([name, label]) => (
                  <label
                    key={name}
                    className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700"
                  >
                    <input
                      type="checkbox"
                      name={name}
                      checked={userForm[name]}
                      onChange={updateUserField}
                      className="h-4 w-4 accent-blue-600"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            {/* ROLE SELECTION */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">
                  Role Selection <span className="text-red-500">*</span>
                </h3>
                <span className="text-xs text-slate-500">
                  {userForm.roles.length} Selected
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {USER_MASTER_ROLES.map((role) => (
                  <label
                    key={role}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-100 px-3 py-2 text-xs text-slate-700 hover:bg-blue-50"
                  >
                    <input
                      type="checkbox"
                      checked={userForm.roles.includes(role)}
                      onChange={() => toggleUserSelection("roles", role)}
                      className="h-4 w-4 accent-blue-600"
                    />
                    {role}
                  </label>
                ))}
              </div>
            </div>

            {/* TERMINAL SELECTION */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">
                  Terminal Selection <span className="text-red-500">*</span>
                </h3>
                <span className="text-xs text-slate-500">
                  {userForm.terminals.length} Selected
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {USER_MASTER_TERMINALS.map((terminal) => (
                  <label
                    key={terminal}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-100 px-3 py-2 text-xs text-slate-700 hover:bg-blue-50"
                  >
                    <input
                      type="checkbox"
                      checked={userForm.terminals.includes(terminal)}
                      onChange={() =>
                        toggleUserSelection("terminals", terminal)
                      }
                      className="h-4 w-4 accent-blue-600"
                    />
                    {terminal}
                  </label>
                ))}
              </div>
            </div>

            {userMessage && (
              <p className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
                {userMessage}
              </p>
            )}
          </form>

          {/* EXISTING USER LIST */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Existing User List
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Total Users: {users.length}
                </p>
              </div>

              <input
                type="search"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search User..."
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 sm:w-64"
              />
            </div>

            <div className="max-h-[420px] overflow-auto">
              <table className="w-full min-w-[650px] border-collapse text-left text-xs">
                <thead className="sticky top-0 z-10 bg-slate-100 text-slate-600">
                  <tr>
                    <th className="px-4 py-3">User ID</th>
                    <th className="px-4 py-3">User Name</th>
                    <th className="px-4 py-3">Email ID</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-center">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.userId}
                      className="border-t border-slate-100 hover:bg-blue-50/50"
                    >
                      <td className="px-4 py-3 font-semibold text-slate-700">
                        {user.userId}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {user.userName}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {user.emailId}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {user.department}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                            user.activeUser
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {user.activeUser ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => editUser(user)}
                            title="Edit User"
                            className="flex h-8 w-8 items-center justify-center rounded-md text-blue-600 hover:bg-blue-50"
                          >
                            <Edit size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteUser(user.userId)}
                            title="Delete User"
                            className="flex h-8 w-8 items-center justify-center rounded-md text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredUsers.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-4 py-8 text-center text-slate-400"
                      >
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}


      {/* EMAIL CONFIGURATION */}
{selectedItem.name === "Email Configuration" && (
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
)}


{/* VENDOR SERVICES */}
{selectedItem?.name === "Vendor Services" && (
  <div className="mx-auto max-w-5xl space-y-5">

    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="mb-5 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Vendor Services
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Create and manage vendor service details
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Code <span className="text-red-500">*</span>
          </label>
          <input
            value={vendorServiceForm.serviceCode}
            onChange={(e) =>
              updateVendorServiceField("serviceCode", e.target.value)
            }
            placeholder="Enter Service Code"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Name <span className="text-red-500">*</span>
          </label>
          <select
            value={vendorServiceForm.serviceName}
            onChange={(e) =>
              updateVendorServiceField("serviceName", e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">Select Service Name</option>
            {VENDOR_SERVICE_NAMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Tax Group <span className="text-red-500">*</span>
          </label>
          <input
            value={vendorServiceForm.taxGroup}
            onChange={(e) =>
              updateVendorServiceField("taxGroup", e.target.value)
            }
            placeholder="Enter Tax Group"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Accounts Map Code
          </label>
          <input
            value={vendorServiceForm.accountsMapCode}
            onChange={(e) =>
              updateVendorServiceField("accountsMapCode", e.target.value)
            }
            placeholder="Enter Accounts Map Code"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            UOM
          </label>
          <select
            value={vendorServiceForm.uom}
            onChange={(e) =>
              updateVendorServiceField("uom", e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="CONTAINER">CONTAINER</option>
          </select>
        </div>

      </div>

      {vendorServiceMessage && (
        <p className="mt-4 text-sm font-medium text-blue-600">
          {vendorServiceMessage}
        </p>
      )}

      <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={resetVendorServiceForm}
          className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={saveVendorService}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {editingVendorService ? "Update" : "Save"}
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        * Mandatory field
      </p>
    </div>

    {/* VENDOR SERVICE LIST */}
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 font-semibold text-slate-800">
        Available Vendor Services
      </h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {VENDOR_SERVICE_NAMES.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => selectVendorServiceName(name)}
            className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
              vendorServiceForm.serviceName === name
                ? "border-blue-300 bg-blue-50 font-medium text-blue-700"
                : "border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>

    {/* SAVED VENDOR SERVICES */}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="font-semibold text-slate-800">
          Saved Vendor Services
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3">Service Code</th>
              <th className="px-4 py-3">Service Name</th>
              <th className="px-4 py-3">Tax Group</th>
              <th className="px-4 py-3">Accounts Map Code</th>
              <th className="px-4 py-3">UOM</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {vendorServices.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-4 py-8 text-center text-slate-400">
                  No saved services found
                </td>
              </tr>
            ) : (
              vendorServices.map((record) => (
                <tr key={record.serviceCode}>
                  <td className="px-4 py-3">{record.serviceCode}</td>
                  <td className="px-4 py-3">{record.serviceName}</td>
                  <td className="px-4 py-3">{record.taxGroup}</td>
                  <td className="px-4 py-3">{record.accountsMapCode}</td>
                  <td className="px-4 py-3">{record.uom}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => editVendorService(record)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteVendorService(record.serviceCode)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Delete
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

  </div>
)}


{/* SERVICE MODE */}
{selectedItem?.name === "Service Mode" && (
  <div className="mx-auto max-w-5xl space-y-5">

    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="mb-5 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Service Mode
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Create and manage service mode details
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Mode ID
          </label>
          <input
            type="text"
            disabled
            value={
              editingServiceModeId ||
              `SM${String(
                serviceModeRecords.reduce((max, item) => {
                  const num = Number(
                    String(item.serviceModeId).replace("SM", "")
                  );
                  return Math.max(max, num || 0);
                }, 0) + 1
              ).padStart(3, "0")}`
            }
            className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Mode <span className="text-red-500">*</span>
          </label>
          <select
            value={serviceModeForm.serviceMode}
            onChange={(e) =>
              updateServiceModeField("serviceMode", e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">----Select----</option>
            {SERVICE_MODE_NAMES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Document Type Mode
          </label>
          <select
            value={serviceModeForm.documentTypeMode}
            onChange={(e) =>
              updateServiceModeField("documentTypeMode", e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">----Select----</option>
            <option value="DOMESTIC">DOMESTIC</option>
            <option value="EXPORT">EXPORT</option>
            <option value="IMPORT">IMPORT</option>
          </select>
        </div>

      </div>

      {serviceModeMessage && (
        <p className="mt-4 text-sm font-medium text-blue-600">
          {serviceModeMessage}
        </p>
      )}

      <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={resetServiceModeForm}
          className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={saveServiceMode}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {editingServiceModeId ? "Update" : "Save"}
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        * Mandatory field
      </p>
    </div>

    {/* AVAILABLE SERVICE MODES */}
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 font-semibold text-slate-800">
        Available Service Modes
      </h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SERVICE_MODE_NAMES.map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() =>
              updateServiceModeField("serviceMode", mode)
            }
            className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
              serviceModeForm.serviceMode === mode
                ? "border-blue-300 bg-blue-50 font-medium text-blue-700"
                : "border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50"
            }`}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>

    {/* SAVED SERVICE MODE RECORDS */}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="font-semibold text-slate-800">
          Saved Service Modes
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3">Service Mode ID</th>
              <th className="px-4 py-3">Service Mode</th>
              <th className="px-4 py-3">Document Type Mode</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {serviceModeRecords.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-slate-400">
                  No records found
                </td>
              </tr>
            ) : (
              serviceModeRecords.map((record) => (
                <tr key={record.serviceModeId}>
                  <td className="px-4 py-3 font-medium">
                    {record.serviceModeId}
                  </td>
                  <td className="px-4 py-3">
                    {record.serviceMode}
                  </td>
                  <td className="px-4 py-3">
                    {record.documentTypeMode || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => editServiceMode(record)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteServiceMode(record.serviceModeId)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Delete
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

  </div>
)}



{/* SERVICE GROUP */}
{selectedItem?.name === "Service Group" && (
  <div className="mx-auto max-w-5xl space-y-5">

    {/* FORM */}
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="mb-5 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Service Group
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Create and manage service groups
        </p>
      </div>

      <div className="space-y-4">

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Group Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            value={serviceGroupForm.serviceGroupName}
            onChange={(e) => updateServiceGroupName(e.target.value)}
            placeholder="Enter Service Group Name"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Service <span className="text-red-500">*</span>
            <span className="ml-2 text-xs font-normal text-slate-500">
              ({serviceGroupForm.services.length} selected)
            </span>
          </label>

          <div className="grid max-h-80 grid-cols-1 gap-2 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2">

            {SERVICE_GROUP_OPTIONS.map((service) => (
              <label
                key={service}
                className={`flex cursor-pointer items-start gap-2 rounded-md border p-2 text-sm transition ${
                  serviceGroupForm.services.includes(service)
                    ? "border-blue-300 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={serviceGroupForm.services.includes(service)}
                  onChange={() => toggleGroupService(service)}
                  className="mt-0.5 accent-blue-600"
                />

                <span>{service}</span>
              </label>
            ))}

          </div>
        </div>

      </div>

      {serviceGroupMessage && (
        <p className="mt-4 text-sm font-medium text-blue-600">
          {serviceGroupMessage}
        </p>
      )}

      <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">

        <button
          type="button"
          onClick={resetServiceGroupForm}
          className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={saveServiceGroup}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {editingServiceGroupId ? "Update" : "Save"}
        </button>

      </div>

      <p className="mt-4 text-xs text-slate-500">
        * Mandatory field
      </p>
    </div>

    {/* SAVED SERVICE GROUPS */}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="font-semibold text-slate-800">
          Existing Service Groups
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">

          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3">Service Group Name</th>
              <th className="px-4 py-3">Services</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {serviceGroupRecords.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  className="px-4 py-8 text-center text-slate-400"
                >
                  No Service Groups found
                </td>
              </tr>
            ) : (
              serviceGroupRecords.map((record) => (
                <tr key={record.id}>
                  <td className="px-4 py-3 font-medium text-slate-800">
                    {record.serviceGroupName}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex max-w-md flex-wrap gap-1">
                      {record.services.map((service) => (
                        <span
                          key={service}
                          className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => editServiceGroup(record)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteServiceGroup(record.id)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Delete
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

  </div>
)}

      {/* Terminal Location Mapping */}
{selectedItem?.name === "Terminal Location Mapping" && (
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
)}


{/* Customer Services */}
{selectedItem?.name === "Customer Services" && (
  <div className="space-y-5">

    {/* HEADER */}
    <div>
      <h2 className="text-xl font-bold text-slate-800">
        Customer Services
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Create and manage customer service details
      </p>
    </div>

    {/* FORM */}
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <h3 className="mb-5 border-b border-slate-100 pb-3 font-semibold text-slate-800">
        Service Information
      </h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

        {/* SERVICE CODE */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Service Code <span className="text-red-500">*</span>
          </label>
          <input
            value={customerServiceForm.serviceCode}
            onChange={(e) =>
              updateCustomerServiceField("serviceCode", e.target.value)
            }
            placeholder="Enter Service Code"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        {/* SERVICE NAME */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Service Name <span className="text-red-500">*</span>
          </label>
          <select
            value={customerServiceForm.serviceName}
            onChange={(e) =>
              updateCustomerServiceField("serviceName", e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="">---- Select Service ----</option>
            {CUSTOMER_SERVICE_NAMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* TAX GROUP */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Tax Group <span className="text-red-500">*</span>
          </label>
          <input
            value={customerServiceForm.taxGroup}
            onChange={(e) =>
              updateCustomerServiceField("taxGroup", e.target.value)
            }
            placeholder="Enter Tax Group"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        {/* APPLICABLE TAX */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Applicable % on Tax <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={customerServiceForm.applicableTax}
            onChange={(e) =>
              updateCustomerServiceField("applicableTax", e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        {/* ACCOUNTS MAP CODE */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Accounts Map Code <span className="text-red-500">*</span>
          </label>
          <input
            value={customerServiceForm.accountsMapCode}
            onChange={(e) =>
              updateCustomerServiceField("accountsMapCode", e.target.value)
            }
            placeholder="Enter Accounts Map Code"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        {/* UOM */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            UOM <span className="text-red-500">*</span>
          </label>
          <input
            value={customerServiceForm.uom}
            onChange={(e) =>
              updateCustomerServiceField("uom", e.target.value)
            }
            placeholder="Enter UOM"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        {/* INTERSTATE SERVICE NAME */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Interstate Service Name
          </label>
          <input
            value={customerServiceForm.interstateServiceName}
            onChange={(e) =>
              updateCustomerServiceField(
                "interstateServiceName",
                e.target.value
              )
            }
            placeholder="Enter Interstate Service Name"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        {/* INTRASTATE SERVICE NAME */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Intrastate Service Name
          </label>
          <input
            value={customerServiceForm.intrastateServiceName}
            onChange={(e) =>
              updateCustomerServiceField(
                "intrastateServiceName",
                e.target.value
              )
            }
            placeholder="Enter Intrastate Service Name"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

      </div>

      {/* MESSAGE */}
      {customerServiceMessage && (
        <p className="mt-4 text-sm font-medium text-blue-600">
          {customerServiceMessage}
        </p>
      )}

      {/* BUTTONS */}
      <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={saveCustomerService}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {editingCustomerService ? "Update Service" : "Save Service"}
        </button>

        <button
          type="button"
          onClick={resetCustomerServiceForm}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Reset
        </button>
      </div>
    </div>

    {/* EXISTING SERVICES */}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="font-semibold text-slate-800">
          Existing Customer Services
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Service Code</th>
              <th className="px-4 py-3">Service Name</th>
              <th className="px-4 py-3">Tax Group</th>
              <th className="px-4 py-3">Applicable %</th>
              <th className="px-4 py-3">Accounts Map Code</th>
              <th className="px-4 py-3">UOM</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {customerServices.length > 0 ? (
              customerServices.map((service) => (
                <tr key={service.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">
                    {service.serviceCode}
                  </td>
                  <td className="px-4 py-3">{service.serviceName}</td>
                  <td className="px-4 py-3">{service.taxGroup}</td>
                  <td className="px-4 py-3">{service.applicableTax}%</td>
                  <td className="px-4 py-3">{service.accountsMapCode}</td>
                  <td className="px-4 py-3">{service.uom}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => editCustomerService(service)}
                        className="rounded-md bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCustomerService(service.id)}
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
                  colSpan="7"
                  className="px-4 py-8 text-center text-slate-400"
                >
                  No Customer Services Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>

  </div>
)}

{/* Change Password */}

{selectedItem?.name === "Change Password" && (
  <div className="space-y-5">

    <div>
      <h2 className="text-xl font-bold text-slate-800">
        Change Password
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Update your account password
      </p>
    </div>

    <div className="max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <form onSubmit={handleChangePassword}>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* USER ID */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              User ID
            </label>

            <input
              type="text"
              value={currentAuthUser?.userId || ""}
              readOnly
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600"
            />
          </div>

          {/* USER NAME */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              User Name
            </label>

            <input
              type="text"
              value={currentAuthUser?.userName || ""}
              readOnly
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600"
            />
          </div>

          {/* OLD PASSWORD */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Old Password <span className="text-red-500">*</span>
            </label>

            <input
              type="password"
              required
              value={passwordForm.oldPassword}
              onChange={(e) =>
                updatePasswordField("oldPassword", e.target.value)
              }
              placeholder="Enter old password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500"
            />
          </div>

          {/* NEW PASSWORD */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              New Password <span className="text-red-500">*</span>
            </label>

            <input
              type="password"
              required
              minLength={6}
              value={passwordForm.newPassword}
              onChange={(e) =>
                updatePasswordField("newPassword", e.target.value)
              }
              placeholder="Enter new password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500"
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Confirm Password <span className="text-red-500">*</span>
            </label>

            <input
              type="password"
              required
              minLength={6}
              value={passwordForm.confirmPassword}
              onChange={(e) =>
                updatePasswordField("confirmPassword", e.target.value)
              }
              placeholder="Confirm new password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500"
            />
          </div>

        </div>

        {/* MESSAGE */}
        {passwordMessage && (
          <p className={`mt-4 text-sm font-medium ${
            passwordMessage.includes("successfully")
              ? "text-green-600"
              : "text-red-600"
          }`}>
            {passwordMessage}
          </p>
        )}

        {/* BUTTONS */}
        <div className="mt-6 flex gap-3 border-t border-slate-100 pt-4">

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Update Password
          </button>

          <button
            type="button"
            onClick={resetPasswordForm}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>

        </div>

        <p className="mt-4 text-xs text-slate-400">
          * Mandatory field
        </p>

      </form>
    </div>
  </div>
)}

      {/* OTHER SETUP MODULES */}
      {!["Company Details", 
      "Tax Head Creation", 
      "Tax Head Group",
      "Role Creation",
      "User Master",
      "Email Configuration",
      "Rake Maintenance",
      "Vendor Services",
      "Service Mode",
      "Service Group",
      "Terminal Location Mapping",
      "Customer Services",
      "Change Password",
        ].includes(
        selectedItem.name
      ) && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3 text-lg font-semibold text-slate-800">
            <h2>{selectedItem.name}</h2>
          </div>
        </div>
      )}

    
{/* RAKE MAINTENANCE */}
{selectedItem?.name === "Rake Maintenance" && (
    <div className="mx-auto max-w-5xl space-y-5">
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Rake Maintenance
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage rake examination and validity details
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Exam ID
          </label>
          <input
            type="text"
            value={
              editingExamId ||
              `EXAM${String(
                examRecords.reduce((max, item) => {
                  const num = Number(
                    String(item.examId).replace("EXAM", "")
                  );
                  return Math.max(max, num || 0);
                }, 0) + 1
              ).padStart(3, "0")}`
            }
            disabled
            className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Exam Type <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={examForm.examType}
            onChange={(e) =>
              updateExamField("examType", e.target.value)
            }
            placeholder="Enter Exam Type"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Validity (in days) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={examForm.validityDays}
            onChange={(e) =>
              updateExamField("validityDays", e.target.value)
            }
            placeholder="Enter validity in days"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Validity (in KM) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={examForm.validityKm}
            onChange={(e) =>
              updateExamField("validityKm", e.target.value)
            }
            placeholder="Enter validity in KM"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500"
          />
        </div>

      </div>

      {examMessage && (
        <p className="mt-4 text-sm font-medium text-blue-600">
          {examMessage}
        </p>
      )}

      <div className="mt-5 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={resetExamForm}
          className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={saveExam}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {editingExamId ? "Update" : "Save"}
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        * Mandatory field
      </p>
    </div>

    {/* EXISTING RECORDS */}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="font-semibold text-slate-800">
          Existing Rake Maintenance Records
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3">Exam ID</th>
              <th className="px-4 py-3">Exam Type</th>
              <th className="px-4 py-3">Validity (Days)</th>
              <th className="px-4 py-3">Validity (KM)</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {examRecords.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="px-4 py-8 text-center text-slate-400"
                >
                  No records found
                </td>
              </tr>
            ) : (
              examRecords.map((record) => (
                <tr key={record.examId}>
                  <td className="px-4 py-3 font-medium">
                    {record.examId}
                  </td>
                  <td className="px-4 py-3">
                    {record.examType}
                  </td>
                  <td className="px-4 py-3">
                    {record.validityDays}
                  </td>
                  <td className="px-4 py-3">
                    {record.validityKm}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => editExam(record)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteExam(record.examId)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Delete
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

  </div>
)}  
    </div>
  );
}
