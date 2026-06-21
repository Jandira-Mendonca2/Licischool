import React from 'react'

const Footer = () => {
  return (
    <div className='dark:bg-gray-950 bg-gray-300 '>
        <div className='container mx-auto py-8'>
            <div className='grid md:grid-cols-3 place-items-center'>
                {/* Company details */}
                <div className='px-4 flex justify-center items-center text-center md:col-start-2'>
                    {/* <a href='#' className='text-primary font-semibold tracking-wider text-2xl uppercase sm:text-3xl'>LiciSchool</a>
                    <p className='text-gray-600 lg:pr-24 pt-3'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p> */}
                    <p className='text-2xl sm:text-3xl mt-4 max-w-xs text-primary'>Created by LiciSchool</p>
                    {/* <p className='text-3xl mt-4 text-gray-800 dark:text-white'>+244 9**</p> */}

                </div>
            </div>
        </div>
    </div>
  );
};

export default Footer;