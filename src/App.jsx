import React, { useState } from 'react';
import Header from './components/Header/Header';
import CitySelector from './components/CitySelector/CitySelector';
import WeatherCard from './components/WeatherCard/WeatherCard';
import { weatherData } from './data/weatherData';
import styles from './App.module.css';

export default function App() {
  const [selectedCityId, setSelectedCityId] = useState('jakarta');
  const [tempUnit, setTempUnit] = useState('C');

  const activeCity = weatherData.find(city => city.id === selectedCityId) || weatherData[0];

  const handleSelectCity = (cityId) => {
    setSelectedCityId(cityId);
  };

  const toggleTempUnit = () => {
    setTempUnit(prev => (prev === 'C' ? 'F' : 'C'));
  };

  // Simple coordinates for the Interactive Meteorological Radar Map of Indonesia
  const mapCities = [
    { id: 'medan', name: 'Medan', x: '12%', y: '28%' },
    { id: 'jakarta', name: 'Jakarta', x: '28%', y: '68%' },
    { id: 'bandung', name: 'Bandung', x: '31%', y: '73%' },
    { id: 'yogyakarta', name: 'Yogyakarta', x: '35%', y: '77%' },
    { id: 'surabaya', name: 'Surabaya', x: '42%', y: '77%' },
    { id: 'denpasar', name: 'Denpasar', x: '47%', y: '81%' },
    { id: 'balikpapan', name: 'Balikpapan', x: '48%', y: '45%' },
    { id: 'makassar', name: 'Makassar', x: '56%', y: '58%' },
    { id: 'jayapura', name: 'Jayapura', x: '88%', y: '64%' }
  ];

  return (
    <div className={styles.appContainer}>
      <div className={styles.backgroundGlows}>
        <div className={styles.glow1}></div>
        <div className={styles.glow2}></div>
      </div>

      <div className={styles.contentWrapper}>
        <Header />

        <div className={styles.controlBar}>
          <div className={styles.welcomeMessage}>
            <h2>Selamat Datang di Portal Cuaca</h2>
            <p>Sistem visualisasi data cuaca interaktif rekayasa perangkat lunak kelas XI.</p>
          </div>
          
          <div className={styles.unitToggleArea}>
            <span className={styles.unitLabel}>Satuan Suhu</span>
            <button 
              className={styles.toggleButton} 
              onClick={toggleTempUnit}
              title="Klik untuk mengubah Celsius / Fahrenheit"
            >
              <span className={`${styles.toggleLabel} ${tempUnit === 'C' ? styles.activeLabel : ''}`}>°C</span>
              <div className={styles.toggleTrack}>
                <div className={`${styles.toggleKnob} ${tempUnit === 'F' ? styles.knobRight : ''}`}></div>
              </div>
              <span className={`${styles.toggleLabel} ${tempUnit === 'F' ? styles.activeLabel : ''}`}>°F</span>
            </button>
          </div>
        </div>

        <div className={styles.dashboardGrid}>
          {/* Left Column: Selector & Meteorological Map */}
          <div className={styles.leftColumn}>
            <CitySelector 
              cities={weatherData} 
              selectedCityId={selectedCityId} 
              onSelectCity={handleSelectCity} 
            />

            {/* Premium Interactive Meteorological Radar Map */}
            <div className={styles.radarCard}>
              <div className={styles.radarHeader}>
                <div className={styles.radarTitleWrapper}>
                  <div className={styles.radarPulse}></div>
                  <h3 className={styles.radarTitle}>Peta Radar Meteorologi Nusantara</h3>
                </div>
                <span className={styles.radarStatus}>SCANNING...</span>
              </div>

              <div className={styles.radarScreen}>
                {/* Radar Grid and Concentric Circles */}
                <div className={styles.radarGridLines}></div>
                <div className={styles.radarRing1}></div>
                <div className={styles.radarRing2}></div>
                <div className={styles.radarRing3}></div>
                <div className={styles.radarSweep}></div>

                {/* Stylized Indonesia Outline in background */}
                <svg className={styles.indonesiaMapOutline} viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Sumatera */}
                  <path d="M50 30 L180 150 L140 180 L30 60 Z" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="3 3"/>
                  {/* Jawa */}
                  <path d="M190 200 L380 215 L380 230 L190 215 Z" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="3 3"/>
                  {/* Kalimantan */}
                  <path d="M300 60 L410 60 L420 150 L310 150 Z" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="3 3"/>
                  {/* Sulawesi */}
                  <path d="M440 80 L510 80 L490 170 L450 170 Z" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="3 3"/>
                  {/* Papua */}
                  <path d="M680 100 L790 110 L750 220 L660 170 Z" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="3 3"/>
                </svg>

                {/* City Radar Nodes */}
                {mapCities.map((city) => {
                  const cityWeather = weatherData.find(w => w.id === city.id);
                  const isActive = selectedCityId === city.id;
                  return (
                    <div 
                      key={city.id}
                      className={`${styles.radarNode} ${isActive ? styles.activeNode : ''}`}
                      style={{ left: city.x, top: city.y }}
                      onClick={() => handleSelectCity(city.id)}
                      title={`Klik untuk pantau ${city.name}`}
                    >
                      <div className={styles.nodePulse}></div>
                      <div className={styles.nodeCore}></div>
                      
                      {/* Tooltip hovering node */}
                      <div className={styles.nodeTooltip}>
                        <div className={styles.tooltipCity}>{city.name}</div>
                        <div className={styles.tooltipWeather}>
                          {cityWeather ? `${cityWeather.temp}°C | ${cityWeather.condition}` : 'Loading...'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className={styles.radarFooter}>
                <div className={styles.radarLegend}>
                  <span className={styles.legendDot}></span>
                  <span>Pusat Stasiun Pantau BMKG Nusantara</span>
                </div>
                <div className={styles.activeDetails}>
                  Terpilih: <strong>{activeCity.city} ({activeCity.temp}°C)</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High Fidelity Weather Card Display */}
          <div className={styles.rightColumn}>
            <WeatherCard 
              cityData={activeCity} 
              tempUnit={tempUnit} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
