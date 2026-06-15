import React from 'react'
import Navbar2 from '../components/Navbar2'



const About = () => {



  return ( 
    <div className='h-[80%] flex flex-col'>
      <div className='text-6xl text-center mt-40'>
        <h1 className=' hover:text-cyan-400 text-cyan-200 transition-colors duration-300 animate-pulse'>About Page</h1>
       </div >
      <div className='mt-auto mb-2' >
         <Navbar2/>
      </div>
    </div>
  )
}

export default About

