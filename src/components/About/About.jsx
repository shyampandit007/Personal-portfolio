import React from 'react'
import shyampandit from '../../assets/img/larg-img.jpg'

function About() {
  return (
    <div className='py-15 bg-gray-100  dark:bg-gray-900 ' id='about' >
      <div className='max-w-7xl mx-auto py-6 px-4 md:px-0'>
        <div className='grid grid-cols-1 md:grid-cols-[30%_auto] md:gap-50'>
          <div className='md:relative'>
            <img src={shyampandit} className="w-full h-auto border-8 border-gray-200 dark:border-gray-900 md:border-gray-100 z-[1] md:absolute " alt="shyam" />
            <div className='w-[100%] md:h-[435px] md:bg-gray-200  dark:bg-gray-800   md:absolute top: 0 md:top-6 md:right-6 right-0 z-[0]'></div>
          </div>
          <div className='md:mt-0 mt-4'>
            <p className='font-medium dark:text-white text-gray-600 text-lg mb-3 uppercase tracking-[5px]'>About Me</p>
            <h3 className='font-bold text-2xl pb-5 text-gray-800 dark:text-white'>Curious about me? Here you have it:</h3>
            <p className='pb-5 text-gray-800 dark:text-white'>
              Hi, I’m Shyam Pandit, a Senior UI Developer with over 10 years of experience specializing in building modern, responsive, and pixel-perfect user interfaces.
              I work primarily with React.js and Angular (UI layer), turning complex designs into high-performance, user-friendly web experiences.
            </p>
            <p className='pb-5 text-gray-800 dark:text-white'>
              I have a strong command of HTML5, CSS3, JavaScript (ES6+), TypeScript, and modern UI frameworks like Tailwind CSS and Bootstrap.
              I enjoy collaborating closely with designers
              and backend teams to deliver clean, scalable, and accessible interfaces in Agile environments.
            </p>
            <p className='pb-5 text-gray-800 dark:text-white'>Currently, I’m working at Edfora InfoTech Pvt. Ltd.,
              where I develop reusable UI components, optimize performance,
              and help create engaging EdTech platforms used by thousands of learners.</p>
            <p className='pb-5 text-gray-800 dark:text-white'>
              I’m passionate about UI craftsmanship, continuous learning, and building products that provide real value to users.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default About