import React, { useContext, useEffect, useState } from "react";
import Post from "../Components/post";
import { getUserPostsFromApi } from "../Services/PostsServices";
import { AuthContext } from "../context/AuthContext";
import Loading from "../Components/Loading";
import CreatePost from "../Components/CreatePost";
import staticImage from "../assets/defaultImg.jpeg";
import {
  Input,
  Spinner,
  Modal,
  ModalContent,
  useDisclosure,
} from "@heroui/react";
import { updateProfilePhotoApi } from "../Services/AuthServices";

export default function Profile() {
  const { userData } = useContext(AuthContext);
  const [isUpdatingPhoto, setIsUpdatingPhoto] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userPhotoUrl, setUserPhotoUrl] = useState(null);
  const [userName, setUserName] = useState("");
  const [userPosts, setUserPosts] = useState([]);

  const [previewUrl, setPreviewUrl] = useState(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  async function handleImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    await UpdateProfilePhoto(file);
    await getUserPosts();
  }

  async function UpdateProfilePhoto(file) {
    if (!file) return;
    setIsUpdatingPhoto(true);
    const formData = new FormData();
    formData.append("photo", file);

    const response = await updateProfilePhotoApi(formData);

    if (response?.message) {
      setUserPhotoUrl(URL.createObjectURL(file));
    }
    setIsUpdatingPhoto(false);
  }

  async function getUserPosts() {
    if (!userData?._id) return;
    setIsLoading(true);
    const response = await getUserPostsFromApi(userData._id);
    setUserPosts(response.posts ?? []);
    setIsLoading(false);
  }

  useEffect(() => {
    if (!userData) return;
    setUserPhotoUrl(userData.photo ?? null);
    setUserName(userData.name ?? "");
    getUserPosts();
  }, [userData]);

  return (
    <>
      <div className="w-full md:w-4/6 mx-auto">
        <div className="bg-white w-full relative rounded-b-md shadow-md h-auto py-3 px-3 border border-t-0 border-gray-300 flex gap-3 items-center">
          <div className="w-30 h-30 rounded-full border border-gray-300 shadow relative">
            <img
              src={userPhotoUrl != null ? userPhotoUrl : staticImage}
              className="w-full h-full rounded-full object-cover cursor-pointer"
              alt=""
              onClick={() => {
                setPreviewUrl(userPhotoUrl ?? staticImage);
                onOpen();
              }}
            />

            {isUpdatingPhoto && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-300/60 rounded-full z-10">
                <Spinner />
              </div>
            )}

            <label className="absolute bottom-1 end-1 z-20">
              <Input type="file" onChange={handleImage} className="hidden" />
              <div className="flex justify-center items-center p-1 rounded-full transition-background duration-200 bg-gray-100 hover:bg-gray-200 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 text-gray-600"
                >
                  <path d="M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z" />
                  <path
                    fillRule="evenodd"
                    d="M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 0 0 1.11-.71l.822-1.315a2.942 2.942 0 0 1 2.332-1.39ZM6.75 12.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Zm12-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </label>
          </div>

          <h2 className="font-extrabold text-4xl capitalize">{userName}</h2>
        </div>

        <div className="bg-white w-full relative rounded-md shadow-md h-auto py-3 px-3 my-5 border border-gray-300">
          <CreatePost callBack={getUserPosts} />
        </div>
      </div>

      {isLoading ? (
        [...Array(2)].map((_, i) => <Loading key={i} />)
      ) : userPosts.length == 0 ? (
        <p className="text-center">There are no posts yet.</p>
      ) : (
        userPosts.map((post) => (
          <Post
            post={post}
            key={post.id}
            commentLimit={1}
            callBack={getUserPosts}
          />
        ))
      )}

      <Modal
        placement="center"
        isOpen={isOpen}
        onOpenChange={(v) => {
          onOpenChange(v);
          if (!v) setPreviewUrl(null);
        }}
      >
        <ModalContent>
          <div className="flex items-center justify-center">
            <img
              src={previewUrl}
              alt="preview"
              className="max-w-full max-h-[80vh] rounded-xl"
            />
          </div>
        </ModalContent>
      </Modal>
    </>
  );
}
