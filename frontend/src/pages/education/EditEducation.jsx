import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function EditEducation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [education, setEducation] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(`${API_BASE}/api/admin/education/${id}`);
    const data = await res.json();
    setEducation(data.name);
    setLoading(false);
  };

  const handleUpdate = async () => {
    const res = await fetch(`${API_BASE}/api/admin/education/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ education }),
    });

    if (res.ok) navigate("/admin/dashboard/education/view");
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6">Edit Education</h2>

        <input
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          className="input mb-6"
        />

        <button
          onClick={handleUpdate}
          className="bg-indigo-600 text-white px-6 py-2 rounded"
        >
          Update
        </button>
      </div>
    </DashboardLayout>
  );
}
