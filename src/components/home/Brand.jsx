import React from 'react'
import Apple from "../../assets/img/apple.png"
import Sony from "../../assets/img/sony.png"
import Samsung from "../../assets/img/samsung.png"
import Canon from "../../assets/img/canon.png"
import Huawei from "../../assets/img/huawei.png"
import Lenova from "../../assets/img/lenova.png"

const Brand = () => {
  return (
    <div>
        <section>
            <div className="mycontainer">

    <h3 className='text-[32px]'>Top Brands</h3>
<hr className='text-gray-500'/>
                <div className="parent w-full flex justify-between gap-4 items-center gap-5 overflow-x-auto snap-x snap-mandatory pb-2">
<img className='flex-shrink-0 snap-center' src={Apple} alt="" />
<img className='flex-shrink-0 snap-center' src={Sony} alt="" />
<img className='flex-shrink-0 snap-center' src={Samsung} alt="" />
<img className='flex-shrink-0 snap-center' src={Canon} alt="" />
<img className='flex-shrink-0 snap-center' src={Huawei} alt="" />
<img className='flex-shrink-0 snap-center' src={Lenova} alt="" />

                </div>
            </div>
        </section>
    </div>
  )
}

export default Brand