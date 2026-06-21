import { json, type Application, type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";
import { routes } from "./routes.data.js";
import { ResponseHandler } from "../utilities/response-handler.js";
import cors from "cors"
import cookieParser from "cookie-parser";



export const registerMiddleware=(app:Application)=>{
  app.use(cors({
  origin: '*'
}));
  app.use(json());
  app.use(cookieParser());



  for(const route of routes){
    app.use(route.path,route.router);
  }
  
  app.use((err:any,req:Request,res:Response,next:NextFunction)=>{
  
     const statusCode = typeof err.statusCode === "number"?err.statusCode:500;
    res.status(statusCode).send(new ResponseHandler(null,err));

  })
}


