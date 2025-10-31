import { useParams } from 'react-router-dom'
import React, { useState } from 'react'
import Header from '../components/Header'
import { useEffect } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice.js'
import { addToCart } from '../redux/slices/cartSlice.js'


const View = () => {

  const dispatch = useDispatch();
  const useWishlist = useSelector(state=>state.wishlistResducer);
  const userCart = useSelector(state=>state.cartReducer);

  const [product,setProduct] = useState({})
  const {id} = useParams();
  console.log(product);

  const handleWishlist = ()=>{
    const existingProduct = useWishlist?.find(item=>item.id==id);
    if(existingProduct){
      alert("Product already in wishlist");
    }else{
      dispatch(addToWishlist(product));
      alert("Product added to wishlist");
    }
  }
 
const handleCart = ()=>{
  dispatch(addToCart(product));
  const existingProduct = userCart?.find(item=>item.id==id)
    if(existingProduct){
      alert("Product Quantity Updated in Cart");
    }else{
      alert("Product added to Cart");
    }
  
}

  useEffect(() => {
    if(sessionStorage.getItem("allProducts")){
      const allProducts = JSON.parse(sessionStorage.getItem("allProducts"));
      const product = allProducts.find(item=>item.id==id)
      setProduct(product);
    }
  }, [])
  
  
  return (
    <>
      <Header />
      <div className='flex flex-col mx-5'>
        <div className='grid grid-cols-2 gap-10 items-center h-screen'>
          {/* Left Column: Product Image */}
          <div className='flex justify-center'>
            <img
              width={'350px'}
              src={product?.thumbnail}
              alt="product"
              className='object-contain'
            />
          </div>

          {/* Right Column: Product Details */}
          <div className='flex flex-col justify-center space-y-4'>
            <h3 className='font-bold'>PID : {product?.id}</h3>
            <h1 className='font-bold text-5xl'>{product?.title}</h1>
            <h3 className='font-bold text-violet-500 text-2xl'>{product?.price}</h3>
            <h3>Brand : {product?.brand}</h3>
            <h3>Category : {product?.category}</h3>
            <p>
              <span className='font-bold'>Description : </span>
              {product?.description}
            </p>
            <h3 className='font-bold'>Client Reviews : </h3>
            {
              product?.reviews?.length>0 ?
              product?.reviews?.map((item)=>(
                <div key={item.data} className='shadow border rounded p-2 mb-2'>
                  <h5>
                    <span className='font-bold'>{item?.reviewerName}</span> : <span>{item?.comment}</span>
                  </h5>
                  <p>Rating : {item?.rating} <i className='fa-solid fa-star text-yellow-400'></i></p>
                  </div>
              ))
              :
              <div className='font-bold text-red-900'>No Reviews Yet</div>
            }
            {/* Buttons */}
            <div className='flex gap-4 mt-6'>
              <button onClick={handleWishlist} className='bg-gray-600 rounded text-white px-4 py-2'>ADD TO WISHLIST</button>
              <button onClick={handleCart} className='bg-green-700 rounded text-white px-4 py-2'>ADD TO CART</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default View