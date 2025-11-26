import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Tovar = () => {
    const [filter, setFilter] = useState([]);

useEffect(() => {
  axios.get('https://dummyjson.com/products/categories')
       .then((res) => setFilter(res.data))
       .catch((err) => console.log(err, "Xatolik"))
}, [])  

const filterImage={
    laptops: 'https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp',
    "mens-shirts": 'https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/thumbnail.webp',
    "mens-shoes": 'https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp',
    "mens-watches": 'https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp',
    'mobile-accessories': 'https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp',
    'motorcycle': 'https://cdn.dummyjson.com/product-images/motorcycle/generic-motorcycle/thumbnail.webp'
}

  return (
    
 <div className="mycontainer w-full flex items-center gap-5 overflow-x-auto snap-x snap-mandatory pb-2">
  {filter.slice(6, 12).map((item, index) => (
    <Link
      to={`/category/${item.slug}`}
      key={index}
      className="flex-shrink-0 snap-center rounded-lg text-center border-2 border-[#efefef] w-[180px] h-[230px] p-2 flex flex-col items-center justify-center bg-white hover:shadow-md transition-shadow"
    >
      <img 
        src={filterImage[item.slug]} 
       
        
      />
      <span className="truncate w-full block">{item.name}</span>
    </Link>
  ))}
</div>


  )
}

export default Tovar