import React from 'react';

const App = () => {
  // Fast Food Images
  const images = {
    burgerMain: "/categories-images/burger.jpg",
    loadedFries: "/product-images/fries2.jpg",
    fastfoodheaven: "/product-images/shawarma2.jpg"
  };

  const CardContainer = ({ children, className = "" }) => (
    <div className={`rounded-xl shadow-xl overflow-hidden relative ${className}`}>
      {children}
    </div>
  );

  const Badge = ({ children, color }) => (
    <span className={`absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold rounded-full text-white shadow-md ${color}`}>
      {children}
    </span>
  );

  const ArrowIcon = ({ className = "w-6 h-6 text-white" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" 
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17l10-10" />
      <path d="M7 7h10v10" />
    </svg>
  );

  return (
    <div className="font-['Montserrat'] min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-8 ">
        <div className="w-full max-w-6xl">
            
            {/* TOP SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-min">

                {/* 🔥 MAIN BIG BURGER CARD */}
                <CardContainer className="col-span-1 row-span-2 bg-white min-h-[400px]">
                    <Badge color="bg-red-600">Best Seller</Badge>
                    <img
                    src={images.burgerMain}
                    alt="Delicious Beef Burger"
                    className="w-full h-full object-cover"
                    />
                </CardContainer>

                {/* RIGHT SIDE CARDS */}
                <div className="col-span-1 flex flex-col space-y-6">

                    {/* 🧀 Loaded Fries Card */}
                    <CardContainer className="bg-green-100/80 p-5 flex flex-col justify-between space-y-2">

                        <div className="flex justify-between">
                            <h2 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2">
                                LOADED CHEESE FRIES
                            </h2>
                            <button className="text-white bg-black px-4 py-1 text-xs font-semibold rounded-full shadow-lg hover:bg-gray-800 transition duration-150">
                            Try It Now
                            </button>
                        </div>

                        <div className="w-full h-35 relative overflow-hidden rounded-xl my-2">
                            <img
                            src={images.loadedFries}
                            alt="Cheesy Loaded Fries Plate"
                            className="w-full h-full object-cover"
                            />
                        </div>

                        <p className="text-xs font-bold text-gray-800">4.9 (12K reviews)</p>
                        <p className="text-xs text-gray-600">
                            Crispy golden fries drenched in melted cheese & spicy toppings.
                        </p>

                    </CardContainer>

                    <CardContainer className="relative p-6 flex flex-col justify-center flex-grow rounded-2xl overflow-hidden">

                        {/* 🔵 Background Image */}
                        <img 
                            src={images.fastfoodheaven}
                            alt="Background"
                            className="absolute inset-0 w-full h-full object-cover opacity-70"
                        />

                        {/* 🔵 Overlay + Content */}
                        <div className="relative z-10">

                            <div className="flex justify-between items-center mb-4 text-gray-200">
                                <span className="text-xs font-semibold uppercase tracking-widest border border-white px-3 py-1 rounded-full">
                                    True Taste
                                </span>
                                <ArrowIcon className="w-5 h-5" />
                            </div>

                            <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
                                FAST <br /> FOOD <br /> HEAVEN
                            </h2>

                            <button className="w-max px-6 py-2 bg-white text-red-700 font-bold rounded-xl shadow-lg hover:bg-gray-200 transition duration-150 text-sm">
                                ORDER NOW
                            </button>

                        </div>
                    </CardContainer>

                </div>
            </div>
            
        </div>
    </div>
  );
};

export default App;
