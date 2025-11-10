import React from 'react'
import logo from "../assets/download.png"
import { IoBook } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";
import { NavLink } from 'react-router';



const NavBar = () => {
  return (
    <div>
      <nav className='mt-10'>
        <div className='w-300 mx-auto'>
            <div className='flex justify-between items-center'>
            <div>
                <img src={logo} alt="" className='w-[200px] h-[60px]'  />
            </div>
            <ul className='flex gap-5 items-center'>
                <li><NavLink className='text-[21px] font-medium' to="/">Home</NavLink></li>
                <li><NavLink className='text-[21px] font-medium' to="/About">About us</NavLink></li>
                <li><NavLink className='text-[21px] font-medium'to="/SuccesStory">Success story</NavLink></li>
                <li><a className='text-[21px] font-medium' href="#">Freelancing</a></li>
                <li><a className='text-[21px] font-medium' href="#">Contact</a></li>
            </ul>
            <a href="#" className='text-white'>
                <div className='bg-[#ff1e1e] rounded-lg p-4'>
                    <div className='flex items-center gap-2'>
                    <div><IoBook /></div>
                    <h3 className='font-medium'>Browse Course</h3>
                    <div><MdKeyboardArrowDown /></div>
                    </div>
                </div>
            </a>
            </div>
        </div>
      </nav>
    </div>
  )
}

export default NavBar
