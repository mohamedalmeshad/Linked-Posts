import PostHeader from "./PostCard/PostHeader";
import PostBody from "./PostCard/PostBody";
import PostStats from "./PostCard/PostStats";
import PostButtons from "./PostCard/PostButtons";
import Comment from "./Comment";
import AddComment from "./AddComment";
import { getPostCommentsApi } from "../Services/PostsServices";
import { useQuery } from "@tanstack/react-query";
export default function Post({ post, commentLimit,callBack }) {
  const {data:comments,refetch:getComments } = useQuery({
    queryKey: ['post-comments',post._id],
    queryFn: () => getPostCommentsApi(post._id),
    initialData: { data: { comments: post.comments } },
    select: (data)=> data.data.comments,
    staleTime: 300000,
  })
  // async function getPostComments(postId) {
  //   const response = await getPostCommentsApi(postId)
  //   setComments(response.comments)
  //   console.log(response.comments);
  // }
  return (
    <>
      <div className="w-full md:w-4/6 mx-auto">
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 border border-gray-300 relative">
          <PostHeader
            postId = {post._id}
            userId={post.user._id}
            photo={post.user.photo}
            postBody={post.body}
            name={post.user.name}
            date={post.createdAt}
            callBack={callBack}
            imageUrl={post.image}
          />
          <PostBody body={post.body} image={post.image} />
          <PostStats NumOfComments={comments.length} id={post._id} />
          <PostButtons />
          <AddComment id={post._id}/>
          {comments.length > 0 &&
            comments
              .slice(0, commentLimit)
              .map((comment) => (
                <Comment
                  key={comment._id}
                  commentId={comment._id}
                  postUserId = {post.user._id}
                  commentUserId = {comment.commentCreator._id}
                  photo={comment.commentCreator.photo}
                  name={comment.commentCreator.name}
                  content={comment.content}
                  date={comment.createdAt}
                  callBack={()=>getComments()}
                />
              ))}
          
        </div>
      </div>
    </>
  );
}
