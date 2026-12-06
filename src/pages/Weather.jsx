import React, { useState } from 'react'
import {
  Search,
  MapPin,
  Droplets,
  Wind,
  CloudSun,
  Sprout,
  Wheat,
  AlertTriangle,
} from 'lucide-react'
function getFarmingAdvisory(days = []) {
  const next7 = days.slice(0, 7)
  if (next7.length === 0) return null

  const totalRainMm = next7.reduce((sum, d) => sum + (Number(d.precip) || 0), 0)
  const rainyDays = next7.filter((d) => (Number(d.precipprob) || 0) >= 50 || (Number(d.precip) || 0) >= 3).length
  const avgTemp =
    next7.reduce((sum, d) => sum + (Number(d.temp) || 0), 0) / next7.length
  const avgHumidity =
    next7.reduce((sum, d) => sum + (Number(d.humidity) || 0), 0) / next7.length
  const heavyStorm = next7.some((d) => (Number(d.precip) || 0) >= 35 || (Number(d.windspeed) || 0) >= 45)

  if (heavyStorm) {
    return {
      status: 'Caution — Severe Weather Expected',
      badge: 'Delay Field Operations',
      tone: 'warning',
      plantingVerdict: 'Wait until heavy rain/wind passes to prevent seed washout.',
      harvestVerdict: 'Harvest mature crops early if dry today; secure storage.',
      summary: `Forecast shows ${totalRainMm.toFixed(1)} mm total rainfall with strong winds or heavy downpours in the next 7 days.`,
    }
  }

  const goodForPlanting =
    (rainyDays >= 2 || totalRainMm >= 15) && avgTemp >= 15 && avgTemp <= 32

  const goodForHarvesting =
    rainyDays <= 1 && totalRainMm < 8 && avgHumidity < 78

  if (goodForPlanting && !goodForHarvesting) {
    return {
      status: 'Good Time to Plant',
      badge: 'Ideal Planting Window',
      tone: 'plant',
      plantingVerdict: `Favorable (${rainyDays} rainy days, ~${totalRainMm.toFixed(1)} mm expected, avg ${Math.round(avgTemp)}°C).`,
      harvestVerdict: 'Not ideal for drying grains; harvest only between showers.',
      summary: 'Consistent soil moisture and mild temperatures support strong seed germination and early root establishment.',
    }
  }

  if (goodForHarvesting) {
    return {
      status: 'Good Time to Harvest',
      badge: 'Ideal Harvest Window',
      tone: 'harvest',
      plantingVerdict: 'Dry spell ahead—plant only if drip or furrow irrigation is ready.',
      harvestVerdict: `Favorable (only ${totalRainMm.toFixed(1)} mm rain expected, ${Math.round(avgHumidity)}% avg humidity).`,
      summary: 'Dry skies and low rainfall risk allow safe harvesting, threshing, and sun-drying with minimal post-harvest rot.',
    }
  }

  return {
    status: 'Land Preparation & Monitoring',
    badge: 'Mixed Conditions',
    tone: 'neutral',
    plantingVerdict: 'Prepare seedbeds and apply basal manure; wait for steadier rain.',
    harvestVerdict: 'Monitor daily rain probability before cutting or drying crops.',
    summary: `Next 7 days show ${totalRainMm.toFixed(1)} mm expected rainfall across ${rainyDays} wet day(s) at ${Math.round(avgTemp)}°C average.`,
  }
}

function Weather() {
   const [city, setCity] = useState('Nairobi, Kenya')
  const [range, setRange] = useState('current') // 'current' | 'week' | 'month'
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY =
    import.meta.env.VITE_VISUAL_CROSSING_API_KEY ||
    import.meta.env.VITE_WEATHER_API_KEY

  const fetchWeather = async (e) => {
    e.preventDefault()

    const query = city.trim()
    if (!query) {
      setError('Please enter a city')
      return
    }

    if (!API_KEY) {
      setError('Missing Visual Crossing API key in .env')
      return
    }

    setLoading(true)
    setError('')

    const dateSegment = range === 'month' ? '/next30days' : ''

    try {
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(
        query
      )}${dateSegment}?unitGroup=metric&include=days,current&key=${encodeURIComponent(
        API_KEY
      )}&contentType=json`

      const response = await fetch(url)

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || 'Unable to fetch weather')
      }

      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message || 'Unable to fetch weather')
    } finally {
      setLoading(false)
    }
  }

  const current = weather?.currentConditions
  const allDays = weather?.days || []
  const advisory = getFarmingAdvisory(allDays)

  const forecastDays =
    range === 'week'
      ? allDays.slice(0, 7)
      : range === 'month'
        ? allDays.slice(0, 30)
        : []

  const displayedLocation = weather?.resolvedAddress || city.trim() || 'Nairobi, Kenya'
  const displayedTemp =
    current?.temp !== undefined ? `${Math.round(current.temp)}°C` : '24°C'
  const displayedCondition = current?.conditions || 'Partly Cloudy'
  const displayedHumidity =
    current?.humidity !== undefined ? `${Math.round(current.humidity)}%` : '68%'
  const displayedWind =
    current?.windspeed !== undefined
      ? `${Math.round(current.windspeed)} km/h`
      : '14 km/h'
  return (
   <div className="w-full bg-[#eef9ee] text-slate-900">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12 flex items-center justify-center">
        <div
          className={`w-full bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-emerald-900/10 ${
            range === 'current' ? 'max-w-xl' : 'max-w-4xl'
          }`}
        >
          <h1 className="text-lg sm:text-xl font-bold text-center text-slate-900 mb-5">
            Weather &amp; Farm Timing Forecast
          </h1>

          {/* Range Tabs */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {[
              { id: 'current', label: 'Current' },
              { id: 'week', label: '7-Day Week' },
              { id: 'month', label: '30-Day Month' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRange(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  range === tab.id
                    ? 'bg-[#0d6e32] text-white'
                    : 'bg-[#e6f6e6] text-[#0d6e32] hover:bg-[#d5eed5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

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
              disabled={loading}
              className="bg-[#0d6e32] hover:bg-[#095626] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-lg transition-colors shrink-0 cursor-pointer"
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

          {/* Planting vs Harvesting Decision Banner */}
          {!loading && advisory && (
            <div
              className={`mb-6 rounded-xl p-4 border space-y-3 ${
                advisory.tone === 'plant'
                  ? 'bg-emerald-50 border-emerald-300'
                  : advisory.tone === 'harvest'
                    ? 'bg-amber-50 border-amber-300'
                    : advisory.tone === 'warning'
                      ? 'bg-red-50 border-red-300'
                      : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {advisory.tone === 'plant' && (
                    <Sprout className="w-5 h-5 text-[#0d6e32] shrink-0" />
                  )}
                  {advisory.tone === 'harvest' && (
                    <Wheat className="w-5 h-5 text-amber-700 shrink-0" />
                  )}
                  {(advisory.tone === 'warning' || advisory.tone === 'neutral') && (
                    <AlertTriangle className="w-5 h-5 text-slate-700 shrink-0" />
                  )}
                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {advisory.status}
                  </h2>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-slate-800 border border-slate-200">
                  {advisory.badge}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {advisory.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <div className="bg-white/90 rounded-lg p-3 border border-slate-200/70">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0d6e32] flex items-center gap-1">
                    <Sprout className="w-3.5 h-3.5" />
                    <span>Planting Outlook</span>
                  </p>
                  <p className="text-xs text-slate-700 mt-1">
                    {advisory.plantingVerdict}
                  </p>
                </div>

                <div className="bg-white/90 rounded-lg p-3 border border-slate-200/70">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1">
                    <Wheat className="w-3.5 h-3.5" />
                    <span>Harvesting Outlook</span>
                  </p>
                  <p className="text-xs text-slate-700 mt-1">
                    {advisory.harvestVerdict}
                  </p>
                </div>
              </div>
            </div>
          )}

          {!loading && range === 'current' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e6f6e6] flex items-center justify-center mb-3">
                <CloudSun className="w-7 h-7 text-[#0d6e32]" />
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

          {!loading && range !== 'current' && (
            <div>
              {forecastDays.length === 0 ? (
                <p className="text-center text-xs text-slate-500 py-4">
                  Click <strong>Search</strong> to load the{' '}
                  {range === 'week' ? '7-day' : '30-day'} forecast for {displayedLocation}.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {forecastDays.map((day) => (
                    <div
                      key={day.datetime}
                      className="bg-[#e6f6e6] rounded-xl p-3.5 space-y-1.5 border border-emerald-900/5"
                    >
                      <p className="text-xs font-bold text-[#0d6e32]">
                        {day.datetime}
                      </p>
                      <p className="text-sm font-extrabold text-slate-900">
                        {Math.round(day.tempmax)}°C{' '}
                        <span className="text-xs font-medium text-slate-500">
                          / {Math.round(day.tempmin)}°C
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-700 line-clamp-2">
                        {day.conditions}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Rain chance: {Math.round(day.precipprob ?? 0)}% · {day.precip ?? 0} mm
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Weather