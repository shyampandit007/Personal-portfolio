import React from 'react'
import AOS from "aos";
import 'aos/dist/aos.css';
import glorifire from '../../assets/img/glorifire.png'
import stackholder from '../../assets/img/stackholder.png'
import mypat from '../../assets/img/mypat.png'
function Work() {
  return (
    <div className='max-w-7xl mx-auto py-15  px-4 md:px-0' id='work' >
      <div className='flex flex-col items-center justify-center mb-10'>
        <div className='flex justify-center mb-10 flex-col items-center'>
          <button className='bg-gray-200 dark:bg-gray-600 shadow-sm shadow-neutral-300 dark:shadow-neutral-600 dark:text-white px-10 text-sm py-2 text-gray-600 font-medium rounded-3xl mb-1'>Work</button>
          <p className='text-lg py-3 text-gray-600 text-center dark:text-white'>Some of the noteworthy projects I have built:</p>
        </div>

      </div>

      <div className='grid grid-cols-1 dark:bg-gray-800 md:grid-cols-2 gap-10 shadow-md rounded-lg mb-10 py-10 px-0 md:px-6'>
        <div className='overflow-hidden'>
          <img  src={glorifire} className="w-full h-auto object-cover transform hover:scale-110 transition duration-500" alt="Glorifire" />
        </div>
        <div className='p-4 md:p-0'>

          <h3 className='text-2xl mb-3 font-bold text-gray-900 dark:text-white'>Glorifire — Online Learning & Assessment Platform</h3>
          <p className='mb-4 text-gray-600 dark:text-white text-base'>
            Glorifire is India’s leading online learning and assessment platform designed to help students prepare
            for major competitive exams like JEE Main, JEE Advanced, BITSAT, NTSE, and KVPY. It offers a real-exam-like
            test environment where learners can practice, assess, and measure their performance against hundreds of
            thousands of aspirants. The platform focuses on analytics-driven results, helping students identify
            strengths, weaknesses and areas for improvement to boost their exam readiness</p>

          <div className='flex flex-wrap gap-3'>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>HTML5</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>CSS3</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Javascript</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Bootstrap</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Figma</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>AngularJs</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Jquary</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>TypScript</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>SCSS</button>

          </div>
          <button className='mt-5'>
            <a href='https://glorifire.com/' target='_blank'> <i className="fa-solid fa-arrow-up-right-from-square  text-gray-600 "></i></a>
          </button>
        </div>
      </div>
      <div className='grid grid-cols-1  dark:bg-gray-800 md:grid-cols-2 gap-10 shadow-md rounded-lg mb-10 py-10 px-0 md:px-6'>
        <div className='order-2 overflow-hidden'>
          <img src={stackholder} className="w-full h-auto object-cover transform hover:scale-110 transition duration-500" alt="stackholder" />
        </div>
        <div className='order-1 p-4 md:p-0'>

          <h3 className='text-2xl mb-3 font-bold text-gray-900 dark:text-white'>Glorifire Stakeholder – Teacher Dashboard</h3>
          <p className='mb-4 text-gray-600 text-base dark:text-white'>
            Stakeholder by Glorifire is an AI-driven educational platform/portal aimed at supporting educators and academic stakeholders
            as part of the broader Glorifire learning ecosystem. It functions as a learning management and engagement system designed to
            help teachers execute instructional strategies, collaborate with learners, and access intelligent tools for modern classroom
            environments. The platform is part of the Glorifire suite of educational applications, which focuses on enhancing teaching
            and learning using AI features and unified tools for academic use.
          </p>

          <div className='flex flex-wrap gap-3'>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>HTML5</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>CSS3</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Javascript</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Bootstrap</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Figma</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>AngularJs</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Jquary</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>TypScript</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>SCSS</button>

          </div>
          <button className='mt-5'>
            <i className="fa-solid fa-arrow-up-right-from-square  text-gray-600 "></i>
          </button>
        </div>
      </div>
      <div className='grid grid-cols-1  dark:bg-gray-800 md:grid-cols-2 gap-10 shadow-md rounded-lg mb-10 py-10 px-0 md:px-6'>
        <div className='overflow-hidden'>
          <img src={mypat} className="w-full h-auto object-cover transform hover:scale-110 transition duration-500" alt="myPAT" />
        </div>
        <div className='p-4 md:p-0'>

          <h3 className='text-2xl mb-3 font-bold text-gray-900 dark:text-white'>myPAT – Online Learning Platform</h3>
          <p className='mb-4 text-gray-600 text-base dark:text-white'>
            myPAT is India’s largest online learning and assessment platform designed mainly for students preparing for school
            exams and competitive tests such as JEE Main, JEE Advanced, BITSAT, KVPY, and NTSE. It offers personalized learning paths,
            online mock tests, real-exam-style test environments, and detailed performance analytics to help students understand their
            strengths and weaknesses and improve their preparation strategy. The platform uses technology-driven tests and analytics
            to give students insights into their performance compared with thousands of other aspirants, aiming to enhance
            learning outcomes and exam readiness.
          </p>

          <div className='flex flex-wrap gap-3 '>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>HTML5</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>CSS3</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Javascript</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Bootstrap</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Figma</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>AngularJs</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>Jquary</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>TypScript</button>
            <button className='bg-gray-200 shadow-sm shadow-neutral-300  px-4 text-sm py-1 text-gray-600 font-medium rounded-3xl'>SCSS</button>

          </div>
          <button className='mt-5'>
            <i className="fa-solid fa-arrow-up-right-from-square  text-gray-600 "></i>
          </button>
        </div>
      </div>

    </div>
  )
}

export default Work