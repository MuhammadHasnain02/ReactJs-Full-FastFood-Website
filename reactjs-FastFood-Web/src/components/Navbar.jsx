import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ onChange }) {

    const navigate = useNavigate()
    let [searchInp , setSearchInp] = useState("")

    const handleInp = (e) => {
        setSearchInp(e.target.value)
        onChange && onChange(e.target.value);
        console.log("Search Inp" , e.target.value);
    }

    return (
        // <!-- Navbar -->
        <nav className="navbar fixed top-0 left-0 w-full z-10">

            <div className="mainNavDiv bg-[#556155] flex flex-row flex-wrap justify-between px-2 sm:px-8 md:px-12 lg:px-16 gap-4 py-3.5 sm:justify-between md:justify-end lg:justify-end xl:justify-end 2xl:justify-end">

                {/* Nav Links */}
                <ul className="flex flex-wrap space-x-1.5 text-[9px] sm:text-[13px] sm:space-x-5 md:text-[12px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">
                    <li onClick={() => navigate('/')} className="homeBtn text-gray-200 hover:underline hover:cursor-pointer">Home</li>
                    <li onClick={() => navigate('/products')} className="collectionBtn text-gray-200 hover:underline hover:cursor-pointer">Collection</li>
                    <li className="reviewsBtn text-gray-200 hover:underline hover:cursor-pointer">Reviews</li>
                    <li onClick={() => navigate('/about')} className="aboutBtn text-gray-200 hover:underline hover:cursor-pointer">About</li>
                </ul>
                {/* User Login/Register */}
                <div className="flex flex-row flex-wrap items-center gap-1 text-[8px] sm:text-[12px] md:text-[11px] lg:text-[13px] xl:text-[14px] 2xl:text-[16px] font-[Montserrat] hover:cursor-pointer">
                    <i className="fa-regular fa-circle-user text-gray-300 sm:pr-4 md:pr-6"></i>
                    <p onClick={() => navigate('/signin')} className="text-gray-200 hover:underline pr-1 sm:pr-2 md:pr-2 lg:pr-2 xl:pr-2 border-r border-gray-400">LOGIN</p>
                    <p onClick={() => navigate('/signup')} className="text-gray-200 hover:underline pl-0 sm:pl-1 md:pl-1 lg:pl-1 xl:pl-1">REGISTER</p>
                </div>

            </div>

            {/* <!-- Search Nav --> */}
            <div className="navSearchDiv flex flex-col md:flex-row justify-center md:justify-evenly items-center py-5 bg-white space-y-4 md:space-y-0">

                <div className="mainLogoDiv flex items-center transition-transform duration-500 hover:cursor-pointer hover:scale-105 mb-2 md:mb-0">
                    <div onClick={() => navigate('/')}>
                        <i className="navLogo fa-solid fa-utensils text-[18px] sm:text-[25px] md:text-[25px] lg:text-[25px] xl:text-[25px] text-[#616e61]" ></i>
                    </div>
                    <p className="navLogoTxt text-[17px] sm:text-[25px] md:text-[25px] lg:text-[25px] xl:text-[25px] pl-1 sm:pl-2 md:pl-2 lg:pl-2 xl:pl-2 font-semibold">FastFood</p>
                </div>
                <div className="navInp text-center w-full md:w-auto">
                    <input id="searchBox" type="search" onChange={handleInp} value={searchInp} placeholder="Search products..." 
                    className="border border-gray-300 shadow-md shadow-gray-300 rounded-3xl w-full md:w-[450px] lg:w-[650px] p-2 pl-5 font-sans bg-[#e7e7e7] focus:outline-gray-400" />
                </div>
                <div onClick={() => navigate('/cart')}>
                    <i className="navCartIcon fa-solid fa-cart-shopping text-[25px] text-[#616e61]"></i>
                </div>

            </div>
            
        </nav>
    )

}

export default Navbar;
