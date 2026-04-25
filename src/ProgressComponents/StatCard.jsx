


export function StatCard({ count, label, icon: Icon, iconBg, iconColor }) {
  return (
    <div className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex-1 min-w-[180px]">
      <div className="flex flex-col gap-1">
        <span className="text-4xl font-bold text-gray-800 leading-tight">
          {count}
        </span>
        <span className="text-sm text-gray-400 font-medium">{label}</span>
      </div>
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBg}`}
      >
        <Icon className={`w-5 h-5 ${iconColor}`} strokeWidth={1.75} />
      </div>
    </div>
  );
}
