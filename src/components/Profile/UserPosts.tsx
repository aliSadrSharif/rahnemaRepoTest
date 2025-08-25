import ProgressBar from "./progressBar";
function UserPosts() {
  return (
    <div className="w-full h-full border border-[#A5A5A5] rounded-3xl flex justify-center items-center ">
      {/* <span>هنوز هیچ پستی توی صفحه ات نذاشتی! بجنب تا دیر نشده</span> */}
      <ProgressBar />
    </div>
  );
}

export default UserPosts;
