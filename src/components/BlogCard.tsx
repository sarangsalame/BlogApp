import Link from "next/link";
import Image from "next/image";
import { Button } from "@mui/material";

interface BlogCardProps {
  id: string | number;
  title: string;
  content: string;
  image: string;
}

export default function BlogCard({ id, title, content, image }: BlogCardProps) {
  return (
    <li className="border p-4 rounded shadow flex flex-col justify-between">
      <Image src={image} alt="Blog" width={100} height={100} className="w-full h-1/2 object-cover" />
      <h2 className="text-xl font-semibold my-2 sm:my-0">{title}</h2>
      <p className="text-md text-gray-600 mb-2">{content}</p>
      <Button variant="contained" style={{backgroundColor: "black", color: "white", width: "130px"}}>
        <Link
          href={`/blog/${id}`}
          className="text-blue-600 text-white text-sm"
        >
          Read More 
        </Link>
      </Button>
    </li>
  );
}
