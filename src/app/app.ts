import express from "express";
import { registerMiddleware } from "./routes/routes.js";
import { env } from "../validate.env.js";
import { connectToRedis } from "./connecions/redis.connection.js";
import { connectToPG } from "./connecions/pg.connection.js";
import cors from "cors"

export const startServer=async()=>{
  try{
    const app = express();
    await connectToPG();
    await connectToRedis();
    registerMiddleware(app);
    app.listen(env.PORT,()=>{
      console.log(`Server running at ${env.PORT} port `);
      
    });
  }catch(e){
    console.log("error",e);
    process.nextTick(()=>process.exit());

  }
}