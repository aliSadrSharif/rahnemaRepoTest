import { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

const SignupAndLogin = () => {
  const [pageState, setPageState] = useState<"login" | "singup">("login");
  return (
    <div className="flex flex-col">
      <div className="flex gap-6 z-10 justify-center">
        <h1
          onClick={() => {
            setPageState("singup");
          }}
        >
          ثبت نام
        </h1>
        <span>|</span>
        <h1
          onClick={() => {
            setPageState("login");
          }}
        >
          ورود
        </h1>
      </div>
      <div className="w-full h-full sm:rounded-b-3xl">
        {pageState === "login" ? <LoginForm /> : <SignupForm />}
      </div>
    </div>
  );
};

export default SignupAndLogin;
