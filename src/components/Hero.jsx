import React from 'react'
import shyampandit from '../assets/img/profileImg.png'

function Hero() {

  return (
    <section className="max-w-7xl mx-auto py-5 md:py-20 px-4 md:px-0 dark:bg-gray-950 ">
      <div className="grid grid-cols-1 md:grid-cols-[70%_auto] items-center gap-5 md:gap-20">

        <div className='order-2 md:order-1'>
          <h2 className=" text-lg md:text-2xl  font-medium text-gray-900 dark:text-white pb-2">Hi, I’m Shyam Pandit</h2>
          <h1 class=" text-2xl md:text-3xl typing  text-gray-900 dark:text-white  font-bold">Senior UI Developer</h1>
          <p className="my-4 text-gray-600 dark:text-white ">
            Senior UI Developer with 6+ years of experience specializing in UI development only using Angular (UI layer) and React.js.
            Expert in building responsive, pixel-perfect, and performance-optimized user interfaces using modern HTML, CSS, and JavaScript frameworks.
            Strong experience collaborating with designers and backend teams in Agile environments.
          </p>
          <p className='text-gray-600 dark:text-white mb-3'><i className="fa-solid fa-location-dot"></i> Delhi, India</p>
          <ul className='flex gap-5 mt-5 text-gray-800 dark:text-white  text-xl'>
            <li><a href='https://www.linkedin.com/in/shyam-pandit-7ab458b9/' target='_blank' className='text-[#0A66C2] hover:text-[#004182] transition' ><i className="fa-brands fa-linkedin-in"></i></a></li>
            <li><a href='https://github.com/shyampandit007' target='_blank' class="text-[#181717] dark:text-gray-400 hover:text-[#181717] dark:hover:text-white transition"><i class="fa-brands fa-github"></i></a></li>
            <li><a href='https://www.facebook.com/shyam.pandit.481040' target='_blank' class="text-[#1877F2]  hover:text-[#1877F2] dark:hover:text-[#1877F2] transition" ><i className="fa-brands fa-facebook-f"></i></a></li>

          </ul>
        </div>

        <div className=" md:relative flex justify-center md:justify-end bg-amber-800 order-1 md:order-2">
          <img src={shyampandit} className="w-full h-auto border-8 border-gray-100 dark:border-gray-950  md:border-white static md:relative md:z-[1]" alt="shyam" />
          <div className='w-[100%] h-[100%] bg-gray-200 dark:bg-gray-800  md:absolute top-6 left-6 z-[0]'></div>
        </div>
      </div>

    </section>

  )
}

export default Hero