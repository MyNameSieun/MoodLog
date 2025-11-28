import { Outlet } from "react-router";

const DashboardPage = () => {
  return (
    <div>
      dashboard
      <Outlet />
    </div>
  );
};

export default DashboardPage;
