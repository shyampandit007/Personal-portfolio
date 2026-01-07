import React from 'react'
import JavaScript from '../assets/img/icon-javscript.svg'
import reactJs from '../assets/img/icon-react.svg'
import photoshop from '../assets/img/Adobe_Photoshop.png'
import html5 from '../assets/img/HTML5.png'
import css3 from '../assets/img/CSS3.png'
import gitHub from '../assets/img/icon-git.svg'
import tailwindcss from '../assets/img/icon-tailwindcss.svg'
import bootstrap from '../assets/img/bootstrap.png'
import angularjs from '../assets/img/angularjs.png'
import scss from '../assets/img/icon-sass.svg'
import figma from '../assets/img/icon-figma.svg'

function Skills() {
  return (
    <div className='max-w-7xl mx-auto py-15 px-4 md:px-0 px-4 md:px-0 dark:bg-primary-dark'>
      <div className='flex justify-center mb-10 flex-col items-center'>
        <p className='font-medium dark:text-white text-gray-600 text-lg mb-3 uppercase tracking-[5px]'>Skills</p>
        <p className='text-lg py-3 text-gray-600 text-center dark:text-white'>The skills, tools and technologies I am really good at:</p>
      </div>

      <div className="w-full overflow-hidden">
        <div className='group-container flex gap-6 w-screen ' >

          <div className='flex gap-6 justify-center items-center shrink-0 '>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px] '>
              <img src={html5} className="w-16 h-16 object-contain pb-2" alt="html5" />
              <p className='dark:text-white text-gray-800'>html5</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={css3} className="w-16 h-16 object-contain pb-2" alt="css3" />
              <p className='dark:text-white text-gray-800'>css3</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={scss} className="w-16 h-16 object-contain pb-2" alt="scss" />
              <p className='dark:text-white text-gray-800'>scss</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={tailwindcss} className="w-16 h-16 object-contain pb-2" alt="tailwindcss" />
              <p className='dark:text-white text-gray-800'>tailwindcss</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={bootstrap} className="w-16 h-16 object-contain pb-2" alt="bootstrap" />
              <p className='dark:text-white text-gray-800'>bootstrap</p>
            </div>

            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img className="w-16 h-16 object-contain pb-2" src={JavaScript} alt="JavaScript" />
              <p className='dark:text-white text-gray-800'>JavaScript</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={reactJs} className="w-16 h-16 object-contain pb-2" alt="reactJs" />
              <p className='dark:text-white text-gray-800'>React Js</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={angularjs} className="w-16 h-16 object-contain pb-2" alt="angularjs" />
              <p className='dark:text-white text-gray-800'>angularjs</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={photoshop} className="w-16 h-16 object-contain pb-2" alt="photoshop" />
              <p className='dark:text-white text-gray-800'>Photoshop</p>
            </div>

            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={figma} className="w-16 h-16 object-contain pb-2" alt="figma" />
              <p className='dark:text-white text-gray-800'>figma</p>
            </div>

            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={gitHub} className="w-16 h-16 object-contain pb-2" alt="gitHub" />
              <p className='dark:text-white text-gray-800'>gitHub</p>
            </div>
          </div>

          <div className='flex gap-6 justify-center items-center shrink-0 aria-hidden '>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={html5} className="w-16 h-16 object-contain pb-2" alt="html5" />
              <p className='dark:text-white text-gray-800'>html5</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={css3} className="w-16 h-16 object-contain pb-2" alt="css3" />
              <p className='dark:text-white text-gray-800'>css3</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={scss} className="w-16 h-16 object-contain pb-2" alt="scss" />
              <p className='dark:text-white text-gray-800'>scss</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={tailwindcss} className="w-16 h-16 object-contain pb-2" alt="tailwindcss" />
              <p className='dark:text-white text-gray-800'>tailwindcss</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={bootstrap} className="w-16 h-16 object-contain pb-2" alt="bootstrap" />
              <p className='dark:text-white text-gray-800'>bootstrap</p>
            </div>

            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img className="w-16 h-16 object-contain pb-2" src={JavaScript} alt="JavaScript" />
              <p className='dark:text-white text-gray-800'>JavaScript</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={reactJs} className="w-16 h-16 object-contain pb-2" alt="reactJs" />
              <p className='dark:text-white text-gray-800'>React Js</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={angularjs} className="w-16 h-16 object-contain pb-2" alt="angularjs" />
              <p className='dark:text-white text-gray-800'>angularjs</p>
            </div>
            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={photoshop} className="w-16 h-16 object-contain pb-2" alt="photoshop" />
              <p className='dark:text-white text-gray-800'>Photoshop</p>
            </div>

            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={figma} className="w-16 h-16 object-contain pb-2" alt="figma" />
              <p className='dark:text-white text-gray-800'>figma</p>
            </div>

            <div className='flex flex-col justify-center items-center w-[100px] md:w-[120px]'>
              <img src={gitHub} className="w-16 h-16 object-contain pb-2" alt="gitHub" />
              <p className='dark:text-white text-gray-800'>gitHub</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Skills