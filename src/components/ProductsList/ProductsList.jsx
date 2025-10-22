import React from 'react'
import { useLoaderData } from 'react-router-dom';
import { Product } from '../../pages';
import ProductItem from '../ProductItem/ProductItem'

function ProductsList() {
    const data = useLoaderData()
    
    
  return (
        <div>
          <div className="container">
          <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 md:grid-cols-3 lg:grid-cols-4'>
           {data.map((item)=>{
            return( <ProductItem
            key={item.id}
            product={item}
            />
            )
           })}
        </ul>
          </div>
    
        </div>
  )
}

export default ProductsList
