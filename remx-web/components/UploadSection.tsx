"use client";

import { useState, useRef } from "react";
import { Upload, Loader2, CheckCircle, AlertCircle, Download } from "lucide-react";

export default function UploadSection() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "processing" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [outputUrl, setOutputUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processFile(e.dataTransfer.files[0]);
    }
  };

  const processFile = async (selectedFile: File) => {
    setFile(selectedFile);
    setStatus("uploading");
    
    const formData = new FormData();
    formData.append("video", selectedFile);

    try {
      setStatus("processing");
      const res = await fetch("http://127.0.0.1:5000/api/process-video", {
        method: "POST",
        body: formData,
      });

      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error(`Server Error: Failed to hit python backend. Make sure it's running on port 5000.`);
      }

      if (!res.ok) {
        throw new Error(data.message || "Failed to process video");
      }

      setStatus("success");
      setOutputUrl(`http://127.0.0.1:5000${data.output_url}`);
      setMessage(data.message);
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message);
    }
  };

  return (
    <div className="max-w-2xl w-full p-8 rounded-2xl bg-black/50 border border-white/5 backdrop-blur-md text-center">
      <div className="w-20 h-20 mx-auto rounded-full bg-purple-glow/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
        {status === "idle" && <Upload className="w-10 h-10 text-purple-glow" />}
        {(status === "uploading" || status === "processing") && <Loader2 className="w-10 h-10 text-purple-glow animate-spin" />}
        {status === "success" && <CheckCircle className="w-10 h-10 text-green-400" />}
        {status === "error" && <AlertCircle className="w-10 h-10 text-red-500" />}
      </div>
      <h2 className="text-3xl font-bold mb-4 tracking-tight text-white/90">
        {status === "idle" && "Ready to Extract?"}
        {status === "uploading" && "Uploading..."}
        {status === "processing" && "Processing Video..."}
        {status === "success" && "Extraction Complete!"}
        {status === "error" && "Something went wrong"}
      </h2>
      <p className="text-white/60 mb-8 max-w-md mx-auto">
        {status === "idle" && "Upload your video and let RemX instantly remove and reconstruct the background with high-fidelity precision."}
        {status === "processing" && "This may take a few minutes depending on the video length."}
        {status === "success" && "Your background-free video is ready to download."}
        {status === "error" && message}
      </p>

      {status === "idle" || status === "error" ? (
        <div 
          className="border-2 border-dashed border-white/20 rounded-xl p-12 hover:border-[#8b5cf6]/50 transition-colors cursor-pointer group relative"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleFileChange}
            accept="video/mp4,video/avi,video/quicktime,video/x-matroska" 
          />
          <p className="text-white/60 group-hover:text-white/80 transition-colors">Drag and drop your video file here</p>
          <p className="text-white/40 mt-2 text-sm">mp4, avi, mov, mkv up to 1GB</p>
          <button className="mt-6 px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-[#8b5cf6] hover:text-white transition-all">
            Browse Files
          </button>
        </div>
      ) : status === "success" ? (
        <div className="flex justify-center gap-4">
          <a 
            href={outputUrl} 
            download
            className="flex items-center gap-2 px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-[#8b5cf6] hover:text-white transition-all"
          >
            <Download className="w-5 h-5" /> Download Result
          </a>
          <button 
            onClick={() => {
              setStatus("idle");
              setFile(null);
            }}
            className="px-8 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all border border-white/10"
          >
            Process Another
          </button>
        </div>
      ) : null}
    </div>
  );
}
