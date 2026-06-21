import { Op } from "sequelize";
import { Tenants } from "./tenant.schemas.js";
import type { CreateTenant, Query, Tenant, TenantUpdate, Update } from "./tenant.types.js";

const create = async (tenant:Omit< Tenant,"admin_email"|"domain">) => await Tenants.create(tenant);

const findOne = async (tenant: Partial<Tenant>) =>
  await Tenants.findOne({ where: tenant });

// const update= async(tenant:Tenants)=>{
//   return await Tenants.update()
// }





// const findAll = async (whereClause: any) => await Tenants.findAll({ where:{...whereClause}, raw: true });

const archiveTenant = async (id: string) =>await Tenants.update({ is_archived: true }, { where: { id } });


const unarchiveTenant = async (id: string) =>
  await Tenants.update({ is_archived: false }, { where: { id } });


const getByPK = async(id:string)=>await Tenants.findByPk(id);


const update = async (id:string,tenant:Update)=>await Tenants.update(tenant, {where:{id}});




export const findAll = async (archived:boolean,query: Query) => {
  try {

    const { search, subscription, sortBy, order = 'ASC', limit = 4 } = query;
    const whereClause: any = {};
   
      whereClause.is_archived=archived
    
    if (search) {
      whereClause.name = {
        [Op.iLike]: `%${search}%`
      }
    }
    if (subscription) {
      whereClause.subscription = subscription;
    }
    return Tenants.findAll({
      where: whereClause,
      order: [[ 'name', order]],
      limit: limit,
      raw: true,
    })

  } catch (e) {
    throw e;
  }
}


export default { create, findOne, findAll, archiveTenant, unarchiveTenant,getByPK ,update};
