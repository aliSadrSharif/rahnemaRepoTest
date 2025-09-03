import { useGetUserPosts } from "@/Pages/Profile/api/useGetUserPosts";
import { ModalPost } from "../Posts/ModalPost";
function UserPosts() {
  const {
    data: userPosts,
    isError: ErrorPosts,
    isSuccess: SuccessPosts,
  } = useGetUserPosts();

  return (
    <div className="w-full flex flex-row flex-wrap h-full rounded-3xl overflow-y-auto">
      {userPosts?.data?.posts.map((post, index) => (
        <ModalPost
          photoLink={post.firstImage}
          key={index}
          postId={post.postId}
        />
      ))}
    </div>
  );
}
export default UserPosts;
