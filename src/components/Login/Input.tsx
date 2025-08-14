import React, { useState } from "react";

interface InputProps {
  imageSrc: string;
  placeHolder: string;
  type: InputType;
}

type InputType = "text" | "password";
type narrowedInputType = "email" | "username";

const Input = ({ imageSrc, placeHolder, type } : InputProps) => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");

  const [password, setPassword] = useState("");

  const asignType = (type: InputType, value: string) => {
    if (type === "text") {
      if (value.includes("@")) {
        validateInput("email", value)
          ? setEmail(value)
          : setEmailError("Email Format is not correct");
      } else {
        validateInput("username", value)
          ? setUsername(value)
          : setUsernameError("Username is not valid");
      }
    } else {
      setPassword(value);
    }
  };

  const validateInput = (inputType: narrowedInputType, value: string) => {
    switch (inputType) {
      case "email":
        return value.includes("@") ? true : false;
      case "username":
        return value.length < 5 ? true : false;
      default:
        return false;
    }
  };

  return (
    <div className="flex items-center border bg-[#FFFFFF] border-[#A5A5A5] rounded-2xl justify-start px-4 py-2 h-9">
      <img
        src={imageSrc}
        alt="userName"
        className="w-4 h-4 flex justify-center items-center"
      />

      <input
        type={type}
        className="flex placeholder:font-[Iran-Sans] placeholder:font-normal placeholder:text-[12px] placeholder:space-y-[12px] placeholder:leading-5 ml-2 mr-2 grow"
        placeholder={placeHolder}
        onBlur={(e) => {
          asignType(type, e.target.value);
        }}
      />
    </div>
  );
};

export default Input;
