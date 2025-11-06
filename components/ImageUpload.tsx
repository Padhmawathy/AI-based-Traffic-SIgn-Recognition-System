
import React, { useState, useCallback, DragEvent } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  imageUrl: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect, imageUrl }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelect(e.target.files[0]);
    }
  };

  // FIX: Changed DragEvent<HTMLDivElement> to DragEvent<HTMLLabelElement> to match the element it's attached to.
  const handleDragOver = useCallback((e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  // FIX: Changed DragEvent<HTMLDivElement> to DragEvent<HTMLLabelElement> to match the element it's attached to.
  const handleDragLeave = useCallback((e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  
  // FIX: Changed DragEvent<HTMLDivElement> to DragEvent<HTMLLabelElement> to match the element it's attached to.
  const handleDrop = useCallback((e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelect(e.dataTransfer.files[0]);
    }
  }, [onImageSelect]);


  return (
    <div className="flex-grow flex flex-col">
      <label
        htmlFor="image-upload"
        className={`relative flex-grow flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300 ${
          isDragging ? 'border-teal-400 bg-slate-700/50' : 'border-slate-600 hover:border-teal-500 hover:bg-slate-800'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {imageUrl ? (
          <img src={imageUrl} alt="Preview" className="w-full h-full object-contain rounded-lg p-2" />
        ) : (
          <div className="text-center p-8">
            <UploadIcon className="mx-auto h-12 w-12 text-slate-500" />
            <p className="mt-4 text-sm font-semibold text-slate-300">
              <span className="text-teal-400">Click to upload</span> or drag and drop
            </p>
            <p className="mt-1 text-xs text-slate-400">PNG, JPG, WEBP, etc.</p>
          </div>
        )}
      </label>
      <input
        id="image-upload"
        name="image-upload"
        type="file"
        className="sr-only"
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
};
