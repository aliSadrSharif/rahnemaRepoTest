import { useGetUserPosts } from "../../Pages/Profile/api/useGetUserPosts";
import { ModalPost } from "../Posts/ModalPost";
function UserPosts() {
  const { data: userPosts } = useGetUserPosts();
  return (
    <div className="w-full flex flex-row flex-wrap h-full rounded-3xl overflow-y-auto ">
      {userPosts?.data?.posts.map((post, index) => (
        <div className="relative" key={index}>
          <ModalPost photoLink={post.firstImage} postId={post.id} />
        </div>
      ))}
    </div>
  );
}
export default UserPosts;
