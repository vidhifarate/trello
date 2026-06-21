import type { NextFunction, Request, Response } from "express"
import { access } from "node:fs";
import { verifyToken } from "./token.js";

export interface Payload{
userId:string,
roleId:string,
tenantId:string,
version:number

}

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {

   try {
      console.log("in authentication ")
      let accessToken: string
      if (req.cookies) {
         accessToken = req.cookies.accessToken;
         console.log("acess token --",accessToken)

      }
      else {
         const header = req.headers.authorization;
         accessToken = header?.split(" ")[1] as string;
      }
      if (!accessToken)throw new Error("no token received");

      // if (tokenBlacklist.includes(accessToken)) throw new Error("blacklisted token");

      const decoded = await verifyToken(accessToken);
      console.log("acess token", decoded)
      if(!decoded)throw new Error ('user not authenticated ');
      const payload = decoded.payload as Payload;

req.user = payload;

next();

   } catch (e) {
      console.log(e);
      next(e);
   }

}
