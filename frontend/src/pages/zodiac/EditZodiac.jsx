import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function EditZodiac() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [zodiac, setZodiac] = useState("");
  const [stars, setStars] = useState(["", "", ""]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/zodiac/${id}`);
      const data = await res.json();

      setZodiac(data.name);
      setStars(data.stars.map((s) => s.name));
    } catch {
      alert("Error loading data");
    } finally {
      setLoading(false);
    }
  };

  const handleStarChange = (value, index) => {
    const updated = [...stars];
    updated[index] = value;
    setStars(updated);
  };

  const handleUpdate = async () => {
    if (!zodiac.trim()) return alert("Zodiac required");

    if (stars.some((s) => !s.trim())) return alert("All 3 stars are required");

    try {
      setSaving(true);

      const res = await fetch(`${API_BASE}/api/admin/zodiac/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zodiac, stars }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Updated successfully");
        navigate("/admin/dashboard/zodiac/view");
      } else {
        alert(data.message);
      }
    } catch {
      alert("Server error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">Edit Zodiac</h2>

        <label className="font-medium">Zodiac</label>
        <input
          value={zodiac}
          onChange={(e) => setZodiac(e.target.value)}
          className="input mb-5"
        />

        <h3 className="font-semibold mb-3">Stars (3 only)</h3>

        {stars.map((star, i) => (
          <input
            key={i}
            value={star}
            onChange={(e) => handleStarChange(e.target.value, i)}
            className="input mb-3"
          />
        ))}

        <button
          onClick={handleUpdate}
          disabled={saving}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          {saving ? "Updating..." : "Update Zodiac"}
        </button>
      </div>
    </DashboardLayout>
  );
}
