import crypto from "crypto"
import { redis } from "../../connecions/redis.connection.js";
import type { User } from "../user/user.types.js";
import  {authResponses}  from "./auth.responses.js";
import userRepo from "../user/user.repo.js";
import { generateAccessToken, generateRefreshToken } from "../../utilities/token.js";
import { hashPassword } from "../../utilities/hashPassword.js";
import { fa } from "zod/locales";
import { sendOTPmail } from "../../aws/aws.services.js";


export const generateOTP=async(email:string)=>{
  try{

    const userexists = await userRepo.findOne({email:email});
    if(!userexists)return  authResponses.USER_NOT_FOUND; 
    const otp = crypto.randomInt(999999).toString();
    const key = `Trello-Clone:otp:${userexists.id}`;
    await redis.setEx(key, 600 ,otp);
    // await sendOTPmail(email,otp)

  console.log(otp);
    return authResponses.OTP_SENT; ;

  }catch(e){
    throw e;

  }
}



export const verifyOTP = async (email: string, inputOTP: string) => {
  try {
    const user = await userRepo.findOne({email:email});
   if(!user) {
    throw authResponses.USER_NOT_FOUND
   };

    const key = `Trello-Clone:otp:${user.id}`;
    const originalOTP = await redis.get(key);
    if (!originalOTP) {
      throw authResponses.OTP_EXPIRED;
    }
    const validOTP=originalOTP === inputOTP;
    if (!validOTP) {
      throw authResponses.INVALID_OTP; 
    }
    if(validOTP)console.log("--------valid otp -------")
    await redis.del(key);
    const accessToken = await generateAccessToken(user.role, user.id,user.tenant_id);
    const refreshToken = await generateRefreshToken(user.role, user.id,user.tenant_id);
    
    return {user, accessToken, refreshToken };

  } catch (e) {
    console.log(e);
    throw e; 
  }
};




  export default{generateOTP,verifyOTP}