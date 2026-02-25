import { useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function AddCaste() {
  const [caste, setCaste] = useState("");
  const [subCastes, setSubCastes] = useState([""]);
  const [loading, setLoading] = useState(false);

  const handleSubCasteChange = (index, value) => {
    const updated = [...subCastes];
    updated[index] = value;
    setSubCastes(updated);
  };

  const addSubCaste = () => setSubCastes([...subCastes, ""]);

  const removeSubCaste = (index) =>
    setSubCastes(subCastes.filter((_, i) => i !== index));

  const handleSubmit = async () => {
    if (!caste.trim()) return alert("Enter caste");

    const filtered = subCastes.filter((s) => s.trim() !== "");

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE}/api/admin/caste`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caste, subCastes: filtered }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Caste added");
        setCaste("");
        setSubCastes([""]);
      } else alert(data.message);
    } catch {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">Add Caste</h2>

        <input
          value={caste}
          onChange={(e) => setCaste(e.target.value)}
          placeholder="Enter caste"
          className="input mb-6"
        />

        <h3 className="font-semibold mb-3">Sub Castes</h3>

        {subCastes.map((sub, index) => (
          <div key={index} className="flex gap-3 mb-3">
            <input
              value={sub}
              onChange={(e) => handleSubCasteChange(index, e.target.value)}
              placeholder="Enter sub caste"
              className="input flex-1"
            />

            {index !== 0 && (
              <button
                onClick={() => removeSubCaste(index)}
                className="bg-red-500 text-white px-3 rounded-lg"
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <button
          onClick={addSubCaste}
          className="bg-green-600 text-white px-4 py-2 rounded-lg mb-6"
        >
          + Add Sub Caste
        </button>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-indigo-600 text-white px-8 py-3 rounded-xl"
        >
          {loading ? "Saving..." : "Save Caste"}
        </button>
      </div>
    </DashboardLayout>
  );
}
