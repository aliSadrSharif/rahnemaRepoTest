import logo from "../assets/Images/rahLogo.svg";

interface Props {
  children: React.ReactNode;
}

function BaseLayout({ children }: Props) {
  return (
    <div className="h-screen w-screen sm:bg-[url(./assets/Images/loginbg.jpg)] bg-cover flex justify-center overflow-y-auto">
      <div className="bg-[#f5f5f5] m-auto h-screen sm:w-[400px] w-screen sm:h-auto sm:rounded-3xl shadow-[5px_5px_45px_0px_#00000080] flex flex-col items-center gap-6">
        <img src={logo} alt="logo" className="w-20 h-auto mt-8" />
        <div className="w-full h-full">{children}</div>
      </div>
    </div>
  );
}

export default BaseLayout;
