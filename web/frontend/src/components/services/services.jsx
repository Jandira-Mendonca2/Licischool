import React from 'react';
import{
    FaWallet,
    FaShoppingCart,
    FaCarSide,
} from "react-icons/fa"

const ServiceData=[
    {
        id: 1,
        icon: <FaShoppingCart className='text-4xl md:text-5xl text-primary'/>,
        title: "Encomenda",
        description: "Faça a sua encomenda.",
    },
    {
        id: 2,
        icon: <FaWallet className='text-4xl md:text-5xl text-primary'/>,
        title: "Pagamento",
        description: "Formas de pagamento.",
    },
    {
        id: 3,
        icon: <FaCarSide className='text-4xl md:text-5xl text-primary'/>,
        title: "Entregas",
        description: "Entregas disponiveis.",
    },
]
const Services = () => {
  return <div>
    <div className='container -my-12 md:my-16 '>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 gap-y-8'>
            {ServiceData.map((data)=>(
                <div className='flex flex-col items-start sm:flex-row gap-4'>
                    {data.icon}
                    <div>
                        <h1 className='lg:text-xl font-bold'>{data.title}</h1>
                        <h1 className='text-gray-400 text-sm'>{data.description}</h1>
                    </div>
                </div>
            ))} 
        </div>
    </div>
  </div>
}

export default Services;