import errorIcon from "../../assets/Images/errorIcon.svg";
import ForgetAndRegister from "./ForgetAndRegister";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { Eye, EyeOff, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import type { FormFields } from "@/Types/Login";
import { schema } from "../../Types/Login";
import { useNavigate } from "react-router-dom";
import { useLoginApi } from "@/Pages/SignupAndLogin/api/useLoginRequest";
import { useAuthStore } from "@/stores/authStore";

function LoginForm() {
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const { data, isError, isSuccess, mutate: loginApi } = useLoginApi();

  //     if (!res.ok) {
  //       throw new Error(data?.message);
  //     }
  //     return res.json();
  //   },
  //   onError: (error: LoginResponse) => {
  //     setError("password", {
  //       type: "manual",
  //       message: error.message,
  //     });
  //   },
  //   onSuccess: (data: LoginResponse) => {
  //     const token = data.data?.accessToken;
  //     console.log("Access Token:");
  //     if (!token) {
  //       throw "error";
  //     }
  //     if (token) useAuthStore.getState().setAccessToken(token);
  //     localStorage.setItem("Token", token);
  //     navigate("/Profile");
  //   },
  // });

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    loginApi(
      { emailOrUsername: data.emailOrUsername, password: data.password },
      {
        onSuccess: (response) => {
          console.log("Login success", response);
          if (response.data) {
            const token = response.data?.accessToken;
            if (token) useAuthStore.getState().setAccessToken(token);
            navigate("/profile");
          } else {
            setError("password", {
              type: "manual",
              message: "نام کاربری یا رمز عبور اشتباه است ",
            });
          }
        },
        onError: (error) => {
          console.log("error :", error);
        },
      }
    );
  };
  return (
    <div className="flex flex-col mb-16 w-80 h-full mt-6">
      <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
        <p className="text-sm font-light flex items-center">
          به کالج گرام خوش آمدید. برای ورود کافیه نام کاربری/ایمیل و رمز عبور
          خودتون رو وارد کنید:
        </p>
        <div>
          <div
            className={clsx(
              "flex items-center border bg-white rounded-2xl px-4 py-2 h-9",
              {
                "border-red-500": errors.emailOrUsername,
                "border-[#A5A5A5]": !errors.emailOrUsername,
              }
            )}
          >
            <Mail className="w-4 h-4 text-[#D8D8D8]" />
            <input
              {...register("emailOrUsername")}
              type="text"
              placeholder="نام کاربری یا ایمیل"
              className="placeholder:text-sm rounded-full pr-1 w-full outline-none"
            />
          </div>
          {errors.emailOrUsername && (
            <div className="flex gap-2 mt-[6px]">
              <img src={errorIcon} className="w-4 h-4 mr-4" />
              <span className="text-red-500 text-xs/[14px]">
                {errors.emailOrUsername.message}
              </span>
            </div>
          )}
        </div>

        {/* Password */}
        <div>
          <div
            className={clsx(
              "flex items-center border bg-white rounded-2xl px-4 py-2 h-9",
              {
                "border-red-500": errors.password || isError,
                "border-[#A5A5A5]": !errors.password && !isError,
              }
            )}
          >
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="text-zinc-400 hover:text-zinc-200 cursor-pointer"
              aria-label={showPwd ? "مخفی کردن" : "نمایش"}
            >
              {showPwd ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
            <input
              {...register("password")}
              type={showPwd ? "text" : "password"}
              placeholder="رمز عبور"
              className="placeholder:text-sm rounded-full pr-1 w-full outline-none"
            />
          </div>
          {(errors.password || isError) && (
            <div className="flex items-center gap-2 mt-[6px]">
              <img src={errorIcon} className="w-4 h-4 mr-4" />
              <span className="text-red-500 text-xs/[14px]">
                {errors.password?.message ?? "رمز عبور/نام کاربری اشتباه است"}
              </span>
            </div>
          )}
        </div>

        {/* Remember Me */}
        <div className="flex flex-row-reverse justify-end gap-2 items-center">
          <label className="text-sm font-light">من به خاطر بسپار</label>
          <input
            {...register("rememberMe")}
            type="checkbox"
            className="rounded w-3 h-3 accent-primary cursor-pointer"
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <Button
            type="submit"
            className="w-3/12 text-sm rounded-full bg-[#EA5A69]"
            disabled={!isValid || status === "pending"}
          >
            {status === "pending" ? "در حال ورود…" : "ورود"}
          </Button>
        </div>

        {errors.root && (
          <div className="text-red-500">{errors.root.message}</div>
        )}

        <ForgetAndRegister />
      </form>
    </div>
  );
}

export default LoginForm;
