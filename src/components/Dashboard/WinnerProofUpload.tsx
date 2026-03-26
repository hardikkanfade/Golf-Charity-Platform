"use client";

import { useState } from "react";
import { Upload, X, CheckSquare, AlertCircle } from "lucide-react";

export default function WinnerProofUpload({ winnerId }: { winnerId: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="glass p-8 text-center bg-green-500 bg-opacity-10 border-green-500 border-opacity-20">
        <div className="flex justify-center mb-4">
          <CheckSquare size={48} className="text-green-500" />
        </div>
        <h3 className="text-xl font-bold mb-2">Proof Submitted!</h3>
        <p className="opacity-60 text-sm">
          Our team is reviewing your golf platform screenshot. You'll be notified once verified and paid.
        </p>
      </div>
    );
  }

  return (
    <div className="glass p-8">
      <h3 className="text-xl font-bold mb-2">Claim Your Prize</h3>
      <p className="opacity-60 text-sm mb-6">
        To verify your win, please upload a screenshot of your scores from the official golf platform for verification ID: <strong>{winnerId}</strong>.
      </p>

      {!preview ? (
        <div className="upload-zone py-12 border-2 border-dashed border-white border-opacity-10 rounded-2xl text-center cursor-pointer hover:bg-white hover:bg-opacity-5 transition-all">
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange}
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="flex justify-center mb-4">
              <Upload size={32} className="opacity-40" />
            </div>
            <p className="font-bold">Click to upload screenshot</p>
            <p className="text-xs opacity-40 mt-1">PNG, JPG up to 5MB</p>
          </label>
        </div>
      ) : (
        <div className="preview-zone">
          <div className="relative mb-6">
            <img src={preview} alt="Proof preview" className="w-full h-48 object-cover rounded-xl border border-white border-opacity-10" />
            <button 
              onClick={() => {setFile(null); setPreview(null);}}
              className="absolute top-2 right-2 p-1 bg-black rounded-full hover:bg-red-500 transition-all"
            >
              <X size={16} />
            </button>
          </div>
          <button 
            onClick={handleSubmit} 
            disabled={isUploading}
            className="btn-accent w-full py-3 font-bold flex items-center justify-center gap-2"
          >
            {isUploading ? "Uploading..." : "Submit Proof for Verification"}
          </button>
        </div>
      )}

      <div className="mt-6 p-4 bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-20 rounded-xl flex gap-3">
        <AlertCircle size={20} className="text-yellow-500 shrink-0" />
        <p className="text-xs opacity-80">
          Make sure your name and scores are clearly visible in the screenshot. Manipulated images will result in account suspension.
        </p>
      </div>
    </div>
  );
}
