import React, { useContext, useState } from "react";
import defaultUserImg from "../assets/defaultImg.jpeg";
import { AuthContext } from "../context/AuthContext";
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Input,
  Spinner,
} from "@heroui/react";
import {
  deleteCommentApi,
  updateCommentApi,
} from "../Services/CommentsServices";

export default function Comment({
  postUserId,
  commentUserId,
  commentId,
  photo,
  name,
  content,
  date,
  callBack,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingForUpdate, setLoadingForUpdate] = useState(false)
  const [updatedContent, setUpdatedContent] = useState(content);
  const [isEditing, setIsEditing] = useState(false);
  const { userData } = useContext(AuthContext);
  
  async function deleteComment(commentId) {
    setIsLoading(true);
    const response = await deleteCommentApi(commentId);
    if (response.message) {
      await callBack();
    }
    setIsLoading(false);
  }
  async function updateComment(e) {
    e.preventDefault()
    setLoadingForUpdate(true);

    const response = await updateCommentApi(commentId, updatedContent);
    
    if (response.message) {
      await callBack();
    }
    
    setLoadingForUpdate(false);
    setIsEditing(false)
    
  }
  return (
    <>
      <div className="flex p-4 ">
        <img
          className=" rounded-full w-10 h-10 mr-3"
          onError={(e) => (e.target.src = defaultUserImg)}
          src={photo}
          alt={name}
        />
        <div>
          <div className="flex gap-2">
            <div className="p-4 bg-gray-200 rounded-2xl">
              <h3 className="text-md font-bold ">{name}</h3>
              <p>{content}</p>
              {isEditing && (
                <form className="flex gap-3 mt-2" onSubmit={updateComment}>
                  <Input
                    value={updatedContent}
                    onChange={(e) => setUpdatedContent(e.target.value)}
                    variant="faded"
                    color="primary"
                  />
                  <Button
                    isLoading={loadingForUpdate}
                    disabled={loadingForUpdate}
                    color="primary"
                    type="submit"
                  >
                    {!loadingForUpdate && "Edit"}
                  </Button>
                </form>
              )}
            </div>

            {userData._id === commentUserId &&
              userData._id === postUserId &&
              (!isLoading? loadingForUpdate? null : (
                <>
                  <Dropdown>
                    <DropdownTrigger>
                      <div className="self-center flex justify-center items-center p-1 rounded-full transition-background duration-200 hover:bg-gray-100 cursor-pointer">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="size-6 text-gray-400"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                          />
                        </svg>
                      </div>
                    </DropdownTrigger>
                    <DropdownMenu aria-label="Static Actions">
                      <DropdownItem
                        key="edit"
                        onClick={() => setIsEditing(true)}
                      >
                        Edit
                      </DropdownItem>
                      <DropdownItem
                        key="delete"
                        className="text-danger"
                        color="danger"
                        onClick={() => deleteComment(commentId)}
                      >
                        Delete
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </>
              ) : (
                <Spinner size="sm" />
              ))}
          </div>
          <p className="text-xs px-4 text-gray-500">
            {date.split(".", 1).join().replace("T", " ")}
          </p>
        </div>
      </div>
    </>
  );
}
