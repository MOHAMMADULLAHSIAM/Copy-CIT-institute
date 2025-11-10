import React from 'react'
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

const Header = () => {
  return (
    <div>
      <div className='bg-[#dc3545] text-white'>
        <div className='w-[1200px] mx-auto flex justify-between py-2'>
            <div className='flex gap-x-10'>
            <div className='flex items-center gap-x-2'>
                <div><IoCall /></div>
                <p>01777308777</p>
            </div>
            <div className='flex items-center gap-x-2'>
                <div>
                    <MdEmail/>
                </div>
                <p>help@creativeitinstitute.com</p>
            </div>
            </div>
            <div className='langOne'>
            <div className='bg-white w-55px] rounded-lg flex justify-between px-1 gap-x-1'>
                <div>
                <h5 className='text-[#dc3545]'>EN</h5>
                </div>
                <div className='h-[90%] bg-[#970716] rounded-md '>
                    <h5>BN</h5>
                </div>
            </div>
            </div>
            <div className='langTwo hidden'>
            <div className='bg-white w-55px] rounded-lg flex justify-between px-1 gap-x-1'>
                <div>
                <h5 className='text-[#dc3545]'>BN</h5>
                </div>
                <div className='h-[90%] bg-[#970716] rounded-md '>
                    <h5>EN</h5>
                </div>
            </div>

            </div>
        </div>
      </div>
    </div>
  )
}

export default Header
