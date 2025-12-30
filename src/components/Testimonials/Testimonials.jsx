import React from 'react'
import avatar from '../../assets/img/icon-avatar.svg'

function Testimonials() {
  return (
    <div className='bg-gray-100 py-15 dark:bg-gray-900' id='testimonials' >
      <div className='max-w-7xl mx-auto   px-4 md:px-0 '>
        <div className='flex justify-center mb-10 flex-col items-center'>
          <button className='bg-gray-200  dark:bg-gray-600 shadow-sm shadow-neutral-300 dark:shadow-neutral-600  px-6 mb-1 text-sm py-2 text-gray-600 dark:text-white font-medium rounded-3xl'>Testimonials</button>
          <p className='text-lg py-3 text-gray-600 dark:text-white'>Nice things people have said about me:</p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>

          <div className='rounded-lg py-5 px-10 flex flex-col bg-white dark:bg-gray-800 items-center border border-gray-200
    transition-all duration-300
       dark:border-gray-600
    hover:-translate-y-1
    hover:shadow-xl min-h-100 justify-center'>
            <figure className='mb-5 w-20 h-20 rounded-[100%] flex justify-center items-center'>
              <img src={avatar} alt='avatar' />
            </figure>
            <p className='mb-5 text-center  text-gray-800 dark:text-white '>“Job well done! I am really impressed. He is very very good at what he does:)
              I would recommend Sagar and will rehire in the future for Frontend development. future for Frontend development.future for Frontend development.”</p>
            <h4 className='text-lg font-bold  text-gray-800 dark:text-white  '>John Doe</h4>
            <p className=' text-gray-800 dark:text-white' >Founder - xyz.com</p>
          </div>

          <div className='
              rounded-lg py-5 px-10 flex 
              flex-col justify-center
              dark:bg-gray-800 
              bg-white items-center   
              border border-gray-200
              transition-all duration-300
              dark:border-gray-600
              hover:-translate-y-1
              hover:shadow-xl min-h-100
              '>
            <figure className='mb-5 w-20 h-20 rounded-[100%] flex justify-center items-center '>
              <img src={avatar} alt='avatar' />
            </figure>
            <p className='mb-5 text-center  text-gray-800 dark:text-white '>“Job well done! I am really impressed. He is very very good at what he does:)
              I would recommend Sagar and will rehire in the future for Frontend development.”</p>
            <h4 className='text-lg font-bold  text-gray-800 dark:text-white  '>John Doe</h4>
            <p className='text-gray-800 dark:text-white'  >Founder - xyz.com</p>
          </div>

          <div className='rounded-lg  py-5 px-10 flex flex-col justify-center  dark:bg-gray-800 bg-white items-center    border
           border-gray-200
           dark:border-gray-600
    transition-all duration-300
    hover:-translate-y-1
    hover:shadow-xl  min-h-100'>
            <figure className='mb-5 w-20 h-20 rounded-[100%] flex justify-center items-center '>
              <img src={avatar} alt='avatar' />
            </figure>
            <p className='mb-5 text-center  text-gray-800 dark:text-white '>“Job well done! I am really impressed. He is very very good at what he does:)
              I would recommend Sagar and will rehire in the future for Frontend development.”</p>
            <h4 className='text-lg font-bold  text-gray-800 dark:text-white '>John Doe</h4>
            <p className='text-gray-800 dark:text-white' >Founder - xyz.com</p>
          </div>


        </div>

      </div>
    </div>
  )
}

export default Testimonials