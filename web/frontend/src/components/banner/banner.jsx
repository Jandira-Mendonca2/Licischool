import React from 'react';

const Banner = ({data}) => {
  return( 
  <div style={{backgroundColor: data.bgColor}} className='min-h-[350px] flex justify-center items-center py-12 w-full'>
    <div className='container'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-white'>
            {/* primeira col */}
            <div data-aos="slide-right" className='p-6 sm:p-8 flex flex-col items-center md:items-start text-center md:text-left'>
                <p data-aos="fade-up" className='text-sm'>{data.discount}</p>
                <h1 data-aos="zoom-out" className='uppercase text-4xl sm:text-5xl lg:text-7xl font-bold mb-2'>{data.title}</h1>
                <p data-aos="fade-up" className='text-sm'>{data.date}</p>
            </div>
            {/* segunda col */}
            <div data-aos="zoom-in" className='h-full flex items-center justify-center p-4'>
              <img src={data.image} alt='' className='scale-110 sm:scale-125 hover:scale-105 duration-300 w-full max-w-[200px] sm:max-w-[250px] md:max-w-[340px] mx-auto drop-shadow-2xl object-cover rounded-xl'/>
            </div>
            {/* terceira col */}
            <div data-aos="slide-left" className='flex flex-col justify-center gap-4 p-6 sm:p-8 items-center md:items-start text-center md:text-left'>
              <p data-aos="fade-up" className='font-bold text-xl'>{data.title2}</p>
              <p data-aos="fade-up" className='text-3xl sm:text-5xl font-bold'>{data.title3}</p>
              <p data-aos="fade-up" className='text-sm tracking-wide leading-5'>{data.title4}</p>
              <div data-aos="fade-up" data-aos-offset="0">
                <button style={{color:data.bgColor}} className='bg-white py-2 px-4 rounded-full font-semibold hover:opacity-90 duration-200'>Saber mais</button>
              </div>
            </div>
        </div>
    </div>
  </div>
  );
}

export default Banner;