import React from 'react'
import { useDispatch } from 'react-redux'
import { minusProductAmount, plusProductAmount } from '../../features/productSlice'

function CardAmountBtn({product,productsList}) {
    const dispatch = useDispatch()
    const plusAmount = (e)=>{
        e.preventDefault()
        dispatch(plusProductAmount(product.id))
      }
      const minusAmount = (e)=>{
        e.preventDefault()
        dispatch(minusProductAmount(product.id))
      }
  return (
    <div className='flex w-full max-w-[200px]: items-center justify-between p-1 text-black bg-gray-400 rounded-lg'>
            <button onClick={(e)=> minusAmount(e)} className='px-2 rounded-md bg-white text-black cursor-pointer' type='button'>
              -
              </button>
              <p>{productsList.find((el)=> el.id == product.id).productAmount}</p>
            <button onClick={(e)=> plusAmount(e)} className='px-2 rounded-md bg-white text-black cursor-pointer' type='button'>
              +
              </button>
          </div> 
  )
}

export default CardAmountBtn
