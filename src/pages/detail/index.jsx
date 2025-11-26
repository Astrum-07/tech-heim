import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const Detail = () => {
  const [product, setProduct] = useState({});
  const param = useParams();

    const [quantity, setQuantity] = useState(1);


  const increaseQty = () => setQuantity(q => q + 1);
  const decreaseQty = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/product/${param.id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [param.id]);

  return (
     <div className="my-28">
        <div className="mycontainer max-w-7xl mx-auto px-4 py-10">
      

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        

        <div className="flex flex-col gap-6">

          <div className="relative w-full h-[400px] lg:h-[500px] bg-gray-100 rounded-3xl overflow-hidden shadow-lg border border-gray-200">
            <img 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
              src={product.thumbnail} 
              alt={product.title} 
            />

            <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              New
            </span>
          </div>


          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide justify-center">
            {product?.images?.map((item, index) => (
              <div 
                key={index} 
                className="w-20 h-20 flex-shrink-0 cursor-pointer border-2 border-transparent hover:border-blue-500 rounded-xl overflow-hidden transition-all"
              >
                <img 
                  src={item} 
                  alt={`thumb-${index}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>


        <div className="flex flex-col justify-start space-y-6">
          

          <div>
            <h2 className="text-gray-500 text-sm uppercase tracking-wider font-semibold mb-1">
              {product.brand || 'No Brand'}
            </h2>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              {product.title}
            </h1>
            

            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
              <span className="text-gray-400 text-sm">(4.8 ratings)</span>
            </div>
          </div>


          <div className="flex items-end gap-4 border-b border-gray-100 pb-6">
            <p className="text-4xl font-bold text-blue-600">${product.price}</p>

            <p className="text-xl text-gray-400 line-through mb-1">
              ${(product.price * 1.2).toFixed(2)}
            </p>
          </div>


          <p className="text-gray-600 leading-relaxed text-lg">
            {product.description}
          </p>


          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div>
              <span className="font-semibold block text-gray-900">Warranty:</span>
              {product.warrantyInformation || 'No warranty'}
            </div>
            <div>
              <span className="font-semibold block text-gray-900">Created At:</span>
              {new Date(product.createdAt).toLocaleDateString() || 'N/A'}
            </div>
            <div>
              <span className="font-semibold block text-gray-900">Availability:</span>
              <span className="text-green-600 font-medium">In Stock</span>
            </div>
            <div>
              <span className="font-semibold block text-gray-900">SKU:</span>
              
            </div>
          </div>


          <div className="pt-4 space-y-4">
            

            <div className="flex items-center gap-4">

              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={decreaseQty}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-l-lg transition"
                >
                  -
                </button>
                <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                <button 
                  onClick={increaseQty}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-r-lg transition"
                >
                  +
                </button>
              </div>


              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                 </svg>
              </button>
            </div>


            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </button>
              
              <button className="flex-1 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-bold py-4 px-8 rounded-xl transition-all">
                Buy Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
     </div>
  );
};

export default Detail;
