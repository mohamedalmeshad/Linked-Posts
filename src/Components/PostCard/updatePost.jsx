import { Button, Input, Spinner, Textarea } from "@heroui/react";
import React, { useState } from "react";
import { updatePostApi } from "../../Services/PostsServices";

export default function UpdatePost({
  postId,
  postBody,
  imageUrl,
  callBack,
  onClose,
}) {
  const [updatedBody, setUpdatedBody] = useState(postBody);
  const [image, setImage] = useState(null);
  const [updatedImageUrl, setUpdatedImageUrl] = useState(imageUrl);
  const [isLoading, setIsLoading] = useState(false);
  function handleImage(e) {
    setImage(e.target.files[0]);
    setUpdatedImageUrl(URL.createObjectURL(e.target.files[0]));
    e.target.value = "";
  }
  async function updatePost(e) {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData();
    updatedBody && formData.append("body", updatedBody);
    image && formData.append("image", image);
    const response = await updatePostApi(formData, postId);
    if (response.message) {
      callBack();
      onClose();
    }

    setIsLoading(false);
  }
  return (
    <>
      <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3  border border-gray-300 relative">
        <form onSubmit={updatePost}>
          <Textarea
            value={updatedBody}
            onChange={(e) => setUpdatedBody(e.target.value)}
            className="w-full"
          />
          {updatedImageUrl && (
            <div className="relative ">
              <img
                src={updatedImageUrl}
                className="w-full object-cover h-80 rounded-2xl my-3 border border-gray-200"
              />
              <div className="flex justify-center items-center p-1 rounded-full transition-background duration-200 bg-gray-400 hover:bg-gray-100 cursor-pointer absolute top-4 end-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 "
                  onClick={() => setUpdatedImageUrl("")}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </div>
            </div>
          )}

          <div className="w-full border border-gray-300 rounded-2xl my-3 p-3 flex justify-between items-center">
            <p>Add to your post.</p>
            <label>
              <Input
                type="file"
                onChange={handleImage}
                className="hidden"
              ></Input>
              <div className="flex justify-center items-center p-2 rounded-full transition-background duration-200 hover:bg-gray-100 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 text-green-300"
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </label>
          </div>
          <Button className="w-full" color="primary" type="submit">
            Edit
          </Button>
        </form>
        {isLoading && (
          <div className="absolute flex justify-center items-center inset-0 bg-gray-300/50">
            <Spinner />
          </div>
        )}
      </div>
    </>
  );
}
