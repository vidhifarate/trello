import { Router } from "express";
import { ResponseHandler } from "../../utilities/response-handler.js";
import authServices from "./auth.services.js";
import { Route } from "../../routes/routes.types.js";
import { sendOTPmail, sendSingleEmail } from "../../aws/aws.services.js";
import { getUserInfo } from "../user/user.services.js";

const router = Router();

router.post('/request-otp',async(req,res,next)=>{
  try{
    const email= req.body.email;

    const result = await authServices.generateOTP(email);
    res.status(result.statusCode).send(new ResponseHandler(result.statusCode, null, result.messege));
  }catch(e){
    // next(e);
  console.log(e);

  }
})

router.post('/verify-otp', async (req, res, next) => {
  try {
 const{email,otp}=req.body;
  ``
    const {user,accessToken,refreshToken} = await authServices.verifyOTP(email, otp);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true, 
      sameSite: 'strict', 
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });

    const userInfo= await getUserInfo({ email });

    return res.status(200).send(new ResponseHandler(200, userInfo));

  } catch (e) {
    console.log(e);
    next(e); 
  }
});


router.get('/me',async(req,res,next)=>{
  try{
    const {email}=req.body
    const userInfo = await getUserInfo({ email });
    return res.status(200).send(new ResponseHandler(200, userInfo));



  }catch(e){
    next(e);
  }
})



// router.post("/login",async(req,res,next)=>{
//   try{

//     const { id ,name,email}  =await authServices.login(req.body.email );
//     res.send(new ResponseHandler({id,name,email}));

//   }catch(e){
//     next(e);
//   }
// })










export default new Route("/auth",router)