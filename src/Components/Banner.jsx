import React from 'react'
import { BsFillBookmarkCheckFill } from "react-icons/bs";
import { IoBookOutline } from "react-icons/io5";
import iso from '../assets/iso.png'
import { FaPlus } from "react-icons/fa";
import banner from '../assets/banner1.jpg'



const Banner = () => {
  return (
    <div>
      <div className='w-300 mx-auto mt-15 flex items-center gap-5'>
        <div>
            <div className='flex items-center '>
                <BsFillBookmarkCheckFill className='text-2xl text-[#ff1e1e]'/>
                <h5 className='text-lg font-bold'>Unleash Your Potential</h5>
            </div>
            <div>
                <h1 className='text-black font-black text-[43px] w-120'>Become an IT Pro & Rule the <span className='text-[#ff1e1e]'>Digital World</span></h1>
                <p className='w-120 text-md'>With a vision to turn manpower into assets, Creative IT Institute is ready to enhance your learning experience with skilled mentors and an updated curriculum. Pick your desired course from more than 45 trendy options.</p>
                <div className='flex items-center gap-7 mt-5'>
                    <a href="#" className='btn flex items-center bg-[#ff1e1e] py-5 p-6 rounded-2xl text-xl gap-3 font-medium text-white'> <IoBookOutline />Browse Course</a>
                    <a href="#" className='btn flex items-center bg-[#ff1e1e] py-5 p-6 rounded-2xl text-xl gap-3 font-medium text-white'> <IoBookOutline />Join free seminar</a>
                </div>
                <div className='flex items-center mt-10'>
                    <img src={iso} alt="" />
                    <p className='w-70 text-lg'>One of the best ISO certified IT Training Institutes in Bangladesh</p>
                </div>
            </div>
        </div>
        <div className='flex items-center gap-4'>
        <div>
            <FaPlus className='text-[#ff1e1e] font-black' />
        </div>
        <div className=''>
          <img src={banner} alt="" className='border-white-4 rounded-2xl' />
        </div>
        </div>
      </div>
    </div>
  )
}

export default Banner
