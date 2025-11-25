import { Button, Input } from "@heroui/react";
import React, { useState } from "react";
import {createCommentApi} from "../Services/CommentsServices";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../main";

export default function AddComment({ id }) {
  const [commentContent, setCommentContent] = useState("");
  const { mutate: createComment, isPending } = useMutation({
    mutationKey: ["add-comment"],
    mutationFn: async () => {
      await createCommentApi(commentContent, id);
    },
    onSuccess:() => {
      setCommentContent('')
      queryClient.invalidateQueries(['post-comments',id])
    },
    onError:(err)=>{
      console.log(err);
    }
  });
  // const [isLoading, setIsLoading] = useState(false);
  // async function createComment(e) {
  //   e.preventDefault();
  //   setIsLoading(true);
  //   const response = await createCommentApi(commentContent, id);
  //   if (response.message == 'success') {
  //     setComments(response.comments);
  //   }
  //   setIsLoading(false);
  //   setCommentContent("");
  // }
  return (
    <>
      <div className="flex gap-3">
        <Input
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
          variant="bordered"
          color="primary"
          placeholder="Add Comment..."
        />
        <Button
          isLoading={isPending}
          disabled={isPending}
          color="primary"
          type="submit"
          onPress={createComment}
        >
          {!isPending && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
              />
            </svg>
          )}
        </Button>
      </div>
    </>
  );
}
