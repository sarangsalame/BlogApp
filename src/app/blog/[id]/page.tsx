"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import BlogDetail from "@/components/BlogDetail";
import Navbar from "@/components/Navbar";

interface Post {
  id: number;
  title: string;
  content: string;
  image: string;
  description: string;
}

export default function BlogDetailPage() {
  const params = useParams();
  const id = Number(params?.id);

  const { data, isLoading, error } = useQuery<Post>({
    queryKey: ["post", id],
    queryFn: async () => {
      const res = await fetch(`/api/posts/${id}`);
      if (!res.ok) throw new Error("Failed to fetch post");
      return res.json();
    },
  });
  console.log(data);

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10">Error loading post</p>;

  return (
    <>
      <Navbar />
      <div className="w-full h-full mx-auto px-4 mt-6">
        {data && <BlogDetail id={data.id} title={data.title} content={data.content} img={data.image} description={data.description} />}
      </div>
    </>
  );
}
