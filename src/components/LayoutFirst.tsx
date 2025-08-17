import logo from "../assets/public/rahLogo.svg";

interface Props {
  children: React.ReactNode;
}

function LayoutFirst({ children }: Props) {
  return (
    <div className="h-screen w-screen sm:bg-[url(./assets/public/loginbg.jpg)] bg-cover flex justify-center">
      <div className="bg-[#f5f5f5] m-auto h-screen sm:w-[400px] w-screen sm:h-9/12 sm:rounded-3xl shadow-[5px_5px_45px_0px_#00000080] flex flex-col items-center gap-6">
        <img src={logo} alt="logo" className="w-20 h-auto mt-8" />
        <div className="w-full h-full">{children}</div>
      </div>
    </div>
  );
}

export default LayoutFirst;
