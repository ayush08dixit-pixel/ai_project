import React, { useRef, useState, ChangeEvent, DragEvent } from 'react';
import { UploadIcon } from './Icons';

interface ImageUploaderProps {
  onImageChange: (file: File | null) => void;
  imageUrl: string | null;
}

// FIX: Removed React.FC type to avoid errors from incomplete type definitions.
const ImageUploader = ({ onImageChange, imageUrl }: ImageUploaderProps) => {
  // FIX: Used type assertion on initial value for useRef hook.
  const fileInputRef = useRef(null as HTMLInputElement | null);
  const [isDragging, setIsDragging] = useState(false);

  // FIX: Replaced `any` with specific React event types.
  // FIX: Use named import `ChangeEvent` instead of `React.ChangeEvent` to resolve module export error.
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    onImageChange(file);
  };
  
  const handleDivClick = () => {
    fileInputRef.current?.click();
  };

  // FIX: Replaced `any` with specific React event types.
  // FIX: Use named import `DragEvent` instead of `React.DragEvent` to resolve module export error.
  const handleDragEvents = (e: DragEvent<HTMLDivElement>, dragging: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(dragging);
  };

  // FIX: Replaced `any` with specific React event types.
  // FIX: Use named import `DragEvent` instead of `React.DragEvent` to resolve module export error.
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    handleDragEvents(e, false);
    const file = e.dataTransfer.files?.[0] || null;
    if (file && file.type.startsWith('image/')) {
        onImageChange(file);
    }
  };

  return (
    <div 
      onClick={handleDivClick}
      onDragEnter={(e) => handleDragEvents(e, true)}
      onDragLeave={(e) => handleDragEvents(e, false)}
      onDragOver={(e) => handleDragEvents(e, true)}
      onDrop={handleDrop}
      className={`relative group w-full aspect-video border-2 border-dashed rounded-lg cursor-pointer transition-all duration-300 flex items-center justify-center
      ${isDragging ? 'border-indigo-500 bg-indigo-500/10' : 'border-gray-600 hover:border-indigo-500 hover:bg-gray-700/50'}
      ${imageUrl ? 'border-solid p-0' : 'p-4'}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg"
        onChange={handleFileChange}
        className="hidden"
      />
      {imageUrl ? (
        <>
          <img src={imageUrl} alt="Uploaded preview" className="object-contain w-full h-full rounded-lg" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-lg">
            <span className="text-white font-semibold text-center p-4">Click or drop to replace image</span>
          </div>
        </>
      ) : (
        <div className="text-center text-gray-400">
          <UploadIcon className="w-12 h-12 mx-auto mb-2" />
          <p className="font-semibold">Click to upload or drag & drop</p>
          <p className="text-sm">PNG or JPG</p>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;