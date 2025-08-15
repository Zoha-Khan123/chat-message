import jwt from "jsonwebtoken"

export const requireSignIn = (req,res,next) => {
    console.log("request",req.header);
    
    try {
        const token = req.headers.authorization;
        if(!token){
            res.status(401).json({message:"Token missing"})
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        console.log("decode",decoded);
        
        req.user = decoded // contains { id, name, email }
        console.log("usr",req.user);
        
        next()
    } catch (error) {
        res.status(401).json({message:"Invalid or expire token"})
    }
}



