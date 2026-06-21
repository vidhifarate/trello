import z from "zod";

export const ZCreateProject = z.object({
  name :z.string().min(1),
  description:z.string().optional(),
});

export type CreateTenant= z.infer<typeof ZCreateProject>;