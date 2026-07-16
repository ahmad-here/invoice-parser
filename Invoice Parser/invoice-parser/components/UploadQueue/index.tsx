"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { Dispatch, SetStateAction, useEffect } from "react";

export interface UploadFile {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: "processing" | "completed";
}

interface UploadQueueProps {
  uploads: UploadFile[];
  setUploads: Dispatch<SetStateAction<UploadFile[]>>;
}

export default function UploadQueue({
  uploads,
  setUploads,
}: UploadQueueProps) {
  // Fake upload progress
  useEffect(() => {
    const interval = setInterval(() => {
      setUploads((prev) =>
        prev.map((item) => {
          if (item.status === "completed") return item;

          const progress = Math.min(item.progress + 5, 100);

          return {
            ...item,
            progress,
            status: progress === 100 ? "completed" : "processing",
          };
        })
      );
    }, 250);

    return () => clearInterval(interval);
  }, [setUploads]);

  const removeFile = (id: string) => {
    setUploads((prev) => {
      const file = prev.find((item) => item.id === id);

      if (file) URL.revokeObjectURL(file.preview);

      return prev.filter((item) => item.id !== id);
    });
  };

  if (uploads.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-6">
        Uploaded Invoices
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {uploads.map((item) => (
          <div
            key={item.id}
            className="relative overflow-hidden rounded-3xl border bg-white shadow-sm"
          >
            {/* Remove Button */}

            <button
              onClick={() => removeFile(item.id)}
              className="absolute top-4 right-4 z-30 h-9 w-9 rounded-full bg-white shadow flex items-center justify-center hover:bg-red-500 hover:text-white transition"
            >
              <X size={18} />
            </button>

            {/* Preview */}

            <div className="relative h-72">
              <Image
                src={item.preview}
                alt=""
                fill
                className="object-cover"
              />

              {item.status === "processing" && (
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center">
                  <CircularProgress progress={item.progress} />

                  <p className="text-white mt-5 text-lg font-medium">
                    Processing...
                  </p>
                </div>
              )}
            </div>

            <div className="p-5">
              <h3 className="font-semibold truncate">
                {item.file.name}
              </h3>

              <p className="text-gray-500 mt-2">
                {(item.file.size / 1024 / 1024).toFixed(2)} MB
              </p>

              {item.status === "completed" && (
                <span className="inline-block mt-4 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                  Completed
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CircularProgress({
  progress,
}: {
  progress: number;
}) {
  const radius = 34;

  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (progress / 100) * circumference;

  return (
    <div className="relative h-24 w-24">
      <svg
        width="96"
        height="96"
        className="-rotate-90"
      >
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke="#ffffff40"
          strokeWidth="8"
          fill="transparent"
        />

        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke="white"
          strokeWidth="8"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset .2s linear",
          }}
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
        {progress}%
      </div>
    </div>
  );
}