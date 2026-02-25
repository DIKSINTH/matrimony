import { useEffect, useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function ViewZodiac() {
  const [zodiacs, setZodiacs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/zodiac/view`);
      const data = await res.json();
      setZodiacs(data);
    } catch {
      alert("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = zodiacs.filter((z) =>
    `${z.name} ${z.stars.map((s) => s.name).join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Zodiac List</h1>

          <div className="relative w-72">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search zodiac or star..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border pl-10 pr-4 py-2 rounded-lg w-full"
            />
          </div>
        </div>

        {loading && <p className="text-center">Loading...</p>}

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((z) => (
            <div key={z.id} className="bg-white p-5 rounded-xl shadow">
              <h3 className="font-bold text-indigo-600 text-lg">{z.name}</h3>

              <p className="text-gray-600 mt-1">
                ⭐ {z.stars.map((s) => s.name).join(", ")}
              </p>

              <button
                onClick={() => navigate(`/admin/dashboard/zodiac/edit/${z.id}`)}
                className="mt-4 text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
