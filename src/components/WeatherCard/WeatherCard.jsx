import React from 'react';
import styles from './WeatherCard.module.css';

// Animated Weather SVGs
const WeatherIcon = ({ type, size = 64 }) => {
  switch (type) {
    case 'sunny':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={styles.iconSunny}>
          <circle cx="12" cy="12" r="5" fill="#facc15" className={styles.sunBody} />
          <path d="M12 2V4M12 20V22M4 12H2M22 12H20M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07M19.07 19.07L17.66 17.66M6.34 4.93L4.93 6.34" 
            stroke="#facc15" strokeWidth="2" strokeLinecap="round" className={styles.sunRays} />
        </svg>
      );
    case 'partly-cloudy':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={styles.iconPartlyCloudy}>
          <circle cx="15" cy="9" r="3" fill="#fbbf24" className={styles.sunBehind} />
          <path d="M19.07 3.93L17.66 5.34M22 9H20M19.07 14.07L17.66 12.66" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" className={styles.sunBehindRays} />
          <path d="M19 16.5C19 14.57 17.43 13 15.5 13C14.74 13 14.04 13.24 13.47 13.66C12.75 12.08 11.13 11 9.25 11C6.63 11 4.5 13.13 4.5 15.75C4.5 16.03 4.52 16.31 4.57 16.58C2.56 16.92 1 18.66 1 20.75C1 23.09 2.91 25 5.25 25H18.75C21.09 25 23 23.09 23 20.75C23 18.57 21.34 16.78 19 16.5Z" 
            fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" className={styles.cloudFront} />
        </svg>
      );
    case 'cloudy':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={styles.iconCloudy}>
          <path d="M5.5 16.5C5.5 14.57 7.07 13 9 13C9.76 13 10.46 13.24 11.03 13.66C11.75 12.08 13.37 11 15.25 11C17.87 11 20 13.13 20 15.75C20 16.03 19.98 16.31 19.93 16.58C21.94 16.92 23.5 18.66 23.5 20.75C23.5 23.09 21.59 25 19.25 25H5.75C3.41 25 1.5 23.09 1.5 20.75C1.5 18.57 3.16 16.78 5.5 16.5Z" 
            fill="#94a3b8" stroke="#64748b" strokeWidth="1" className={styles.cloudBack} />
          <path d="M19 16.5C19 14.57 17.43 13 15.5 13C14.74 13 14.04 13.24 13.47 13.66C12.75 12.08 11.13 11 9.25 11C6.63 11 4.5 13.13 4.5 15.75C4.5 16.03 4.52 16.31 4.57 16.58C2.56 16.92 1 18.66 1 20.75C1 23.09 2.91 25 5.25 25H18.75C21.09 25 23 23.09 23 20.75C23 18.57 21.34 16.78 19 16.5Z" 
            fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" className={styles.cloudFront} />
        </svg>
      );
    case 'rain':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={styles.iconRain}>
          <path d="M19 13C19 11.07 17.43 9.5 15.5 9.5C14.74 9.5 14.04 9.74 13.47 10.16C12.75 8.58 11.13 7.5 9.25 7.5C6.63 7.5 4.5 9.63 4.5 12.25C4.5 12.53 4.52 12.81 4.57 13.08C2.56 13.42 1 15.16 1 17.25C1 19.59 2.91 21.5 5.25 21.5H18.75C21.09 21.5 23 19.59 23 17.25C23 15.07 21.34 13.28 19 13Z" 
            fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
          <path d="M8 23L7 25M12 23L11 25M16 23L15 25M10 24L9 26M14 24L13 26" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" className={styles.rainDrops} />
        </svg>
      );
    case 'thunderstorm':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={styles.iconThunderstorm}>
          <path d="M19 13C19 11.07 17.43 9.5 15.5 9.5C14.74 9.5 14.04 9.74 13.47 10.16C12.75 8.58 11.13 7.5 9.25 7.5C6.63 7.5 4.5 9.63 4.5 12.25C4.5 12.53 4.52 12.81 4.57 13.08C2.56 13.42 1 15.16 1 17.25C1 19.59 2.91 21.5 5.25 21.5H18.75C21.09 21.5 23 19.59 23 17.25C23 15.07 21.34 13.28 19 13Z" 
            fill="#475569" stroke="#334155" strokeWidth="1" />
          <path d="M8 22L7 24M16 22L15 24" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" className={styles.rainDrops} />
          <path d="M12 20L10 23H13L11 26" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.lightning} />
        </svg>
      );
    case 'mist':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={styles.iconMist}>
          <path d="M4 10H20M2 13H22M5 16H19M7 19H17" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" className={styles.mistLines} />
        </svg>
      );
    default:
      return null;
  }
};

export default function WeatherCard({ cityData, tempUnit }) {
  if (!cityData) return <div className={styles.noData}>Pilih kota untuk melihat informasi cuaca</div>;

  // Temperature conversion helper
  const formatTemp = (celsiusVal) => {
    if (tempUnit === 'F') {
      return Math.round((celsiusVal * 9) / 5 + 32);
    }
    return celsiusVal;
  };

  const getAqiColor = (status) => {
    switch (status) {
      case 'Baik': return styles.aqiGreen;
      case 'Sedang': return styles.aqiYellow;
      default: return styles.aqiRed;
    }
  };

  const getUvColor = (status) => {
    switch (status) {
      case 'Sedang': return styles.uvGreen;
      case 'Tinggi': return styles.uvOrange;
      default: return styles.uvRed; // Sangat Tinggi / Ekstrem
    }
  };

  return (
    <div className={`${styles.cardContainer} ${styles[cityData.type]}`}>
      {/* 1. Main Weather Section */}
      <div className={styles.mainCard}>
        <div className={styles.cardHeader}>
          <div className={styles.titleArea}>
            <span className={styles.provinceBadge}>{cityData.province}</span>
            <h2 className={styles.cityName}>{cityData.city}</h2>
          </div>
          <div className={styles.tempUnitDisplay}>
            {tempUnit === 'C' ? '°C' : '°F'}
          </div>
        </div>

        <div className={styles.cardBody}>
          <div className={styles.weatherVisual}>
            <WeatherIcon type={cityData.type} size={110} />
            <div className={styles.conditionText}>{cityData.condition}</div>
          </div>

          <div className={styles.tempContainer}>
            <span className={styles.temperature}>{formatTemp(cityData.temp)}</span>
            <span className={styles.degreeSymbol}>°</span>
          </div>
        </div>

        <p className={styles.weatherDescription}>{cityData.description}</p>
      </div>

      {/* 2. Detailed Grid Tiles */}
      <div className={styles.detailsGrid}>
        <div className={styles.detailTile}>
          <div className={styles.tileHeader}>
            <span className={styles.tileIcon}>🌡️</span>
            <span className={styles.tileTitle}>Terasa Seperti</span>
          </div>
          <div className={styles.tileValue}>{formatTemp(cityData.feelsLike)}°{tempUnit}</div>
          <div className={styles.tileMeta}>Sensasi termal di kulit</div>
        </div>

        <div className={styles.detailTile}>
          <div className={styles.tileHeader}>
            <span className={styles.tileIcon}>💧</span>
            <span className={styles.tileTitle}>Kelembaban</span>
          </div>
          <div className={styles.tileValue}>{cityData.humidity}%</div>
          <div className={styles.tileMeta}>Kandungan uap air</div>
        </div>

        <div className={styles.detailTile}>
          <div className={styles.tileHeader}>
            <span className={styles.tileIcon}>💨</span>
            <span className={styles.tileTitle}>Kecepatan Angin</span>
          </div>
          <div className={styles.tileValue}>{cityData.windSpeed} km/j</div>
          <div className={styles.tileMeta}>Arah hembusan normal</div>
        </div>

        <div className={styles.detailTile}>
          <div className={styles.tileHeader}>
            <span className={styles.tileIcon}>☀️</span>
            <span className={styles.tileTitle}>Indeks UV</span>
          </div>
          <div className={styles.tileValue}>
            {cityData.uvIndex}
            <span className={`${styles.statusPill} ${getUvColor(cityData.uvStatus)}`}>
              {cityData.uvStatus}
            </span>
          </div>
          <div className={styles.tileMeta}>Paparan sinar matahari</div>
        </div>

        <div className={`${styles.detailTile} ${styles.fullWidthTile}`}>
          <div className={styles.tileHeader}>
            <span className={styles.tileIcon}>🍃</span>
            <span className={styles.tileTitle}>Kualitas Udara (AQI)</span>
          </div>
          <div className={styles.aqiContent}>
            <div className={styles.aqiPrimary}>
              <span className={styles.tileValue}>{cityData.aqi}</span>
              <span className={`${styles.statusPill} ${getAqiColor(cityData.aqiStatus)}`}>
                {cityData.aqiStatus}
              </span>
            </div>
            {/* Custom high fidelity AQI indicator bar */}
            <div className={styles.aqiBarBackground}>
              <div 
                className={`${styles.aqiBarValue} ${getAqiColor(cityData.aqiStatus)}`} 
                style={{ width: `${Math.min(100, (cityData.aqi / 150) * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Hourly Forecast */}
      <div className={styles.hourlyContainer}>
        <h3 className={styles.sectionTitle}>Prakiraan Cuaca Per Jam</h3>
        <div className={styles.hourlyList}>
          {cityData.hourly.map((h, i) => (
            <div key={i} className={styles.hourlyItem}>
              <span className={styles.hourlyTime}>{h.time}</span>
              <WeatherIcon type={h.type} size={28} />
              <span className={styles.hourlyTemp}>{formatTemp(h.temp)}°</span>
              <span className={styles.hourlyCond}>{h.condition}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 3-Day Forecast */}
      <div className={styles.forecastContainer}>
        <h3 className={styles.sectionTitle}>Prakiraan Harian</h3>
        <div className={styles.forecastList}>
          {cityData.forecast.map((f, i) => (
            <div key={i} className={styles.forecastItem}>
              <span className={styles.forecastDay}>{f.day}</span>
              <div className={styles.forecastMid}>
                <WeatherIcon type={f.type} size={26} />
                <span className={styles.forecastCondition}>{f.condition}</span>
              </div>
              <div className={styles.forecastTempRange}>
                <span className={styles.minTemp}>{formatTemp(f.tempMin)}°</span>
                <div className={styles.tempRangeBar}></div>
                <span className={styles.maxTemp}>{formatTemp(f.tempMax)}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
