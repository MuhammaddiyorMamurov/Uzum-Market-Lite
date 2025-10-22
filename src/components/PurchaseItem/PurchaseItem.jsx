import React from 'react'
//react-router
import { Link } from 'react-router-dom'

//redux
import { useDispatch, useSelector } from 'react-redux'
import { removeProduct } from '../../features/productSlice'

//components
import {CardAmountBtn} from "../../components"
import { RiDeleteBinLine } from "react-icons/ri";

function PurchaseItem({product}) {
    const dispatch = useDispatch()
    const {productsList} = useSelector((state)=> state.product)
    const {image, title, description, origin} = product

    const removeItem = (e)=>{
        e.preventDefault()

        dispatch(removeProduct(product.id))
    }

  return <li>
       <Link className='flex gap-4 rounded-xl border-gray border pr-4' to={"/product"}>
        <div>
           <img className='w-[150px] h-[150px] object-contain object-center' src={image} alt={title} width={150} height={200}/>
        </div>
        <div className='flex flex-col justify-between py-4'>
            <h2 className='font-medium '>{description}</h2>
            <div className='flex items-center justify-between'>
            <p>
                <span className='text-gray font-semibold'>Kelib chiqishi:</span>
                <span>{origin}</span>
            </p>
            <div className='flex w-full max-w-[100px]'>
            <CardAmountBtn product={ product } productsList={ productsList }/>
            </div>
            </div>
        </div>
        <div className='flex flex-col justify-between items-end ml-auto py-4'>
            <button onClick={removeItem} type='button'> 
                <RiDeleteBinLine className='text-2xl text-primary cursor-pointer'/>
            </button>
            <p className='text-xl font-bold text-primary'>{product.price * product.productAmount} so'm</p>
        </div>
       </Link> 
    </li>
}

export default PurchaseItem
