import { Projects } from "./project.schemas.js";

const create = async(project :Omit<Projects,'id'>)=>await Projects.create(project);


const findOne = async (whereClause: any) => await Projects.findOne({ where:{...whereClause}, raw: true });


export default{create,findOne}