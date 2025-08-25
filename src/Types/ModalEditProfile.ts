import { z } from "zod";

export const schema = z
  .object({
    profilePhotoUrl: z.string().optional(),
    firstName: z.string().trim().optional(),
    lastName: z.string().trim().optional(),
    email: z.string().trim().email("ایمیل معتبر نیست").optional(),
    password: z
      .string()
      .trim()
      .optional()
      .superRefine((val, ctx) => {
        if (!val) return;
        if (val.length < 8) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "رمز عبور باید حداقل ۸ کاراکتر باشد",
          });
        }
        if (!/[A-Z]/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "حداقل یک حرف بزرگ لازم است",
          });
        }
        if (!/[a-z]/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "حداقل یک حرف کوچک لازم است",
          });
        }
        if (!/[^A-Za-z0-9]/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "حداقل یک کاراکتر خاص لازم است",
          });
        }
      }),
    confirmPassword: z.string().trim().optional(),
    isPrivate: z.boolean().optional(),
    bio: z.string().trim().optional(),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    // هر دو اختیاری‌اند؛ فقط اگر هر دو وارد شدند و برابر نبودند، خطا بده
    if (password && confirmPassword && confirmPassword !== password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "تطابق ندارد",
      });
    }
  });

export type FormValues = z.infer<typeof schema>;
