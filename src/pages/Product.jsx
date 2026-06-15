import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Navbar2 from '../components/Navbar2'



const Product = () => {
  return (
    

    <div className='h-[80%] flex flex-col'>
      <div className='flex justify-center gap-10 py-4'>
            <Link className='text-xl font-semibold  hover:text-cyan-400 transition duration-300 hover:scale-95 ' to='/product/men'>Men</Link>
            <Link className='text-xl font-semibold  hover:text-cyan-400 transition duration-300 hover:scale-95 ' to='/product/women'>Women</Link>
            <Link className='text-xl font-semibold  hover:text-cyan-400 transition duration-300 hover:scale-95 ' to='/product/kids'>Kids</Link>
        </div>
        <Outlet/> 
      <div className='mt-auto mb-2' >
         <Navbar2/>
      </div>
    </div>


  )
}

export default Product
