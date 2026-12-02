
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
    <div className="module-workspace">
      <div className="module-page-heading">
        <h2>{selectedItem.name}</h2>
      </div>
    </div>
  );
}
