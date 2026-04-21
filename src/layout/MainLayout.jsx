import NavBar from "../components/NavBar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <NavBar />     {/* 👈 yaha render hoga */}
      <Outlet />     {/* 👈 yaha page change hoga */}
    </>
  );
}

export default MainLayout;