import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import logo from '../../Assests/freshcart-logo.svg'
import { LiaFlagUsaSolid } from "react-icons/lia";
import { FaChevronDown } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { SlLocationPin } from "react-icons/sl";
import { CiHeart } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import { TiThSmallOutline } from "react-icons/ti";



function Navbar({ search, setSearch, totalItems = 0 }) {


  return (
    <div className='Main div'>

      <div className='flex flex-row justify-between px-10 items-center h-12 bg-slate-200'>
        <div className='text-sm '>Super Value deals-Save more with coupons</div>

        <div className='flex flex-row items-center gap-1 '>
          <LiaFlagUsaSolid className='text-red-600 ' />
          <p>English</p>
          <FaChevronDown />

        </div>
      </div>

      <div className='flex flex-row justify-around py-4 items-center'>
        <div>
          <img src={logo} alt='logo' className='w-56 h-24' />
        </div>
        <div className='flex flex-row justify-between items-center gap-4'>

          <input type='search'
            // value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Search for products'
            className='w-96 h-10 rounded-md border-2 border-gray-300 px-4'
          />
          <CiSearch size={20} className='-ml-10 mt-0.5' />
          <div className='flex items-center ml-4 border border-gray-400 rounded-md px-4 py-2 hover:bg-red-900'>
            <SlLocationPin size={18} />
            <div className='text-gray-600  ml-0.5 '>Location</div>
          </div>
        </div>


        <div className='flex flex-row items-center'>

          <CiHeart size={22} className='ml-4 hover:text-red-600' />

          <Link to="/login">
            <CgProfile size={22} className='ml-4 hover:text-blue-600 cursor-pointer' />
          </Link>

          <div className="relative ml-4 cursor-pointer">
            <MdOutlineLocalGroceryStore size={26} />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>

        </div>


      </div>

      <div className='flex flex-row gap-5 px-20 py-5 text-sm font-inter items-center'>
        <div className='flex gap-1 shadow-lg bg-green-600 p-4 rounded-md'><TiThSmallOutline className='mt-0.5' />All Departments</div>
        <div >Home</div>
        <div>Dropdown Menu</div>
        <div>Mega menu</div>
        <div>Dashboard</div>

      </div>

    </div>
  )
}


export default Navbar
