import React from "react";
import { Link } from "react-router-dom";
import Paypal from "../assets/img/paypal.png"
import Visa from "../assets/img/visa.png"
import Master from "../assets/img/master.png"
import American from "../assets/img/america.png"

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#021736]">
        <div className="mycontainer">
          <div className="parent">
            <div className="top py-10 flex sm:flex-row flex-col items-start justify-between gap-5">
              <div className="left grid lg:grid-cols-3 md:grid-cols-2 gap-3 items-start">
                <div className="box flex flex-col items-start gap-3">
                  <h3 className="text-white">Company</h3>
                  <Link
                    to={"/"}
                    className="font-light text-gray-400 text-md hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    about us
                  </Link>
                  <Link
                    to={"/blog"}
                    className="font-light text-gray-400 text-md  hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    blog
                  </Link>
                  <Link
                    to={"/"}
                    className="font-light text-gray-400 text-md hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    returns
                  </Link>
                  <Link
                    to={"/"}
                    className="font-light text-gray-400 text-md hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    order status{" "}
                  </Link>
                </div>

                <div className="box flex flex-col items-start gap-3">
                  <h3 className="text-white">Info</h3>
                  <Link
                    to={"/"}
                    className="font-light text-gray-400 text-md hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    How it works?
                  </Link>
                  <Link
                    to={"/"}
                    className="font-light text-gray-400 text-md  hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    our promises
                  </Link>
                  <Link
                    to={"/faq"}
                    className="font-light text-gray-400 text-md hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    FAQ
                  </Link>
                </div>

                <div className="box flex flex-col items-start gap-3">
                  <h3 className="text-white">Contact us</h3>
                  <Link
                    to={"/"}
                    className="font-light text-gray-400 text-md hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    <i class="fa-solid fa-location-dot"></i> 123 Main Street,
                    Anytown,USA
                  </Link>
                  <Link
                    to={"tel:+1 (555) 123-4567"}
                    className="font-light text-gray-400 text-md  hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    <i class="fa-solid fa-phone"></i> +1 (555) 123-4567
                  </Link>
                  <Link
                    to={"mailto:TechHeimSupport@gmail.com"}
                    className="font-light text-gray-400 text-md hover:text-blue-500 transition-[1s] cursor-pointer"
                  >
                    <i class="fa-solid fa-envelope-circle-check"></i>{" "}
                    TechHeimSupport@gmail.com
                  </Link>
                </div>
              </div>

              <div className="right flex items-start gap-4">
                <div className="l">
                  <h3 className="text-white">Sign up for News and updates</h3>
                  <form className="text-white flex my-5 items-center gap-2 border border-solid border-white rounded-xl py-2 px-3 justify-between w-full">
                    <i class="fa-regular fa-user"></i>
                    <input
                      className="outline-none w-full"
                      type="email"
                      placeholder="E-mail Address"
                    />
                    <i class="fa-solid fa-angle-right"></i>
                  </form>

                  <div className="flex items-start gap-2">
                    <Link
                      to={"https://www.facebook.com/"}
                      target="_blank"
                      className="text-white text-2xl animate-pulse"
                    >
                      <i class="fa-brands fa-facebook-f hover:text-blue-500 transition-[1s] cursor-pointer"></i>
                    </Link>
                    <Link
                      to={"https://x.com/"}
                      target="_blank"
                      className="text-white text-2xl animate-pulse"
                    >
                      <i class="fa-brands fa-twitter hover:text-blue-500 transition-[1s] cursor-pointer"></i>
                    </Link>
                    <Link
                      to={"https://www.instagram.com/"}
                      target="_blank"
                      className="text-white text-2xl animate-pulse"
                    >
                      <i class="fa-brands fa-instagram hover:text-blue-500 transition-[1s] cursor-pointer"></i>
                    </Link>
                    <Link
                      to={"https://www.youtube.com/"}
                      target="_blank"
                      className="text-white text-2xl animate-pulse"
                    >
                      <i class="fa-brands fa-youtube hover:text-blue-500 transition-[1s] cursor-pointer"></i>
                    </Link>
                  </div>
                </div>

                <div className="r flex items-center flex-col sm:gap-36 gap-20 justify-between">
                  <Link
                    to={"/faq"}
                    className=" w-12 h-12 text-xl p-3  rounded-[48px] bg-blue-300 hover:text-white hover:bg-blue-500 transition-[1s] cursor-pointer"
                  >
                    <i class="fa-regular fa-message"></i>
                  </Link>
                  <Link
                    to={"#"}
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    className=" w-12 h-12 text-xl p-3 rounded-[48px] bg-blue-300 hover:text-white hover:bg-blue-500 transition-[1s] cursor-pointer"
                  >
                    <i class="fa-solid fa-angle-up"></i>
                  </Link>
                </div>
              </div>
            </div>

            <div className="middle py-2">
              <div className="flex items-center gap-2 ">
                

                <Link><img src={Paypal} alt="" /></Link>
                <Link><img src={American} alt="" /></Link>
                <Link><img src={Visa} alt="" /></Link>
                <Link><img src={Master} alt="" /></Link>
              </div>
            </div>
          </div>


        </div>
      </footer>

      <footer className="bg-[#021736] shadow-[0_-30px_20px_rgba(255,255,255,0.2)]">
        <div className="mycontainer">
            <div className="flex items-center gap-2 sm:justify-between justify-center py-3">
                <div className="l">
                       <p className="text-white text-md"> Made by: <Link className="hover:text-blue-500 transition-[1s] cursor-pointer" to={""}> alem_42</Link></p>
                </div>

                <ul className="sm:flex hidden items-center gap-4">
                    <Link className=" font-medium text-xs text-white hover:text-blue-500 transition-[1s] cursor-pointer">cookie settings</Link>
                    <Link className=" font-medium text-xs text-white hover:text-blue-500 transition-[1s] cursor-pointer">Privacy Policy</Link>
                    <Link className=" font-medium text-xs text-white hover:text-blue-500 transition-[1s] cursor-pointer">Terms and Conditions </Link>
                    <Link className=" font-medium text-xs text-white hover:text-blue-500 transition-[1s] cursor-pointer">Imprint </Link>
                </ul>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
