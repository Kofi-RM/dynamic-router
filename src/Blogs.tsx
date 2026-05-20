/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from "react";
import { posts }from "./lib/posts";
import type { postType } from "./lib/posts";
import { NavBar } from "./NavBar";
import { useNavigate } from "react-router-dom";
export default function Blogs() {
  const [selectedPost, setSelectedPost] = useState<postType| null>(null);
const navigate = useNavigate()
  return (
    <>
    <NavBar/>
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-1/3 bg-white border-r p-4 overflow-y-auto">
        <h1 className="text-xl font-bold mb-4">Blog Posts</h1>
        <ul className="space-y-2">
          {posts.map((post) => (
            <li
              key={post.id}
              onClick={() => navigate(`/blog/${post.slug}`)}
              className="cursor-pointer p-2 rounded hover:bg-gray-100"
            >
              <p className="font-medium">{post.title}</p>
              
            </li>
          ))}
        </ul>
      </div>

      {/* Content */}
      <div className="flex-1 p-8">
        {selectedPost ? (
          <div>
            <h2 className="text-3xl font-bold mb-4">
              {selectedPost.title}
            </h2>
            <p className="whitespace-pre-line text-gray-700 leading-relaxed">
              {selectedPost.content}
            </p>
          </div>
        ) : (
          <div className="text-gray-500">
            Select a post to read
          </div>
        )}
      </div>
    </div>
    </>
  );
}
