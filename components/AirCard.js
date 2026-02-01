export default function AirCard({ aqi, message }) {
  const getStatus = (val) => {
    if (val <= 50) return { label: 'Trong lành', color: 'text-emerald-500', bg: 'bg-emerald-50', icon: '🌈' };
    if (val <= 100) return { label: 'Trung bình', color: 'text-amber-500', bg: 'bg-amber-50', icon: '🌤️' };
    return { label: 'Ô nhiễm', color: 'text-rose-500', bg: 'bg-rose-50', icon: '😷' };
  };

  const status = getStatus(aqi);

  return (
    <div className={`rounded-[3rem] p-10 ${status.bg} border-4 border-white shadow-2xl transition-all`}>
      <div className="flex flex-col items-center">
        <span className="text-7xl mb-6 animate-bounce">{status.icon}</span>
        <div className="text-center">
          <h2 className={`text-8xl font-black ${status.color} tracking-tighter`}>{aqi}</h2>
          <p className={`font-bold uppercase tracking-[0.2em] text-sm ${status.color} mt-2`}>
            {status.label}
          </p>
        </div>
        
        <div className="mt-10 bg-white p-6 rounded-[2rem] shadow-sm relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1 h-full ${status.bg.replace('bg-', 'bg-')}`}></div>
            <p className="text-gray-600 font-medium text-center leading-relaxed">
                "{message}"
            </p>
        </div>
      </div>
    </div>
  );
}