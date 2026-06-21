import { log } from "node:console";
import z from "zod";

const Ztenant= z.object({
 id:z.string().optional(),
name:z.string().min(1),
subscription:z.string().min(1),
admin_email:z.string(),
domain:z.string(),
logo:z.string().min(1),
created_by:z.uuid().optional(),
updated_by:z.uuid().optional(),
});

const ZUpdate= z.object({
  name:z.string(),
 subscription:z.string(),
 admin_email:z.email({message:"INVALID EMAIL "})
  

});

export const ZTenantCreate = z.object({
name:z.string().min(1),
subscription:z.enum(['bare','half','all']),
admin_email:z.email({message:"INVALID EMAIL "}),
domain:z.string().min(1),



});

export const ZGetTenant= z.object({
  is_archived:z.boolean(),
  search:z.string().optional(),
  subscription:z.enum(['bare','half','all']).optional(),
  sortBy:z.string().optional(),
  order:z.enum(['ASC','DESC']).optional(),
  limit:z.number().optional()

})

export type Query= z.infer<typeof ZGetTenant>

export type TenantUpdate = z.infer<typeof ZUpdate>;
export type Tenant = z.infer<typeof Ztenant>;

export type CreateTenant = z.infer<typeof ZTenantCreate>

export type Update = Pick<Tenant,"name"|"subscription">