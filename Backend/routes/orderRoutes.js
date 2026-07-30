import express from 'express'
import {placeOrder,placeOrderStripe,placeOrderRazorpay,allOrders,userOrders,updateStatus, verifyStripe, verifyRazorpay } from '../controllers/orderController.js'
import { adminAuth } from '../middleware/authMiddleware.js'
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()




{/**Admin features */}
orderRouter.post("/list",adminAuth, allOrders)  

orderRouter.post("/status",adminAuth, updateStatus)


{/**Payment featues */}

//COD
orderRouter.post("/place",authUser,placeOrder)

//Stripe
orderRouter.post("/stripe",authUser,placeOrderStripe)


//razorpay
orderRouter.post("/razorpay",authUser,placeOrderRazorpay)

{/**User features */}

orderRouter.post('/userOrders',authUser,userOrders)

//verify payment
orderRouter.post('/verifyStripe',authUser,verifyStripe)
orderRouter.post('/verifyRazorpay',authUser,verifyRazorpay)




export default orderRouter