import type { ProjectMember } from "aws-sdk/clients/datazone.js";
import { ProjectMembers } from "./project-members.schemas.js";

const create = async(projectMember:Omit<ProjectMembers,'id'>)=>{
  await ProjectMembers.create(projectMember);
}

const findOne = async (whereClause: any) => await ProjectMembers.findOne({ where:{...whereClause}, raw: true });

export default{create,findOne}