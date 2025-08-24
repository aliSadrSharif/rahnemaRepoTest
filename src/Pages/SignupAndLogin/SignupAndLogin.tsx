import { useState } from "react";
import LoginForm from "../../components/SignupAndLogin/LoginForm";
import SignupForm from "../../components/SignupAndLogin/SignupForm";
import clsx from "clsx";
import BaseLayout from "../../Layout/SignupAndLogin/BaseLayout";

const SignupAndLogin = () => {
  const [pageState, setPageState] = useState<"login" | "singup">("login");
  return (
    <BaseLayout>
      <div className="flex flex-col">
        <div className="flex gap-6 z-10 justify-center">
          <h1
            className={clsx("cursor-pointer", {
              "text-[#A5A5A5]": pageState === "singup",
              "text-black": pageState === "login",
            })}
            onClick={() => {
              setPageState("login");
            }}
          >
            ورود
          </h1>
          <span>|</span>

          <h1
            className={clsx("cursor-pointer", {
              "text-[#A5A5A5]": pageState === "login",
              "text-black": pageState === "singup",
            })}
            onClick={() => {
              setPageState("singup");
            }}
          >
            ثبت نام
          </h1>
        </div>
        <div className="w-full h-full sm:rounded-b-3xl flex justify-center">
          {pageState === "login" ? <LoginForm /> : <SignupForm />}
        </div>
      </div>
    </BaseLayout>
  );
};

export default SignupAndLogin;
