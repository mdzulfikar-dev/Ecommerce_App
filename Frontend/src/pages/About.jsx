import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (

    <div>
         <div className='text-2xl text-center pt-8 border-t'>
             <Title text1={'ABOUT'} text2={'US'}/>
         </div>

         <div className='my-10 flex flex-col md:flex-row gap-10'>
            <img className='w-full md:max-w-[450px] ' src={assets.about_img} alt="" />
            <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
                  <p>Welcome to our store! We are dedicated to bringing you high-quality fashion products at affordable prices. Our collection includes stylish clothing for men, women, and kids, carefully selected to meet the latest trends while ensuring comfort and durability.</p>
                  <p>Our mission is to provide a simple, secure, and enjoyable shopping experience for every customer. With reliable delivery, multiple payment options, and excellent customer support, we strive to make online shopping easy and trustworthy. Your satisfaction is our top priority, and we are committed to delivering quality with every order.</p>
                  <b className='text-gray-800'>Our Mission</b>
                  <p>Our mission is to make online shopping simple, reliable, and accessible for everyone by offering high-quality products at affordable prices. We are committed to providing an excellent customer experience through a wide range of carefully selected products, secure payment options, fast delivery, and dedicated customer support. We strive to build lasting trust with our customers by ensuring quality, convenience, and satisfaction with every purchase.</p>
            </div>

         </div>

         <div className='text-xl py-4'>
            <Title text1={'WHY'} text2={'CHOOSE US'}/>
         </div>

         <div className='flex flex-col md:flex-row text-sm mb-20'>
            <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Quality Assurance:</b>
                <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur sequi quaerat aspernatur! Commodi, aliquid dicta!</p>

            </div>

             <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Convenience:</b>
                <p className='text-gray-600' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur sequi quaerat aspernatur! Commodi, aliquid dicta!</p>

            </div>

             <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Exceptional Customer Sevice:</b>
                <p  className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur sequi quaerat aspernatur! Commodi, aliquid dicta!</p>


            </div>
         </div>
         <NewsLetterBox/>
    

    </div>
   

  )
}

export default About
