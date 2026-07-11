import React, { useCallback, useState } from 'react';
import { UploadCloud, X, Image as ImageIcon } from 'lucide-react';

export function ImageUploadInput({ option, value, onChange, error }) {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file) => {
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);

    onChange(option.id, file);
  }, [option.id, onChange]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleRemove = useCallback(() => {
    setPreview(null);
    onChange(option.id, null);
  }, [option.id, onChange]);

  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-[#1A1033] uppercase tracking-wider">
        {option.display_name}
        {option.required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {preview ? (
        <div className="relative rounded-2xl overflow-hidden border border-[#D8CAF0] bg-[#FAFAFE]">
          <img src={preview} alt="Upload preview" className="w-full h-48 object-contain bg-white" />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 shadow-md flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => document.getElementById(`upload-${option.id}`)?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors ${
            isDragging
              ? 'border-[#9667E0] bg-[#9667E0]/5'
              : error
                ? 'border-red-300 bg-red-50/50'
                : 'border-[#D8CAF0] bg-[#FAFAFE] hover:bg-[#F6F4F9] hover:border-[#9667E0]/50'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#9667E0]/10 flex items-center justify-center text-[#9667E0]">
            <UploadCloud className="w-6 h-6" />
          </div>
          <div className="text-center">
            <p className="font-medium text-[#1A1033]">Click to upload or drag & drop</p>
            <p className="text-xs text-[#7A6F9A] mt-1">PNG, JPG, GIF or WebP (max. 5MB)</p>
          </div>
        </div>
      )}

      <input
        id={`upload-${option.id}`}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        onChange={(e) => handleFile(e.target.files[0])}
        className="hidden"
      />

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
