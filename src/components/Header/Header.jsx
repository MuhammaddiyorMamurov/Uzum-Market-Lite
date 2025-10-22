import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';

function Header() {
  const {amount} = useSelector((state)=> state.product)
  return (
    <header className='shadow-md py-6'>
      <div className='container flex items-center'>
        <Link className='text-2xl font-bold text-primary' to={'/'}>LOGO</Link>

        <div className='ml-auto'>
            <Link to={"/cart-products"} className='btn header-btn relative flex items-center gap-2 text-xl !text-primary border-none'>
                <FaShoppingCart />
                {!!amount && amount}
                {/* <span className='
               bg-primary px-4 rounded-2xl text-sm absolute top-0 right-0 -translate-y-full'>{amount}</span> */}
            </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
