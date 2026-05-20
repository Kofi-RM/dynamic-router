import { useParams } from "react-router-dom";
import { posts } from "./lib/posts";
import { NavBar } from "./NavBar";

export default function BlogPost() {
  const { slug } = useParams();
console.log(slug)
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
      </div>
    );
  }

  return (
    <>
    <NavBar/>
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-700 whitespace-pre-line">
          {post.content}
        </p>
      </div>
    </div>
    </>
  );
}