import { useParams } from "react-router-dom";
import { getSinglePostFromApi } from "../Services/PostsServices";
import Post from "../Components/post";
import Loading from "../Components/Loading";
import { useQuery } from "@tanstack/react-query";

export default function PostDetails() {
  const { id } = useParams();
  const {data:post}=useQuery({
    queryKey: ['single-post',id],
    queryFn: ()=> getSinglePostFromApi(id),
    select:(data)=> data.post
  })
  // const [post, setPost] = useState(null);
  // async function getPost() {
  //   const response = await getSinglePostFromApi(id);
  //   if (response.message) {
  //     setPost(response.post);
  //   }
  // }

  // useEffect(()=>{
  //   getPost();
  // },[])
  return (
    <>
      {post? <Post post={post} commentLimit={post.comments.length} />:<Loading />}
    </>
  );
}
