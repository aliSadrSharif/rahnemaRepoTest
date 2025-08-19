import z from "zod";
export const schema = z.object({
  emailOrUsername: z.string(),
  password: z.string(),
  rememberMe: z.boolean().optional(),
});

export interface LoginInputs {
  emailOrUsername: string;
  password: string;
}
export interface LoginResponse {
  status: string;
  message: string;
  data?: {
    accessToken: string;
  };
}

export type FormFields = z.infer<typeof schema>;
