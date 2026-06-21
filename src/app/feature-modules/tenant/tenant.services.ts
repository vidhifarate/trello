
import userServices from "../user/user.services.js";
import tenantRepo from "./tenant.repo.js"
import type { CreateTenant, Query, Tenant, TenantUpdate, Update } from "./tenant.types.js"
import { TenantResponses } from "./tenat.responses.js";
import { Users } from "../user/user.schemas.js";
import s3Client from "../../aws/s3.services.js";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { env } from "../../../validate.env.js";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import type { Payload } from "../../utilities/authenticate.js";
import { Domain } from "node:domain";
import domainServices from "../domain/domain.services.js";


export const create = async( tenant: Omit<Tenant,"id">) => {
try{
  console.log("in servicesss=-----------",tenant)
const {admin_email,domain,...tenantData}=tenant
  // const userAlreadyExists = await userServices.getUserInfo({email:admin_email});
  // if(userAlreadyExists)return{statusCode:200,message:"email address already taken"};

  const newTenant = await tenantRepo.create(tenantData);
  
  await domainServices.create({domain:domain,tenant_id:newTenant.id,  created_by:newTenant.created_by,
    updated_by:newTenant.updated_by});

  const user = {
    name: "name",
    email: admin_email,
    password: "password",
    tenant_id: newTenant.id,
    role: "company_admin",
    created_by:newTenant.created_by,
    updated_by:newTenant.updated_by };

  await userServices.createUser(user);

  return TenantResponses.TENANT_CREATED;


}catch(e){
  console.log(e);
  
  throw(e);
}
};






export const getActiveTenants = async(query:Query)=>{
  try{
const tenants = await tenantRepo.findAll(false ,query );
console.log(tenants);
console.log("in servcess-------")
const formatedTenant:Tenant[]=[];
for(const tenant of tenants ){
  const url = await getPreSignedURL(tenant.logo);
  tenant.logo= url!;
  const {id , name , logo,...restOfTenant}= tenant
  formatedTenant.push({
    id, logo, name, ...restOfTenant,
    admin_email: "",
    domain: ""
  })
}
console.log("formatedTenant-----",formatedTenant);
    return formatedTenant;
  }
  catch(e){
    throw(e);
  }
}

export const getArchivedTenants = async(query:Query)=>{
  try{
const tenants = await tenantRepo.findAll(false,query );
    
const formatedTenant:Tenant[]=[];
for(const tenant of tenants ){
  const url = await getPreSignedURL(tenant.logo);
  tenant.logo= url!;
  const {id , name , logo,...restOfTenant}= tenant
  formatedTenant.push({
    id, logo, name, ...restOfTenant,
    admin_email: "",
    domain: ""
  })
}
console.log("formatedTenant-----",formatedTenant);
    return formatedTenant;
  }
  catch(e){
    throw(e);
  }
}




export const archiveTenant = async(id:string)=>{
  try{
    await tenantRepo.archiveTenant(id);
    return TenantResponses.TENANT_ARCHIVED;
  }catch(e){
    throw(e);
  }
} 

export const unarchiveTenant = async(id:string)=>{
  try{
    await tenantRepo.unarchiveTenant(id);
    return TenantResponses.TENANT_UNARCHIVED;
  }catch(e){
    throw(e);
   }  
  }


  export const getById= async(id:string)=>{
    try{
      const result = await tenantRepo.getByPK(id);
      const admin = await Users.findOne({where:{tenant_id:id ,role:"company_admin"}})
      const admin_email = admin?.email;
      console.log("admin email in tenant service--", admin_email);
      if(result && admin_email){
        return {...result, admin_email}
      }

    }catch(e){
      throw(e);
    }
  }
  

  export const update = async(id:string,tenant:TenantUpdate)=>{
    try{
      const tenatExists = await tenantRepo.getByPK(id);
      if(!tenatExists)return TenantResponses.TENANT_NOT_FOUND

      const {admin_email,...newTenant}= tenant
      const result= await tenantRepo.update(id,tenant);
      if(!result) return TenantResponses.TENANT_UPDATION_FAILED;

      return TenantResponses.TENANT_UPDATED;


    }catch(e){
      throw(e);
    }
  }



  // export const search = async(query:any )=>{
  //   try{
  //     const res = await tenantRepo.search(query);
  //     if(!res || res.length===0)return TenantResponses.TENANT_NOT_FOUND;

  //     return res;


  //   }catch(e){
  //     throw(e);
  //   }
  // }
  // export const deleteTenant = async(id:string)=>{
//   try{
//     await tenantRepo.deleteTenant(id);
//   }catch(e){
//     throw(e);
//   }
// }


export const getPreSignedURL=async(key:string)=>{
  try{
    const command = new GetObjectCommand({
      Bucket:env.AWS_BUCKET_NAME,
      Key:key
    });

    return await getSignedUrl(s3Client,command,{expiresIn:3600});

  }catch(e){

  }
}




export default{
  create,
  getActiveTenants,
  archiveTenant,
  unarchiveTenant,
  getArchivedTenants,
  getById,
  update,
  getPreSignedURL
}
