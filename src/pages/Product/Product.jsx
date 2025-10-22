import { useEffect, useState } from "react"
import { request } from "../../utils/request" 
import { useParams } from "react-router-dom"

function Product() {
  const [product,setProduct] = useState(null)
  const {id} = useParams()
  const getData = async function() {
    try{
      const response = await request.get("products/"+ id)
      if(response.status !== 200){
        throw new Error("Ma'lumot to'g'ri kelmadi")
      }

      setProduct(response.data.data);
      
    }catch (error){

    }
  }
  useEffect(()=>{
    getData()
  })
  return <div className="container">
    {product && 
    <div className="flex border gap-4 p-4 border-gray rounded-md">
      <div>
           <img className='w-[150px] h-[150px] object-contain object-center' src={product.image} alt={product.title} width={150} height={200}/>
        </div>
        <div className='flex flex-col justify-between py-4'>
            <h2 className='font-medium '>{product.description}</h2>
            <div className='flex items-center justify-between'>
            <p>
                <span className='text-gray font-semibold'>Kelib chiqishi:</span>
                <span>{product.origin}</span>
            </p>
        
            </div>
        </div>
        <div className='flex flex-col justify-between items-end ml-auto py-4'>
            <p className='text-xl font-bold text-primary'>{product.price} so'm</p>
        </div>
      </div>}
  </div>
  
}

export default Product
