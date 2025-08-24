import z from "zod";
export const schema = z.object({
  emailOrUsername: z.union([
    z.email("وارد کردن نام کاربری یا ایمیل با فرمت مناسب الزامی ست"),
    z
      .string()
      .min(5, {
        message: "وارد کردن نام کاربری یا ایمیل با فرمت مناسب الزامی ست",
      })
      .regex(/^[a-zA-Z0-9@_-]+$/),
  ]),
  password: z.string(),
  rememberMe: z.boolean(),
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
