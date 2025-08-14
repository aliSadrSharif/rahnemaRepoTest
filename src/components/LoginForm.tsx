import Input from "../components/Login/Input";
import gmailVector from "../assets/public/gmail.svg";
import passwordIcon from "../assets/public/passwordIcon.svg";
import RememberMe from "../components/Login/RememberMe";
import LoginButton from "../components/Login/LoginButton";
import ForgetAndRegister from "../components/Login/ForgetAndRegister";
function LoginForm() {
  return (
    <>
      <div className="flex flex-col my-16 w-80 h-full  ">
        <div className="flex flex-col w-80 h-full  ">
          <form className="flex flex-col gap-6 ">
            <p className="text-sm/6 font-normal font-[Iran-SanS] flex items-center ">
              به کالج گرام خوش آمدید. برای ورود کافیه نام کاربری/ایمیل و رمز
              عبور خودتون رو وارد کنید:
            </p>
            <Input
              type="text"
              imageSrc={gmailVector}
              placeHolder="نام کاربری یا ایمیل"
            />
            <Input
              type="password"
              imageSrc={passwordIcon}
              placeHolder="رمز عبور"
            />
            {/* problem with aligning password Icon and placeholder */}
            <RememberMe />
            {/* problem with removing default style of checkbox */}
            <LoginButton />
            <ForgetAndRegister />
          </form>
        </div>
      </div>
    </>
  );
}

export default LoginForm;
