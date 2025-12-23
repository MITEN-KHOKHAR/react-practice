import { Link, Outlet } from "react-router-dom";
import SidebarMenu from "./SidebarMenu";

function DashboardMain() {
  return (
    <>
    <div className="text-center p-5 bg-sky-800 text-white">DashboardMain</div>

    <nav className="flex justify-center">
   <button className="bg-gray-700 p-2 m-2 text-white"> <Link to="profile">Profile</Link></button>
    <button className="bg-gray-700 p-2 m-2 text-white"><Link to="setting">Setting</Link></button>
    </nav>

    <SidebarMenu />
    
    <Outlet />
    </>
  )
}

export default DashboardMain;