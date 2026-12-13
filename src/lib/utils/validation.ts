import type { ZodType } from "zod";
import { getZodFirstError } from "./error";

export function zodValidation(value: any, schema: ZodType) {
  const v = schema.safeParse(value);
  if (!v.success) return getZodFirstError(v.error);
}
