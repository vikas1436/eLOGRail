export function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export const DEFAULT_TAX_HEADS = [
  "Transportation of Goods by Road",
  "SGST",
  "IGST",
  "Custom Clearance",
  "CGST",
];

export const getDefaultTaxHeads = () =>
  DEFAULT_TAX_HEADS.map((name, index) => ({
    id: index + 1,
    taxHeadName: name,
    accountsMapCode: "",
  }));
