"use client";

import { Camera, Upload } from "lucide-react";
import { useRef, useState } from "react";

interface UploadAreaProps {
  onFilesSelected: (files: File[]) => void;
}

export default function UploadArea({
  onFilesSelected,
}: UploadAreaProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [dragging, setDragging] = useState(false);

  const [cameraOpen, setCameraOpen] = useState(false);

  const [stream, setStream] = useState<MediaStream | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    onFilesSelected(Array.from(files));
  };

  const openCamera = async () => {
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      setStream(media);

      setCameraOpen(true);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = media;
        }
      }, 100);
    } catch {
      alert("Unable to access camera.");
    }
  };

  const closeCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());

    setCameraOpen(false);

    setStream(null);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;

    const video = videoRef.current;

    canvas.width = video.videoWidth;

    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    ctx.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      if (!blob) return;

      const file = new File([blob], `camera-${Date.now()}.png`, {
        type: "image/png",
      });

      onFilesSelected([file]);

      closeCamera();
    });
  };

  return (
    <>
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Upload */}

        <div
          className={`lg:col-span-3 rounded-3xl border-2 border-dashed transition-all
          ${
            dragging
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 bg-white"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();

            setDragging(false);

            handleFiles(e.dataTransfer.files);
          }}
        >
          <div className="flex h-[320px] flex-col items-center justify-center text-center px-8">
            <Upload size={70} className="text-gray-500 mb-5" />

            <h2 className="text-5xl font-bold mb-6">
              Scan Invoices
            </h2>

            <p className="text-2xl text-gray-500">
              Drag & Drop invoices here or
            </p>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-6 rounded-xl bg-black px-8 py-3 text-white hover:bg-gray-800"
            >
              Browse Files
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              multiple
              hidden
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>
        </div>

        {/* Camera */}

        <button
          onClick={openCamera}
          className="rounded-3xl bg-white shadow-md hover:shadow-lg transition flex flex-col justify-center items-center gap-5"
        >
          <Camera size={55} />

          <p className="text-2xl font-medium text-center leading-relaxed">
            Take Picture
            <br />
            And Upload
          </p>
        </button>
      </div>

      {/* Camera Modal */}

      {cameraOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-6 w-[700px] max-w-full">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="rounded-2xl w-full"
            />

            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={closeCamera}
                className="px-6 py-3 rounded-xl bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={capturePhoto}
                className="px-6 py-3 rounded-xl bg-black text-white"
              >
                Capture
              </button>
            </div>
          </div>

          <canvas ref={canvasRef} hidden />
        </div>
      )}
    </>
  );
}