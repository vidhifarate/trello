import projectRepo from "./project.repo.js";
import type { Projects } from "./project.schemas.js";

export const createProject =async(project:Omit<Projects,"id">)=> {
  try{
    
    await projectRepo.create(project);
    return "project created"

  }catch(e){
    throw(e);

  }

}
export const findProject = async (project:Partial<Projects>) => {
  try {
    const projectExists= await projectRepo.findOne(project);
    if(!projectExists)throw "project not found"

    return projectExists ;
   
  } catch (e) {
    throw e;
  }
}

export default{createProject,findProject}