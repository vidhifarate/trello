
import { Users } from "./user.schemas.js";
import type { CreateUser, User } from "./user.types.js";

// const findOne=async(user:Partial<User>)=> await Users.findOne({where:user});

const findOne = async (whereClause: any) => await Users.findOne({ where:{...whereClause}, raw: true });

const create = async(user:CreateUser)=>await Users.create({...user, pwd_version: 0});

const deleteUser = async(email:string)=>await Users.destroy({where:{email}});

// const update=(id:string,user:User)=> Users.update(user,{where:{id}});




export default{findOne, create,deleteUser}