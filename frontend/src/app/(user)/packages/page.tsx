"use client";
import { DestinationFilters } from "@/components/user/destinations/DestinationFilters";
import { PackageCard } from "@/components/user/packages/PackageCard";
import { Pagination } from "@/components/user/destinations/Pagination";

const MOCK_PACKAGES = [
  {
    id: 1,
    slug: "switzerland",
    country: "Switzerland",
    countryCode: "ch",
    title: "Swiss Alps Adventure",
    description: "Immerse yourself in spectacular alpine scenery. With its snow-capped peaks, pristine lakes, and charming villages, Switzerland is a paradise for outdoor enthusiasts.",
    bestTime: "Jun-Aug",
    duration: "8 Days",
    rating: 4.7,
    reviewCount: 215,
    highlights: ["Mountains", "Luxury", "Nature"],
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200&auto=format&fit=crop",
    price: 3200,
  },
  {
    id: 2,
    slug: "indonesia",
    country: "Indonesia",
    countryCode: "id",
    title: "Bali Tropical Escape",
    description: "Find peace and serenity in Bali. From lush rice terraces to spiritual temples and stunning beaches, experience the true meaning of a tropical paradise.",
    bestTime: "Apr-Oct",
    duration: "14 Days",
    rating: 4.8,
    reviewCount: 1240,
    highlights: ["Beach", "Culture", "Relaxation"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    price: 1299,
  },
  {
    id: 3,
    slug: "italy",
    country: "Italy",
    countryCode: "it",
    title: "Classic Italian Journey",
    description: "Taste the dolce vita across Rome, Florence, and Venice. Marvel at Renaissance art, explore ancient ruins, and indulge in world-class culinary experiences.",
    bestTime: "Apr-Jun",
    duration: "10 Days",
    rating: 4.9,
    reviewCount: 885,
    highlights: ["History", "Food", "Romance"],
    image: "https://images.unsplash.com/photo-1499678329028-101435549a4e?q=80&w=1200&auto=format&fit=crop",
    price: 2750,
  },
  {
    id: 4,
    slug: "japan",
    country: "Japan",
    countryCode: "jp",
    title: "Kyoto & Tokyo Highlights",
    description: "Experience the perfect blend of ancient traditions and cutting-edge technology. From the serene temples of Kyoto and the majestic peak of Mount Fuji.",
    bestTime: "Mar-May",
    duration: "10 Days",
    rating: 4.9,
    reviewCount: 342,
    highlights: ["Culture", "Food", "City"],
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
    price: 2499,
  },
  {
    id: 5,
    slug: "greece",
    country: "Greece",
    countryCode: "gr",
    title: "Santorini Island Hopper",
    description: "Discover a land where myth meets reality. Sail across the crystal-clear Aegean Sea, wander through the whitewashed alleys of Santorini.",
    bestTime: "May-Oct",
    duration: "7 Days",
    rating: 4.8,
    reviewCount: 892,
    highlights: ["Beach", "Romance", "History"],
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1200&auto=format&fit=crop",
    price: 1899,
  },
  {
    id: 6,
    slug: "peru",
    country: "Peru",
    countryCode: "pe",
    title: "Inca Trail to Machu Picchu",
    description: "Embark on an epic adventure into the Andes. Trek the legendary Inca Trail to the breathtaking ruins of Machu Picchu and explore Cusco.",
    bestTime: "May-Oct",
    duration: "12 Days",
    rating: 4.9,
    reviewCount: 521,
    highlights: ["Adventure", "History", "Nature"],
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=1200&auto=format&fit=crop",
    price: 1650,
  }
];

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-white pb-32">
      
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop)' }}
        />
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight drop-shadow-lg" style={{ fontFamily: "Georgia, serif" }}>
            Our Packages
          </h1>
          <p className="text-white/90 text-lg md:text-xl mt-4 font-medium drop-shadow-md">
            Carefully curated travel experiences for every budget.
          </p>
        </div>
      </section>

      {/* Filters */}
      <DestinationFilters />
      
      {/* Main Grid Section */}
      <section className="pt-8 pb-24">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 font-serif mb-2">Available Packages</h2>
            <p className="text-slate-500">Browse through our exclusive travel packages.</p>
          </div>

          {/* 3-2-1 Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} destination={pkg} />
            ))}
          </div>

          <Pagination />

        </div>
      </section>
    </main>
  );
}
