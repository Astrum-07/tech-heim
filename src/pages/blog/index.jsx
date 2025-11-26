import React from "react";
import Meta from "../../assets/img/meta.png";
import Ear from "../../assets/img/earphone.png"
import Bitcoin from "../../assets/img/bitcoin.png"
import { Link } from "react-router-dom";

const Blog = () => {
  return (
    <div className="my-10 sm:mt-32 mt-20">
      <section>
        <div className="mycontainer">
          <div className="top flex justify-between items-center gap-3 my-2">
            <div className="l">
              <h3 className="font-medium text-[32px]">Our Blogs</h3>
            </div>
            
            <Link to={"/blog"} className="text-md">View all<i class="fa-solid fa-angle-right"></i></Link>
          </div>
          <hr className="text-gray-500" />

          <div className="parent flex sm:flex-row flex-col  justify-between gap-5 my-10">
            <div className="left shadow-2xl rounded-[10px] md:w-[40%] w-auto flex flex-col gap-2">
              <img className=" rounded-t-[10px] max-w-full" src={Meta} alt="" />
              <div className=" px-3 flex items-center justify-between gap-2">
                <p className="text-sm text-gray-500">
                  <i class="fa-regular fa-calendar"></i> August , 8 , 2023
                </p>
                <p className="text-sm text-gray-500">
                  <i class="fa-regular fa-clock"></i> 3 min read
                </p>
              </div>
              <h4 className="px-3 text-[20px]">
                Meta Platforms plans to release free software that...
              </h4>
              <p className="px-3 text-md text-gray-400">
                The parent company of Facebook, Meta Platforms, is introducing
                software to help developers{" "}
              </p>
            </div>

            <div className="r  flex flex-col justify-between gap-5 md:w-[60%] w-auto">
             <div className="t flex lg:flex-row flex-col items-center justify-between gap-3 shadow-2xl rounded-[10px] h-full">
                 <img className=" lg:rounded-l-[10px] rounded-t-[10px] w-full" src={Ear} alt="" />
              <div className="">
                <div className=" px-3 flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-500">
                    <i class="fa-regular fa-calendar"></i> August , 8 , 2023
                  </p>
                  <p className="text-sm text-gray-500">
                    <i class="fa-regular fa-clock"></i> 3 min read
                  </p>
                </div>
                <h4 className="px-3 text-[20px]">
                  Meta Platforms plans to release free software that...
                </h4>
                <p className="px-3 text-md text-gray-400">
                  The parent company of Facebook, Meta Platforms, is introducing
                  software to help developers{" "}
                </p>
              </div>
             </div>

              <div className="b flex lg:flex-row flex-col  items-center justify-between gap-3 shadow-2xl rounded-[10px] h-full">
                 <img className=" lg:rounded-l-[10px] rounded-t-[10px] w-full" src={Bitcoin} alt="" />
              <div className="">
                <div className=" px-3 flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-500">
                    <i class="fa-regular fa-calendar"></i> August , 8 , 2023
                  </p>
                  <p className="text-sm text-gray-500">
                    <i class="fa-regular fa-clock"></i> 3 min read
                  </p>
                </div>
                <h4 className="px-3 text-[20px]">
                  Meta Platforms plans to release free software that...
                </h4>
                <p className="px-3 text-md text-gray-400">
                  The parent company of Facebook, Meta Platforms, is introducing
                  software to help developers{" "}
                </p>
              </div>
             </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
