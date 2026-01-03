import React from 'react'
import { useState } from "react";
import Navbar from './Navbar';
import Hero from './Hero';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className='dark:bg-primary-dark'>
      <Navbar />
      <div className='pt-15 md:pt-20'>
        <Hero />
      </div>
    </div>
  )
}

export default Header