import React from 'react';
import tutoria from "../../assets/image/tutoria.png";
import inquerito from "../../assets/image/inquerito.png";
import perdidos_achados from "../../assets/image/perdidos_achados.png";
import Button from '../shared/button';

const Category = () => {
  return(
    <div className='py-8'>
        <div className='container'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 '>
                {/* Primeira col */}
                <div className='col-span-1 sm:col-span-2 py-10 px-5 bg-gradient-to-br from-gray-400/90 to-gray-100 text-white rounded-3xl relative h-[320px] flex items-end overflow-hidden'>
                    <div className='relative z-20'>
                        <div className='mb-4 space-y-1'>
                            <p className='mb-[2px] text-gray-500'>Aproveite</p>
                            <p className='text-2xl font-semibold mb-[2px]'>A</p>
                            <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2'>Tutoria</p>
                            <Button text="Mais" bgColor={"bg-primary"} textColor={"text-white"}/>
                        </div>
                    </div>
                    <img src={tutoria} alt='' className='w-[200px] sm:w-[400px] absolute top-1/2 -translate-y-1/2 right-0 sm:-right-4 z-10 object-contain'/>
                </div>
                {/*Segunda col */}
                <div className='py-10 px-5 bg-gradient-to-br from-black/90 to-brandGreen/70 text-white rounded-3xl relative h-[320px] flex items-end overflow-hidden'>
                    <div className='relative z-20'>
                        <div className='mb-4'>
                            <p className='mb-[2px] text-gray-400'>Aproveite</p>
                            <p className='text-2xl font-semibold mb-[2px]'>Com</p>
                            <p className='text-4xl xl:text-5xl font-bold opacity-20 mb-2'>Inquéritos</p>
                            <Button text="Mais" bgColor={"bg-primary"} textColor={"text-white"}/>
                        </div>
                    </div>
                    <img src={inquerito} alt='' className='w-[140px] sm:w-[200px] absolute top-1/2 sm:top-1/3 -translate-y-1/2 right-0 sm:-right-4 z-10 object-contain'/>
                </div>
                {/* Terceira col */}
                <div className='py-10 px-5 bg-gradient-to-br from-black/90 text-white rounded-3xl relative h-[320px] flex items-end overflow-hidden'>
                    <div className='relative z-20'>
                        <div className='mb-4'>
                            <p className='mb-[2px] text-gray-300'>Aproveite</p>
                            <p className='text-2xl font-semibold mb-[2px]'>Com as</p>
                            <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2 leading-tight'>Perdidos<br/>e Achados</p>
                            <Button text="Mais" bgColor={"bg-primary"} textColor={"text-white"}/>
                        </div>
                    </div>
                    <img src={perdidos_achados} alt='' className='w-[100px] sm:w-[150px] absolute top-1/2 sm:top-1/3 -translate-y-1/2 right-0 sm:-right-4 z-10 object-contain'/>
                </div>
            </div>
        </div>
    </div>
  );
}

export default Category;