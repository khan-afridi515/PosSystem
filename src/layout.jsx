import { useLocation } from "react-router-dom";
import Categry from "./category/categry";



const Layout = ({ children, menuShow, menuClose, menuOpen, remote, myMode, mySidebar, sideBar }) => {
  const location = useLocation();

  // List of routes where the sidebar should be hidden
  const hideSidebarRoutes = ["/", "/welcome"];

  // Check if current route is in the list
  const shouldHideSidebar = hideSidebarRoutes.includes(location.pathname);

  return (
    <div className="flex min-h-screen relative">
      {/* ===== Sidebar ===== */}
      {!shouldHideSidebar && (
        <div
          className={`bg-white z-40 transition-all duration-300
           ${myMode ? 'md:w-[15%] sm:w-[20%] w-[50%]' : 'md:w-[15%] sm:w-[20%] w-[50%]'} h-screen
          fixed md:static top-0 left-0
          ${menuOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0`}
        >
          <Categry set={menuClose} goal={menuOpen} setSidebar={mySidebar} decSidebar={sideBar}/>
          <img
            src="categ/Line 33.png"
            className="absolute top-0 md:left-6 left-2 md:h-40 h-30"
            alt=""
          />
        </div>
      )}
      
      <div className={`flex-1 bg-white min-h-screen md:w-[85%] sm:w-[80%] w-full `}>
        {/* Mobile Toggle Button */}
        {!shouldHideSidebar && (
          <button
            className="md:hidden absolute top-3 left-3 text-2xl z-50"
            onClick={menuShow}
            ref={remote}
          >
            <i className="fa-solid fa-bars-staggered"></i>
          </button>
        )}

        {/* Page Content */}
        <div className="w-full m-left">{children}</div>
      </div>
    </div>
  );
};

export default Layout