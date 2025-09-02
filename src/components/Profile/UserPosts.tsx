import { useGetUserPosts } from "@/Pages/Profile/api/useGetUserPosts";

function UserPosts() {
  const {
    data: userPosts,
    isError: ErrorPosts,
    isSuccess: SuccessPosts,
  } = useGetUserPosts();

  if (SuccessPosts) {
    console.log("Fetching Posts was Successful", userPosts);
  }
  if (ErrorPosts) {
    console.log("Fetching Posts failed");
  }

  return (
    <div className="w-full flex flex-row flex-wrap h-full rounded-3xl overflow-y-auto">
      {userPosts?.data?.posts.map((post, index) => (
        <div
          key={index}
          className="w-38 h-38 min-w-38 min-h-38 md:w-76 md:h-76 basis-1/3"
        >
          <img
            src={post.photoLink}
            className="w-full h-full rounded-3xl px-2 py-2 aspect-square "
          />
        </div>
      ))}
    </div>
  );
}
export default UserPosts;
