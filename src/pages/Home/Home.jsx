import axios from 'axios'
import { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import {request} from "../../utils/request"
import { ProductsList } from '../../components'


export const loader = async ()=>{
  try{
    const response = await request.get("products?style=comedy")
    // const data = await response.json()
    return response.data
  }catch (error){
      console.log(error.message);
  }
}

function Home() {

  return <div>
      
      <ProductsList/>
    </div>
}

export default Home
