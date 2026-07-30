import jwt from 'jsonwebtoken'

export const adminAuth = async (req,res,next)=>{
    try {
        const {token} = req.headers

        if(!token){
            return res.status(404).json({
                success:false,
                message:"Not authorized"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        if(decoded !== process.env.ADMIN_EMAIL +  process.env.ADMIN_PASSWORD){
            return res.status(404).json({
                success:false,
                message:"Not Authorized Login Again"
            })
        }

        next()
        
    } catch (error) {

        console.log(error)
         return res.status(404).json({
                success:false,
                message:"error.message"
            })


        
    }
}