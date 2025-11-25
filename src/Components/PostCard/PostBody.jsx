import React from "react";

export default function PostBody({ body, image }) {
  return (
    <>
      {body && <p className="px-2 w-full wrap-break-word">{body}</p>}
      {image && (
        <img
          src={image}
          className="w-full object-cover h-80 rounded-2xl my-3 border border-gray-200"
        />
      )}
    </>
  );
}
