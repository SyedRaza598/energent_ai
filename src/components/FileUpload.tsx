"use client";

import { useState, useRef } from "react";
import { Upload } from "lucide-react";

interface FileUploadProps {
  onDataUpload: (data: any) => void;
}

export default function FileUpload({ onDataUpload }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check if it's an Excel file
    if (!file.name.match(/\.(xlsx|xls)$/i)) {
      setUploadStatus("error");
      return;
    }

    setIsUploading(true);
    setUploadStatus("idle");

    try {
      // Create FormData to send the file
      const formData = new FormData();
      formData.append("file", file);

      // Send to API route
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      console.log(response);
      console.log(response.body);
      if (response.ok) {
        const result = await response.json();
        onDataUpload(result.data); // Pass only the data array, not the full response
        console.log(result.data);
        setUploadStatus("success");
      } else {
        setUploadStatus("error");
      }
    } catch (error) {
      console.error("Upload error:", error);
      setUploadStatus("error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative">
      <button
        onClick={handleButtonClick}
        disabled={isUploading}
        className={`px-3 py-2 text-sm rounded-md transition-colors flex items-center space-x-2 ${
          isUploading
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : uploadStatus === "success"
            ? "bg-green-500 text-white hover:bg-green-600"
            : uploadStatus === "error"
            ? "bg-red-500 text-white hover:bg-red-600"
            : "bg-blue-500 text-white hover:bg-blue-600"
        }`}
      >
        <Upload className="w-4 h-4" />
        <span>
          {isUploading
            ? "Uploading..."
            : uploadStatus === "success"
            ? "Success!"
            : uploadStatus === "error"
            ? "Error"
            : "Upload"}
        </span>
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* Status Messages */}
      {uploadStatus === "success" && (
        <div className="absolute top-full left-0 mt-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded whitespace-nowrap">
          File uploaded successfully!
        </div>
      )}

      {uploadStatus === "error" && (
        <div className="absolute top-full left-0 mt-1 px-2 py-1 bg-red-100 text-red-800 text-xs rounded whitespace-nowrap">
          Upload failed. Please try again.
        </div>
      )}
    </div>
  );
}
