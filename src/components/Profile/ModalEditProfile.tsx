import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Mail, User, Camera } from "lucide-react";
import clsx from "clsx";
import errorIcon from "../assets/Images/errorIcon.svg";

const emptyToUndef = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const passwordComplexity = (val: string) => {
  const hasUpper = /[A-Z]/.test(val);
  const hasLower = /[a-z]/.test(val);
  const hasSpecial = /[^A-Za-z0-9]/.test(val);
  return hasUpper && hasLower && hasSpecial && val.length >= 8;
};

const schema = z
  .object({
    firstName: z.preprocess(emptyToUndef, z.string().trim().optional()),
    lastName: z.preprocess(emptyToUndef, z.string().trim().optional()),
    email: z.preprocess(
      emptyToUndef,
      z.string().trim().email("ایمیل معتبر نیست").optional()
    ),
    password: z
      .preprocess(emptyToUndef, z.string().trim().optional())
      .superRefine((val, ctx) => {
        if (!val) return; // اختیاری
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
    confirmPassword: z.preprocess(emptyToUndef, z.string().trim().optional()),
    isPrivate: z.boolean().optional(),
    bio: z.preprocess(emptyToUndef, z.string().trim().optional()),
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

type FormValues = z.infer<typeof schema>;

export default function ModalEditProfile() {
  const [showPwd, setShowPwd] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [savedOnce, setSavedOnce] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, touchedFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      isPrivate: false,
      bio: "",
    },
  });

  useEffect(() => {
    if (!avatarFile) return;
    const url = URL.createObjectURL(avatarFile);
    setAvatarPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [avatarFile]);

  const onSubmit = (data: FormValues) => {
    const cleaned: Record<string, unknown> = {};
    Object.entries(data).forEach(([k, v]) => {
      if (v !== undefined && v !== "") cleaned[k] = v;
    });
    if (avatarFile)
      cleaned.avatarFile = { name: avatarFile.name, size: avatarFile.size };
    console.log("EditProfile payload:", cleaned);
    setSavedOnce(true);
  };

  const err = (name: keyof FormValues) =>
    errors[name]?.message && touchedFields[name];

  return (
    <div className="w-full grid place-items-center">
      <Card className="w-full rounded-b-4xl h-full sm:w-md bg-[#f5f5f5] border-none shadow-none">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-center">
            ویرایش حساب
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="sm:space-y-4 space-y-5 w-full flex flex-col items-center"
            noValidate
          >
            <div className="w-full flex flex-col items-center gap-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-28 h-28 rounded-full bg-white border border-[#ffa45a]/40 grid place-items-center overflow-hidden"
                  aria-label="انتخاب/تغییر عکس پروفایل"
                >
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-[#ff7f1f]/10 grid place-items-center">
                      <Camera className="w-8 h-8 text-[#ff7f1f]" />
                    </div>
                  )}
                </button>

                {savedOnce && avatarPreview && (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#ff7f1f] grid place-items-center cursor-pointer shadow"
                    title="تغییر دوباره عکس پروفایل"
                  >
                    <Camera className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <p className="text-xs text-zinc-500">عکس پروفایل</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setAvatarFile(f);
                }}
              />
            </div>

            <div className="w-10/12 relative">
              <div className="relative">
                <User className="w-4 h-4 absolute bottom-[10px] right-2 text-[#D8D8D8]" />
                <Input
                  placeholder="نام"
                  autoComplete="given-name"
                  {...register("firstName")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-7"
                  )}
                />
              </div>
            </div>

            <div className="w-10/12 relative">
              <div className="relative">
                <User className="w-4 h-4 absolute bottom-[10px] right-2 text-[#D8D8D8]" />
                <Input
                  placeholder="نام خانوادگی"
                  autoComplete="family-name"
                  {...register("lastName")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-7"
                  )}
                />
              </div>
            </div>

            <div className="w-10/12">
              <div className="relative">
                <Mail className="w-4 h-4 absolute bottom-[10px] right-2 text-[#D8D8D8]" />
                <Input
                  type="email"
                  placeholder="ایمیل"
                  autoComplete="email"
                  {...register("email")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-7",
                    { "border-red-600": err("email") }
                  )}
                />
              </div>
              {err("email") && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.email?.message}
                  </p>
                </div>
              )}
            </div>

            <div className="w-10/12">
              <div className="relative">
                <Input
                  type={showPwd ? "text" : "password"}
                  placeholder="رمز عبور"
                  autoComplete="new-password"
                  {...register("password")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-8",
                    { "border-red-600": err("password") }
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 grid place-items-center text-zinc-400 hover:text-zinc-200"
                  aria-label={showPwd ? "مخفی کردن" : "نمایش"}
                >
                  {showPwd ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {err("password") && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.password?.message as string}
                  </p>
                </div>
              )}
            </div>

            <div className="w-10/12">
              <div className="relative">
                <Input
                  type={showPwd2 ? "text" : "password"}
                  placeholder="تکرار رمز عبور"
                  autoComplete="new-password"
                  {...register("confirmPassword")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-8",
                    { "border-red-600": err("confirmPassword") }
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd2((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 grid place-items-center text-zinc-400 hover:text-zinc-200"
                  aria-label={showPwd2 ? "مخفی کردن" : "نمایش"}
                >
                  {showPwd2 ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {err("confirmPassword") && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.confirmPassword?.message}
                  </p>
                </div>
              )}
            </div>

            <div className="w-10/12 flex items-center justify-between">
              <Label htmlFor="isPrivate" className="text-sm">
                پیج خصوصی باشه
              </Label>
              <input
                id="isPrivate"
                type="checkbox"
                className="h-5 w-10 accent-black"
                {...register("isPrivate")}
              />
            </div>

            <div className="w-10/12">
              <Label htmlFor="bio" className="text-sm mb-1 block">
                بایو
              </Label>
              <textarea
                id="bio"
                rows={4}
                placeholder="متن کوتاهی درباره خودتان…"
                {...register("bio")}
                className="w-full rounded-2xl bg-white border border-[#A5A5A5] focus-visible:border-gray-500 p-3 outline-none"
              />
            </div>

            <div className="w-10/12 flex items-center justify-between mt-1">
              <Button
                type="button"
                variant="ghost"
                className="rounded-full px-6"
                onClick={() => {
                  reset();
                  setAvatarFile(null);
                  setAvatarPreview(null);
                  setSavedOnce(false);
                }}
              >
                پشیمون شدم
              </Button>
              <Button
                type="submit"
                className="rounded-full px-6 bg-primary"
                disabled={!isValid}
              >
                ثبت تغییرات
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
