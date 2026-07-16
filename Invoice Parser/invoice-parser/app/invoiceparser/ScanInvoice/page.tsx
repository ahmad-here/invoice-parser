"use client";

import { useState } from "react";
import UploadArea from "@/components/Uploadarea";
import UploadQueue, { UploadFile } from "@/components/UploadQueue";

export default function ScanPage() {
  const [uploads, setUploads] = useState<UploadFile[]>([]);

  const handleFilesSelected = (files: File[]) => {
    const newUploads: UploadFile[] = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
      progress: 0,
      status: "processing",
    }));

    setUploads((prev) => [...prev, ...newUploads]);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] p-8">
      {/* Page Heading */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-[#111111]">
          Scan Invoices
        </h1>

        <p className="mt-3 text-xl text-gray-500">
          Upload invoices using drag & drop, browse files, or capture a photo.
        </p>
      </div>

      {/* Upload Area */}
      <UploadArea onFilesSelected={handleFilesSelected} />

      {/* Upload Queue */}
      <UploadQueue
        uploads={uploads}
        setUploads={setUploads}
      />
    </div>
  );
}