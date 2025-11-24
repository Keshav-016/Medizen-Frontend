import { Outlet } from "react-router-dom";
import NavbarDefault from "./NavbarDefault";

const Empty = () => {
  return (
    <>
      <div className="mb-[85px] p-0 m-0">
        <NavbarDefault />
      </div>
      <Outlet />
    </>
  );
};

export default Empty;
