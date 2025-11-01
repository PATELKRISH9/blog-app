import jwt from "jsonwebtoken"
const JWT_SECRET = process.env.SECRET_KEY || "dev_secret_change_me";


export const isAuthenticated = async (req, res, next) =>{
    try {
        const token = req.cookies.token;
        
        if(!token){
            return res.status(401).json({
                message:"User not authenticated",
                success:false,
            })
        }
        const decode =  jwt.verify(token, JWT_SECRET)
        if(!decode){
            return res.status(401).json({
                message:"Invalid token",
                success:false,
            })
        }
        req.id = decode.userId;
        req.userRole = decode.role;
        next();
    } catch (error) {
        console.log(error);
        
    }
}

export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.userRole || req.role; // future-proof
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({ success:false, message: "Forbidden: insufficient role" })
        }
        next();
    }
}