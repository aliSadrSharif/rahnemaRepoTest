import gmailVector from "../assets/Images/gmail.svg";
import passwordIcon from "../assets/Images/passwordIcon.svg";
import errorIcon from "../assets/Images/errorIcon.svg";

import ForgetAndRegister from "../components/Login/ForgetAndRegister";

import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";

const schema = z.object({
  emailOrUsername: z
    .string()
    .min(5, {
      message: "وارد کردن نام کاربری یا ایمیل با فرمت مناسب الزامی ست",
    })
    .refine(
      (value) => {
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        const isUsername = /^[a-zA-Z0-9@_-]+$/.test(value);
        return isEmail || isUsername;
      },
      {
        message: "فرمت نام کاربری/ایمیل وارد شده صحیح نیست",
      }
    ),
  password: z
    .string()
    .min(8, { message: "وارد کردن رمز عبور با فرمت مناسب الزامی ست" })
    .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/, {
      message:
        "باید حداقل 8 حرف و شامل یک عدد، یک حرف بزرگ، یک حرف کوچک و یک کارکتر خاص باشد",
    }),
  rememberMe: z.boolean(),
});

type FormFields = z.infer<typeof schema>;

function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    const body = JSON.stringify({
      usernameOrEmail: data.emailOrUsername,
      password: data.password,
    });
    try {
      // request body : body
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(body);
    } catch (error) {
      setError("root", {
        message: "رمز عبور اشتباه است.",
      });
    }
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
            <div
              className={clsx(
                "flex items-center border bg-[#FFFFFF] border-[#A5A5A5] rounded-2xl justify-start px-4 py-2 h-9",
                {
                  "border-red-500": errors.emailOrUsername,
                  "border-[#A5A5A5]": !errors.emailOrUsername,
                }
              )}
            >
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

            {errors.emailOrUsername && (
              <div className="flex gap-2 mt-[6px]">
                <img src={errorIcon} className="w-4 h-4 mr-4" />
                <span className="text-red-500 text-xs/[14px] font-normal font-[Iran-SanS]  items-center">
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
                  "border-red-500": errors.emailOrUsername,
                  "border-[#A5A5A5]": !errors.emailOrUsername,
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
          <ForgetAndRegister />
        </form>
      </div>
    </>
  );
}

export default LoginForm;
