import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Products = () => {
    const [products, setProducts] = useState([])

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.log(err, "Xatolik"));
  }, []);
  return (
    <div>
        <section className='sm:mt-30 mt-20 mb-10'>
            <div className="mycontainer">

                <h1 className='text-2xl my-3'>Products</h1>

            <div className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4">
                {
                    products.map((item)=>(
                    <Link
                to={`/product/${item.id}`}
                key={item.id}
                className=" w-full snap-center rounded-lg  border-2 border-[#efefef]  h-auto p-2 flex flex-col items-start  bg-white hover:shadow-md transition-shadow"
              >
                <img src={item.thumbnail} alt="" />
                <hr  className="text-gray-500"/>
                <h1>{item.title}</h1>

                <div className="flex items-center justify-between w-full my-3">
                    <p>${item.price}</p>
                    <p>{item.rating} <i class="fa-solid fa-star"></i></p>
                </div>
              </Link>
                    ))
                }
            </div>
            </div>
        </section>
    </div>
  )
}

export default Products