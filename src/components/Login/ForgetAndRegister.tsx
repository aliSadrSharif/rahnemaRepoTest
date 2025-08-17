import arrowBack from "../../assets/Images/arrow.svg";
function ForgetAndRegister() {
  return (
    <div className="flex flex-col gap-4 -mb-3 ">
      <div className="flex items-center">
        <img src={arrowBack} className="w-2 h-2 my-[6px] ml-[6px]" />
        <a className="text-[#EA5A69] text-sm/5 font-normal font-[Iran-SanS] ">
          فراموشی رمز عبور
        </a>
      </div>
      <div className="flex items-center">
        <img src={arrowBack} className="w-2 h-2 my-[6px] ml-[6px]" />
        <a className="text-[#EA5A69] text-sm/5 font-normal font-[Iran-SanS] ">
          ثبت نام در کالج گرام
        </a>
      </div>
    </div>
  );
}

export default ForgetAndRegister;
