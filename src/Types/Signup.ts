import { z } from "zod";

export const schema = z
  .object({
    username: z.string().trim().min(5, "نام کاربری باید حداقل ۵ کاراکتر باشد"),
    email: z.string().email("ایمیل معتبر نیست"),
    password: z
      .string()
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
      .regex(/[A-Z]/, "رمز عبور باید حداقل یک حرف بزرگ داشته باشد")
      .regex(/[a-z]/, "رمز عبور باید حداقل یک حرف کوچک داشته باشد")
      .regex(/[^A-Za-z0-9]/, "رمز عبور باید حداقل یک کاراکتر خاص داشته باشد"),
    confirmPassword: z.string().min(8, "تکرار رمز عبور الزامی است"),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "تطابق ندارد",
      });
    }
  });

export type FormFields = z.infer<typeof schema>;

export interface SignupInputs {
  username: string;
  email: string;
  password: string;
}
export interface SignupResponse {
  status: string;
  message: string;
  data?: {
    accessToken: string;
  };
}
