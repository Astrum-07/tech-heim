import React, { useState } from "react"; 
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/img/logo.png"; 

const Header = () => {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 top-0 bg-white shadow-[0_8px_20px_rgba(59,130,246,0.5)]">
        <div className="mycontainer">
          <div className="navbar flex items-center gap-3 justify-between py-3">


            <nav 
                className="text-2xl text-gray-700 sm:hidden block cursor-pointer hover:text-blue-500 transition-[1s] "
                onClick={() => setIsMenuOpen(true)}
            >
                <i className="fa-solid fa-bars-staggered"></i>
            </nav>


            <nav className="sm:block hidden">
              <Link to={"/"}>
                <img src={Logo} alt="" />
              </Link>
            </nav>

            <nav className="sm:flex hidden items-center lg:gap-16 md:gap-8 sm:gap-5">
              <NavLink
                to={"/"}
                className={({ isActive }) =>
                  `font-light text-lg text-center text-black hover:text-[#0c68f4] transition-[1s] cursor-pointer ${
                    isActive ? "text-blue-600 font-light" : ""
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to={"/products"}
                className={({ isActive }) =>
                  `font-light text-lg text-center text-black hover:text-[#0c68f4] transition-[1s] cursor-pointer ${
                    isActive ? "text-blue-600 font-light" : ""
                  }`
                }
              >
                Products
              </NavLink>
              <NavLink
                to={"/blog"}
                className={({ isActive }) =>
                  `font-light text-lg text-center text-black hover:text-[#0c68f4] transition-[1s] cursor-pointer  ${
                    isActive ? "text-blue-600 font-light" : ""
                  }`
                }
              >
                Blog
              </NavLink>

              <NavLink
                to={"/faq"}
                className={({ isActive }) =>
                  `font-light text-lg text-center text-black hover:text-[#0c68f4] transition-[1s] cursor-pointer  ${
                    isActive ? "text-blue-600 font-light" : ""
                  }`
                }
              >
                FAQ
              </NavLink>

              <NavLink
                to={"/contact"}
                className={({ isActive }) =>
                  `font-light text-lg text-center text-black hover:text-[#0c68f4] transition-[1s] cursor-pointer ${
                    isActive ? "text-blue-600 font-light" : ""
                  }`
                }
              >
                Contact
              </NavLink>
            </nav>

            <Link to={"/"} className="font-medium text-xl leading-[150%] text-center text-blue-400 sm:hidden block">Tech Heim</Link>

            <nav className="flex items-center gap-7">
              <div className="flex items-center gap-2 text-xl   ">
                <span className="hover:text-blue-500 transition-[1s] cursor-pointer sm:block hidden">
                  <i className="fa-solid fa-magnifying-glass"></i>
                </span>
                <span className="hover:text-blue-500 transition-[1s] cursor-pointer sm:hidden block"><i className="fa-regular fa-user"></i></span>
                <span className="hover:text-blue-500 transition-[1s] cursor-pointer">
                  <i className="fa-solid fa-basket-shopping"></i>
                </span>
              </div>

              <button className="bg-[ w-[148px] h-12 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-300 transition-[1s] cursor-pointer sm:block hidden">
                <Link to={"/"}>Login/Sing Up</Link>
              </button>
            </nav>
          </div>
        </div>

        <Link
                            to={"#"}
                            onClick={() =>
                              window.scrollTo({ top: 0, behavior: "smooth" })
                            }
                            className="fixed sm:bottom-20 bottom-10 sm:right-30 right-5 w-12 h-12 text-xl p-3 rounded-[48px] bg-blue-300 hover:text-white hover:bg-blue-500 transition-[1s] cursor-pointer"
                          >
                            <i class="fa-solid fa-angle-up"></i>
                          </Link>
        <hr className="text-blue-500" />




       


        <div
            className={`fixed top-0 left-0 h-full w-[80%] bg-white z-50 shadow-lg transform transition-transform duration-300 ease-in-out sm:hidden ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >

            <div className="flex justify-between items-center p-4 ">
                <Link className="w-10" to={"/"}>
                <img src={Logo} alt="" />
              </Link>

                <button 
                    onClick={() => setIsMenuOpen(false)} 
                    className="text-2xl text-gray-700 hover:text-red-600"
                >
                    <i className="fa-solid fa-xmark"></i> 
                </button>
            </div>

            <hr className="text-blue-500"/>

            <div className="flex flex-col gap-6 p-6">
                <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="text-xl font-light hover:text-blue-600">Home</NavLink>
                <NavLink to="/products" onClick={() => setIsMenuOpen(false)} className="text-xl font-light hover:text-blue-600">Products</NavLink>
                <NavLink to="/blog" onClick={() => setIsMenuOpen(false)} className="text-xl font-light hover:text-blue-600">Blog</NavLink>
                <NavLink to="/faq" onClick={() => setIsMenuOpen(false)} className="text-xl font-light hover:text-blue-600">FAQ</NavLink>
                <NavLink to="/contact" onClick={() => setIsMenuOpen(false)} className="text-xl font-light hover:text-blue-600">Contact</NavLink>
                
                <button className="w-full h-12 bg-blue-500 text-white rounded-lg mt-4">
                    <Link to="/" onClick={() => setIsMenuOpen(false)}>Login/Sign Up</Link>
                </button>
            </div>
        </div>


      </header>
  );
};

export default Header;