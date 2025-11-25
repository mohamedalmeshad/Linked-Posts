import { Button } from "@heroui/react";
import Post from "../Components/post";
// import { useEffect, useState } from "react";
import { getAllPostsFromApi } from "../Services/PostsServices";
import Loading from "../Components/Loading";
import CreatePost from "../Components/CreatePost";
import { useQuery } from "@tanstack/react-query";

export default function FeedPage() {
  // const [posts, setPosts] = useState([]);
  const {data:feedPosts,isLoading,refetch:getPosts}=useQuery({
    queryKey:['feed-posts'],
    queryFn: getAllPostsFromApi,
    select: (data)=> data.data.posts,
  })

  // async function getAllPosts() {
  //   const response = await getAllPostsFromApi();
  //   setPosts(response.posts);
  // }
  // useEffect(() => {
  //   getAllPosts();
  // }, []);
  return (
    <>
      <div className="w-full md:w-4/6 mx-auto">
        <div className="bg-white w-full relative rounded-md shadow-md h-auto py-3 px-3 my-5 border border-gray-300">
          <CreatePost callBack={getPosts}/>
        </div>
      </div>

      {isLoading
        ? [...Array(2)].map((_, i) => <Loading key={i} />)
        : feedPosts.map((post) => (
            <Post post={post} key={post.id} commentLimit={1} callBack={getPosts} />
          ))}
    </>
  );
}
