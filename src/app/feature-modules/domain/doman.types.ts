import z from "zod";

export const ZDomians = z.object({
  id:z.uuid().optional(),
  domain:z.string().min(1),
  tenant_id:z.uuid(),
  created_by:z.uuid().optional(),
  updated_by:z.uuid().optional()
})


export type Domain = z.infer<typeof ZDomians>