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
  return (
    <div>Weather</div>
  )
}

export default Weather