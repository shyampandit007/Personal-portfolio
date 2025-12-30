import React from 'react'
import { useState, useEffect } from 'react'
import lightModeIcon from './assets/img/lightMode.svg'
import darkModeIcon from './assets/img/darkMode.svg'

function DarkModeToggle() {
    const [darkMode, setdDarkMode] = useState(()=> localStorage.getItem("theme")=== "dark");
     useEffect(()=>{
        const root = document.documentElement;
        if(darkMode){
         root.classList.add("dark");
         localStorage.setItem('theme','dark');
        }else{
            root.classList.remove('dark')
            localStorage.setItem('theme','light');
        }
     }, [darkMode])

  return (
    <div>
        <button className='cursor-pointer'
        onClick={()=> setdDarkMode((prev)=> !prev)}
        >
         {darkMode ?   <img src={darkModeIcon} alt="light" /> : <img src={lightModeIcon} alt="light" />}
        </button>
    </div>
  )
}

export default DarkModeToggle