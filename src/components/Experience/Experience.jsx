import React from 'react'

function Experience() {
  return (
    <div className='py-15 bg-gray-100 dark:bg-gray-900'>
      <div className='container mx-auto  px-4 md:px-0'>
        <div className="flex flex-col items-center text-center gap-3 mb-10">
          <div className='flex justify-center flex-col items-center'>
            <button className='bg-gray-200  dark:bg-gray-600 shadow-sm shadow-neutral-300 dark:shadow-neutral-600  px-6 text-sm py-2 text-gray-600 dark:text-white font-medium rounded-3xl mb-3'>Experience</button>
            <p className='text-lg  text-gray-600 text-center dark:text-white'>Here is a quick summary of my most recent experiences:</p>
          </div>
        </div>
        <div className="flex flex-col mb-5 md:flex-row md:mx-50 md:mb-8 gap-5 md:gap-15 p-5 shadow-md rounded-md bg-gray-50 dark:bg-gray-800 dark:text-white">

          <div className="flex-1">
            <div className=' text-grey-900 text-2xl md:text-3xl font-medium mb-3'>Edfora InfoTech Pvt. Ltd.</div>
            <h3 className='md:text-2xl text-lg dark:text-gray-300 font-medium text-gray-600 pb-3'>Senior UI Developer</h3>

            <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-white">
              <li className="leading-relaxed">Develop and maintain scalable UI components using React.js and Angular (UI layer).</li>
              <li className="leading-relaxed">Translate Figma and Photoshop designs into pixel-perfect, responsive, and reusable UI components</li>
              <li className="leading-relaxed">Optimize UI performance, reducing application build size by 30% through image and asset optimization</li>
              <li className="leading-relaxed">Ensure cross-browser compatibility and responsive behavior across devices</li>
              <li className="leading-relaxed">Collaborate with designers, backend developers, and product teams in Agile/Scrum setup</li>
            </ul>

          </div>

          <div className=" dark:bg-gray-700 dark:text-white text-gray-800 bg-gray-100 h-[40px] rounded-md py-2 px-4 md:order-2 text-left md:text-right whitespace-nowrap">
            New Delhi | Nov 2021 – Present
          </div>
        </div>
        <div className="flex flex-col mb-5 md:flex-row md:mx-50 md:mb-8 gap-5 md:gap-15 p-5 shadow-md rounded-md bg-gray-50 dark:bg-gray-800 dark:text-white">


          <div className="flex-1">
            <div className=' text-grey-900 text-2xl md:text-3xl font-medium mb-3'>VertexPlus Technologies Ltd.</div>
            <h3 className='md:text-2xl text-lg dark:text-gray-300 font-medium text-gray-600 pb-3'>UI Developer / Web Designer</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-white">
              <li className="leading-relaxed">Designed and developed responsive websites using HTML, CSS, JavaScript, and Bootstrap</li>
              <li className="leading-relaxed">Improved SEO, accessibility (WCAG), and browser compatibility</li>
              <li className="leading-relaxed">Created reusable UI components to maintain design consistency</li>
              <li className="leading-relaxed">Worked closely with clients to translate requirements into UI solutions</li>
            </ul>
          </div>

          <div className=" dark:bg-gray-700 dark:text-white text-gray-800 bg-gray-100 h-[40px] rounded-md py-2 px-4 md:order-2 text-left md:text-right whitespace-nowrap">
            Jaipur | Feb 2016 – Nov 2021
          </div>
        </div>


      </div>
    </div>
  )
}

export default Experience