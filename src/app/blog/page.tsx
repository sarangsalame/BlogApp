"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import BlogCard from "@/components/BlogCard";
import Navbar from "@/components/Navbar";
import { useEffect, useState, useRef, useMemo } from "react";
import SearchBox from "@/components/SearchBox";

export default function BlogListPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axios.get("/api/posts");
      return Array.isArray(res.data) ? { posts: res.data } : res.data;
    },
  });

  const posts = data?.posts ?? [];

  const filteredPosts = useMemo(() => {
    if (!search) return posts;
    return posts.filter((post: { title: string }) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);


  const paginatedPosts = filteredPosts.slice(0, page * itemsPerPage);
  const hasNextPage = page * itemsPerPage < filteredPosts.length;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.5 }
    );

    const currentLoader = loaderRef.current;

    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) observer.unobserve(currentLoader);
    };
  }, [hasNextPage]);

  if (isLoading) return <p className="p-6">Loading...</p>;

  return (
    <div>
      <Navbar />
      <SearchBox query={search} setQuery={setSearch} handleSearch={() => setPage(1)} />
      <h1 className="text-xl font-bold mb-4 text-center mt-4">Blog Posts</h1>

      {paginatedPosts.length > 0 ? (
        <ul className="space-y-4 sm:space-y-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
          {paginatedPosts.map((post: { id: string | number; title: string; content: string; image: string }) => (
            <BlogCard
              key={post.id}
              id={post.id}
              title={post.title}
              content={post.content}
              image={post.image}
            />
          ))}
        </ul>
      ) : (
        <p className="text-center mt-10">No posts found</p>
      )}


      {hasNextPage && (
        <div ref={loaderRef} className="h-10 flex justify-center items-center mt-6">
          <p className="text-gray-500">Loading more...</p>
        </div>
      )}
    </div>
  );
}





// "use client";

// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import BlogCard from "@/components/BlogCard";
// import Navbar from "@/components/Navbar";  
// import { useEffect, useState } from "react";
// import SearchBox from "@/components/SearchBox";

// export default function BlogListPage() {
//   const [filteredPosts, setFilteredPosts] = useState<any[]>([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1); // ✅ current page
//   const itemsPerPage = 10; // ✅ 10 per page

//   const { data, isLoading } = useQuery({
//     queryKey: ["posts"],
//     queryFn: async () => {
//       const res = await axios.get("/api/posts");
//       return res.data;
//     },
//   });

//   const posts = Array.isArray(data) ? data : data?.posts ?? [];

//     useEffect(() => {
//     setFilteredPosts(posts);
//     setPage(1);
//   }, [posts]);

//   useEffect(() => {
//     if (search === "") {
//       setFilteredPosts(posts);
//       setPage(1);
//     }
//   }, [search]);

//   const handleSearch = () => {
//     if (search === "") {
//       setFilteredPosts(posts);
//     } else {
//       setFilteredPosts(
//         posts.filter((post: any) =>
//           post.title.toLowerCase().includes(search.toLowerCase())
//         )
//       );
//     }
//     setPage(1);
//   };

//   if (isLoading) return <p className="p-6">Loading...</p>;

//   const startIndex = (page - 1) * itemsPerPage;
//   const paginatedPosts = filteredPosts.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   const hasNextPage = startIndex + itemsPerPage < filteredPosts.length;
//   const hasPrevPage = page > 1;

//   return (
//     <div>
//       <Navbar />
//       <SearchBox query={search} setQuery={setSearch} handleSearch={handleSearch} />
//       <h1 className="text-xl font-bold mb-4 text-center mt-4">Blog Posts</h1>

//       {paginatedPosts.length > 0 ? (
//         <ul className="space-y-4 sm:space-y-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
//           {paginatedPosts.map((post: any) => (
//             <BlogCard
//               key={post.id}
//               id={post.id}
//               title={post.title}
//               content={post.content}
//               image={post.image}
//             />
//           ))}
//         </ul>
//       ) : (
//         <p className="text-center mt-10">No posts found</p>
//       )}

//       <div className="flex justify-center items-center gap-4 mt-6">
//         {hasPrevPage && (
//           <button
//             onClick={() => setPage((p) => p - 1)}
//             className="px-4 py-2 bg-gray-900 rounded hover:bg-gray-600 text-white"
//           >
//             Prev
//           </button>
//         )}
//         <span className="font-medium">Page {page}</span>
//         {hasNextPage && (
//           <button
//             onClick={() => setPage((p) => p + 1)}
//             className="px-4 py-2 bg-gray-900 rounded hover:bg-gray-600 text-white"
//           >
//             Next
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

