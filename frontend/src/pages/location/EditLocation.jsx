import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function EditLocation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [stateName, setStateName] = useState("");
  const [districts, setDistricts] = useState([]);
  const [newDistrict, setNewDistrict] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLocation();
  }, []);

  const fetchLocation = async () => {
    const res = await fetch(`${API_BASE}/api/admin/location/${id}`);
    const data = await res.json();

    setStateName(data.name);
    setDistricts(data.districts || []);
    setLoading(false);
  };

  const addDistrict = () => {
    if (!newDistrict.trim()) return;
    setDistricts([...districts, { name: newDistrict }]);
    setNewDistrict("");
  };

  const removeDistrict = (i) =>
    setDistricts(districts.filter((_, index) => index !== i));

  const handleUpdate = async () => {
    await fetch(`${API_BASE}/api/admin/location/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        state: stateName,
        districts: districts.map((d) => d.name),
      }),
    });

    alert("✅ Updated");
    navigate("/admin/dashboard/location/view");
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6">Edit Location</h2>

        <input
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
          className="input mb-4"
        />

        <div className="flex gap-2 mb-4">
          <input
            value={newDistrict}
            onChange={(e) => setNewDistrict(e.target.value)}
            className="input w-full"
            placeholder="Add district"
          />
          <button
            onClick={addDistrict}
            className="bg-green-600 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {districts.map((d, i) => (
            <span
              key={i}
              className="bg-indigo-100 px-3 py-1 rounded-full flex gap-2"
            >
              {d.name}
              <button onClick={() => removeDistrict(i)}>❌</button>
            </span>
          ))}
        </div>

        <button
          onClick={handleUpdate}
          className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded"
        >
          Update
        </button>
      </div>
    </DashboardLayout>
  );
}
