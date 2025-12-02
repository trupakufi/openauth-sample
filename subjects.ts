import { object, string } from "valibot";
import { createSubjects } from "@openauthjs/openauth/subject";

export const subjects = createSubjects({
  employee: object({
    name: string(),
    email: string(),
  }),

  customer: object({
    name: string(),
    email: string(),
    fiscalID: string(),
  }),
});
