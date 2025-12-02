import { GoHome } from "react-icons/go";
import { CgBriefcase } from "react-icons/cg";
import { PiTrayArrowDown } from "react-icons/pi";
import { FaRegCompass } from "react-icons/fa6";
import { GrUserManager } from "react-icons/gr";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      className="d-flex flex-column flex-shrink-0  app-layout"
      style={{
        width: "5rem",
        height: "calc(100vh - 60px)", // full height minus header
        position: "fixed",
        top: "100px", // start below header
        left: 0,
        zIndex: 1000,
        overflowY: "auto", // scroll if sidebar items exceed height
      }}
    >
      <ul className="nav nav-pills nav-flush flex-column mb-auto  text-center pt-10 ">
        <li className="nav-item">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link py-3  rounded-0 ${isActive ? "active" : ""}`
            }
            aria-current="page"
            data-bs-toggle="tooltip"
            data-bs-placement="right"
            title="Home"
          >
            <svg
              className="bi pe-none"
              width="24"
              height="24"
              role="img"
              aria-label="Jobs"
            >
              <use xlinkHref="#speedometer2"></use>
            </svg>
            <GoHome size={28} />
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              `nav-link py-3 rounded-0 transition-colors duration-200 ${
                isActive ? "active" : " "
              }`
            }
            data-bs-toggle="tooltip"
            data-bs-placement="right"
            title="Jobs"
          >
            <svg
              className="bi pe-none"
              width="24"
              height="24"
              role="img"
              aria-label="Jobs"
            >
              <use xlinkHref="#speedometer2"></use>
            </svg>
            <CgBriefcase size={28} />
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/applications"
            className={({ isActive }) =>
              `nav-link py-3 rounded-0 transition-colors duration-200 ${
                isActive ? "active" : " "
              }`
            }
            data-bs-toggle="tooltip"
            data-bs-placement="right"
            title="Applied"
          >
            <svg
              className="bi pe-none"
              width="24"
              height="24"
              role="img"
              aria-label="Applied"
            >
              <use xlinkHref="#table"></use>
            </svg>
            <PiTrayArrowDown size={32} />
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/discover"
            className={({ isActive }) =>
              `nav-link py-3 rounded-0 transition-colors duration-200 ${
                isActive ? "active" : " "
              }`
            }
            data-bs-toggle="tooltip"
            data-bs-placement="right"
            title="Discover"
          >
            <svg
              className="bi pe-none"
              width="24"
              height="24"
              role="img"
              aria-label="Discover"
            >
              <use xlinkHref="#grid"></use>
            </svg>
            <FaRegCompass size={26} />
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `nav-link py-3 rounded-0 transition-colors duration-200 ${
                isActive ? "active" : " "
              }`
            }
            data-bs-toggle="tooltip"
            data-bs-placement="right"
            title="Profile"
          >
            <svg
              className="bi pe-none"
              width="24"
              height="24"
              role="img"
              aria-label="Profile"
            >
              <use xlinkHref="#profile"></use>
            </svg>
            <GrUserManager size={28} />
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
