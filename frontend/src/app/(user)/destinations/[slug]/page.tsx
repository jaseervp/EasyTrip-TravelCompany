"use client";
import { 
  MapPin, 
  Globe, 
  Clock, 
  CloudSun, 
  CalendarCheck, 
  CreditCard,
  CheckCircle2,
  Share2,
  Heart,
  ChevronLeft
} from "lucide-react";
import Link from "next/link";

const MOCK_DESTINATION = {
  title: "Kyoto & Tokyo Highlights",
  country: "Japan",
  countryCode: "jp",
  description: "Experience the perfect blend of ancient traditions and cutting-edge technology. Japan offers an unforgettable journey through time and culture, from serene bamboo forests to bustling neon-lit streets. The country is an island nation in East Asia, located in the northwest Pacific Ocean. It is bordered on the west by the Sea of Japan, and extends from the Sea of Okhotsk in the north toward the East China Sea and Taiwan in the south.",
  images: [
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542051812871-34f215d5fd14?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop"
  ],
  quickInfo: {
    language: "Japanese",
    currency: "Yen (¥)",
    timezone: "JST (UTC+9)",
    climate: "Temperate",
    bestTime: "March-May",
    visa: "Required for some"
  },
  highlights: ["Mount Fuji", "Cherry Blossoms", "Tokyo", "Kyoto", "Temples", "Culture", "Food"],
  travelInfo: {
    transportation: "The shinkansen (bullet train) network is incredibly efficient and covers most of the country. Within cities, the metro systems are punctual, clean, and extensive.",
    localCulture: "Respect and politeness are paramount in Japanese culture. Bowing is the standard greeting, and removing shoes when entering homes and certain traditional establishments is strictly followed.",
    food: "From Michelin-starred sushi restaurants to humble ramen shops and street food yatai, Japan is a culinary paradise. Don't forget to try regional specialties.",
    shopping: "Japan offers diverse shopping experiences ranging from high-end electronics in Akihabara to traditional crafts in Kyoto and vibrant fashion districts in Harajuku.",
    travelTips: "Purchase a Japan Rail (JR) Pass before arriving if you plan on traveling extensively between cities. Carrying cash is still highly recommended.",
    safetyTips: "Japan is consistently ranked as one of the safest countries in the world. However, natural disasters like earthquakes can occur, so familiarize yourself with local emergency procedures."
  }
};

export default function DestinationDetailPage() {
  const dest = MOCK_DESTINATION;

  return (
    <main className="min-h-screen bg-slate-50 pb-32 pt-20">
      
      {/* Detail Hero (Masonry Header) */}
      <div className="container mx-auto px-4 md:px-12 pt-6 mb-8">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 font-serif mb-4">{dest.title}</h1>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-sm">
          <div className="flex items-center gap-4 text-slate-700 font-medium">
            <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-100">
              <span className="w-4 h-4 rounded-full overflow-hidden block">
                 <img src={`https://flagcdn.com/w20/${dest.countryCode}.png`} alt={dest.country} className="w-full h-full object-cover" />
              </span>
              {dest.country}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>Asia</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors font-medium text-slate-700">
              <Share2 className="w-4 h-4" /> Share
            </button>
            <button className="flex items-center gap-2 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors font-medium text-slate-700">
              <Heart className="w-4 h-4" /> Save
            </button>
          </div>
        </div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[300px] md:h-[500px] rounded-2xl overflow-hidden mb-12">
          <div className="md:col-span-2 row-span-2 relative cursor-pointer group">
            <img src={dest.images[0]} alt="Main" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
          </div>
          <div className="hidden md:block relative cursor-pointer group">
            <img src={dest.images[1]} alt="Gallery 1" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
          </div>
          <div className="hidden md:block relative cursor-pointer group">
            <img src={dest.images[2]} alt="Gallery 2" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
          </div>
          <div className="hidden md:block relative cursor-pointer group">
            <img src={dest.images[3]} alt="Gallery 3" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
          </div>
          <div className="hidden md:block relative cursor-pointer group">
            <img src={dest.images[4]} alt="Gallery 4" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
            <button className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg shadow-md font-semibold text-sm hover:scale-105 transition-transform text-slate-900 border border-slate-200">
              Show all photos
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-12">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* Description */}
          <section>
            <h2 className="text-3xl font-bold text-slate-900 font-serif mb-6">About this destination</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{dest.description}</p>
          </section>

          {/* Quick Info */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 font-serif mb-8">Quick Information</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Language</div>
                  <div className="text-slate-600 text-sm">{dest.quickInfo.language}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CreditCard className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Currency</div>
                  <div className="text-slate-600 text-sm">{dest.quickInfo.currency}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Time Zone</div>
                  <div className="text-slate-600 text-sm">{dest.quickInfo.timezone}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CloudSun className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Climate</div>
                  <div className="text-slate-600 text-sm">{dest.quickInfo.climate}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CalendarCheck className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Best Time To Visit</div>
                  <div className="text-slate-600 text-sm">{dest.quickInfo.bestTime}</div>
                </div>
              </div>
            </div>
          </section>

          {/* Highlights Chips */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 font-serif mb-6">Key Highlights</h2>
            <div className="flex flex-wrap gap-3">
              {dest.highlights.map((h, i) => (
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
                <p className="text-slate-600 leading-relaxed ml-7">{dest.travelInfo.transportation}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> Local Culture
                </h3>
                <p className="text-slate-600 leading-relaxed ml-7">{dest.travelInfo.localCulture}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> Food
                </h3>
                <p className="text-slate-600 leading-relaxed ml-7">{dest.travelInfo.food}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> Shopping
                </h3>
                <p className="text-slate-600 leading-relaxed ml-7">{dest.travelInfo.shopping}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl">
                  <h4 className="font-bold text-amber-900 mb-2">Travel Tips</h4>
                  <p className="text-amber-800/80 text-sm leading-relaxed">{dest.travelInfo.travelTips}</p>
                </div>
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
                  <h4 className="font-bold text-blue-900 mb-2">Safety Tips</h4>
                  <p className="text-blue-800/80 text-sm leading-relaxed">{dest.travelInfo.safetyTips}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Action */}
          <div className="pt-12 border-t border-slate-200 flex justify-center">
            <Link 
              href="/destinations" 
              className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-full transition-colors shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
              Back to Destinations
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}
