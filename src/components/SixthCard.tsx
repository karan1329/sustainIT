import React from 'react'

export default function SixthCard() {
  return (
    <div className='bg-white py-20 md:py-32 lg:py-40 relative overflow-hidden'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center'>
          {/* Main Heading */}
          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8' style={{ 
            fontFamily: 'Clash Grotesk, sans-serif',
            lineHeight: '1.1'
          }}>
            We partner with teams<br />
            who care
          </h1>
          
          {/* Description */}
          <p className='text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed'>
            Whether you're a sustainability lead, a FinOps Pro, a cloud architect, or someone just starting to care, 
            you're already part of this movement.
          </p>
          
          {/* CTA Button */}
          <button className='inline-flex items-center bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-800 transition-colors duration-200 mb-20'>
            Let's SustainIT
            <svg className='ml-2 w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 8l4 4m0 0l-4 4m4-4H3' />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Floating Tags */}
      <div className='relative'>
        {/* Row 1 */}
        <div className='flex flex-wrap justify-center gap-4 mb-6'>
          <span className='bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Carbon footprint reduction
          </span>
          <span className='bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Energy optimization
          </span>
          <span className='bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Measure emissions
          </span>
          <span className='bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            ESG compliance
          </span>
          <span className='bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Reduced cloud costs
          </span>
          <span className='bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Report progress
          </span>
        </div>
        
        {/* Row 2 */}
        <div className='flex flex-wrap justify-center gap-4'>
          <span className='bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Low-carbon
          </span>
          <span className='bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Measure emissions
          </span>
          <span className='bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Regulatory Compliance
          </span>
          <span className='bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm'>
            Report progress
          </span>
        </div>
      </div>
    </div>
  )
}
