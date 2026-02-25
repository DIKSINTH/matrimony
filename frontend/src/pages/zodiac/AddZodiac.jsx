import { useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function AddZodiac() {
  const [zodiac, setZodiac] = useState("");
  const [stars, setStars] = useState(["", "", ""]);
  const [loading, setLoading] = useState(false);

  const handleStarChange = (value, index) => {
    const updated = [...stars];
    updated[index] = value;
    setStars(updated);
  };

  const handleSubmit = async () => {
    if (!zodiac.trim()) return alert("Enter zodiac");

    if (stars.some((s) => !s.trim())) return alert("All 3 stars are required");

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE}/api/admin/zodiac`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zodiac, stars }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Zodiac added");
        setZodiac("");
        setStars(["", "", ""]);
      } else {
        alert(data.message);
      }
    } catch {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">Add Zodiac</h2>

        <input
          value={zodiac}
          onChange={(e) => setZodiac(e.target.value)}
          placeholder="Enter zodiac"
          className="input mb-6"
        />

        <h3 className="font-semibold mb-3">Stars (3 only)</h3>

        {stars.map((star, i) => (
          <input
            key={i}
            value={star}
            onChange={(e) => handleStarChange(e.target.value, i)}
            placeholder={`Star ${i + 1}`}
            className="input mb-3"
          />
        ))}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          {loading ? "Saving..." : "Save Zodiac"}
        </button>
      </div>
    </DashboardLayout>
  );
}
