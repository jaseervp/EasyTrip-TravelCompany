"use client";
import { useState } from "react";
import { ExternalLink, Download } from "lucide-react";
import { ReviewSummary } from "@/components/admin/reviews/ReviewSummary";
import { ReviewFilters } from "@/components/admin/reviews/ReviewFilters";
import { ReviewCard } from "@/components/admin/reviews/ReviewCard";
import { ReviewDrawer } from "@/components/admin/reviews/ReviewDrawer";
import { Pagination } from "@/components/admin/reviews/Pagination";

// Mock Data
const MOCK_REVIEWS = [
  { 
    id: 1, 
    customer: "John Doe", 
    avatar: "https://i.pravatar.cc/150?u=john",
    country: "United States",
    package: "Kyoto Cherry Blossoms", 
    destination: "Japan",
    rating: 5, 
    title: "Absolutely incredible experience!",
    comment: "The tour guide was amazing and everything was perfectly organized from start to finish. I would highly recommend this to anyone looking for a stress-free vacation.", 
    status: "Pending", 
    date: "July 14, 2026",
    isFeatured: false,
    images: ["https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=150&q=80", "https://images.unsplash.com/photo-1570077188670-e3a8d69ac542?auto=format&fit=crop&w=150&q=80"]
  },
  { 
    id: 2, 
    customer: "Alice Smith", 
    avatar: "https://i.pravatar.cc/150?u=alice",
    country: "United Kingdom",
    package: "Santorini Getaway", 
    destination: "Greece",
    rating: 4, 
    title: "Beautiful views, minor hiccups.",
    comment: "The views from the villa were absolutely stunning, but the hotel was a bit far from the beach which meant we had to rent a car.", 
    status: "Approved", 
    date: "July 12, 2026",
    isFeatured: true,
    images: []
  },
  { 
    id: 3, 
    customer: "Robert Brown", 
    avatar: "https://i.pravatar.cc/150?u=robert",
    country: "Canada",
    package: "Swiss Alps Ski Trip", 
    destination: "Switzerland",
    rating: 5, 
    title: "Best skiing trip of my life.",
    comment: "The organization was flawless. We loved every second of it. Highly recommend the luxury chalet option if you have the budget.", 
    status: "Approved", 
    date: "July 10, 2026",
    isFeatured: false,
    images: ["https://images.unsplash.com/photo-1533282960533-51328aa26625?auto=format&fit=crop&w=150&q=80"]
  },
  { 
    id: 4, 
    customer: "Eva Green", 
    avatar: "https://i.pravatar.cc/150?u=eva",
    country: "Australia",
    package: "Inca Trail Adventure", 
    destination: "Peru",
    rating: 2, 
    title: "Disappointing organization.",
    comment: "The weather was terrible and the guide was late. I don't think I got my money's worth for this specific package.", 
    status: "Rejected", 
    date: "July 08, 2026",
    isFeatured: false,
    images: []
  },
];

export default function AdminReviewsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReview, setSelectedReview] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleView = (review: any) => {
    setSelectedReview(review);
    setIsDrawerOpen(true);
  };

  return (
    <div className="space-y-8 pb-32 font-inter">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Customer Reviews</h1>
          <p className="text-sm text-slate-500 mt-1">Manage customer reviews submitted from the website.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-xl text-sm font-semibold transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline-block">Export Reviews</span>
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-sm font-semibold transition-colors shadow-sm">
            <ExternalLink className="w-4 h-4" />
            <span className="hidden sm:inline-block">Preview Website</span>
          </button>
        </div>
      </div>

      <ReviewSummary />
      <ReviewFilters />

      {/* Review List */}
      <div className="space-y-4">
        {MOCK_REVIEWS.map((review) => (
          <ReviewCard key={review.id} review={review} onView={() => handleView(review)} />
        ))}
      </div>

      <Pagination 
        totalItems={132} 
        itemsPerPage={10} 
        currentPage={currentPage} 
        onPageChange={setCurrentPage} 
      />

      <ReviewDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        review={selectedReview} 
      />
    </div>
  );
}
