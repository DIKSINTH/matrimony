import { useEffect, useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function ViewLocation() {
  const [locations, setLocations] = useState([]);
  const [stateSearch, setStateSearch] = useState("");
  const [districtSearch, setDistrictSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    const res = await fetch(`${API_BASE}/api/admin/location/view`);
    const data = await res.json();
    setLocations(data);
    setLoading(false);
  };

  const filtered = locations
    .filter((s) => s.name.toLowerCase().includes(stateSearch.toLowerCase()))
    .map((s) => ({
      ...s,
      districts: s.districts.filter((d) =>
        d.name.toLowerCase().includes(districtSearch.toLowerCase()),
      ),
    }))
    .filter((s) => districtSearch === "" || s.districts.length > 0);

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold">Location List</h1>

          <div className="flex gap-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <input
                placeholder="Search state..."
                value={stateSearch}
                onChange={(e) => setStateSearch(e.target.value)}
                className="border pl-10 pr-4 py-2 rounded-lg"
              />
            </div>

            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <input
                placeholder="Search district..."
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                className="border pl-10 pr-4 py-2 rounded-lg"
              />
            </div>
          </div>
        </div>

        {loading && <p className="text-center">Loading...</p>}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s) => (
            <div key={s.id} className="bg-white p-5 rounded-xl shadow">
              <div className="flex justify-between mb-3">
                <h3 className="text-lg font-semibold text-indigo-600">
                  {s.name}
                </h3>

                <button
                  onClick={() =>
                    navigate(`/admin/dashboard/location/edit/${s.id}`)
                  }
                  className="bg-indigo-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {s.districts.map((d) => (
                  <span
                    key={d.id}
                    className="bg-indigo-100 text-indigo-700 text-xs px-3 py-1 rounded-full"
                  >
                    {d.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
