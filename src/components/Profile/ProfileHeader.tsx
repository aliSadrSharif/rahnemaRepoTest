import RahLogo from "../../assets/Images/rahLogo.svg";

function ProfileHeader() {
  return (
    <div className="w-full sm:flex sm:flex-row-reverse h-20 py-4 px-8 border-b-2 border-[#A5A5A5] sm:border-0">
      <div className="sm:w-28 sm:flex sm:justify-end">
        <img src={RahLogo} className="w-12 h-12 rounded-3xl" />
      </div>
    </div>
  );
}

export default ProfileHeader;
