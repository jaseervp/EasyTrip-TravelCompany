import { UploadCloud, X, Image as ImageIcon } from "lucide-react";
import { useState, useRef } from "react";

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  aspectRatio?: string;
  recommendedSize?: string;
}

export function ImageUploader({ label, value, onChange, aspectRatio = "video", recommendedSize = "1920x1080" }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Mock upload process
      const reader = new FileReader();
      reader.onload = (event) => {
        onChange(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onChange(event.target?.result as string);
      };
      reader.readAsDataURL(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
          {label}
        </label>
        {value && (
          <button 
            onClick={() => onChange("")}
            className="text-xs text-red-500 hover:text-red-700 font-medium"
          >
            Remove Image
          </button>
        )}
      </div>

      <div 
        className={`relative w-full rounded-[20px] overflow-hidden transition-all duration-200 border-2 ${
          isDragging ? "border-blue-500 bg-blue-50" : value ? "border-transparent" : "border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100"
        } ${aspectRatio === "video" ? "aspect-video" : "aspect-square"} flex items-center justify-center group`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !value && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          className="hidden" 
          ref={fileInputRef} 
          accept="image/*"
          onChange={handleFileChange}
        />

        {value ? (
          <>
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
              <button 
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                className="px-4 py-2 bg-white text-slate-900 rounded-lg text-sm font-medium shadow-sm hover:scale-105 transition-transform"
              >
                Replace Image
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-500 pointer-events-none p-6 text-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100">
              <UploadCloud className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-sm font-medium text-slate-900 mb-1">Click or drag image to upload</p>
            <p className="text-xs text-slate-500">SVG, PNG, JPG or GIF (max. 5MB)</p>
            <p className="text-[10px] text-slate-400 mt-2 font-medium bg-slate-200/50 px-2 py-1 rounded">Recommended: {recommendedSize}</p>
          </div>
        )}
      </div>
    </div>
  );
}
