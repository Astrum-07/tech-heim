import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Best = () => {
      const [filter, setFilter] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?sortBy=discountPercentage&order=desc&limit=8")
      .then((res) => setFilter(res.data.products))
      .catch((err) => console.log(err, "Xatolik"));
  }, []);
  return (
    <div>
         <section className='my-10'>
        <div className="mycontainer">
          <div className="parent">
            <div className="top flex items-center justify-between gap-3">
              <h3 className="text-2xl">Best Sellers</h3>
              <Link className="hover:text-blue-500 transition-[1s] cursor-pointer" to={"/Products"}>
                View all <i class="fa-solid fa-angle-right"></i>
              </Link>
            </div>
            <hr className="text-gray-600 my-4" />
           <div className=" grid gap-5 sm:grid-cols-4 grid-cols-2">
             {filter.slice(0,4).map((item) => (
              <Link
                to={`/product/${item.id}`}
                key={item.id}
                className=" w-full snap-center rounded-lg text-center border-2 border-[#efefef]  h-auto p-2 flex flex-col items-start justify-center bg-white hover:shadow-md transition-shadow"
              >
                <img src={item.thumbnail} alt="" />
                <hr  className="text-gray-500"/>
                <h1>{item.title}</h1>

                <div className="flex items-center justify-between w-full my-3">
                    <p>${item.price}</p>
                    <p>{item.rating} <i class="fa-solid fa-star"></i></p>
                </div>
              </Link>
            ))}
           </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Best