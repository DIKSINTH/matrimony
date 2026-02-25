import { useNavigate } from "react-router-dom";

export default function TopBar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  return (
    <div className="fixed md:left-64 left-16 right-0 h-16 bg-white border-b flex items-center px-6 justify-between">
      <h1 className="font-semibold text-lg">Admin Panel</h1>

      <button
        onClick={logout}
        className="text-sm bg-red-500 text-white px-4 py-1 rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}
