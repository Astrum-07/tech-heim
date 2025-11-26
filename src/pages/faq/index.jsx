import React, { useState } from 'react';

const Faq = () => {

  const [activeIndex, setActiveIndex] = useState(null);


  const faqData = [
  {
  question: "How can I place an order?",
  answer: "Select the product, click the 'Add to Cart' button, then go to the cart section, fill in the required information, and confirm your order."
},
{
  question: "What payment methods are available?",
  answer: "You can pay online via Click, Payme, Uzcard/Humo, or pay in cash to the courier."
},
{
  question: "How long does delivery take?",
  answer: "Delivery within Tashkent takes up to 24 hours, while regional deliveries take 2–3 business days."
},
{
  question: "Can I return the product?",
  answer: "Yes, you can return or exchange the product within 10 days if it is undamaged and the packaging is intact."
},
{
  question: "How can I learn about discounts?",
  answer: "Check the 'Promotions' section on our website or follow us on social media to stay updated."
}
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (

   <div className="sm:my-38 my-20">
     <div className="mycontainer max-w-3xl mx-auto px-4 py-10">
      
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Frequently Asked Questions
      </h1>

      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div 
            key={index} 
            className="border border-gray-200 rounded-lg overflow-hidden"
          >

            <button
              onClick={() => toggleFAQ(index)}
              className={`w-full flex justify-between items-center p-5 text-left focus:outline-none transition-colors duration-300 ${
                activeIndex === index 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="font-medium text-lg">{item.question}</span>
              

              <svg
                className={`w-5 h-5 transform transition-transform duration-300 ${
                  activeIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>


            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                activeIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-5 text-gray-600 bg-white border-t border-gray-100 leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
   </div>
  );
};

export default Faq;