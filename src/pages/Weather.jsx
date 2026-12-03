import React, { useState } from 'react'
import { Search, MapPin, Droplets, Wind, CloudSun } from 'lucide-react'

function Weather() {
  const [city, setCity] = useState('Nairobi, Kenya')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

  const fetchWeather = async (e) => {
    e.preventDefault()

    if (!city.trim()) {
      setError('Please enter a city')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch weather')
      }

      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const displayedLocation = weather
    ? `${weather.name}, ${weather.sys?.country || ''}`.replace(/,\s*$/, '')
    : city.trim() || 'Nairobi, Kenya'

  const displayedTemp = weather
    ? `${Math.round(weather.main.temp)}°C`
    : '24°C'

  const displayedCondition = weather
    ? weather.weather?.[0]?.description || 'Partly Cloudy'
    : 'Partly Cloudy'

  const displayedHumidity = weather
    ? `${weather.main.humidity}%`
    : '68%'

  const displayedWind = weather
    ? `${Math.round(weather.wind.speed * 3.6)} km/h`
    : '14 km/h'

  return (
    <div className="w-full bg-[#eef9ee] text-slate-900">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12 flex items-center justify-center">
        <div className="w-full max-w-md sm:max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-emerald-900/10">
          <h1 className="text-lg sm:text-xl font-bold text-center text-slate-900 mb-5">
            Weather Forecast
          </h1>

          <form onSubmit={fetchWeather} className="flex items-center gap-2.5 mb-5">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Nairobi, Kenya"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                aria-label="Enter city"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#e6f6e6] text-xs sm:text-sm text-slate-800 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-[#0d6e32]/30"
              />
            </div>

            <button
              type="submit"
              className="bg-[#0d6e32] hover:bg-[#095626] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>

          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0d6e32] mb-4">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{displayedLocation}</span>
          </div>

          {loading && (
            <p className="text-center text-xs text-slate-500 py-3">Loading weather...</p>
          )}

          {error && (
            <p className="text-red-600 text-xs text-center py-2">{error}</p>
          )}

          {!loading && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e6f6e6] flex items-center justify-center mb-3">
                {weather?.weather?.[0]?.icon ? (
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt={displayedCondition}
                    className="w-12 h-12 object-contain"
                  />
                ) : (
                  <CloudSun className="w-7 h-7 text-[#0d6e32]" />
                )}
              </div>

              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {displayedTemp}
              </p>

              <p className="capitalize text-xs sm:text-sm text-slate-500 mt-1">
                {displayedCondition}
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6">
                <div className="bg-[#e6f6e6] py-4 px-3 rounded-xl flex flex-col items-center justify-center gap-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0d6e32]">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>HUMIDITY</span>
                  </div>
                  <p className="text-base sm:text-lg font-extrabold text-slate-900">
                    {displayedHumidity}
                  </p>
                </div>

                <div className="bg-[#e6f6e6] py-4 px-3 rounded-xl flex flex-col items-center justify-center gap-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0d6e32]">
                    <Wind className="w-3.5 h-3.5" />
                    <span>WIND SPEED</span>
                  </div>
                  <p className="text-base sm:text-lg font-extrabold text-slate-900">
                    {displayedWind}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Weather