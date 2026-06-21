import { Router } from "express";
import { ResponseHandler } from "../../utilities/response-handler.js";
import tenantServices, { getPreSignedURL } from "./tenant.services.js";
import { Route } from "../../routes/routes.types.js";
import { body } from "../../utilities/validate.js";
import { ZTenantCreate, type Query } from "./tenant.types.js";
import { uploadFile } from "../../aws/s3.services.js";
import { imageUpload } from "../../utilities/multer-middleware.js";
import { authenticate, type Payload } from "../../utilities/authenticate.js";

const router = Router();

router.post("/add",authenticate,imageUpload.single("logo"),body(ZTenantCreate),async(req,res,next)=>{
  try{
    console.log(req.body)
      const admin_email = req.body.admin_email;
      const fileName = `${req.body.name}_logo_${Date.now()}`
      const key =await uploadFile(req.file!,fileName);
      req.body.logo= key;
    

      // console.log("req-------------",req);
      console.log("user-------------",req.user);

      req.body.created_by = req.user.id;
      req.body.updated_by=req.user.id;

      const result = await tenantServices.create(req.body);
    
    res.send(new ResponseHandler(result.statusCode,result));

  }catch(e){
    
    next(e);
  }
});


router.get("/active-tenants", async(req,res,next)=>{
  try{

    console.log("activess")
    const query = req.query;
    const result = await tenantServices.getActiveTenants(query as any);

    res.send(new ResponseHandler(res.statusCode,result));

  }catch(e){
    next(e);
    console.log(e);
  }
});

router.get("/archived-tenants", async(req,res,next)=>{
  try{
    const query = req.query

    const result = await tenantServices.getArchivedTenants(query as any);
    res.send(new ResponseHandler(res.statusCode,result));

  }catch(e){
    next(e);
    console.log(e);
  }
});

// router.delete("/delete-company/:id", async(req,res,next)=>{
//   try{
//     const result = await tenantServices.deleteTenant(req.params.id);
//     res.send(new ResponseHandler(200,result));
//   }catch(e){
//     next(e);
//     console.log(e);
//   }
// });

router.put("/archive/:id", async(req,res,next)=>{
  try{
    const result = await tenantServices.archiveTenant(req.params.id);
    res.send(new ResponseHandler(result.statusCode,result));
  }catch(e){
    next(e);
    console.log(e);
  }
});

router.put("/unarchive/:id", async(req,res,next)=>{
  try{
    const result = await tenantServices.unarchiveTenant(req.params.id);
    res.send(new ResponseHandler(result.statusCode,result));
  }catch(e){
    next(e);
    console.log(e);
  }
});

router.get("/get/:id",async(req,res,next)=>{
  try{
    const id = req.params.id
    const result= await tenantServices.getById(id);
    res.send(new ResponseHandler(res.statusCode, result));


  }catch(e){
    throw(e);
  }
});

router.put("/edit/:id",async(req,res,next)=>{
  try{
   
   const id = req.query.id as string;
   const tenant= req.body
    const result = await tenantServices.update(id,tenant)
    if(!result)res.send("user could not be updated ");
    res.send(new ResponseHandler( result.statusCode,result.messege))

  }catch(e){
    throw(e);
  }
});

// router.get('/search',async(req,res,next)=>{
// try{
//   const query = req.query;
//   const result = await tenantServices.search(query);

//   res.send(new ResponseHandler(200,result));

// }catch(e){
//   next(e)
// }
// });

router.post('/upload-file/:id',imageUpload.single("file"),async(req,res,next)=>{
  try{
    const key = `${req.params.id}/${Date.now()}-${req.file!.originalname}`;
    const fileName = await uploadFile(req.file!,key);
    res.send(new ResponseHandler(200,fileName))

  }catch(e){
    next(e);
  }
})


router.get('/get-signedURL',async(req,res,next)=>{
  try{
    const key = req.body.key;
    console.log(key);
    const url = await getPreSignedURL(key);
    if(!url)res.send("url not found")
    res.send(new ResponseHandler(200,url));

  }catch(e){
    console.log(e);
    
    next(e);
  }})




export default new Route('/tenant',router);