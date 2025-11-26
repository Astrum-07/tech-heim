import React from 'react'
import Mouses from "../../assets/img/mouse.png"
import Key from "../../assets/img/key.png"
import Watch from "../../assets/img/watch.png"
import Mac from "../../assets/img/mac.png"
import Band from "../../assets/img/band.png"

const Mouse = () => {
  return (
    <div>
        <section className='my-7'>
            <div className="mycontainer">
               <div className="parent bg-[#063a88] py-10 px-4 md:px-20 flex items-center gap-5 rounded-md overflow-x-auto lg:overflow-visible justify-start lg:justify-between scrollbar-hide">
    

    <div className="box relative rounded w-[184px] h-[237px] p-2 flex-shrink-0 flex flex-col justify-between bg-white cursor-pointer hover:shadow-lg transition-all">
        <img src={Mouses} alt="" className="w-full h-[120px] object-contain" />
        <p className='text-[14px] font-light whitespace-normal line-clamp-2'>Logitech G502 Gaming Mouse</p>
        <div className="flex items-center justify-between mt-auto">
            <s className='text-[12px] text-gray-400'>$38.00</s>
            <p className='text-[14px] font-light'>$19.00</p>
        </div>
        <div className="absolute top-3 left-0 w-[42px] h-[23px] px-1.5 py-1 rounded-[0_8px_8px_0] bg-red-200 text-orange-500 text-[12px]">-50%</div>
    </div>


    <div className="box relative rounded w-[184px] h-[237px] p-2 flex-shrink-0 flex flex-col justify-between bg-white cursor-pointer hover:shadow-lg transition-all">
        <img src={Key} alt="" className="w-full h-[120px] object-contain" />
        <p className='text-[14px] font-light whitespace-normal line-clamp-2'>NPET K10 Wired Gaming Keyboard</p>
        <div className="flex items-center justify-between mt-auto">
            <s className='text-[12px] text-gray-400'>$49.00</s>
            <p className='text-[14px] font-light'>$34.30</p>
        </div>
        <div className="absolute top-3 left-0 w-[42px] h-[23px] px-1.5 py-1 rounded-[0_8px_8px_0] bg-red-200 text-orange-500 text-[12px]">-30%</div>
    </div>


    <div className="box relative rounded w-[184px] h-[237px] p-2 flex-shrink-0 flex flex-col justify-between bg-white cursor-pointer hover:shadow-lg transition-all">
        <img src={Watch} alt="" className="w-full h-[120px] object-contain" />
        <p className='text-[14px] font-light whitespace-normal line-clamp-2'>Apple Watch Series 7 (GPS, 41MM)</p>
        <div className="flex items-center justify-between mt-auto">
            <s className='text-[12px] text-gray-400'>$289.00</s>
            <p className='text-[14px] font-light'>$231.20</p>
        </div>
        <div className="absolute top-3 left-0 w-[42px] h-[23px] px-1.5 py-1 rounded-[0_8px_8px_0] bg-red-200 text-orange-500 text-[12px]">-20%</div>
    </div>


    <div className="box relative rounded w-[184px] h-[237px] p-2 flex-shrink-0 flex flex-col justify-between bg-white cursor-pointer hover:shadow-lg transition-all">
        <img src={Mac} alt="" className="w-full h-[120px] object-contain" />
        <p className='text-[14px] font-light whitespace-normal line-clamp-2'>Apple 2022 MacBook Air M2 Chip</p>
        <div className="flex items-center justify-between mt-auto">
            <s className='text-[12px] text-gray-400'>$950.22</s>
            <p className='text-[14px] font-light'>$712.66</p>
        </div>
        <div className="absolute top-3 left-0 w-[42px] h-[23px] px-1.5 py-1 rounded-[0_8px_8px_0] bg-red-200 text-orange-500 text-[12px]">-25%</div>
    </div>


    <div className="box relative rounded w-[184px] h-[237px] p-2 flex-shrink-0 flex flex-col justify-between bg-white cursor-pointer hover:shadow-lg transition-all">
        <img src={Band} alt="" className="w-full h-[120px] object-contain" />
        <p className='text-[14px] font-light whitespace-normal line-clamp-2'>Samsung Titan Smart Watch</p>
        <div className="flex items-center justify-between mt-auto">
            <s className='text-[12px] text-gray-400'>$120.00</s>
            <p className='text-[14px] font-light'>$99.60</p>
        </div>
        <div className="absolute top-3 left-0 w-[42px] h-[23px] px-1.5 py-1 rounded-[0_8px_8px_0] bg-red-200 text-orange-500 text-[12px]">-17%</div>
    </div>
</div>
            </div>
        </section>
    </div>
  )
}

export default Mouse