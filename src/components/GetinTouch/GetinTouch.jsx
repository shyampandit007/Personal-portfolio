import React from 'react'

function GetinTouch() {
  return (
    <div className='max-w-7xl mx-auto py-15 flex flex-col items-center dark:bg-primary-dark' id='contact' >
      <div className='flex  w-screen md:w-[40%] flex-col justify-center items-center px-3'>
        <div className='flex justify-center mb-5 flex-col items-center'>
          <button className='bg-gray-200  dark:bg-gray-600 shadow-sm shadow-neutral-300 dark:shadow-neutral-600  px-6 text-sm py-2 mb-1 text-gray-600 dark:text-white font-medium rounded-3xl'>Get in touch</button>
          <p className='text-lg py-3 text-gray-600 text-center dark:text-white '>What’s next? Feel free to reach out to me if you're looking for a developer, have a query, or simply want to connect.</p>
        </div>
      </div>

      <p className='font-bold text-2xl text-gray-900 dark:text-white'>shyampandit1992@gmail.com</p>
      <p className='font-bold text-2xl text-gray-900 dark:text-white'>+91 7891139812</p>

      <p className='text-gray-900 dark:text-white py-2'>You may also find me on these platforms!</p>

      <ul className='flex gap-4 my-2'>
        <li><a href='https://www.facebook.com/shyam.pandit.481040' target='_blank' ><i className="fa-brands fa-facebook-f"></i></a></li>
        <li><a href='https://www.linkedin.com/in/shyam-pandit-7ab458b9/' target='_blank'><i className="fa-brands fa-linkedin-in"></i></a></li>
        <li><a href='https://github.com/shyampandit007' target='_blank'><i class="fa-brands fa-github"></i></a></li>
      </ul>
    </div>
  )
}

export default GetinTouch