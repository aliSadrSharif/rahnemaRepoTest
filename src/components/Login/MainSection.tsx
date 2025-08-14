import React from "react";
import Input from "./Input";
import gmailIcon from "../../assets/public/gmailIcon.svg";
import gmailVector from "../../assets/public/gmailsvg.svg";
import passwordIcon from "../../assets/public/passwordIcon.svg";
import RememberMe from "./RememberMe";
import LoginButton from "./LoginButton";
import ForgetAndRegister from "./ForgetAndRegister";
function MainSection() {
  return (
    <form className="flex flex-col gap-6 ">
      <p className="text-sm/6 font-normal font-[Iran-SanS] flex items-center ">
        به کالج گرام خوش آمدید. برای ورود کافیه نام کاربری/ایمیل و رمز عبور
        خودتون رو وارد کنید:
      </p>
      <Input
        type="text"
        imageSrc={gmailVector}
        placeHolder="نام کاربری یا ایمیل"
      />
      <Input type="password" imageSrc={passwordIcon} placeHolder="رمز عبور" />{" "}
      {/* problem with aligning password Icon and placeholder */}
      <RememberMe /> {/* problem with removing default style of checkbox */}

      <LoginButton />

      <ForgetAndRegister />
    </form>
  );
}

export default MainSection;
