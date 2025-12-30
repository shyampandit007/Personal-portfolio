import React from 'react'
import { useState } from "react";
import { Link, Element } from "react-scroll";
import DarkModeToggle from '../../DarkModeToggle';
import resume from '../../assets/img/shyam_pandit_2026.pdf'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = resume;
    link.download = "shyam_pandit_2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className='w-full py-5 dark:bg-primary-dark'>
      <div className='max-w-7xl mx-auto flex justify-between md:p-0 px-3.75'>

        <div className='text-shadow-cyan-600 font-bold text-4xl text-gray-800 dark:text-white '> {'<SP/>'} </div>
        <nav
          className={`flex gap-5 md:block md:w-auto w-[80%] h-screen 
        md:h-auto fixed top-0 md:p-0 p-5 md:bg-transparent bg-[#444444] 
        md:static transition-all duration-300
        ${isOpen ? 'left-0' : 'left-[-100%]'}`}
        >
          <ul className='md:flex flex-col md:flex-row gap-4'>
            <li>
              <Link className='text-gray-800 dark:text-white cursor-pointer' onClick={closeMenu} to="about" smooth={true} duration={500}>
                About
              </Link>
            </li>
            <li>
              <Link className='text-gray-800 dark:text-white cursor-pointer' onClick={closeMenu} to="work" smooth={true} duration={500}>
                Work
              </Link>
            </li>
            <li>
              <Link className='text-gray-800 dark:text-white cursor-pointer' onClick={closeMenu} to="testimonials" smooth={true} duration={500}>
                Testimonials
              </Link>
            </li>
            <li>
              <Link className='text-gray-800 dark:text-white cursor-pointer' onClick={closeMenu} to="contact" smooth={true} duration={500}>
                Contact
              </Link>
            </li>

            <li>
              <DarkModeToggle />
            </li>
            <li>
              <button onClick={downloadCV} className='bg-black dark:bg-white dark:text-gray-800 font-medium text-sm text-gray-100 py-1 px-3 rounded-sm cursor-pointer'>Download CV</button>
            </li>

          </ul>

        </nav>
        <button onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none">

          <i className="fa-solid fa-list dark:text-white text-gray-800 "></i>
        </button>
      </div>
    </div>
  )
}

export default Navbar