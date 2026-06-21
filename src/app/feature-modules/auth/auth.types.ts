import  z from "zod";
import { ZUser, type User } from "../user/user.types.js";

export const ZRequestOTP = z.object({
  userID:z.string().min(1)
})

export const ZVerifyOTP = z.object({
  userID:z.string().min(1),
  otp:z.string().min(1)
})

export const ZLogin = z.object({
  email:z.email()
})

export type RequestOTP = z.infer<typeof ZRequestOTP>
export type VerifyOTP = z.infer<typeof ZVerifyOTP>
export type Login = z.infer<typeof ZLogin>


export type RegisterUserDto ={
  email: string;
  name: string;
}
