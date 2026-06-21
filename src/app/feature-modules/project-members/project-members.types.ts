import z from "zod"

export const ZaddProjectMember = z.object({
  user_id:z.string()
})