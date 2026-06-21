import React, { useState, useEffect } from 'react';
// const ProductsData2=[
//     {
//         id:1,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"0",
//     },
//     {
//         id:2,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"200",
//     },
//     {
//         id:3,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"200",
//     },
//     {
//         id:4,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"200",
//     },
//     {
//         id:5,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"200",
//     },
//     {
//         id:6,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"200",
//     },
//     {
//         id:7,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"200",
//     },
//     {
//         id:8,
//         img: pc,
//         title: "Computador",
//         subtitle: "Electronico",
//         author: "Jandira",
//         price: "300.000,00",
//         aosDelay:"200",
//     },
// ];

import Heading from '../shared/heading';
import pc from '../../assets/cardsProducts/Laptop.png'
import ProductCard from './productCard';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/v1/products/')
      .then(res => res.json())
      .then(data => {
        // Map the data to include the local image since we aren't using S3/Media URLs yet
        const formattedData = data.map(item => ({
            ...item,
            img: item.image_url || pc,
            aosDelay: item.aos_delay || "0",
        }));
        setProducts(formattedData);
      })
      .catch(err => console.error("Failed to load products", err));
  }, []);

  return <div>
    <div className='container'>
        {/* Header section */}
        <Heading title='Nossos Produtos' subtitle='Explore Nossos Serviços'></Heading>
        {/* body section */}
        <ProductCard data={products}/>
    </div>
  </div>
}

export default Products