import { Droplets, Wind, Thermometer, CloudRain } from 'lucide-react';

export default function WeatherStats({ temp, humidity, wind, rain }) {
  const stats = [
    { label: 'Nhiệt độ', value: `${temp}°C`, icon: <Thermometer />, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Khả năng mưa', value: `${rain}%`, icon: <CloudRain />, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { label: 'Độ ẩm', value: `${humidity}%`, icon: <Droplets />, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Tốc độ gió', value: `${wind}km/h`, icon: <Wind />, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((item, i) => (
        <div key={i} className="bg-white/80 backdrop-blur-sm p-5 rounded-[2.5rem] flex items-center gap-4 shadow-sm border border-white/50">
          <div className={`${item.bg} ${item.color} p-3 rounded-2xl`}>
            {item.icon}
          </div>
          <div>
            <div className="font-black text-gray-800 text-lg leading-none">{item.value}</div>
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}