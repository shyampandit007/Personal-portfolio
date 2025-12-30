import React from 'react'

function GetinTouch() {
  return (
    <div className='max-w-7xl mx-auto py-15 flex flex-col items-center dark:bg-primary-dark' id='contact' >
      <div className='flex w-[40%] flex-col justify-center items-center mb-5'>
        <div className='flex justify-center mb-10 flex-col items-center'>
          <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-6 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Get in touch</button>
          <p className='text-lg py-3 text-gray-600 text-center dark:text-white '>What’s next? Feel free to reach out to me if you're looking for a developer, have a query, or simply want to connect.</p>
        </div>
      </div>

      <p className='font-bold text-2xl text-gray-900 dark:text-white'>shyampandit1992@gmail.com</p>
      <p className='font-bold text-2xl text-gray-900 dark:text-white'>+91 7891139812</p>

      <p className='text-gray-900 dark:text-white'>You may also find me on these platforms!</p>

      <ul className='flex gap-4 my-4'>
        <li><i className="fa-brands fa-facebook-f"></i></li>
        <li><i className="fa-brands fa-instagram"></i></li>
        <li><i className="fa-brands fa-linkedin-in"></i></li>
      </ul>
    </div>
  )
}

export default GetinTouch