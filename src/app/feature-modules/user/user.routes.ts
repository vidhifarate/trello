import { Router } from "express";
import userServices from "./user.services.js";
import { Route } from "../../routes/routes.types.js";
import { body } from "../../utilities/validate.js";
import { ZUserCreate } from "./user.types.js";

const router = Router();

router.post('/add',body(ZUserCreate),async(req,res,next)=>{
  try{
    const result = userServices.createUser(req.body);
    res.send(result);
    
  }catch(e){
    next(e);
  }
});

router.get('/get',async(req,res,next)=>{
  try{
    const email = req.body.email;
    const result = await userServices.getUserInfo({ email });
    res.send(result);
    
  }catch(e){
    next(e);
  }
});

router.delete('/delete',async(req,res,next)=>{
  try{
    const email = req.body.email;
    const result = await userServices.deleteUser(email);
    res.send(result);
    
  }catch(e){
    next(e);
  }
});


export default new Route('/user',router);

