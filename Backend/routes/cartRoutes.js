import express from 'express'

import { addToCart,updateCart,getUserCart } from '../controllers/cartController.js'
import authUser from "../middleware/auth.js";


const cartRouter = express.Router()

 cartRouter.post('/addProduct_into_cart',authUser,addToCart)

 cartRouter.post('/getProduct_of_cart',authUser, getUserCart)

 cartRouter.post('/updateProduct_of_cart',authUser, updateCart)

 export default cartRouter