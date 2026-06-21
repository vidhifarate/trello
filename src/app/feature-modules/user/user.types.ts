
import z, { email, string } from "zod";

export const ZUser = z.object({
  id:string().optional(),
name:z.string().min(1),
email:z.email({message:'INVALID EMAIL'}),
password:z.string().min(5),
role:z.string().min(1),
tenant_id :z.string().min(1),
 pwd_version:z.number().optional()
});


export const ZUserCreate = z.object({
  name:z.string().min(1),
email:z.email({message:'INVALID EMAIL'}),
password:z.string().min(5),
role:z.string().min(1),
tenant_id :z.string().min(1),
})


export type User=z.infer<typeof ZUser>;

export type CreateUser=Omit<User,"id"> 


// export type UpdateUser= Omit<User,id:"true",>