import { Outlet } from "react-router";

const DefaultLayout = () => {
  return (
    <>
      <header>
        <h2>header</h2>
      </header>
      <Outlet />
      <footer>
        <h2>footer</h2>
      </footer>
    </>
  );
};

export default DefaultLayout;
