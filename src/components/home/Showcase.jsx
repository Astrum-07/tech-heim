import React from 'react'
import Hero from "../../assets/img/hero.png"

const Showcase = () => {
  return (
    <div>
        <section className='my-10 sm:mt-30 mt-20'>
            <div className="mycontainer">
                <div className="parent flex items-center justify-between">
                    <div className="left flex flex-col justify-between sm:gap-16 gap-6">
                        <h1 className=' font-semibold lg:text-[64px] md:text-[44px] sm:text-[34px] text-[#042352]'>Tech Heim</h1>
                        <q className='font-medium md:text-[32px] sm:text-[20px] text-[16px]'>Join the <span className='text-orange-400'>digital revolution</span></q>
                        <button className='bg-orange-400 text-white sm:w-72 w-[89px] sm:h-14 sm:px-4 p-2 sm:py-2 sm:text-xl text-[10px] rounded-lg hover:bg-orange-300 transition-[1s] cursor-pointer'>Explore More</button>
                    </div>

                    <div className="right sm:w-auto w-[70%]">
                        <img src={Hero} alt="" />
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Showcase