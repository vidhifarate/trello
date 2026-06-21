import authRoutes from "../feature-modules/auth/auth.routes.js";
import projectMembersRoutes from "../feature-modules/project-members/projectMembers.routes.js";
import projectRoutes from "../feature-modules/project/project.routes.js";
import tenantRoutes from "../feature-modules/tenant/tenant.routes.js";
import userRoutes from "../feature-modules/user/user.routes.js";
import type {  Routes } from "./routes.types.js";

export const routes :Routes= [authRoutes,userRoutes,tenantRoutes,projectRoutes,projectMembersRoutes];
