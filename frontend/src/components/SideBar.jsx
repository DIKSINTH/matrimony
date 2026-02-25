import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiHome, FiUsers } from "react-icons/fi";
import {
  MdOutlineCategory,
  MdSchool,
  MdStars,
  MdLocationOn,
} from "react-icons/md";
import { ChevronDown, ChevronRight } from "lucide-react";

export default function SideBar() {
  const location = useLocation();

  const link =
    "flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition";

  const activeLink = "bg-indigo-100 text-indigo-600";

  const subLink = "block px-10 py-2 text-sm hover:text-indigo-600 transition";

  const [profileOpen, setProfileOpen] = useState(false);
  const [casteOpen, setCasteOpen] = useState(false);
  const [eduOpen, setEduOpen] = useState(false);
  const [zodiacOpen, setZodiacOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  // 🔥 AUTO OPEN BASED ON ROUTE
  useEffect(() => {
    if (location.pathname.includes("/profiles")) setProfileOpen(true);
    if (location.pathname.includes("/caste")) setCasteOpen(true);
    if (location.pathname.includes("/education")) setEduOpen(true);
    if (location.pathname.includes("/zodiac")) setZodiacOpen(true);
    if (location.pathname.includes("/location")) setLocationOpen(true);
  }, [location]);

  return (
    <div className="fixed w-16 md:w-64 h-screen bg-white border-r shadow-sm">
      {/* LOGO */}
      <div className="hidden md:block text-2xl font-bold p-6 text-indigo-600">
        Matrimony
      </div>

      <nav className="mt-6 flex flex-col gap-2 px-3">
        {/* DASHBOARD */}
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) => `${link} ${isActive ? activeLink : ""}`}
        >
          <FiHome />
          <span className="hidden md:block">Dashboard</span>
        </NavLink>

        {/* PROFILE */}
        <div>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className={`${link} w-full justify-between`}
          >
            <div className="flex items-center gap-3">
              <FiUsers />
              <span className="hidden md:block">Profile</span>
            </div>
            <span className="hidden md:block">
              {profileOpen ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </span>
          </button>

          {profileOpen && (
            <div className="hidden md:block">
              <NavLink to="/admin/dashboard/profiles/add" className={subLink}>
                Add Profile
              </NavLink>
              <NavLink to="/admin/dashboard/profiles/view" className={subLink}>
                View Profiles
              </NavLink>
            </div>
          )}
        </div>

        {/* CASTE */}
        <div>
          <button
            onClick={() => setCasteOpen(!casteOpen)}
            className={`${link} w-full justify-between`}
          >
            <div className="flex items-center gap-3">
              <MdOutlineCategory />
              <span className="hidden md:block">Caste</span>
            </div>
            <span className="hidden md:block">
              {casteOpen ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </span>
          </button>

          {casteOpen && (
            <div className="hidden md:block">
              <NavLink to="/admin/dashboard/caste/add" className={subLink}>
                Add Caste
              </NavLink>
              <NavLink to="/admin/dashboard/caste/view" className={subLink}>
                View Caste
              </NavLink>
            </div>
          )}
        </div>

        {/* EDUCATION */}
        <div>
          <button
            onClick={() => setEduOpen(!eduOpen)}
            className={`${link} w-full justify-between`}
          >
            <div className="flex items-center gap-3">
              <MdSchool />
              <span className="hidden md:block">Education</span>
            </div>
            <span className="hidden md:block">
              {eduOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </span>
          </button>

          {eduOpen && (
            <div className="hidden md:block">
              <NavLink to="/admin/dashboard/education/add" className={subLink}>
                Add Education
              </NavLink>
              <NavLink to="/admin/dashboard/education/view" className={subLink}>
                View Education
              </NavLink>
            </div>
          )}
        </div>

        {/* 🔮 ZODIAC */}
        <div>
          <button
            onClick={() => setZodiacOpen(!zodiacOpen)}
            className={`${link} w-full justify-between`}
          >
            <div className="flex items-center gap-3">
              <MdStars />
              <span className="hidden md:block">Zodiac</span>
            </div>
            <span className="hidden md:block">
              {zodiacOpen ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </span>
          </button>

          {zodiacOpen && (
            <div className="hidden md:block">
              <NavLink to="/admin/dashboard/zodiac/add" className={subLink}>
                Add Zodiac
              </NavLink>
              <NavLink to="/admin/dashboard/zodiac/view" className={subLink}>
                View Zodiac
              </NavLink>
            </div>
          )}
        </div>
        {/* 📍 LOCATION */}
        <div>
          <button
            onClick={() => setLocationOpen(!locationOpen)}
            className={`${link} w-full justify-between`}
          >
            <div className="flex items-center gap-3">
              <MdLocationOn />
              <span className="hidden md:block">Location</span>
            </div>

            <span className="hidden md:block">
              {locationOpen ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </span>
          </button>

          {locationOpen && (
            <div className="hidden md:block">
              <NavLink to="/admin/dashboard/location/add" className={subLink}>
                Add Location
              </NavLink>

              <NavLink to="/admin/dashboard/location/view" className={subLink}>
                View Location
              </NavLink>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
