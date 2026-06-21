import { Router } from "express";
import { authenticate } from "../../utilities/authenticate.js";
import projectServices from "../project/project.services.js";
import { ProjectMembers } from "./project-members.schemas.js";
import projectMembersServices from "./project-members.services.js";
import { ZaddProjectMember } from "./project-members.types.js";
import { body } from "../../utilities/validate.js";
import { routes } from "../../routes/routes.data.js";
import { Route } from "../../routes/routes.types.js";
import { log } from "console";

const router = Router();

router.post('/add/:projectId',body(ZaddProjectMember),authenticate,async(req,res,next)=>{
  try{
    const project_id=req.params.projectId as string ;
    const user_id= req.body.user_id;
    const created_by=req.user.id;
    const updated_by=req.user.id;

   const result =  await projectMembersServices.addProjectMember({user_id,project_id,created_by,updated_by} as unknown as Omit<ProjectMembers, "id">);

    res.send(result);

  }
  catch(e){
   console.log(e);
    next(e);
  }
});


export default new Route ('/projectMember',router)

