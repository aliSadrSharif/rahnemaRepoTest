import React, { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

const SignupAndLoginBase = () => {
  const [pageState, setPageState] = useState<"login" | "singup">("login");
  return (
    <div>
      <div className="flex gap-6 z-10 justify-center">
        <h1
          onClick={() => {
            setPageState("singup");
          }}
        >
          ثبت نام
        </h1>
        |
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

export default SignupAndLoginBase;
