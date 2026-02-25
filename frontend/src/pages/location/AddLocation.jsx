import { useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function AddLocation() {
  const [stateName, setStateName] = useState("");
  const [districts, setDistricts] = useState([""]);
  const [loading, setLoading] = useState(false);

  const handleDistrictChange = (i, val) => {
    const arr = [...districts];
    arr[i] = val;
    setDistricts(arr);
  };

  const addDistrict = () => setDistricts([...districts, ""]);

  const removeDistrict = (i) =>
    setDistricts(districts.filter((_, index) => index !== i));

  const handleSubmit = async () => {
    if (!stateName.trim()) return alert("Enter state");

    try {
      setLoading(true);

      await fetch(`${API_BASE}/api/admin/location`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          state: stateName,
          districts: districts.filter((d) => d.trim()),
        }),
      });

      alert("✅ State added");
      setStateName("");
      setDistricts([""]);
    } catch {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">Add Location</h2>

        <input
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
          placeholder="Enter state"
          className="input mb-6"
        />

        <h3 className="font-semibold mb-3">Districts</h3>

        {districts.map((d, i) => (
          <div key={i} className="flex gap-3 mb-3">
            <input
              value={d}
              onChange={(e) => handleDistrictChange(i, e.target.value)}
              className="input flex-1"
              placeholder="Enter district"
            />

            {i !== 0 && (
              <button
                onClick={() => removeDistrict(i)}
                className="bg-red-500 text-white px-3 rounded-lg"
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <button
          onClick={addDistrict}
          className="bg-green-600 text-white px-4 py-2 rounded-lg mb-6"
        >
          + Add District
        </button>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          {loading ? "Saving..." : "Save Location"}
        </button>
      </div>
    </DashboardLayout>
  );
}
