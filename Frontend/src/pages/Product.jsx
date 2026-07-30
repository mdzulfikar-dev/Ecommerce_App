import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import RelatedProduct from '../components/RelatedProduct'

const Product = () => {
    const { productId } = useParams()
    console.log(productId)
    const { products, currency, addToCart } = useContext(ShopContext)
    const [productData, setProductData] = useState(false)
    const [image, setImage] = useState("")
    const [size, setSize] = useState("")

    const allSizes = ["S", "M", "L", "XL", "XXL"];

    const fetchProductData = async () => {
        products.map((item) => {
            if (item._id === productId) {
                setProductData(item)
                setImage(item.image[0])
                return null
            }
        })


    }

    useEffect(() => {
        fetchProductData()
    }, [productId, products])
    return productData ? (
        <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
            {/**Product data */}
            <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
                {/**Product images */}

                <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
                    <div className='flex sm:flex-col overflow-x-auto overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
                        {
                            productData.image.map((item, idx) => (
                                <img
                                    onClick={() => setImage(item)}
                                    src={item} alt="" key={idx} className='w-[24%] sm:w-full  sm:mb-3 flex-shrink-0 cursor-pointer' />
                            ))
                        }

                    </div>
                    <div className='w-full sm:w-[80%]'>
                        <img className='w-full h-auto' src={image} alt="" />

                    </div>






                </div>

                {/**Product info */}

                <div className='flex-1'>
                    <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
                    <div className='flex items-center gap-1 mt-2'>
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img src={assets.star_dull_icon} alt="" className="w-3 5" />
                        <p className='pl-2'>(122)</p>
                    </div>
                    <p className='mt-5 text-3xl font-medium'>{currency} {productData.price}</p>
                    <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
                    <div className='flex flex-col gap-4 my-8'>
                        <p>Select Size</p>
                        <div className='flex gap-2'>

                            {allSizes.map((item, idx) => {
                                const available = productData.sizes.includes(item);

                                return (
                                    <button
                                        key={idx}
                                        disabled={!available}
                                        onClick={() => available && setSize(item)}
                                        className={` border py-2 px-4 ${item === size
                                                ? "border-orange-500"
                                                : "border-gray-300"
                                            }
                                              ${available
                                                ? "bg-gray-100 cursor-pointer"
                                                : "bg-gray-200 text-gray-400 cursor-not-allowed"
                                            }
            `}
                                    >
                                        {item}
                                    </button>
                                );
                            })}


                        </div>
                    </div>
                    <button
                        onClick={() => addToCart(productData._id, size)}
                        className='bg-black text-white px-8 py-3 text:sm active:bg-gray-700'>ADD TO CART</button>
                    <hr className='mt-8 sm:w-4/5' />
                    <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
                        <p>100% Oroginal product.</p>
                        <p> Cash on delivey is available  on this product.</p>
                        <p>Easy return and exchange policy within 7 days.</p>
                    </div>

                </div>

            </div>

            {/**Description & Review section */}
            <div className='mt-20'>
                <div className='flex'>
                    <b className='border px-5 py-3 text:sm'>Description</b>
                    <p className='border px-5 py-3 text:sm'>Reviews (122)</p>
                </div>

                <div className='flex flex-col gap-4 border px-6 py-6 text:sm text:gray-500'>
                    <p >World’s Lightest Fold with a content native form factor: The 10:16 screen is best optimized to get a full view of the short form content and 4:3 is best optimized to get a cinematic experience while watching movies and long format content.</p>
                    <p>Switching made simple - An upgraded switching experience makes transferring your data effortless. Simply scan a QR code to bring photos, videos, contacts and more from your old iPhone to your new Galaxy.</p>
                </div>

            </div>

            {/**Display related product */}

            <RelatedProduct category={productData.category} subCategory={productData.subCategory} />

        </div>
    ) : <div className='opacity-0'></div>
}

export default Product
