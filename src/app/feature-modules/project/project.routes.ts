import { Router } from "express";
import { authenticate } from "../../utilities/authenticate.js";
import { body } from "../../utilities/validate.js";
import { ZCreateProject } from "./project.types.js";
import projectServices from "./project.services.js";
import { ResponseHandler } from "../../utilities/response-handler.js";
import { Route } from "../../routes/routes.types.js";

const router = Router();

router.post ('/add',authenticate,body(ZCreateProject),async(req,res,next)=>{
  try{
     req.body.created_by = req.user.id;
      req.body.updated_by=req.user.id;
      req.body.tenant_id=req.user.tenant_id
      console.log(req.body);

     const result =  await projectServices.createProject(req.body);
      res.send(new ResponseHandler(200,result));


  }catch(e){
    next(e)
  }
});


export default new Route('/projects',router);