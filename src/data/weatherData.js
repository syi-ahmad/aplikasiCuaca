export const weatherData = [
  {
    id: "jakarta",
    city: "Jakarta",
    province: "DKI Jakarta",
    temp: 32,
    condition: "Cerah Berawan",
    type: "partly-cloudy",
    humidity: 75,
    windSpeed: 12,
    aqi: 85,
    aqiStatus: "Sedang",
    uvIndex: 9,
    uvStatus: "Sangat Tinggi",
    feelsLike: 36,
    description: "Cuaca sebagian berawan dengan kelembaban khas ibukota. Cocok untuk aktivitas indoor di siang hari.",
    hourly: [
      { time: "08:00", temp: 28, condition: "Cerah", type: "sunny" },
      { time: "11:00", temp: 31, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "14:00", temp: 32, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "17:00", temp: 30, condition: "Berawan", type: "cloudy" },
      { time: "20:00", temp: 28, condition: "Berawan", type: "cloudy" },
      { time: "23:00", temp: 27, condition: "Cerah Berawan", type: "partly-cloudy" }
    ],
    forecast: [
      { day: "Besok", tempMin: 25, tempMax: 33, condition: "Hujan Ringan", type: "rain" },
      { day: "Lusa", tempMin: 26, tempMax: 32, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Sabtu", tempMin: 25, tempMax: 31, condition: "Hujan Petir", type: "thunderstorm" }
    ]
  },
  {
    id: "surabaya",
    city: "Surabaya",
    province: "Jawa Timur",
    temp: 34,
    condition: "Cerah",
    type: "sunny",
    humidity: 65,
    windSpeed: 15,
    aqi: 120,
    aqiStatus: "Tidak Sehat",
    uvIndex: 11,
    uvStatus: "Ekstrem",
    feelsLike: 39,
    description: "Cuaca panas terik menyengat di Kota Pahlawan. Gunakan tabir surya dan perbanyak minum air putih.",
    hourly: [
      { time: "08:00", temp: 30, condition: "Cerah", type: "sunny" },
      { time: "11:00", temp: 33, condition: "Cerah", type: "sunny" },
      { time: "14:00", temp: 34, condition: "Cerah", type: "sunny" },
      { time: "17:00", temp: 32, condition: "Cerah", type: "sunny" },
      { time: "20:00", temp: 29, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "23:00", temp: 28, condition: "Cerah Berawan", type: "partly-cloudy" }
    ],
    forecast: [
      { day: "Besok", tempMin: 26, tempMax: 35, condition: "Cerah", type: "sunny" },
      { day: "Lusa", tempMin: 25, tempMax: 34, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Sabtu", tempMin: 25, tempMax: 33, condition: "Berawan", type: "cloudy" }
    ]
  },
  {
    id: "bandung",
    city: "Bandung",
    province: "Jawa Barat",
    temp: 24,
    condition: "Berawan",
    type: "cloudy",
    humidity: 80,
    windSpeed: 8,
    aqi: 45,
    aqiStatus: "Baik",
    uvIndex: 5,
    uvStatus: "Sedang",
    feelsLike: 25,
    description: "Udara sejuk khas Kota Kembang dengan awan tebal menaungi kota. Sore hari berpotensi gerimis halus.",
    hourly: [
      { time: "08:00", temp: 20, condition: "Berawan", type: "cloudy" },
      { time: "11:00", temp: 23, condition: "Berawan", type: "cloudy" },
      { time: "14:00", temp: 24, condition: "Berawan Tebal", type: "cloudy" },
      { time: "17:00", temp: 22, condition: "Hujan Ringan", type: "rain" },
      { time: "20:00", temp: 21, condition: "Berawan", type: "cloudy" },
      { time: "23:00", temp: 19, condition: "Kabut", type: "mist" }
    ],
    forecast: [
      { day: "Besok", tempMin: 18, tempMax: 25, condition: "Hujan Ringan", type: "rain" },
      { day: "Lusa", tempMin: 19, tempMax: 24, condition: "Hujan Ringan", type: "rain" },
      { day: "Sabtu", tempMin: 18, tempMax: 26, condition: "Cerah Berawan", type: "partly-cloudy" }
    ]
  },
  {
    id: "medan",
    city: "Medan",
    province: "Sumatera Utara",
    temp: 29,
    condition: "Hujan Ringan",
    type: "rain",
    humidity: 88,
    windSpeed: 10,
    aqi: 50,
    aqiStatus: "Baik",
    uvIndex: 4,
    uvStatus: "Sedang",
    feelsLike: 32,
    description: "Hujan gerimis membasahi kota. Persiapkan payung atau jas hujan jika ingin bepergian ke luar rumah.",
    hourly: [
      { time: "08:00", temp: 26, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "11:00", temp: 28, condition: "Berawan", type: "cloudy" },
      { time: "14:00", temp: 29, condition: "Hujan Ringan", type: "rain" },
      { time: "17:00", temp: 27, condition: "Hujan Ringan", type: "rain" },
      { time: "20:00", temp: 26, condition: "Hujan Ringan", type: "rain" },
      { time: "23:00", temp: 25, condition: "Berawan", type: "cloudy" }
    ],
    forecast: [
      { day: "Besok", tempMin: 24, tempMax: 30, condition: "Hujan Ringan", type: "rain" },
      { day: "Lusa", tempMin: 23, tempMax: 29, condition: "Hujan Petir", type: "thunderstorm" },
      { day: "Sabtu", tempMin: 24, tempMax: 31, condition: "Cerah Berawan", type: "partly-cloudy" }
    ]
  },
  {
    id: "yogyakarta",
    city: "Yogyakarta",
    province: "DIY Yogyakarta",
    temp: 31,
    condition: "Cerah",
    type: "sunny",
    humidity: 70,
    windSpeed: 11,
    aqi: 65,
    aqiStatus: "Sedang",
    uvIndex: 8,
    uvStatus: "Sangat Tinggi",
    feelsLike: 34,
    description: "Langit cerah berenergi menyinari Kota Pelajar. Sangat bagus untuk berjalan-jalan di Malioboro.",
    hourly: [
      { time: "08:00", temp: 27, condition: "Cerah", type: "sunny" },
      { time: "11:00", temp: 30, condition: "Cerah", type: "sunny" },
      { time: "14:00", temp: 31, condition: "Cerah", type: "sunny" },
      { time: "17:00", temp: 29, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "20:00", temp: 27, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "23:00", temp: 25, condition: "Cerah", type: "sunny" }
    ],
    forecast: [
      { day: "Besok", tempMin: 23, tempMax: 32, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Lusa", tempMin: 24, tempMax: 31, condition: "Hujan Ringan", type: "rain" },
      { day: "Sabtu", tempMin: 23, tempMax: 32, condition: "Cerah", type: "sunny" }
    ]
  },
  {
    id: "denpasar",
    city: "Denpasar",
    province: "Bali",
    temp: 31,
    condition: "Cerah Berawan",
    type: "partly-cloudy",
    humidity: 72,
    windSpeed: 14,
    aqi: 55,
    aqiStatus: "Sedang",
    uvIndex: 10,
    uvStatus: "Sangat Tinggi",
    feelsLike: 35,
    description: "Hembusan angin pantai yang hangat dengan langit berawan tipis. Hari yang sempurna untuk ke pantai Kuta.",
    hourly: [
      { time: "08:00", temp: 28, condition: "Cerah", type: "sunny" },
      { time: "11:00", temp: 30, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "14:00", temp: 31, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "17:00", temp: 29, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "20:00", temp: 28, condition: "Berawan", type: "cloudy" },
      { time: "23:00", temp: 27, condition: "Cerah", type: "sunny" }
    ],
    forecast: [
      { day: "Besok", tempMin: 25, tempMax: 32, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Lusa", tempMin: 25, tempMax: 32, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Sabtu", tempMin: 24, tempMax: 31, condition: "Hujan Ringan", type: "rain" }
    ]
  },
  {
    id: "makassar",
    city: "Makassar",
    province: "Sulawesi Selatan",
    temp: 30,
    condition: "Hujan Petir",
    type: "thunderstorm",
    humidity: 90,
    windSpeed: 20,
    aqi: 35,
    aqiStatus: "Baik",
    uvIndex: 3,
    uvStatus: "Sedang",
    feelsLike: 34,
    description: "Hujan deras disertai kilat guntur terjadi di pesisir Makassar. Harap waspada dan tetap berteduh di tempat aman.",
    hourly: [
      { time: "08:00", temp: 27, condition: "Berawan", type: "cloudy" },
      { time: "11:00", temp: 29, condition: "Hujan Ringan", type: "rain" },
      { time: "14:00", temp: 30, condition: "Hujan Petir", type: "thunderstorm" },
      { time: "17:00", temp: 28, condition: "Hujan Petir", type: "thunderstorm" },
      { time: "20:00", temp: 27, condition: "Hujan Ringan", type: "rain" },
      { time: "23:00", temp: 26, condition: "Berawan", type: "cloudy" }
    ],
    forecast: [
      { day: "Besok", tempMin: 24, tempMax: 30, condition: "Hujan Ringan", type: "rain" },
      { day: "Lusa", tempMin: 24, tempMax: 31, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Sabtu", tempMin: 23, tempMax: 29, condition: "Hujan Petir", type: "thunderstorm" }
    ]
  },
  {
    id: "balikpapan",
    city: "Balikpapan",
    province: "Kalimantan Timur",
    temp: 28,
    condition: "Berawan",
    type: "cloudy",
    humidity: 82,
    windSpeed: 9,
    aqi: 40,
    aqiStatus: "Baik",
    uvIndex: 6,
    uvStatus: "Tinggi",
    feelsLike: 31,
    description: "Kota Minyak dinaungi awan mendung tipis. Suhu udara cukup nyaman untuk beraktivitas luar ruangan.",
    hourly: [
      { time: "08:00", temp: 25, condition: "Berawan", type: "cloudy" },
      { time: "11:00", temp: 27, condition: "Berawan", type: "cloudy" },
      { time: "14:00", temp: 28, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "17:00", temp: 27, condition: "Berawan", type: "cloudy" },
      { time: "20:00", temp: 26, condition: "Hujan Ringan", type: "rain" },
      { time: "23:00", temp: 25, condition: "Berawan", type: "cloudy" }
    ],
    forecast: [
      { day: "Besok", tempMin: 24, tempMax: 29, condition: "Hujan Ringan", type: "rain" },
      { day: "Lusa", tempMin: 24, tempMax: 30, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Sabtu", tempMin: 23, tempMax: 29, condition: "Berawan", type: "cloudy" }
    ]
  },
  {
    id: "jayapura",
    city: "Jayapura",
    province: "Papua",
    temp: 27,
    condition: "Hujan Ringan",
    type: "rain",
    humidity: 85,
    windSpeed: 12,
    aqi: 30,
    aqiStatus: "Baik",
    uvIndex: 5,
    uvStatus: "Sedang",
    feelsLike: 30,
    description: "Hujan ringan menyegarkan suasana di pesisir Teluk Humbolt. Udara bersih dan sangat segar.",
    hourly: [
      { time: "08:00", temp: 25, condition: "Berawan", type: "cloudy" },
      { time: "11:00", temp: 26, condition: "Hujan Ringan", type: "rain" },
      { time: "14:00", temp: 27, condition: "Hujan Ringan", type: "rain" },
      { time: "17:00", temp: 26, condition: "Berawan", type: "cloudy" },
      { time: "20:00", temp: 25, condition: "Cerah Berawan", type: "partly-cloudy" },
      { time: "23:00", temp: 24, condition: "Cerah Berawan", type: "partly-cloudy" }
    ],
    forecast: [
      { day: "Besok", tempMin: 23, tempMax: 28, condition: "Cerah Berawan", type: "partly-cloudy" },
      { day: "Lusa", tempMin: 24, tempMax: 29, condition: "Berawan", type: "cloudy" },
      { day: "Sabtu", tempMin: 23, tempMax: 28, condition: "Hujan Ringan", type: "rain" }
    ]
  }
];
