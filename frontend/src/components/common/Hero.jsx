import React from 'react'
import { assets } from '../../assets/assets'

const Hero = () => {
  return (
    <section className="w-full bg-[#070500]">
      {/* Banner container */}
      <div className="flex justify-center">
        <img
          src={assets.kerberus_banner} // 820x312
          alt="Kerberus Banner"
          className="w-full max-w-5xl object-contain"
        />
      </div>

      {/* Black box section under the banner */}
      <div className="bg-black text-white text-center py-16">
        <p className="max-w-2xl mx-auto text-lg mb-6 px-4">
          ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <a
          href="#activiteiten"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-all"
        >
          Ontdek meer
        </a>
      </div>
    </section>
  )
}

export default Hero
