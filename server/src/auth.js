import jwt from "jsonwebtoken";
const secret=()=>process.env.JWT_SECRET||"dev-secret-change-before-deploy";
export const sign=u=>jwt.sign({id:u.id,name:u.name,role:u.role},secret(),{expiresIn:"7d"});
export const decode=t=>jwt.verify(t,secret());
export function auth(req,res,next){try{req.user=decode((req.headers.authorization||"").replace(/^Bearer\s+/i,""));next()}catch{res.status(401).json({error:"Необходима авторизация"})}}
export const organizer=(req,res,next)=>req.user.role==="organizer"?next():res.status(403).json({error:"Доступно только организатору"});
