import React, { useState, useEffect } from 'react'
import Heading from '../shared/heading';
import avatar from "../../assets/cardsProducts/avatar1.jpeg"
const Tutoria = () => {
  const [tutoriaData, setTutoriaData] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/v1/tutoria/')
      .then(res => res.json())
      .then(data => {
        const formattedData = data.map(item => ({
            ...item,
            image: item.image_url || avatar,
        }));
        setTutoriaData(formattedData);
      })
      .catch(err => console.error("Failed to load tutoria", err));
  }, []);

  return (
    <div className='my-12'>
        <div className='container'>
            {/* Header section */}
            <Heading title='Tutoria' subtitle='Explore Nossos Serviços'></Heading>
            {/* body section */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-8 sm:gap-4 md:gap-7'>
                {/* Cards de tutoria */}

                {
                tutoriaData.map((data, index) =>(
                    <div data-aos="fade-up" data-aos-delay={index * 200} key={data.title} className='bg-white dark:bg-gray-900 dark:rounded-t-2xl'>
                        {/* Secção imagem */}
                        <div className='overflow-hidden rounded-2xl mb-2 aspect-video sm:aspect-square md:aspect-video'>
                            <img src={data.image} alt='' className='w-full h-full object-cover rounded-2xl hover:scale-105 duration-500'/>
                        </div>
                        {/* Content section */}
                        <div className='space-y-2'>
                            <p className='text-xs text-gray-500'>{data.published}</p>
                            <p className='font-bold line-clamp-1'>{data.title}</p>
                            <p className='line-clamp-2 text-sm text-gray-600 dark:text-gray-400'>{data.subtitle}</p>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    </div>
  );
}

export default Tutoria;