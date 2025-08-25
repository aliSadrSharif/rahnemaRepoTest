import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
// import { Switch } from "@/components/ui/switch";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Mail, User, Camera } from "lucide-react";
import clsx from "clsx";
import errorIcon from "@/assets/Images/errorIcon.svg";
import { schema } from "@/Types/ModalEditProfile";
import type { FormValues } from "@/Types/ModalEditProfile";
import { useAuthStore } from "@/stores/authStore";
import { useMutation } from "@tanstack/react-query";
import type {
  EditProfileRequest,
  EditProfileResponse,
  ProfileInfo,
} from "@/Types/Profile";
import { backEndUrl } from "@/Pages/Profile/UserProfile";
export function ModalEditProfile() {
  const accessToken = useAuthStore((state) => state.accessToken);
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
    formState: { errors, touchedFields },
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

  const { data, isError, isSuccess, mutate } = useMutation({
    mutationKey: ["getProfileData"],
    mutationFn: async (payload: EditProfileRequest) => {
      console.log("payload :", JSON.stringify(payload));
      const res = await fetch(`${backEndUrl}/Profile/editProfile`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        method: "POST",
        body: JSON.stringify(payload),
        credentials: "include",
      });

      if (isSuccess) {
        console.log("پروفایل شما با موفقیت ویرایش شد");
      }
      if (isError) {
        console.log(" ویرایش پروفایل موفقیت آمیز نبود");
      }
    },
  });

  const onSubmit = (data: FormValues) => {
    const cleaned: Record<string, unknown> = {};
    Object.entries(data).forEach(([k, v]) => {
      if (v !== undefined && v !== "") cleaned[k] = v;
    });
    if (avatarFile)
      cleaned.avatarFile = { name: avatarFile.name, size: avatarFile.size };
    console.log("EditProfile payload:", cleaned);
    setSavedOnce(true);
    const payload: EditProfileRequest = {
      profilePhotoUrl: data.profilePhotoUrl,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
      userBio: data.bio,
    };
    mutate(payload);
  };

  const err = (name: keyof FormValues) =>
    errors[name]?.message && touchedFields[name];
  return (
    <Dialog>
      <DialogTrigger className="w-full">
        <Button className="bg-primary rounded-full w-full sm:w-40 h-10">
          ویرایش پروفایل
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form
          dir="rtl"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-3 w-full flex flex-col items-center"
          noValidate
        >
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-center">
              ویرایش پروفایل
            </DialogTitle>
          </DialogHeader>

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
                <p className="text-red-400 text-xs">{errors.email?.message}</p>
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

          <div className="w-10/12 flex items-center gap-2">
            <input
              id="isPrivate"
              type="checkbox"
              className="h-5 w-10 accent-primary"
              {...register("isPrivate")}
            />
            <Label htmlFor="isPrivate" className="text-sm">
              پیج خصوصی باشه
            </Label>
            {/* <Switch dir="ltr" id="isPrivate-mode" {...register("isPrivate")} />
            <Label htmlFor="isPrivate" className="text-sm">
              پیج خصوصی باشه
            </Label> */}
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

          <DialogFooter>
            <DialogClose asChild>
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
                <Button type="submit" className="rounded-full px-6 bg-primary">
                  ثبت تغییرات
                </Button>
              </div>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
