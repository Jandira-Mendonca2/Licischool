import React from 'react';
import carrinho from "../../assets/image/carrinho.png";
import competicao from "../../assets/image/competicao.png";
import explicacao from "../../assets/image/explicacao.png";
import Button from '../shared/button';

const Category = () => {
  return(
    <div className='py-8'>
        <div className='container'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 '>
                {/* First col */}
                <div data-aos="zoom-in" className='py-10 px-5 bg-gradient-to-br from-black/90 to-black/70 text-white rounded-3xl relative h-[320px] flex items-end overflow-hidden'>
                    <div className='relative z-20'>
                        <div className='mb-4'>
                            <p className='mb-[2px] text-gray-400'>Aproveite</p>
                            <p className='text-2xl font-semibold mb-[2px]'>Com o</p>
                            <p className='text-4xl xl:text-5xl font-bold opacity-20 mb-2'>E-commerce</p>
                            <Button text="Mais" bgColor={"bg-primary"} textColor={"text-white"}/>
                        </div>
                    </div>
                    <img src={carrinho} alt='' className='w-[200px] sm:w-[320px] absolute bottom-10 sm:bottom-32 -right-4 sm:-right-8 z-10 object-contain'/>
                </div>
                {/* Segunda col */}
                <div data-aos="zoom-in" data-aos-delay="200" className='py-10 px-5 bg-gradient-to-br from-black/90 to-brandYellow/70 text-white rounded-3xl relative h-[320px] flex items-end overflow-hidden'>
                    <div className='relative z-20'>
                        <div className='mb-4'>
                            <p className='mb-[2px] text-gray-400'>Aproveite</p>
                            <p className='text-2xl font-semibold mb-[2px]'>Com as</p>
                            <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2 whitespace-nowrap'>Competições</p>
                            <Button text="Mais" bgColor={"bg-primary"} textColor={"text-white"}/>
                        </div>
                    </div>
                    <img src={competicao} alt='' className='w-[100px] sm:w-[130px] absolute bottom-10 sm:bottom-32 right-4 lg:top-[15px] z-10 object-contain'/>
                </div>
                {/* Terceira col */}
                <div data-aos="zoom-in" data-aos-delay="400" className='col-span-1 sm:col-span-2 py-10 px-5 bg-gradient-to-br from-black/90 text-white rounded-3xl relative h-[320px] flex items-end overflow-hidden'>
                    <div className='relative z-20'>
                        <div className='mb-4 space-y-1'>
                            <p className='mb-[2px] text-gray-300'>Aproveite</p>
                            <p className='text-2xl font-semibold mb-[2px]'>Com as</p>
                            <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2'>Explicações</p>
                            <Button text="Mais" bgColor={"bg-primary"} textColor={"text-white"}/>
                        </div>
                    </div>
                    <img src={explicacao} alt='' className='w-[200px] sm:w-[400px] absolute top-1/2 -translate-y-1/2 right-0 sm:-right-4 z-10 object-contain'/>
                </div>
            </div>
        </div>
    </div>
  );
}

export default Category;