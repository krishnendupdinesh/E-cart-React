import React, { useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchProducts } from '../redux/slices/productSlice.js'


const Home = () => {
    const dispatch = useDispatch();
    const {allproducts,loading,errorMsg} = useSelector(state=>state.productReducer);
    console.log(allproducts,loading,errorMsg);

    // pagination
    const [currentPage,setCurrentPage] = useState(1);
    const productsPerPage = 8;
    const totalPages = Math.ceil(allproducts?.length / productsPerPage);
    const currentPageLastIndex = currentPage * productsPerPage;
    const currentPageFirstIndex = currentPageLastIndex - productsPerPage;
    const visibleProducts = allproducts?.slice(currentPageFirstIndex,currentPageLastIndex);

    const navigateNext = () => {
        if(currentPage!==totalPages){
            setCurrentPage(currentPage+1);
        }
    }
    const navigateBack = () => {
        if(currentPage!==1){
            setCurrentPage(currentPage-1);
        }
    }
    
    useEffect(() => {
        dispatch(fetchProducts());
    }, [])
  return (
    <>
        <Header insideHome={true}/>
        <div style={{paddingTop:'100px'}} className='container px-4 mx-auto'>
            {
                loading ?
                <div className='flex justify-center items-center my-5 text-lg'>
                    <img width={'80px'} height={'80px'} src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///9RUVFZWVl1dXWOjo7z8/Oampr7+/v39/fm5ua+vr7Ozs7BwcHw8PCWlpbd3d2IiIhERERubm6xsbE6OjrHx8fX19ejo6N/f39mZmZfX19LS0srKyswMDC4uLipqal8h3d2AAAB7ElEQVR4nO3Y2ZLbIBAFUGMhgYQAbWixE8///+UAUpzEkT1+GTWpuucJb1W3mmaxTicAAAAAAAAAAAAAAAAAAHifmsyHpQ7xYDozxpaaOoYnpdhGbjh7jI2kebyynzujYizRnaOrEV/96nvlTZdlXeZivmUNxWbiUNWSeR3XfqwTCSWabBWXXHNdp6+Pn0nnctpQsbf1ElKxJpat+DEMPwuSWH0Xp68p4yvLl0s3hXHOW787sJZTpMq7kKqrti7K7WjjsL6yFcmmVc6Xyz3TnTTtmqktaJpelv++p+etUm1D0+x7REFSKWGdelEEt7UUc8dF8svOcD7tTNxG8iFEGrg8MlPDOW8m/fQLovcn87k/MJI/8nj06u6kx/F55u+g55ipIb+k/Em8UanjqdhTN+I7yiNVmOJ25NJ6iyyPbWMA2OSuvz0/j2nIyfiNKq0N/VSboihMn861MuhDqOLF1YVClWKlSu5TGUUd44H9mCaX2CXB7wnlF3Mn8zzBW4RHHeKRDqHIVqfUu60lCCslxrpyuwWRWlP1lL1VVbX/dEyQLc4qqO/zpJO4JNd/hbJKqQSWXBlCqa15tPOhXj33OIiwytlfUxZDjSlsmfJ3ZUQoVFJ/5QM9qjG5AxEAAAAAAAAAAAAAAAAAAP5vnzcPEtiH7y/ZAAAAAElFTkSuQmCC" alt="" />
                    Loading...
                </div>
                :
                <>
                <div className='grid grid-cols-4 gap-4'>
                {allproducts?.length>0 ?
                visibleProducts?.map(product=>(
                    <div key={product?.id} className='rounded border p-2 shadow'>
                    <img width={'100%'} height={'200px'} src={product?.thumbnail} alt="no image" />
                
                    <div className='text-center'>
                        <h3 className='text-xl font-bold mt-1.5'>{product?.title}</h3>
                        <Link to={`/${product?.id}/view`} className='bg-gray-500 rounded p-1 mt-3 text-white inline-block' >View More...</Link>
                    </div>
                </div>
                ))
                
                :
                <div className='flex justify-center items-center font-bold text-red-700 text-lg'>No products found</div>
                }
            </div>
            {/* Pagination */}
            <div className='text-2xl text-center font-bold mt-20'>
                <span onClick={navigateBack} className='cursor-pointer'><i className='fa-solid fa-backward me-5'></i></span>
                <span>{currentPage} of {totalPages} </span>
                <span onClick={navigateNext} className='cursor-pointer'><i className='fa-solid fa-forward me-5'></i></span>
            </div>
                </>
            }
        </div>
    </>
  )
}

export default Home