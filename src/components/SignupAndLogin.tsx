import logo from "../assets/public/rahLogo.svg";

function SignupAndLogin() {
  return (
    <div className="h-screen w-screen sm:bg-[url(./assets/public/loginbg.jpg)] bg-cover flex justify-center">
      <div className="bg-[#f5f5f5] my-auto m-auto h-screen sm:w-[430px] w-screen sm:h-8/12 sm:rounded-3xl shadow-[5px_5px_45px_0px_#00000080] flex flex-col items-center gap-6">
        <img src={logo} alt="logo" className="w-22   h-auto mt-15" />
        <div className="flex gap-6">
          <h1>ثبت نام</h1> | <h1>ورود</h1>
        </div>
        <div className="bg-red-500 w-full h-full sm:rounded-b-3xl"></div>
      </div>
    </div>
  );
}

export default SignupAndLogin;
