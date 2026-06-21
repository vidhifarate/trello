import projectServices from "../project/project.services.js";
import userServices from "../user/user.services.js";
import projectMembersRepo from "./project-members.repo.js";
import type { ProjectMembers } from "./project-members.schemas.js";


const addProjectMember= async(projectMember:Omit<ProjectMembers,'id'>)=>{
  try{
 const { user_id, project_id } = projectMember;

  const [user, project] = await Promise.all([
    userServices.getUserInfo({ id: user_id }),
    projectServices.findProject({ id: project_id }),
  ]);
  if (!user) {
    throw new Error("User not found.");
  }
  if (!project) {
    throw new Error("Project not found.");
  }
  if ( user.tenant_id !== project.tenant_id) {
    throw new Error("User and project belong to different tenants.");
  }
  const existingMember = await projectMembersRepo.findOne({
    user_id,
    project_id,
  });

  if (existingMember) {
    throw new Error("User is already a member of this project.");
  }
  const member = await projectMembersRepo.create(projectMember);
  return member;
  
  }catch(e){
    throw (e);
  }
}
export default{
  addProjectMember
}