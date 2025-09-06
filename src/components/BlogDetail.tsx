"use client";

import { Card, CardContent, Typography, Button } from "@mui/material";
import toast from "react-hot-toast";
import Image from "next/image";

export interface BlogDetailProps {
  id: number;
  title: string;
  content: string;
  img: string;
  description?: string;
}

export default function BlogDetail({ title, content, img, description = "" }: BlogDetailProps) {
  const handleLike = () => {
    toast.success(`You liked "${title}"`);
  };

  return (
    <Card className="p-4">
      <CardContent className="flex flex-col gap-4">
        <Image src={img} alt={title} width={100} height={100} className="w-full h-1/2 object-cover" />
        <Typography variant="h5" className="font-bold mb-4 text-gray-800">
          {title}
        </Typography>
        <Typography variant="body1" className="mb-6 text-gray-600">
          {content}
        </Typography>
        <Button variant="contained" style={{ backgroundColor: "black", color: "white", width: "130px" }} onClick={handleLike}>
          ❤️ Like
        </Button>
        <div dangerouslySetInnerHTML={{ __html: description }} />
      </CardContent>
    </Card>
  );
}
