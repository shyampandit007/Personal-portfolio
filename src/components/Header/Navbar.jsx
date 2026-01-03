import React, { useEffect } from 'react'
import { useState } from "react";
import { Link, Element } from "react-scroll";
import DarkModeToggle from '../../DarkModeToggle';
import resume from '../../assets/img/shyam_pandit_2026.pdf'
import lightLogo from '../../assets/img/SP-LOGO.png'
import darkLogo from '../../assets/img/SP-LOGO-2.png'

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

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <div className={`fixed top-0 left-0 py-3 md:py-5 w-full z-50 transition-all duration-300
        ${scrolled
        ? "bg-white dark:bg-gray-900 shadow-md"
        : "bg-transparent"}
      `}>
      <div className='max-w-7xl mx-auto flex justify-between md:p-0 px-3.75'>

        <div class="font-mono text-3xl font-semibold text-gray-900 dark:text-white">
          <img
            src={lightLogo}
            alt="Shyam Pandit"
            className="w-[200px] block dark:hidden"
          />
          <img
            src={darkLogo}
            alt="Shyam Pandit"
            className="w-[200px] hidden dark:block"
          />
        </div>
        <nav
          className={`flex gap-5 md:block md:w-auto w-[100%] h-screen 
        md:h-auto fixed top-0 md:p-0 p-5 md:bg-transparent bg-gray-900 
        md:static transition-all duration-300
        ${isOpen ? 'left-0' : 'left-[-100%]'}`}
        >
          <ul className='md:flex flex-col md:flex-row gap-4 justify-end items-center'>
            <li className='pb-4 md:pb-0'>
              <Link className=' text-gray-200 md:text-gray-800 font-medium  text-xl md:text-[16px] dark:text-white cursor-pointer transition-all duration-500
         hover:bg-gradient-to-r hover:from-indigo-600 hover:to-[#008bff]
         hover:bg-clip-text hover:text-transparent hover:bg-[position:100%_50%]' onClick={closeMenu} to="about" offset={-50} smooth={true} activeClass="active-menu" spy={true} duration={500}>
                About
              </Link>
            </li>
            <li className='pb-4 md:pb-0'>
              <Link className='text-gray-200 md:text-gray-800 text-xl  font-medium md:text-[16px] dark:text-white cursor-pointer transition-all duration-500
         hover:bg-gradient-to-r hover:from-indigo-600 hover:to-[#008bff]
         hover:bg-clip-text hover:text-transparent hover:bg-[position:100%_50%]' onClick={closeMenu} offset={-50} to="work" smooth={true} activeClass="active-menu" spy={true} duration={500}>
                Work
              </Link>
            </li>
            <li className='pb-4 md:pb-0'>
              <Link className='text-gray-200 md:text-gray-800 text-xl  font-medium md:text-[16px] dark:text-white cursor-pointer transition-all duration-500
         hover:bg-gradient-to-r hover:from-indigo-600 hover:to-[#008bff]
         hover:bg-clip-text hover:text-transparent hover:bg-[position:100%_50%]' onClick={closeMenu} offset={-50} to="testimonials" smooth={true} activeClass="active-menu" spy={true} duration={500}>
                Testimonials
              </Link>
            </li>
            <li className='pb-4 md:pb-0'>
              <Link className='text-gray-200 md:text-gray-800 text-xl md:text-[16px] font-medium dark:text-white cursor-pointer transition-all duration-500
         hover:bg-gradient-to-r  hover:from-indigo-600 hover:to-[#008bff]
         hover:bg-clip-text hover:text-transparent hover:bg-[position:100%_50%]' onClick={closeMenu} offset={-50} to="contact" smooth={true} activeClass="active-menu" spy={true} duration={500}>
                Contact
              </Link>
            </li>

            <li className='pb-4 md:pb-0'>
              <DarkModeToggle />
            </li>
            <li>
              <button onClick={downloadCV} class="px-6 py-2 rounded-md text-white bg-gradient-to-r from-[#008bff] to-indigo-600
         hover:from-indigo-600 hover:to-[#008bff] cursor-pointer">
                Hire Me
              </button>


            </li>

          </ul>

        </nav>
        <button onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none position z-10">
          <i
            className={`fa-solid text-gray-400 text-2xl transition-transform duration-300
      ${isOpen ? 'fa-xmark rotate-90' : 'fa-bars'}`}
          ></i>
        </button>
      </div>
    </div>
  )
}

export default Navbar