export default function MasterMaintenance({ name = "Master Maintenance" }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3 text-lg font-semibold text-slate-800">
        <h2>{name}</h2>
      </div>
    </div>
  );
}
