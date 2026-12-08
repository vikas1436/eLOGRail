
import { useParams } from "react-router-dom";
import { masterItems, createSlug } from "../components/Sidebar";

// Automatically load all Master JSX pages
const masterPages = import.meta.glob("./masters/*.jsx", {
  eager: true,
});

const normalizeName = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/master$/, "");

export default function Masters() {
  const { slug } = useParams();

  const selectedItem = masterItems.find(
    (item) => createSlug(item.name) === slug
  );

  if (!selectedItem) {
    return null;
  }

  // Find matching JSX file
  const matchedPage = Object.entries(masterPages).find(([path]) => {
    const fileName = path.split("/").pop().replace(".jsx", "");

    return normalizeName(fileName) === normalizeName(selectedItem.name);
  });

  const PageComponent = matchedPage?.[1]?.default;

  return (
    <div className="w-full min-h-full bg-slate-50 p-4 md:p-5">

      {/* PAGE HEADER */}
      <div className="mb-4 rounded-lg border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-9 w-1 rounded-full bg-blue-600" />

          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              {selectedItem.name}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Manage and maintain {selectedItem.name} information
            </p>
          </div>
        </div>
      </div>

      {/* MASTER FORM */}
      <div className="min-h-[calc(100vh-180px)] rounded-lg border border-slate-200 bg-white p-5 shadow-sm">

        {PageComponent ? (
          <PageComponent />
        ) : (
          <div className="flex min-h-40 items-center justify-center">
            <p className="text-sm text-slate-400">
              {selectedItem.name} form is not created yet.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
