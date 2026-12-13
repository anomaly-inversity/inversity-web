import { z, type ZodError } from "zod";

export function getZodFirstError(err: ZodError) {
  return z.treeifyError(err).errors?.[0];
}
