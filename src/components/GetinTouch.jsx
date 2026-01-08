import React from 'react'

function GetinTouch() {
  return (
    <div className='max-w-7xl mx-auto py-15 flex flex-col items-center dark:bg-primary-dark' id='contact' >
      <div className='flex  w-screen md:w-[40%] flex-col justify-center items-center px-3'>
        <div className='flex justify-center mb-5 flex-col items-center'>
          <p className='font-medium dark:text-white text-gray-600 text-lg mb-3 uppercase tracking-[5px]'>Get in touch</p>
          <p className='text-lg py-3 text-gray-600 text-center dark:text-white '>What’s next? Feel free to reach out to me if you're looking for a developer, have a query, or simply want to connect.</p>
        </div>
      </div>

      <p className='font-bold text-lg md:text-2xl text-gray-900 dark:text-white'>shyampandit1992@gmail.com</p>
      <p className='font-bold text-lg md:text-2xl text-gray-900 dark:text-white'>+91 7891139812</p>

      <p className='text-gray-900 dark:text-white py-2'>You may also find me on these platforms!</p>

      <ul className='flex gap-4 my-2'>
        <li><a href='https://www.linkedin.com/in/shyam-pandit-7ab458b9/' target='_blank' className='text-[#0A66C2] hover:text-[#004182] transition' ><i className="fa-brands fa-linkedin-in"></i></a></li>
        <li><a href='https://github.com/shyampandit007' target='_blank' class="text-[#181717] hover:text-[#181717] dark:text-gray-400 dark:hover:text-white transition"><i class="fa-brands fa-github"></i></a></li>
        <li><a href='https://www.facebook.com/shyam.pandit.481040' target='_blank' class="text-[#1877F2]  hover:text-[#1877F2] dark:hover:text-[#1877F2] transition" ><i className="fa-brands fa-facebook-f"></i></a></li>


      </ul>
    </div>
  )
}

export default GetinTouch