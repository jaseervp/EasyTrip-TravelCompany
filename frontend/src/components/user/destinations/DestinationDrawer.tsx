"use client";
import { 
  X, MapPin, Globe, Clock, CloudSun, CalendarCheck, CreditCard, CheckCircle2 
} from "lucide-react";
import { useEffect } from "react";

interface DestinationDrawerProps {
  destination: any | null;
  onClose: () => void;
}

export function DestinationDrawer({ destination, onClose }: DestinationDrawerProps) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (destination) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [destination]);

  if (!destination) return null;

  // Enhance the destination object with some mock details for the drawer if they don't exist
  const destDetails = {
    ...destination,
    images: [
      destination.image,
      "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542051812871-34f215d5fd14?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop"
    ],
    quickInfo: {
      language: destination.language || "Native Language",
      currency: destination.currency || "Local Currency",
      timezone: "Local Time",
      climate: "Temperate",
      bestTime: destination.bestTime || "Year Round",
    },
    highlights: destination.highlights || ["Culture", "Food", "Sightseeing"],
    travelInfo: {
      transportation: "Efficient public transit is available in major areas. Consider getting a travel pass for convenience.",
      localCulture: "Respect local customs and traditions. Dress modestly when visiting religious or cultural sites.",
      food: "Don't miss out on trying the local street food and traditional delicacies at neighborhood markets.",
      shopping: "Explore local markets for unique handicrafts and souvenirs."
    }
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-4xl bg-white shadow-2xl z-50 overflow-y-auto transform transition-transform duration-300 ease-in-out flex flex-col">
        
        {/* Header (Sticky) */}
        <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-100 p-4 px-6 md:px-10 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-full shadow-sm border border-slate-100 text-sm font-semibold">
              <span className="w-4 h-4 rounded-full overflow-hidden block">
                 <img src={`https://flagcdn.com/w20/${destDetails.countryCode?.toLowerCase() || 'jp'}.png`} alt={destDetails.country} className="w-full h-full object-cover" />
              </span>
              {destDetails.country}
            </span>
            <span className="text-slate-500 font-medium text-sm flex items-center gap-1">
              <MapPin className="w-4 h-4" /> Destination Info
            </span>
          </div>
          
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 p-6 md:p-10 pb-32">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 font-serif mb-8 leading-tight">
            {destDetails.title}
          </h1>

          {/* Masonry Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-12">
            <div className="md:col-span-2 row-span-2 relative cursor-pointer group">
              <img src={destDetails.images[0]} alt="Main" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
            </div>
            <div className="hidden md:block relative cursor-pointer group">
              <img src={destDetails.images[1]} alt="Gallery 1" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
            </div>
            <div className="hidden md:block relative cursor-pointer group">
              <img src={destDetails.images[2]} alt="Gallery 2" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
            </div>
            <div className="hidden md:block relative cursor-pointer group">
              <img src={destDetails.images[3]} alt="Gallery 3" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
            </div>
            <div className="hidden md:block relative cursor-pointer group">
              <img src={destDetails.images[4]} alt="Gallery 4" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
            </div>
          </div>

          <div className="space-y-16 max-w-3xl">
            {/* Description */}
            <section>
              <h2 className="text-3xl font-bold text-slate-900 font-serif mb-6">About this destination</h2>
              <p className="text-slate-600 leading-relaxed text-lg">{destDetails.description}</p>
            </section>

            {/* Quick Info */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 font-serif mb-8">Quick Information</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                <div className="flex items-start gap-4">
                  <Globe className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900 mb-1">Language</div>
                    <div className="text-slate-600 text-sm">{destDetails.quickInfo.language}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CreditCard className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900 mb-1">Currency</div>
                    <div className="text-slate-600 text-sm">{destDetails.quickInfo.currency}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900 mb-1">Time Zone</div>
                    <div className="text-slate-600 text-sm">{destDetails.quickInfo.timezone}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CloudSun className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900 mb-1">Climate</div>
                    <div className="text-slate-600 text-sm">{destDetails.quickInfo.climate}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CalendarCheck className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <div className="font-semibold text-slate-900 mb-1">Best Time To Visit</div>
                    <div className="text-slate-600 text-sm">{destDetails.quickInfo.bestTime}</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Highlights Chips */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 font-serif mb-6">Key Highlights</h2>
              <div className="flex flex-wrap gap-3">
                {destDetails.highlights.map((h: string, i: number) => (
                  <span key={i} className="px-5 py-2.5 bg-white border border-slate-200 shadow-sm rounded-full text-sm font-semibold text-slate-700">
                    {h}
                  </span>
                ))}
              </div>
            </section>

            {/* Travel Info */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 font-serif mb-8">Travel Information</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Transportation
                  </h3>
                  <p className="text-slate-600 leading-relaxed ml-7">{destDetails.travelInfo.transportation}</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Local Culture
                  </h3>
                  <p className="text-slate-600 leading-relaxed ml-7">{destDetails.travelInfo.localCulture}</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Food
                  </h3>
                  <p className="text-slate-600 leading-relaxed ml-7">{destDetails.travelInfo.food}</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Shopping
                  </h3>
                  <p className="text-slate-600 leading-relaxed ml-7">{destDetails.travelInfo.shopping}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
