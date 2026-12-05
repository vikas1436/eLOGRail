
import { useParams } from "react-router-dom";
import { masterItems, createSlug } from "../components/Sidebar";

export default function Masters() {
  const { slug } = useParams();

  const selectedItem = masterItems.find(
    (item) => createSlug(item.name) === slug
  );

  if (!selectedItem) {
    return null;
  }

  return (
    <div className="w-full min-h-full bg-slate-50 p-4 md:p-5">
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

      <div className="min-h-[calc(100vh-180px)] rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex min-h-40 items-center justify-center">
          <p className="text-sm text-slate-400">
            {selectedItem.name} form will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}
