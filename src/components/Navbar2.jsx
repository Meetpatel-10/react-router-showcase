import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {

    let navigate = useNavigate()

  return (
    <div className=" flex justify-center bg-slate-700  gap-4 py-2">
     <button 
       onClick={()=>{
        navigate('/')
        }}
      className="px-3 py-1 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-white transition">
      Home
     </button>

     <button 
      onClick={()=>{
           navigate(-1)
      }}
      className="px-3 py-1 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-white transition">
       Back
     </button>

     <button
     onClick={()=>{
      navigate(+1)
     }}
     className="px-3 py-1 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-white transition">
       Next
     </button>

     
    </div>

    
  )
}

export default Navbar2
