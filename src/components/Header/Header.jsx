import React from 'react'
import { useState } from "react";
import Navbar from './Navbar';
import Hero from './Hero';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className='dark:bg-primary-dark'>
      <Navbar />
      <Hero />
    </div>
  )
}

export default Header