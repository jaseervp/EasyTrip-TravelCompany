"use client";
import { useState } from "react";
import { Image as ImageIcon, UploadCloud, X, Star } from "lucide-react";

export function PackageImageUploader() {
  const [images, setImages] = useState([
    { id: "1", url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80", isCover: true },
    { id: "2", url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80", isCover: false },
  ]);

  const setCover = (id: string) => {
    setImages(images.map(img => ({ ...img, isCover: img.id === id })));
  };

  const removeImage = (id: string) => {
    setImages(images.filter(img => img.id !== id));
  };

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 p-8 space-y-6 mt-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-600">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Package Images</h2>
            <p className="text-sm text-slate-500">Upload up to 10 high-quality images.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* Upload Button */}
        <div className="aspect-square rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-slate-400 transition-all flex flex-col items-center justify-center cursor-pointer group">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm border border-slate-200 group-hover:scale-105 transition-transform">
            <UploadCloud className="w-5 h-5 text-slate-600" />
          </div>
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Upload</span>
        </div>

        {/* Existing Images */}
        {images.map((img) => (
          <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden group border border-slate-200 shadow-sm">
            <img src={img.url} alt="Package media" className="w-full h-full object-cover" />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
              <div className="flex justify-end">
                <button 
                  onClick={() => removeImage(img.id)}
                  className="bg-white/90 p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 text-slate-700 transition-colors shadow-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={() => setCover(img.id)}
                className={`w-full py-1.5 rounded-lg text-[10px] font-bold tracking-wide uppercase transition-colors shadow-sm ${img.isCover ? 'bg-amber-400 text-amber-950' : 'bg-white/90 text-slate-700 hover:bg-white'}`}
              >
                {img.isCover ? "Cover Image" : "Make Cover"}
              </button>
            </div>
            
            {/* Cover Badge (visible when not hovering) */}
            {img.isCover && (
              <div className="absolute top-2 left-2 bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide shadow-sm flex items-center gap-1 group-hover:opacity-0 transition-opacity">
                <Star className="w-3 h-3 fill-current" /> Cover
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
