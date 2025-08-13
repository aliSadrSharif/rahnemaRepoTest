import logo from "../assets/public/rahLogo.svg";
import SignupForm from "./SignupForm";

function SignupAndLogin() {
  return (
    <div className="h-screen w-screen sm:bg-[url(./assets/public/loginbg.jpg)] bg-cover flex justify-center">
      <div className="bg-[#f5f5f5] m-auto h-screen sm:w-[400px] w-screen sm:h-9/12 sm:rounded-3xl shadow-[5px_5px_45px_0px_#00000080] flex flex-col items-center gap-6">
        <img src={logo} alt="logo" className="w-20 h-auto mt-8" />
        <div className="flex gap-6 z-10">
          <h1>ثبت نام</h1> | <h1>ورود</h1>
        </div>
        <div className="w-full h-full sm:rounded-b-3xl">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}

export default SignupAndLogin;
