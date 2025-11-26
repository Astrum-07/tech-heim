import React from "react";
import background from "../../assets/img/blue.png";
import Play from "../../assets/img/play.png";
import Iphone from "../../assets/img/iphone.png";
import Sation from "../../assets/img/sation.png";

const Serias = () => {
  return (
    <div>
      <section className="my-10">
        <div className="mycontainer">
          <div className="parent flex sm:flex-row flex-col justify-between gap-3">
            <div
              style={{ backgroundImage: `url(${background})` }}
              className="lg:w-[70%] sm:w-[50%] w-full rounded-md h-auto bg-center bg-cover bg-no-repeat flex lg:flex-row flex-col items-center justify-between gap-4 p-5  "
            >
              <div className="l lg:w-[50%] flex flex-col gap-11">
                <h2 className="text-white text-[24px]">
                  <span className="text-black">Iphone</span> 15 Series
                </h2>
                <img src={Iphone} alt="" />
              </div>

              <div className="r lg:w-[40%] flex flex-col justify-between items-start gap-5 px-5 ">
                <div className="top flex items-center justify-between gap-3">
                  <div className=" text-center border border-solid border-black p-2 rounded-md">
                    <p>
                      8 <br /> Days
                    </p>
                  </div>
                  <div className=" text-center border border-solid border-black p-2 rounded-md">
                    <p>
                      8 <br /> Days
                    </p>
                  </div>
                  <div className=" text-center border border-solid border-black p-2 rounded-md">
                    <p>
                      8 <br /> Days
                    </p>
                  </div>
                  <div className=" text-center border border-solid border-black p-2 rounded-md">
                    <p>
                      8 <br /> Days
                    </p>
                  </div>
                </div>

                <h4 className="text-[20px]">It feels good to be the first</h4>
                <p className="text-[16px] text-gray-700">
                  Get ready for the future of smartphones.Experience innovation
                  like never before. Stay tuned for the big iPhone 15 pre-sale.
                </p>
                <button className="text-[16px] text-white bg-blue-500 py-2 px-4 rounded-md">
                  Register Now
                </button>
              </div>
            </div>

            <div
              style={{ backgroundImage: `url(${Play})` }}
              className="lg:w-[30%] sm:w-[50%] w-full rounded-md sm:h-auto h-[400px] bg-center bg-cover bg-no-repeat py-4 relative "
            >
              <h3 className="text-[#fcc870] text-[24px] text-center">
                Play Station 5
              </h3>
              <p className="text-[12px] text-[#005690] translate-y-65 translate-x-5 ">
                Digital Edition + 2TB
              </p>
              <button className="text-[16px] absolute bottom-3 left-4 text-white bg-blue-500 py-2 px-4 rounded-md">
                Buy Now
              </button>
              <img className="absolute sm:bottom-2 bottom-9 right-5" src={Sation} alt="" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Serias;
