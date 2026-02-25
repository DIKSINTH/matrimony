import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex">
      <SideBar />

      <div className="flex-1 md:ml-64 bg-gray-50 min-h-screen">
        <TopBar />
        <div className="pt-20 px-4 md:px-8">{children}</div>
      </div>
    </div>
  );
}
