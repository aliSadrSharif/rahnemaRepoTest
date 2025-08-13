import logo from "../assets/public/rahLogo.svg";

function SignupAndLogin() {
  return (
    <div className="h-screen w-screen sm:bg-[url(./assets/public/loginbg.jpg)] bg-cover flex justify-center">
      <div className="bg-[#f5f5f5] my-auto m-auto h-screen sm:w-[485px] w-screen sm:h-8/12 sm:rounded-3xl shadow-[5px_5px_45px_0px_#00000080] flex flex-col items-center">
        <img src={logo} alt="logo" className="w-25 h-auto mt-16" />
      </div>
    </div>
  );
}

export default SignupAndLogin;
