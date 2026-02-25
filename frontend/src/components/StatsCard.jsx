export default function StatsCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-3xl font-bold text-indigo-600">{value}</h2>
    </div>
  );
}
