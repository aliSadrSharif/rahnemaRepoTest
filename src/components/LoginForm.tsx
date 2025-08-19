import gmailVector from "../assets/Images/gmail.svg";
import passwordIcon from "../assets/Images/passwordIcon.svg";
import errorIcon from "../assets/Images/errorIcon.svg";

import ForgetAndRegister from "../components/Login/ForgetAndRegister";

import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { FormFields, LoginResponse } from "@/Types/Login";
import { schema } from "../Types/Login";
import type { LoginInputs } from "@/Types/Login";
import { email } from "zod";
function LoginForm() {
  const [login, setLogin] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const { data, isError, isPending, isSuccess, mutate, variables } =
    useMutation({
      mutationKey: ["loginMutate"],
      mutationFn: async ({ emailOrUsername, password }: LoginInputs) => {
        console.log(JSON.stringify({ emailOrUsername, password }));
        const res = await fetch("https://localhost:3000/user/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ emailOrUsername, password }),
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
  };

  return (
    <>
      <div className="flex flex-col mb-16 w-80 h-full mt-12 ">
        <form
          className="flex flex-col gap-6 "
          onSubmit={handleSubmit(onSubmit)}
        >
          <p className="text-sm/6 font-light font-[Iran-SanS] flex items-center ">
            به کالج گرام خوش آمدید. برای ورود کافیه نام کاربری/ایمیل و رمز عبور
            خودتون رو وارد کنید:
          </p>
          <div>
            <div className="flex items-center border bg-[#FFFFFF] border-[#A5A5A5] rounded-2xl justify-start px-4 py-2 h-9">
              <img
                src={gmailVector}
                alt="Username or Email"
                className="w-4 h-4 flex justify-center items-center"
              />

              <input
                {...register("emailOrUsername")}
                type="text"
                placeholder="نام کاربری یا ایمیل"
                className="flex placeholder:font-[Iran-Sans] placeholder:font-light placeholder:text-[12px] placeholder:space-y-[12px] placeholder:leading-5 ml-2 mr-2 grow"
              />
            </div>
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
              <img
                src={passwordIcon}
                alt="Password"
                className="w-4 h-4 flex justify-center items-center"
              />
              <input
                {...register("password")}
                type="password"
                placeholder="رمز عبور"
                className="flex placeholder:font-[Iran-Sans] placeholder:font-light placeholder:text-[12px] placeholder:space-y-[12px] placeholder:leading-5 ml-2 mr-2 grow"
              />
            </div>
            {errors.password && (
              <div className="flex items-center gap-2 mt-[6px]">
                <img src={errorIcon} className="w-4 h-4 mr-4 " />
                <span className="text-red-500  text-xs/[14px] font-normal font-[Iran-SanS]  items-center">
                  {errors.password.message}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-row-reverse justify-end gap-2 items-center">
            <label className="font-[Iran-Sans] text-xs/5">
              من به خاطر بسپار
            </label>
            <input
              {...register("rememberMe")}
              type="checkbox"
              className="rounded w-3 h-3 accent-[#191919] "
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="w-21 bg-[#EA5A69] py-2 px-2 rounded-2xl flex justify-center  "
            >
              <span className="text-sm/5 font-normal font-[Iran-SanS] flex  text-white ">
                ورود
              </span>
            </button>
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
