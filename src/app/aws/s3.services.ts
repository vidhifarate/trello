import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { env } from "../../validate.env.js";
import { date } from "zod";

const s3Client = new S3Client({
  region: env.AWS_REGION!,
  credentials: {
    accessKeyId: env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: env.AWS_SECRET_ACCESS_KEY!,
  },
});

export const uploadFile =async(file:Express.Multer.File,key:string)=>{
  try{
  
    await s3Client.send(
      new PutObjectCommand({
        Bucket:env.AWS_BUCKET_NAME,
        Key:key,
        Body:file.buffer,
        ContentType:file.mimetype,
      })
    );
    return key 
  }catch(e){
        throw(e);
  }

};

export default s3Client;