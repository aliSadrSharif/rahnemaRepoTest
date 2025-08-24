import errorIcon from "../../assets/Images/errorIcon.svg";
import ForgetAndRegister from "./ForgetAndRegister";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { Eye, EyeOff, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { useMutation } from "@tanstack/react-query";
import type { FormFields, LoginResponse, LoginInputs } from "@/Types/Login";
import { schema } from "../../Types/Login";
import { useNavigate } from "react-router-dom";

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

  const { data, isError, isPending, isSuccess, mutate, variables } =
    useMutation({
      mutationKey: ["loginMutate"],
      mutationFn: async ({ emailOrUsername, password }: LoginInputs) => {
        console.log(JSON.stringify({ emailOrUsername, password }));
        const res = await fetch("http://localhost:3000/login", {
          headers: { "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify({ emailOrUsername, password }),
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error(data?.message);
        }
        return res.json();
      },
      onError: (error: LoginResponse) => {
        // TODO : handling diffrent types of errors
        setError("password", {
          type: "manual",
          // should front handle the messages or back ?
          message: error.message,
        });
      },
      onSuccess: (data: LoginResponse) => {
        // TODO : storing the access token
        console.log("Access Token:", data.data?.accessToken);
      },
    });

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    mutate({ emailOrUsername: data.emailOrUsername, password: data.password });
    navigate("/Profile"); //این جاش درست نیست باید توی onSuccess باشه
  };

  return (
    <>
      <div className="flex flex-col mb-16 w-80 h-full mt-6 ">
        <form
          className="flex flex-col gap-3 "
          onSubmit={handleSubmit(onSubmit)}
        >
          <p className="text-sm font-light flex items-center ">
            به کالج گرام خوش آمدید. برای ورود کافیه نام کاربری/ایمیل و رمز عبور
            خودتون رو وارد کنید:
          </p>
          <div>
            <div
              className={clsx(
                "flex items-center border bg-[#FFFFFF] border-[#A5A5A5] rounded-2xl justify-start px-4 py-2 h-9",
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
                className="placeholder:text-sm placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-1 w-full outline-none"
              />
            </div>

            {errors.emailOrUsername && (
              <div className="flex gap-2 mt-[6px]">
                <img src={errorIcon} className="w-4 h-4 mr-4" />
                <span className="text-red-500 text-xs/[14px] items-center">
                  {errors.emailOrUsername.message}
                </span>
              </div>
            )}
          </div>
          <div>
            <div
              className={clsx(
                "flex items-center border bg-[#FFFFFF] border-[#A5A5A5] rounded-2xl justify-start px-4 py-2 h-9",
                {
                  "border-red-500": errors.password, /////////should be affective on wrong password
                  "border-[#A5A5A5]": !errors.password,
                }
              )}
            >
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className=" text-zinc-400 hover:text-zinc-200 cursor-pointer"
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
                className="placeholder:text-sm placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-1 w-full outline-none"
              />
            </div>
            {errors.password && (
              <div className="flex items-center gap-2 mt-[6px]">
                <img src={errorIcon} className="w-4 h-4 mr-4 " />
                <span className="text-red-500  text-xs/[14px] items-center">
                  {errors.password.message}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-row-reverse justify-end gap-2 items-center">
            <label className="text-sm font-light">من به خاطر بسپار</label>
            <input
              {...register("rememberMe")}
              type="checkbox"
              className="rounded w-3 h-3 accent-primary cursor-pointer"
            />
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              className="w-3/12 text-sm rounded-full self-end bg-[#EA5A69]"
              disabled={!isValid}
            >
              ورود
            </Button>
          </div>
          {errors.root && (
            <div className="text-red-500">{errors.root.message}</div>
          )}
          {/* {isLoading ? <p>...Loading</p> : <></>} */}
          <ForgetAndRegister />
        </form>
      </div>
    </>
  );
}

export default LoginForm;
