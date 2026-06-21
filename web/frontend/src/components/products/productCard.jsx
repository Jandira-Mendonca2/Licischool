import React from 'react';
import Button from "../shared/button"

const ProductCard = ({data}) => {
  return (
  <div className='mb-10'>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 place-items-center'>
        {/* Card section */}
        {
            data.map((data) =>(
                <div data-aos="fade-up" data-aos-delay={data.aosDelay} className='group w-full max-w-[300px]' key={data.id}>
                    <div className='relative w-full aspect-[4/3] rounded-md overflow-hidden bg-gray-100 dark:bg-gray-800/50'>
                        <img src={data.img} alt={data.title} className='w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105'/>
                          {/* Botao hover  */}
                        <div className='hidden group-hover:flex flex-col absolute top-0 left-0 h-full w-full text-center bg-black/20 backdrop-blur-md justify-center items-center duration-300 gap-3'>
                            <Button text={"Comprar"} bgColor={"bg-primary"}/>
                            <Button text={"Encomendar"} bgColor={"bg-primary"}/>
                        </div>
                    </div>
                     
                    <div className='leading-7 mt-3'>
                        <h2 className='font-semibold'>{data.title}</h2>
                        <h2 className='font-bold'>{data.price}</h2>
                        <p className='text-xs text-black dark:text-white'>{data.subtitle}</p>
                        <p className='text-xs text-gray-700'>{data.author}</p>
                        
                    </div>
                </div>
            ))
        }
    </div>
  </div>
  );
}

export default ProductCard;