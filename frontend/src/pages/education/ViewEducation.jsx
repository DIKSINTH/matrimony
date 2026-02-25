import { useEffect, useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function ViewEducation() {
  const [educations, setEducations] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/education/view`);
      const data = await res.json();
      setEducations(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = educations.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between mb-6">
          <h1 className="text-2xl font-bold">Education List</h1>

          <div className="relative w-72">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search education..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border pl-10 pr-4 py-2 rounded-lg w-full"
            />
          </div>
        </div>

        {loading && <p className="text-center">Loading...</p>}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((e) => (
            <div key={e.id} className="bg-white p-5 rounded-xl shadow">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-indigo-600">{e.name}</h3>

                <button
                  onClick={() =>
                    navigate(`/admin/dashboard/education/edit/${e.id}`)
                  }
                  className="text-sm bg-indigo-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
