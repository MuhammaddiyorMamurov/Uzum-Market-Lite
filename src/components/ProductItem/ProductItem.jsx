import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, plusProductAmount,minusProductAmount } from '../../features/productSlice';
import {CardAmountBtn} from '../../components';
import ordered from "../../utils/ordered"
// COmponents


function ProductItem({product}) {

  const {title, rate,image,price} = product
  const dispatch = useDispatch()
  const productsList = useSelector((state)=>state.product.productsList)

  const addCard = (e)=>{
    e.preventDefault()
    dispatch(addProduct(product))
  }

  return (
  <li>
    <Link className='w-full h-full relative rounded-lg shadow-lg flex flex-col group' to={`/product/${product.id}`}>
      <div className='w-full h-[300px] overflow-hidden'>
        <img src={image} alt={title} className='h-full rounded-lg object-cover object-center group-hover:scale-110 transition duration-300'
        />
      </div>
      <div className='flex flex-col gap-1 px-4 py-4'>
      {price == 0 ? <p className='font-bold text-green-500'>Bepul 🤩</p>:<p className='font-bold text-primary'>{ordered(price)}</p>}
      <h2 className='relative 3overflow-x-hidden whitespace-nowrap group'>
        {title.length > 30 ? title.substring(0, 30) + "..." : title}
        </h2>
      <div className='flex items-center gap-2'>
        <FaStar className='text-star'/>
        <span className='text-gray'>{rate / 2}</span>
      </div>
      {productsList.find((el)=> el.id == product.id) ? (
         <CardAmountBtn product={product} productsList={productsList}/>
        ) : (
        <button onClick={(e)=> addCard(e)} className='btn btn-primary flex justify-center items-center' type='button'>
        <FaShoppingCart/>
       </button>)}
       
      </div>
    </Link>
  </li>
  )

}

export default ProductItem
