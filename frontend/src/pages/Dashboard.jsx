import DashboardLayout from "../layout/DashboardLayout";
import StatsCard from "../components/StatsCard";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Profiles" value="1200" />
        <StatsCard title="Active Members" value="980" />
        <StatsCard title="Premium Users" value="320" />
        <StatsCard title="Success Matches" value="210" />
      </div>
    </DashboardLayout>
  );
}
