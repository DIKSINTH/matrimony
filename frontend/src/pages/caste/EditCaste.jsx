import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../../layout/DashboardLayout";
import { API_BASE } from "../../config/api";

export default function EditCaste() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [caste, setCaste] = useState("");
  const [subCastes, setSubCastes] = useState([]);
  const [newSub, setNewSub] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchCaste();
  }, [id]);

  const fetchCaste = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/caste/${id}`);
      if (!res.ok) throw new Error("Failed");

      const data = await res.json();

      setCaste(data.name || "");
      setSubCastes(data.subCastes || []);
    } catch {
      alert("Failed to load caste");
    } finally {
      setLoading(false);
    }
  };

  const addSub = () => {
    if (!newSub.trim()) return;
    setSubCastes([...subCastes, { name: newSub }]);
    setNewSub("");
  };

  const removeSub = (index) =>
    setSubCastes(subCastes.filter((_, i) => i !== index));

  const handleUpdate = async () => {
    const res = await fetch(`${API_BASE}/api/admin/caste/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        caste,
        subCastes: subCastes.map((s) => s.name),
      }),
    });

    if (res.ok) navigate("/admin/dashboard/caste/view", { replace: true });
    else alert("Update failed");
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6">Edit Caste</h2>

        <input
          value={caste}
          onChange={(e) => setCaste(e.target.value)}
          className="input mb-4"
        />

        <div className="flex gap-2 mb-4">
          <input
            value={newSub}
            onChange={(e) => setNewSub(e.target.value)}
            className="input w-full"
            placeholder="Add subcaste"
          />
          <button
            onClick={addSub}
            className="bg-green-600 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {subCastes.map((sub, i) => (
            <span
              key={i}
              className="bg-indigo-100 px-3 py-1 rounded-full flex gap-2"
            >
              {sub.name}
              <button onClick={() => removeSub(i)}>❌</button>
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
