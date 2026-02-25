import DashboardLayout from "../../layout/DashboardLayout";
import { useEffect, useState } from "react";
import { API_BASE } from "../../config/api";
import { useNavigate } from "react-router-dom";

export default function ViewProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    religion: "",
    state: "",
    maritalStatus: "",
    minAge: "",
    maxAge: "",
    minSalary: "",
    maxSalary: "",
  });
  const navigate = useNavigate();
  // ✅ FETCH PROFILES
  const fetchProfiles = async () => {
    try {
      setLoading(true);

      // remove empty filters
      const cleanedFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== ""),
      );

      const query = new URLSearchParams(cleanedFilters).toString();

      const res = await fetch(
        `${API_BASE}/api/admin/view-profiles${query ? `?${query}` : ""}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      const data = await res.json();
      setProfiles(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOAD ALL PROFILES DEFAULT
  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <DashboardLayout>
      <div className="bg-white p-6 rounded-2xl shadow">
        {/* 🔍 FILTERS */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <input
            name="search"
            placeholder="Search name"
            onChange={handleChange}
            className="input"
          />

          <input
            name="state"
            placeholder="State"
            onChange={handleChange}
            className="input"
          />

          <select name="religion" onChange={handleChange} className="input">
            <option value="">Religion</option>
            <option>Hindu</option>
            <option>Muslim</option>
            <option>Christian</option>
          </select>

          <select
            name="maritalStatus"
            onChange={handleChange}
            className="input"
          >
            <option value="">Marital Status</option>
            <option>unmarried</option>
            <option>divorced</option>
          </select>

          <input
            name="minAge"
            placeholder="Min Age"
            onChange={handleChange}
            className="input"
          />

          <input
            name="maxAge"
            placeholder="Max Age"
            onChange={handleChange}
            className="input"
          />

          <input
            name="minSalary"
            placeholder="Min Salary"
            onChange={handleChange}
            className="input"
          />

          <input
            name="maxSalary"
            placeholder="Max Salary"
            onChange={handleChange}
            className="input"
          />

          <button
            onClick={fetchProfiles}
            className="bg-indigo-600 text-white rounded-xl px-6"
          >
            Filter
          </button>
        </div>

        {/* ⏳ LOADING */}
        {loading ? (
          <p className="text-center">Loading profiles...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="p-3 text-left">Avatar</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Age</th>
                  <th className="p-3 text-left">Religion</th>
                  <th className="p-3 text-left">District</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {profiles.length > 0 ? (
                  profiles.map((p) => (
                    <tr key={p.id} className="border-b hover:bg-gray-50">
                      {/* ✅ AVATAR */}
                      <td className="p-3">
                        <img
                          src={
                            p.avatar
                              ? `${API_BASE}/uploads/avatars/${p.avatar}`
                              : "/default-avatar.png"
                          }
                          alt="avatar"
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      </td>

                      {/* ✅ ONLY REQUIRED FIELDS */}
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">{p.age}</td>
                      <td className="p-3">{p.religion}</td>
                      <td className="p-3">{p.district}</td>
                      <td className="p-3">
                        <button
                          onClick={() =>
                            navigate(`/admin/dashboard/profiles/view/${p.id}`)
                          }
                          className="bg-indigo-600 text-white px-4 py-1 rounded-lg"
                        >
                          View Profile
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center p-4">
                      No profiles found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
