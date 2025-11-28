import { Outlet } from "react-router";

const DashboardSetting = () => {
  return (
    <div className=" text-2xl bg-amber-200  font-bold text-shadow-2xs mx-0.5d">
      DashboardSetting
      <Outlet />
    </div>
  );
};

export default DashboardSetting;
