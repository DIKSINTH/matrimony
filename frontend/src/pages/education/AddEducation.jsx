import { useState } from "react";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function AddEducation() {
  const [education, setEducation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!education.trim()) return alert("Enter education");

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE}/api/admin/education`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ education }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Education added");
        setEducation("");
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
        <h2 className="text-2xl font-bold mb-6">Add Education</h2>

        <input
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          placeholder="Enter education"
          className="input mb-6"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          {loading ? "Saving..." : "Save Education"}
        </button>
      </div>
    </DashboardLayout>
  );
}
