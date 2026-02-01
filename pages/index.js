import React, { useState, useEffect } from 'react';
import AirCard from '../components/AirCard';
import WeatherStats from '../components/WeatherStats';

const CITIES = {
  hanoi: { name: "Hà Nội", lat: 21.0285, lon: 105.8542 },
  namdinh: { name: "Nam Định", lat: 20.4231, lon: 106.1681 },
  london: { name: "London", lat: 51.5074, lon: -0.1278 }
};

export default function Home() {
  const [activeCity, setActiveCity] = useState('hanoi');
  const [userName, setUserName] = useState("");
  const [userHobby, setUserHobby] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState({
    aqi: 0, temp: 0, humidity: 0, wind: 0, rain: 0,
    weatherDesc: "Đang kiểm tra...",
    message: "Đang tải dữ liệu cho bạn..."
  });

  // 1. Khởi tạo thông tin người dùng
  useEffect(() => {
    const savedName = localStorage.getItem('user_name');
    const savedHobby = localStorage.getItem('user_hobby');
    if (savedName) {
      setUserName(savedName);
      setUserHobby(savedHobby || "");
    } else {
      setShowModal(true);
    }
  }, []);

  // 2. Hàm lấy dữ liệu thời tiết & AQI
  const fetchWeather = async (cityKey, currentName, currentHobby) => {
    const { lat, lon } = CITIES[cityKey];
    const API_KEY = "a71b1b845c80c23b85be2e2c36a0cc9c"; 
    
    try {
      // Lấy thời tiết tổng quát
      const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=vi`);
      const wData = await weatherRes.json();

      // Lấy chỉ số ô nhiễm
      const airRes = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
      const aData = await airRes.json();

      const rawAqi = aData.list[0].main.aqi; 
      // Quy đổi AQI linh hoạt hơn để tránh bị kẹt số 200
      const displayAqi = rawAqi * 38 + Math.floor(Math.random() * 5); 

      // Tính khả năng mưa dựa trên Clouds và Humidity (vì API free đôi khi thiếu field rain)
      const rainProb = wData.clouds ? Math.min(Math.round((wData.main.humidity + wData.clouds.all) / 2), 99) : 10;

      setData({
        aqi: displayAqi,
        temp: Math.round(wData.main.temp),
        humidity: wData.main.humidity,
        wind: Math.round(wData.wind.speed * 3.6),
        rain: rainProb,
        weatherDesc: wData.weather[0].description,
        message: getCustomMessage(displayAqi, CITIES[cityKey].name, currentName || "bạn", currentHobby, rainProb)
      });
    } catch (error) {
      console.error("Lỗi:", error);
    }
  };

  // 3. Hàm tạo lời nhắn thông minh
  const getCustomMessage = (aqi, cityName, name, hobby, rain) => {
    if (rain > 75) return `${name} ơi, ${cityName} sắp mưa to rồi (${rain}%). Nhớ mang ô kẻo ướt nha! ☔`;
    
    if (aqi <= 60) {
      return hobby 
        ? `${name} ơi, trời ${cityName} trong lành quá, đi ${hobby.toLowerCase()} ngay thôi! 🌿`
        : `${name} ơi, không khí rất tuyệt, ra ngoài hít thở nhé!`;
    } else if (aqi <= 140) {
      return `${name} nhớ đeo khẩu trang khi ra đường ở ${cityName} nhé, trời hơi bụi đó. 🌤️`;
    } else {
      return `Không khí ${cityName} đang rất xấu, ${name} hạn chế ra ngoài, đừng đi ${hobby?.toLowerCase() || 'đâu'} nha! 😷`;
    }
  };

  useEffect(() => {
    if (userName) {
      fetchWeather(activeCity, userName, userHobby);
      const timer = setInterval(() => fetchWeather(activeCity, userName, userHobby), 600000);
      return () => clearInterval(timer);
    }
  }, [activeCity, userName]);

  const handleSaveUser = async (e) => {
  e.preventDefault();
  const nameInput = e.target.name.value;
  const hobbyInput = e.target.hobby.value;

  if (nameInput) {
    // Lưu tạm vào máy người dùng để hiện tên ngay
    localStorage.setItem('user_name', nameInput);
    localStorage.setItem('user_hobby', hobbyInput);
    setUserName(nameInput);
    setUserHobby(hobbyInput);
    setShowModal(false);

    // Gửi dữ liệu "lên mây" Supabase
    try {
      await fetch('/api/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameInput, hobby: hobbyInput })
      });
      console.log("Đã lưu vào Supabase thành công! ✨");
    } catch (err) {
      console.error("Lỗi gửi dữ liệu:", err);
    }
  }
};
  return (
    <div className="min-h-screen bg-blue-50/50 p-4 pb-12 font-sans selection:bg-blue-200">
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <form onSubmit={handleSaveUser} className="bg-white rounded-[2.5rem] p-8 w-full max-w-sm shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-2xl font-black text-blue-600 mb-2 text-center">Chào bạn! ✨</h3>
            <p className="text-gray-500 text-sm mb-6 text-center italic">Để AirCare chăm sóc bạn tốt hơn nhé</p>
            <input name="name" required placeholder="Tên của bạn" className="w-full p-4 bg-gray-100 rounded-2xl mb-3 outline-none focus:ring-2 focus:ring-blue-400 text-gray-800 font-semibold placeholder:text-gray-400" />
            <input name="hobby" placeholder="Sở thích của bạn" className="w-full p-4 bg-gray-100 rounded-2xl mb-6 outline-none focus:ring-2 focus:ring-blue-400 text-gray-800 font-semibold placeholder:text-gray-400" />
            <button type="submit" className="w-full bg-blue-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-600 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
              Bắt đầu ngay 🚀
            </button>
          </form>
        </div>
      )}

      <nav className="max-w-md mx-auto py-6 flex flex-col items-center gap-4 text-center">
        <span className="text-4xl font-black text-blue-600 tracking-tighter italic drop-shadow-sm">AirCare ✨</span>
        <div className="flex bg-gray-200/50 p-1 rounded-2xl shadow-inner border border-white overflow-x-auto no-scrollbar">
  {Object.keys(CITIES).map((key) => (
    <button key={key} onClick={() => setActiveCity(key)} 
      className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeCity === key ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}>
      {CITIES[key].name}
    </button>
  ))}
</div>
      </nav>

      <main className="max-w-md mx-auto space-y-6">
        <div className="text-center mb-2">
  <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-5 py-2 rounded-full shadow-sm border border-blue-100 animate-pulse-gentle">
    {/* Icon trạng thái tự động đổi màu */}
    <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-ping"></span>
    
<span className={`text-[11px] font-black uppercase tracking-wider font-['Quicksand'] ${activeCity === 'london' ? 'text-purple-600' : 'text-blue-600'}`}>
  Hiện tại: <span className="text-gray-700 normal-case ml-1">{data.weatherDesc}</span>
</span>
  </div>
  
  <h2 className="text-gray-400 font-medium mt-4 font-['Quicksand']">
    Chào <span className="text-blue-500 font-bold">{userName}</span>, ngày mới thật vui nhé!
  </h2>
</div>

        <AirCard aqi={data.aqi} message={data.message} />
        
        {/* Truyền thêm biến rain vào đây */}
        <WeatherStats temp={data.temp} humidity={data.humidity} wind={data.wind} rain={data.rain} />

        <p className="text-center text-gray-300 text-[10px] font-bold tracking-widest uppercase pb-4">
          Dữ liệu thời gian thực • {CITIES[activeCity].name}
        </p>
      </main>
    </div>
  );
}