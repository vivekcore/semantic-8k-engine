"use client";
import { FileUpload } from "@/components/ui/file-upload";
import UploadedFiles from "@/components/uploaded-files";
import { useEffect, useState } from "react";

export default function Home() {
  const [load,setload] = useState<boolean>(true);
  const [files, setFiles] = useState<File[]>([]);


useEffect(() => {
             const loadImages = async () => {
        const res = await fetch("http://localhost:5000/api/images");
            const images = await res.json()
        if (res.ok) setFiles(images);
    };
    loadImages()
},[load])

  const handleFiles = async (files: File[]) => {
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach((file) => formData.append("image", file));

    const res = await fetch("http://localhost:5000/api/v1/upload/img", {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      console.error("Upload failed:", res.status)
      setload(!load)
    };
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <div>
      <h1 className="text-3xl">Upload Image that you want to upscale</h1>
      <div className="dark:bg-black">
        <FileUpload onChange={handleFiles}/>
        <UploadedFiles files={files}  />
      </div>
     </div>
    </div>
  );
}
