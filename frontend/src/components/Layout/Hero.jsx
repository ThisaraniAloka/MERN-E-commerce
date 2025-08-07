import React from 'react'
import heroImg from '../../assets/hero.jpg'
import '../../index.css' 
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className='relative'>
      <img
        src={heroImg}
        alt="stylewithme"
        className='w-full h-[300px] md:h-[400px] lg:h-[600px] object-cover'
      />
      <div className='absolute inset-0 bg-black bg-opacity-5 flex items-center justify-center'>
        <div className="text-center p-6">
        <h1 className='text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4 leading-tight'>
            <span className='convertingColorsLinearGradient bg-clip-text text-transparent block'>
                vacation
            </span>
            <span className='convertingColorsRadialGradient bg-clip-text text-transparent block'>
                ready
            </span>
        </h1>
        <p className='text-sm text-black tracking-tighter md:text-lg mb-6'>Explore our vacation-ready outfits with fast worldwide shipping</p>
        <Link to="#" className='bg-white text-gray-950 px-6 py-2 rounded-sm text-lg'>
           Shop Now
        </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
