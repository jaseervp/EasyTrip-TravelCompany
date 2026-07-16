"use client";

import { useState } from "react";
import { GripVertical, Trash2, UploadCloud, RefreshCw, ChevronDown, ChevronUp, Image as ImageIcon } from "lucide-react";

interface GalleryImage {
  id: string;
  url: string;
  showOnHomepage: boolean;
  priority: number | null;
  caption: string;
  altText: string;
}

interface GalleryCardProps {
  isExpanded: boolean;
  onExpand: () => void;
}

export function GalleryCard({ isExpanded, onExpand }: GalleryCardProps) {
  const [images, setImages] = useState<GalleryImage[]>([
    { id: "1", url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80", showOnHomepage: true, priority: 1, caption: "Paris Sunset", altText: "Eiffel tower" },
    { id: "2", url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80", showOnHomepage: false, priority: null, caption: "Swiss Alps", altText: "Mountains" },
    { id: "3", url: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=600&q=80", showOnHomepage: true, priority: 2, caption: "Maldives", altText: "Beach" },
  ]);

  const handleDelete = (id: string) => {
    setImages(images.filter(img => img.id !== id));
  };

  const toggleHomepage = (id: string) => {
    setImages(images.map(img => {
      if (img.id === id) {
        const willShow = !img.showOnHomepage;
        return {
          ...img,
          showOnHomepage: willShow,
          priority: willShow ? Math.max(...images.map(i => i.priority || 0)) + 1 : null
        };
      }
      return img;
    }));
  };

  return (
    <div id="gallery" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Gallery</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">{images.length} images uploaded</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">Manage gallery images. Select which ones power the homepage hero slider.</p>
          
          <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {/* Upload Area */}
            <div className="break-inside-avoid">
              <div className="aspect-[4/5] rounded-[20px] border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-slate-400 transition-all flex flex-col items-center justify-center cursor-pointer group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-slate-200 group-hover:scale-105 transition-transform">
                  <UploadCloud className="w-5 h-5 text-slate-600" />
                </div>
                <span className="text-xs font-semibold text-slate-600">Upload Media</span>
              </div>
            </div>

            {/* Image Cards */}
            {images.map((img, idx) => (
              <div key={img.id} className="break-inside-avoid relative group rounded-[20px] overflow-hidden bg-slate-100 border border-slate-200/60 shadow-sm">
                
                {/* Visual Badges */}
                <div className="absolute top-3 left-3 z-20 flex gap-1.5 flex-wrap">
                  {img.showOnHomepage ? (
                    <span className="bg-slate-900 text-white px-2 py-1 rounded-full text-[10px] font-bold tracking-wide shadow-sm flex items-center gap-1">
                      <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">{img.priority}</span>
                      Hero + Gallery
                    </span>
                  ) : (
                    <span className="bg-white text-slate-700 px-2.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide shadow-sm border border-slate-100">
                      Gallery Only
                    </span>
                  )}
                </div>

                <img 
                  src={img.url} 
                  alt={img.altText} 
                  className={`w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 ${idx % 2 === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}`}
                />
                
                {/* Hover Action Menu */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3 z-10 backdrop-blur-[2px]">
                  <div className="flex justify-end gap-1.5">
                    <button className="bg-white/90 p-2 rounded-lg hover:bg-white text-slate-700 transition-colors shadow-sm">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(img.id)} className="bg-white/90 p-2 rounded-lg hover:bg-red-50 hover:text-red-600 text-slate-700 transition-colors shadow-sm">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <button 
                      onClick={() => toggleHomepage(img.id)}
                      className="w-full bg-white/90 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-white transition-colors"
                    >
                      {img.showOnHomepage ? "Remove from Hero" : "Add to Hero"}
                    </button>
                    <div className="bg-slate-900/90 p-2 rounded-lg flex items-center justify-center gap-2 cursor-grab text-white/70 hover:text-white transition-colors">
                      <GripVertical className="w-4 h-4" /> <span className="text-[10px] font-medium tracking-wide uppercase">Drag to Reorder</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
