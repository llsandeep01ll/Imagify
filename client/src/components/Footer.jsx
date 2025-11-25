import React from 'react'
import { assets } from '../assets/assets'
import linkedin from '../assets/linkedin.svg';



const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20'>
      <img width={150} src={assets.logo} />
      
      <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>
        Copyright @Sandeep N V | All rights reserved.
      </p>

      <div className='flex gap-2.5'>
        <a href="https://www.instagram.com/__.sandeep01.__/" target="_blank" rel="noopener noreferrer">
          <img className='cursor-pointer' src={assets.instagram_icon} width={35} />
        </a>
        <a href="https://www.linkedin.com/in/sandeep-nv/" target="_blank" rel="noopener noreferrer">
          <img className='cursor-pointer' src={assets.linkedin} width={35} />
        </a>
      </div>
    </div>
  )
}

export default Footer
