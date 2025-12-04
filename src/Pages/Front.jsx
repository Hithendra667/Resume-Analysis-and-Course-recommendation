import React from 'react'
import pic from '../assets/pic.jpg'
import NavBar from '../Components/NavBar'
import { Link } from "react-router-dom";



export default function Front() {
  return (
    <>
    <NavBar isLoggedIn={false} />
     <div className="flex flex-col-reverse md:flex-row items-center justify-between max-w-screen-xl mx-auto px-6 md:px-16 py-12 md:py-20 bg-[#fafafa] gap-10">
        
     <div className="flex-1 pr-0 md:pr-10 text-center md:text-left">
     <h1 className="text-3xl md:text-5xl font-bold leading-snug md:leading-tight 
               text-gray-800 tracking-tight">
  Transform your <span className="text-indigo-600">Skills</span> into a 
  <span className="text-indigo-600"> Career</span>
</h1>


  <p className="mt-5 text-gray-700 text-base md:text-lg font-medium leading-relaxed">
    Upload your resume, discover your skill gaps, and get a personalized learning roadmap 
    tailored to your target job role.
  </p>

 
</div>
        <div className="flex-1 flex justify-center">
          <img
            src={pic}
            alt="example"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg rounded-xl object-cover"
          />
        </div>

      
      </div>
    </>
  )
}