import { useEffect, useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function ViewCaste() {
  const [castes, setCastes] = useState([]);
  const [casteSearch, setCasteSearch] = useState("");
  const [subSearch, setSubSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchCastes = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/caste/view`);
      const data = await res.json();
      setCastes(data);
    } catch {
      alert("Failed to load castes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCastes();
  }, []);

  // 🔍 FILTER LOGIC
  const filteredCastes = castes
    .filter((c) => c.name.toLowerCase().includes(casteSearch.toLowerCase()))
    .map((c) => {
      const filteredSubs = c.subCastes.filter((s) =>
        s.name.toLowerCase().includes(subSearch.toLowerCase()),
      );

      return {
        ...c,
        subCastes: filteredSubs,
      };
    })
    .filter((c) => subSearch === "" || c.subCastes.length > 0);

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* 🔹 HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold">Caste List</h1>

          <div className="flex gap-3">
            {/* Caste Search */}
            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search caste..."
                value={casteSearch}
                onChange={(e) => setCasteSearch(e.target.value)}
                className="border pl-10 pr-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            {/* Sub Caste Search */}
            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search sub caste..."
                value={subSearch}
                onChange={(e) => setSubSearch(e.target.value)}
                className="border pl-10 pr-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* 🔹 LOADING */}
        {loading && <p className="text-center">Loading...</p>}

        {/* 🔹 EMPTY */}
        {!loading && filteredCastes.length === 0 && (
          <p className="text-center text-gray-500">No results found</p>
        )}

        {/* 🔹 GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCastes.map((c) => (
            <div
              key={c.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-indigo-600">
                  {c.name}
                </h3>

                <button
                  onClick={() =>
                    navigate(`/admin/dashboard/caste/edit/${c.id}`)
                  }
                  className="text-sm bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700"
                >
                  Edit
                </button>
              </div>

              {/* SUBCASTES */}
              <div className="flex flex-wrap gap-2">
                {c.subCastes.length > 0 ? (
                  c.subCastes.map((s) => (
                    <span
                      key={s.id}
                      className="bg-indigo-100 text-indigo-700 text-xs px-3 py-1 rounded-full"
                    >
                      {s.name}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400 text-sm">No subcastes</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
