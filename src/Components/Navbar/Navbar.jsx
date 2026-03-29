import React, { useEffect, useRef, useState } from 'react';
import "./Navbar.css";
import logo from "../../assets/symbol.png";
import search from "../../assets/search1.svg";
import arrow from "../../assets/arrow-down.svg";
import searchWt from "../../assets/search.svg";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../Firebase";
import { signOut } from "firebase/auth";
import addBtn from "../../assets/addButton.png";
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function Navbar(props) { 
  const [user] = useAuthState(auth);
  const { toggleModal, toggleModalSell } = props;

  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const navigate = useNavigate()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div>
      <nav className="fixed z-50 w-full p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-solid border-b-white">
        <img src={logo} alt="Logo" className="w-12" />

        <div className="relative location-search ml-5">
          <img src={search} alt="" className="absolute top-4 left-2 w-5" />
          <input placeholder="Search city, area, or locality..." className="w-[50px] sm:w-[150px] md:w-[250px] lg:w-[270px] p-3 pl-8 pr-8 border-black border-solid border-2 rounded-md placeholder:text-ellipsis focus:outline-none focus:border-teal-300" type="text" />
          <img src={arrow} alt="" className="absolute top-4 right-3 w-5 cursor-pointer" />
        </div>

        <div className="ml-5 mr-2 relative w-full main-search">
          <input placeholder="Find Cars, Mobile Phones, and More..." className="w-full p-3 border-black border-solid border-2 rounded-md placeholder:text-ellipsis focus:outline-none focus:border-teal-300" type="text" />
          <div style={{ backgroundColor: "#002f34" }} className="flex justify-center items-center absolute top-0 right-0 h-full rounded-e-md w-12" >
            <img className="w-5" src={searchWt} alt="Search Icon" />
          </div>
        </div>

        <div className="mx-1 sm:ml-5 sm:mr-5 relative lang">
          <p className="font-bold mr-3">English</p>
          <img src={arrow} alt="" className="w-5 cursor-pointer" />
        </div>

        {!user ? (
          <p className="font-bold underline ml-5 cursor-pointer" style={{ color: "#002f34" }} onClick={toggleModal} > Login </p>
           ) : (
          <div className="relative ml-5" ref={dropdownRef}>
            <p onClick={() => setShowDropdown(!showDropdown)} style={{ color: "#002f34" }} className="font-bold cursor-pointer select-none" >
              {user.displayName?.split(" ")[0] || "User"}
            </p>

           {showDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden">

                    <div className="flex items-center p-4 border-b border-gray-200">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-white" style={{ backgroundColor: "#002f34" }}>
                        {user.displayName?.[0].toUpperCase() || 'U'}
                    </div>
                    <div className="ml-4">
                        <p className="font-semibold text-sm">Hello, {user.displayName || "OLX User"}</p>
                        <p className="text-blue-600 text-xs hover:underline cursor-pointer">View and edit your profile</p>
                    </div>
                    </div>

                    <div className="px-4 py-3 border-b border-gray-200">
                    <p className="text-xs text-gray-600 font-semibold">OLX Wallet</p>
                    <p className="text-sm font-bold text-gray-800">Balance: 5.00 BHD</p>
                    </div>

                    <Link to="/my-ads" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setShowDropdown(false)} >
                    🗂 My Ads
                    </Link>

                    <button className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100" >
                    📦 Buy business packages
                    </button>

                    <button className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100" >
                    💳 Bought Packages & Billing
                    </button>

                    <hr />

                    <button className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100" >
                    ❓ Help
                    </button>

                    <button className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100" >
                    ⚙️ Settings
                    </button>

                    <button
                    onClick={() => {
                        signOut(auth);
                        setShowDropdown(false);
                        navigate("/");
                    }} className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-gray-100" >
                    🚪 Logout
                    </button>
                </div>
            )}
          </div>
        )}

        <img src={addBtn} onClick={()=>{
            if(!user){
            toast.error("Please login to continue !")
            toggleModal()
            }else {
                toggleModalSell()
            }
        }} className="w-24 mx-1 sm:ml-5 sm:mr-5 shadow-xl rounded-full cursor-pointer" alt="Add" />
      </nav>

      <div className="w-full relative z-0 flex shadow-md p-2 pt-20 pl-10 pr-10 sm:pl-44 md:pr-44 sub-lists">
        <ul className="list-none flex items-center justify-between w-full">
          <div className="flex flex-shrink-0">
            <p className="font-semibold uppercase all-cats">All categories</p>
            <img className="w-4 ml-2" src={arrow} alt="" />
          </div>
          <li>Cars</li>
          <li>Motorcycles</li>
          <li>Mobile Phones</li>
          <li>For sale : Houses & Apartments</li>
          <li>Scooter</li>
          <li>Commercial & Other Vehicles</li>
          <li>For rent : Houses & Apartments</li>
        </ul>
      </div>
    </div>
  );
}
export default Navbar;