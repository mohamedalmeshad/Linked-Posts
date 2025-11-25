import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Modal,
  ModalContent,
  Spinner,
  useDisclosure,
} from "@heroui/react";
import { deletePostApi } from "../../Services/PostsServices";
import UpdatePost from "./updatePost";

export default function PostHeader({
  postId,
  photo,
  name,
  date,
  userId,
  postBody,
  callBack,
  imageUrl,
}) {
  const { userData } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  async function deletePost() {
    setIsLoading(true);
    const response = await deletePostApi(postId);
    if (response.message) {
      await callBack();
    }
    setIsLoading(false);
  }
  return (
    <>
      <div className="w-full h-16 items-center flex justify-between">
        <div className="flex">
          <img
            className=" rounded-full w-10 h-10 mr-3"
            src={photo}
            alt={name}
          />
          <div>
            <h3 className="text-md font-semibold ">{name}</h3>
            <p className="text-xs text-gray-500">
              {date.split(".", 1).join().replace("T", " ")}
            </p>
          </div>
        </div>
        {userData._id === userId && (
          <Dropdown>
            <DropdownTrigger>
              <div className="self-center flex justify-center items-center p-1 rounded-full transition-background duration-200 hover:bg-gray-100 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-8 text-gray-400"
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
              <DropdownItem key="edit" onPress={onOpen}>
                Edit
              </DropdownItem>
              <DropdownItem
                key="delete"
                className="text-danger"
                color="danger"
                onClick={() => deletePost()}
              >
                Delete
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
        {isLoading && (
          <div className="flex items-center justify-center bg-gray-300/40 absolute inset-0">
            <Spinner />
          </div>
        )}
      </div>
      <Modal placement="center" isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent className="flex items-center justify-center">
          {(onClose) => (
            <UpdatePost
              callBack={callBack}
              postBody={postBody}
              imageUrl={imageUrl}
              postId={postId}
              onClose={onClose}
            />
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
