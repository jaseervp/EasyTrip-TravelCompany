export function LoadingSkeleton() {
  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {[...Array(7)].map((_, i) => (
                <th key={i} className="px-6 py-4">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-24"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[...Array(5)].map((_, rowIndex) => (
              <tr key={rowIndex}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 animate-pulse shrink-0"></div>
                    <div className="space-y-2 w-full">
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-32"></div>
                      <div className="h-3 bg-slate-100 rounded animate-pulse w-40"></div>
                      <div className="h-3 bg-slate-100 rounded animate-pulse w-24"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-32 mb-2"></div>
                  <div className="h-5 bg-slate-100 rounded-full animate-pulse w-16"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-slate-200 animate-pulse"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-24"></div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-24"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-20 mb-1"></div>
                  <div className="h-3 bg-slate-100 rounded animate-pulse w-16"></div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-6 bg-slate-200 rounded-full animate-pulse w-20"></div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-slate-200 animate-pulse"></div>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
