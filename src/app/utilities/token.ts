import  jwt from "jsonwebtoken";
import fs from "fs";






// type Payload=Pick<User,"email"|"role">

let currentVersion=0;


const privateKey = fs.readFileSync("private.key",'utf8');
const publicKey = fs.readFileSync("public.key",'utf8');

 export const generateAccessToken=async(role:string,id:string,tenant_id:string)=>{
  const token = await jwt.sign({version:currentVersion ,role,id,tenant_id},
    privateKey,
    {
      algorithm:"RS256",
      expiresIn:"1d"
  });
  return token;
}


 export const generateRefreshToken=async(role:string,id:string,tenant_id:string)=>{
   const token = await jwt.sign({version:currentVersion,role,id,tenant_id},
    privateKey,
    {
      algorithm:"RS256",
      expiresIn:"7d"
  });
  return token;

}


 export const verifyToken=(token:string)=>{

  const decoded = jwt.verify(token,
    publicKey,{
      algorithms:["RS256"],
   complete:true
    }) as jwt.JwtPayload

    return decoded;

  
}




export default {
  verifyToken,generateAccessToken,generateRefreshToken
}