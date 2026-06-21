import { hashPassword } from "../../utilities/hashPassword.js";
import userRepo from "./user.repo.js";
import { userResponse } from "./user.response.js";
import type { CreateUser, User } from "./user.types.js";

export const createUser = async(user:CreateUser)=>{
  try{
    const hashed= await hashPassword(user.password);
    const newUser = await userRepo.create({...user, password: hashed});
    return userResponse.USER_CREATED;
  }catch(e){
    throw(e);
  }
}

export const getUserInfo = async (user:Partial<User>) => {
  try {
    const userexists= await userRepo.findOne(user);
    if(!userexists)throw userResponse.USER_NOT_FOUND;

    const { password, ...userWithoutPassword } = userexists;
    return userWithoutPassword;
  } catch (e) {
    throw e;
  }
}

export const deleteUser= async(email:string)=>{
  try{

    await userRepo.deleteUser(email);
  }catch(e){
    throw(e);
  }
}


// export const update = async(user:Partial<User>)=>{
//   await userRepo.update(user);
// }
export default{
  createUser,getUserInfo,deleteUser
}