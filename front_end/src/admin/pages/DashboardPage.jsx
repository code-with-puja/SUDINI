import DashboardCard from "../../admin/components/DashboardCard";

const Dashboard = () => {
  return (
    <>
      <div className="grid grid-cols-4 gap-6">

        <DashboardCard
          title="Users"
          value="120"
        />

        <DashboardCard
          title="Vendors"
          value="25"
        />

        <DashboardCard
          title="Products"
          value="850"
        />

        <DashboardCard
          title="Orders"
          value="410"
        />

      </div>
    </>
  );
};

export default Dashboard;