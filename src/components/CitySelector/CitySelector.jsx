import React, { useState } from 'react';
import styles from './CitySelector.module.css';

export default function CitySelector({ cities, selectedCityId, onSelectCity }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeCity = cities.find(c => c.id === selectedCityId) || cities[0];

  const filteredCities = cities.filter(city =>
    city.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.province.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (cityId) => {
    onSelectCity(cityId);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className={styles.selectorWrapper}>
      {/* Quick Select Quick-Chips for instant high-end interactive navigation */}
      <div className={styles.quickChips}>
        <span className={styles.quickLabel}>Pintas:</span>
        <div className={styles.chipsScroll}>
          {cities.map((city) => (
            <button
              key={city.id}
              onClick={() => onSelectCity(city.id)}
              className={`${styles.chip} ${selectedCityId === city.id ? styles.activeChip : ''}`}
            >
              {city.city}
            </button>
          ))}
        </div>
      </div>

      {/* Main Glassmorphic Dropdown */}
      <div className={styles.dropdownContainer}>
        <label className={styles.inputLabel}>Pilih Wilayah Pantauan</label>
        
        <div className={styles.dropdownTrigger} onClick={() => setIsOpen(!isOpen)}>
          <div className={styles.triggerContent}>
            <span className={styles.pinIcon}>📍</span>
            <div>
              <span className={styles.selectedCityName}>{activeCity.city}</span>
              <span className={styles.selectedCityProvince}>{activeCity.province}</span>
            </div>
          </div>
          <svg 
            className={`${styles.chevronIcon} ${isOpen ? styles.chevronOpen : ''}`} 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {isOpen && (
          <div className={styles.dropdownMenu}>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Cari kota atau provinsi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className={styles.searchInput}
                autoFocus
              />
            </div>
            
            <div className={styles.optionsList}>
              {filteredCities.length > 0 ? (
                filteredCities.map((city) => (
                  <div
                    key={city.id}
                    className={`${styles.optionItem} ${selectedCityId === city.id ? styles.activeOption : ''}`}
                    onClick={() => handleSelect(city.id)}
                  >
                    <div className={styles.optionInfo}>
                      <span className={styles.optionCity}>{city.city}</span>
                      <span className={styles.optionProvince}>{city.province}</span>
                    </div>
                    <span className={styles.optionTemp}>{city.temp}°C</span>
                  </div>
                ))
              ) : (
                <div className={styles.noResults}>Kota tidak ditemukan</div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Background Overlay to close dropdown */}
      {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)} />}
    </div>
  );
}
