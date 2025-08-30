import React, { useState,useRef,useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { BiMenu } from 'react-icons/bi';
import { IoMdArrowDropdown } from "react-icons/io";
import logo from '../../assets/images/logo.jpg';
import { LiaDonateSolid } from "react-icons/lia";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false); // State for projects dropdown menu
  const [resourcesMenuOpen, setResourcesMenuOpen] = useState(false); // State for resources dropdown menu
  const [supportMenuOpen, setSupportMenuOpen] = useState(false); // State for support dropdown menu

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const toggleMenu = () => {
    setMenuOpen(prevState => !prevState);
  };

  const toggleProjectsMenu = () => {
    setProjectsMenuOpen(prevState => !prevState);
  };

  const toggleResourcesMenu = () => {
    setResourcesMenuOpen(prevState => !prevState);
  };

  const toggleSupportMenu = () => {
    setSupportMenuOpen(prevState => !prevState);
  };
  return (
    <header className="header flex items-center bg-white sticky top-0 z-50 sticky__header">
      <div className="container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div>
            <Link to="/">
              <img src={logo} alt="Company Logo" className="w-20 h-11" />
            </Link>
          </div>

          {/* Regular Menu - Hidden on Mobile */}
          <div className="navigation hidden md:block">
            <ul className="menu flex items-center gap-[3.7rem]">
              <li>
                <NavLink to="/home" className="text-textColor text-[16px] leading-7 font-[500] hover:text-primaryColor">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-textColor text-[16px] leading-7 font-[500] hover:text-primaryColor">
                  Who We Are
                </NavLink>
              </li>
              <li>
                <div className="relative group">
                  <span
                    className="flex items-center text-textColor text-[16px] leading-7 font-[500] hover:text-primaryColor hover:cursor-pointer"
                    onClick={toggleProjectsMenu} // Add toggleProjectsMenu here
                  >
                    Our Projects <IoMdArrowDropdown className={`ml-1 cursor-pointer`} />
                  </span>
                  {projectsMenuOpen && (
                    <ul className="absolute bg-white text-textColor top-full left-0 space-y-2 py-2 z-10">
                      <li><NavLink to="/education" className="block px-6 py-2 text-[16px] leading-7 font-[500] hover:bg-gray-100 hover:text-primaryColor">Education</NavLink></li>
                      <li><NavLink to="/infrastructure" className="block px-6 py-2 text-[16px] leading-7 font-[500] hover:bg-gray-100 hover:text-primaryColor">Infrastructure</NavLink></li>
                      <li><NavLink to="/healthcare" className="block px-6 py-2 text-[16px] leading-7 font-[500] hover:bg-gray-100 hover:text-primaryColor">Healthcare</NavLink></li>
                      <li><NavLink to="/economicDevelopment" className="block px-6 py-2 text-[16px] leading-7 font-[500] hover:bg-gray-100 hover:text-primaryColor">Economic Development</NavLink></li>
                    </ul>
                  )}
                </div>
              </li>
              <li>
                <div className="relative group">
                  <span
                    className="flex items-center text-textColor text-[16px] leading-7 font-[500] hover:text-primaryColor hover:cursor-pointer"
                    onClick={toggleResourcesMenu} // Add toggleResourcesMenu here
                  >
                    Our Resources <IoMdArrowDropdown className={`ml-1 cursor-pointer`} />
                  </span>
                  {resourcesMenuOpen && (
                    <ul className="absolute bg-white text-textColor top-full left-0 space-y-2 py-2 z-10">
                      <li><NavLink to="/news" className="block px-6 py-2 text-[16px] leading-7 font-[500] hover:bg-gray-100 hover:text-primaryColor">News</NavLink></li>
                      <li><NavLink to="/eventsAndWorkShop" className="block px-6 py-2 text-[16px] leading-7 font-[500] hover:bg-gray-100 hover:text-primaryColor">Events And Workshop</NavLink></li>
                      <li><NavLink to="/annualReport" className="block px-6 py-2 text-[16px] leading-7 font-[500] hover:bg-gray-100 hover:text-primaryColor">Annual Reports</NavLink></li>
                    </ul>
                  )}
                </div>
              </li>

              <li>
                <div className="relative group">
                  <span
                    className="flex items-center text-textColor text-[16px] leading-7 font-[500] hover:text-primaryColor hover:cursor-pointer"
                    onClick={toggleSupportMenu} // Add toggleResourcesMenu here
                  >
                    Support US <IoMdArrowDropdown className={`ml-1 cursor-pointer`} />
                  </span>
                  {supportMenuOpen && (
                    <ul className="absolute bg-white text-textColor top-full left-0 space-y-3 font-medium  py-4 px-7 z-10">
                   <li className="mb-2"><NavLink to="/individualsupport">Individual Support</NavLink></li>
                      <li className="mb-2"><NavLink to="/volunteer-and-internship">Volunteer And Internship</NavLink></li>
                      <li className="mb-2"><NavLink to="/donate">Donate</NavLink></li>
                    </ul>
                  )}
                </div>
              </li>
              <li>
                <NavLink to="/contact" className="text-textColor text-[16px] leading-7 font-[500] hover:text-primaryColor">
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Nav right */}
          <div className="max-w-[470px] mb-[10px] mx-[2px] rounded-md flex ">
            <Link to="/donate">
              <button className="mt-2 sm:mt-0 rounded-[0px] sm:rounded-r-md text-black">
                <LiaDonateSolid className='h-8 w-8' />
              </button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden" ref={menuRef}>
            <span onClick={toggleMenu}>
              <BiMenu className="w-6 h-6 cursor-pointer" />
            </span>
            {menuOpen && (
              <ul className="bg-gray-200 text-black font-extralight absolute  right-0 mt-4 mr-3 p-5 z-10 rounded-lg">
                <li className="mb-4"><NavLink to="/home" className="block">Home</NavLink></li>
                <li className="mb-4"><NavLink to="/about" className="block">Who We Are</NavLink></li>
                <li className="mb-4">
                  <span className="flex items-center cursor-pointer" onClick={toggleProjectsMenu}>
                    Our Projects <IoMdArrowDropdown className={`ml-1`} />
                  </span>
                  {projectsMenuOpen && (
                    <ul className="pl-4 bg-slate-100">
                      <li className="mb-2"><NavLink to="/education">Education</NavLink></li>
                      <li className="mb-2"><NavLink to="/infrastructure">Infrastructure</NavLink></li>
                      <li className="mb-2"><NavLink to="/healthcare">Healthcare</NavLink></li>
                      <li className="mb-2"><NavLink to="/economicDevelopment">Economic Development</NavLink></li>
                    </ul>
                  )}
                </li>
                <li className="mb-4">
                  <span className="flex items-center cursor-pointer" onClick={toggleResourcesMenu}>
                    Our Resources <IoMdArrowDropdown className={`ml-1`} />
                  </span>
                  {resourcesMenuOpen && (
                    <ul className="pl-4 bg-slate-100">
                      <li className="mb-2"><NavLink to="/news">News</NavLink></li>
                      <li className="mb-2"><NavLink to="/eventsAndWorkShop">Events And Workshop</NavLink></li>
                      <li className="mb-2"><NavLink to="/annualReport">Annual Reports</NavLink></li>
                    </ul>
                  )}
                </li>

                <li className="mb-4">
                  <span className="flex items-center cursor-pointer" onClick={toggleSupportMenu}>
                    Support Us <IoMdArrowDropdown className={`ml-1`} />
                  </span>
                  {supportMenuOpen && (
                    <ul className="pl-4 bg-slate-100">
                      <li className="mb-2"><NavLink to="/individualsupport">Individual Support</NavLink></li>
                      <li className="mb-2"><NavLink to="/volunteer-and-internship">Volunteer And Internship</NavLink></li>
                      <li className="mb-2"><NavLink to="/donate">Donate</NavLink></li>
                    </ul>
                  )}
                </li>


                <li className="mb-4"><NavLink to="/contact" className="block">Contact Us</NavLink></li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
