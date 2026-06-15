import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex py-5 px-10 items-center bg-slate-900 text-white shadow-lg justify-between'>
      <h2 className='text-3xl font-bold text-cyan-400'>Meet</h2>
      <div className='flex gap-10'>
        <Link className='text-lg font-medium hover:text-cyan-400 transition duration-300' to='/'>Home</Link>
        <Link className='text-lg font-medium hover:text-cyan-400 transition duration-300' to='/about'>About</Link>
        <Link className='text-lg font-medium hover:text-cyan-400 transition duration-300' to='/courses'>Courses</Link>
        <Link className='text-lg font-medium hover:text-cyan-400 transition duration-300' to='/product'>Product</Link>
      </div>
    </div>
  ) 
}

export default Navbar
