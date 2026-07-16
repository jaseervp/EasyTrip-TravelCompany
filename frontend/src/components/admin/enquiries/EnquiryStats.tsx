import { TrendingUp, TrendingDown, Inbox, Calendar, Clock, CheckCircle } from "lucide-react";

interface EnquiryStatsProps {
  total: number;
  today: number;
  pending: number;
  confirmed: number;
}

export function EnquiryStats({ total, today, pending, confirmed }: EnquiryStatsProps) {
  const stats = [
    {
      title: "Total Enquiries",
      value: total,
      icon: Inbox,
      trend: "+12.5%",
      isPositive: true,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Today's Enquiries",
      value: today,
      icon: Calendar,
      trend: "+4.2%",
      isPositive: true,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      title: "Pending",
      value: pending,
      icon: Clock,
      trend: "-2.1%",
      isPositive: false,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Confirmed",
      value: confirmed,
      icon: CheckCircle,
      trend: "+18.2%",
      isPositive: true,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-[20px] p-6 shadow-sm border border-slate-200 flex flex-col justify-between transition-all hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.isPositive ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'}`}>
                {stat.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            
            <div className="mt-4">
              <h3 className="text-sm font-medium text-slate-500 mb-1">{stat.title}</h3>
              <div className="text-3xl font-bold text-slate-900 tracking-tight">
                {stat.value.toLocaleString()}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
