import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/Home";
import AboutPage from "./pages/About";
import DashboardHomePage from "./pages/dashboard/DashboardHome";
import DashboardSetting from "./pages/dashboard/DashboardSetting";
import DashboardPage from "./pages/dashboard/Dashboard";
import DashboardLayout from "./pages/layout/DashboardLayout";

const router = createBrowserRouter([
  {
    children: [
      {
        path: "/",
        Component: HomePage,
      },
      {
        path: "/group",
        children: [
          {
            path: "about",
            Component: AboutPage,
          },
          {
            Component: DashboardLayout,
            children: [
              {
                path: "dashboard",
                Component: DashboardPage,
                children: [
                  {
                    index: true, // 인덱스 라우트
                    Component: DashboardHomePage,
                  },
                  {
                    children: [
                      {
                        path: "setting",
                        Component: DashboardSetting, // dashboard/setting
                        children: [
                          {
                            path: "custom", // dashboard/setting/custom
                            element: <h1>DashboardSetting Home</h1>,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);

// 2.
const Router = () => {
  return <RouterProvider router={router} />;
};

export default Router;
