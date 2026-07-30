import productModel from "../models/productModel.js";
import {v2 as cloudinary} from 'cloudinary'




// function for adding product in cart
const addProduct = async (req,res)=>{
    try {
        const {name,description,price,category,subCategory, sizes, bestSeller} = req.body
        console.log(`Bestseller: ${bestSeller}`)
        
        const image1 =req.files.image1 && req.files.image1[0]
        const image2 =req.files.image2 && req.files.image2[0]
        const image3 =req.files.image3 && req.files.image3[0]
        const image4 =req.files.image4 && req.files.image4[0]

        const images = [image1,image2,image3,image4].filter((item)=>item !== undefined)
        let imagesUrl = await Promise.all(
            images.map(async (item)=>{
                let result = await cloudinary.uploader.upload(item.path, {resource_type:'image'})
                return result.secure_url

            })
        )

        // console.log(name,description,price,category,subCategory, sizes, bestSeller)
        // console.log(image1,image2,image3,image4)
        // console.log(imagesUrl)

        const productData = {
            name,
            description,
            price:Number(price),
            category,
            subCategory,
            sizes:JSON.parse(sizes),
            bestSeller: bestSeller ===  'true' ? 'true' : 'false',
            image: imagesUrl,
            date: Date.now()
        }
        console.log(productData)
    
        const product = new productModel(productData)
        await product.save()

        res.status(200).json({
            success:true,
            message:'Product added'
        })
        
    } catch (error) {
        console.log(error)
        res.status(303).json({success:false, message:error.message})
        
    }

}


// function for fetching all the product from DB
const listProducts = async (req,res)=>{
    try {

        const products = await productModel.find({})
        res.status(200).json({
            success:true,
            products
        })
        
    } catch (error) {
        res.status(204).json({
            success:false,
            message: error.message
        })
        
    }


}


// function for single product info
const singleProduct =  async (req,res)=>{
    try {
        const {productId} = req.body;
        
        const product = await productModel.findById(productId)
        res.status(200).json({
            success:true,
            product
        })
    
        
    } catch (error) {
         res.status(204).json({
            success:false,
            message: error.message
        })
        
    }

}


// function or removing the product from the cart
const removeProduct = async (req,res)=>{
    try {
        const deletedProduct = await productModel.findByIdAndDelete(req.body.id)
        res.status(200).json({
            success:true,
            message:"Product deleted successfully",
            DeletedProduct:deletedProduct
        })
        
    } catch (error) {
         res.status(204).json({
            success:false,
            message: error.message
        })
        
    }

}


export {listProducts,singleProduct,addProduct,removeProduct}