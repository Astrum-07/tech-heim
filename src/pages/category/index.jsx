import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

const Category = () => {
  const [products, setProducts] = useState([]);
  const { slug } = useParams();

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/category/${slug}`)
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.log(err));
  }, [slug]);

  return (
    <div className="mycontainer">
        
        <div className=' mt-20  h-auto gap-2  grid-cols-4 grid py-10 '>
      {products.map((item) => (
       
        <Link to={`/product/${item.id}`} className=" text-center border rounded-2xl ">
            <img className='mx-auto' src={item.thumbnail} alt="" />
            <p key={item.id}>{item.title}</p>
        </Link>
      ))}
      
    </div>
    <Link className='text-white bg-blue-500 rounded-2xl py-2 px-4 ' to={"/"}>Bosh sahifa</Link>
    
    </div>
  );
};

export default Category;
