import {
  Search,
  ArrowRight,
  Droplets,
  Thermometer,
  Sprout,
  Mountain,
  Award,
  Layers,
  MessageSquare,
  Play,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cropGuides } from '../data/cropGuides'
import avocadoImg from '../assets/avocado.jpeg'
import beansImg from '../assets/beans.jpeg'
import maizeImg from '../assets/maize.jpeg'
import onionImg from '../assets/onion.jpeg'
import potatoesImg from '../assets/potatoes.jpeg'
import tomatoesImg from '../assets/tomatoes.jpeg'
import React, { useEffect, useState } from 'react'
import {
  cropGuides as staticCropGuides,
  getMetricIcon,
  DEFAULT_CROP_IMAGE,
} from '../data/cropGuides'
import { watchCropGuides } from '../firebase'


function CropGuides() {
  const [searchQuery, setSearchQuery] = useState('')
  const [assistantQuestion, setAssistantQuestion] = useState('')
  const [submittedNotice, setSubmittedNotice] = useState('')
  const [remoteGuides, setRemoteGuides] = useState([])
useEffect(() => {
    const unsubscribe = watchCropGuides(setRemoteGuides)
    return unsubscribe
  }, [])

  const allGuides = [...remoteGuides, ...staticCropGuides].filter(
    (item, idx, arr) => arr.findIndex((g) => g.id === item.id) === idx
  )

  const filteredGuides = allGuides.filter((guide) => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return true
    return (
      guide.title.toLowerCase().includes(query) ||
      guide.category.toLowerCase().includes(query) ||
      guide.varieties.toLowerCase().includes(query) ||
      guide.zone.toLowerCase().includes(query) ||
      guide.description.toLowerCase().includes(query)
    )
  })

  const handleAssistantSubmit = (e) => {
    e.preventDefault()
    if (!assistantQuestion.trim()) return
    setSubmittedNotice(`Agronomy query queued: "${assistantQuestion.trim()}"`)
    setAssistantQuestion('')
  }

  return (
    <div className="w-full bg-[#eaf8ea] text-slate-900">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 pb-10 lg:pt-8 lg:pb-12 space-y-7 lg:space-y-8">
        {/* Page Header & Search */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Crop Guides &amp; Farming Knowledge
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              Learn how to plant, manage, and protect your crops for healthier harvests with precision agronomic guidance tailored to East African microclimates.
            </p>
          </div>

          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for a crop... (e.g. Maize, Avocado, Potato, Rosecoco beans)"
              aria-label="Search for a crop"
              className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-xl bg-white border border-emerald-900/10 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d] shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
            />
          </div>
        </section>

        {/* Popular Kenyan Crop Guides Grid */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Popular Kenyan Crop Guides
              </h2>
              <p className="text-xs text-slate-500">
                Validated agronomic profiles curated by agricultural extension experts.
              </p>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              Sorted by: Field Popularity
            </span>
          </div>

          {filteredGuides.length === 0 ? (
            <div className="bg-white rounded-xl border border-emerald-900/10 p-8 text-center space-y-2">
              <p className="text-sm font-bold text-slate-900">No matching crop guides found</p>
              <p className="text-xs text-slate-500">
                Try searching for Maize, Tomatoes, Beans, Potatoes, Avocado, or Bulb Onions.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
              {filteredGuides.map((crop) => {
                const MetricIcon = getMetricIcon(crop)
                return (
                  <article
                    key={crop.docId || crop.id}
                    className="bg-white rounded-xl border border-emerald-900/10 overflow-hidden flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#157f3d]/40 transition-colors"
                  >
                    <div>
                      <div className="relative h-44 sm:h-40 w-full bg-slate-100 overflow-hidden">
                        <img
                          src={crop.image || DEFAULT_CROP_IMAGE}
                          alt={crop.title}
                          className="w-full h-full object-cover"
                        />
                        {crop.badge && (
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#157f3d] text-white text-[10px] font-semibold shadow-2xs">
                            {crop.badge}
                          </span>
                        )}

                        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-md bg-slate-900/75 text-white text-[10px] font-medium">
                          {crop.duration}
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-wider uppercase">
                          <span className="text-[#157f3d]">{crop.category}</span>
                          <span className="text-slate-400 font-medium normal-case">
                            {crop.zone}
                          </span>
                        </div>

                        <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {crop.title}
                        </h3>

                        <p className="text-[11px] font-medium text-slate-500">
                          {crop.varieties}
                        </p>

                        <p className="text-xs leading-relaxed text-slate-600 pt-0.5">
                          {crop.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 py-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                        <MetricIcon className="w-3.5 h-3.5 text-[#157f3d] shrink-0" />
                        <span>{crop.metricText}</span>
                      </span>

                     <Link
  to={`/CropGuides/${crop.id}`}
  className="inline-flex items-center gap-1 font-bold text-[#157f3d] hover:text-[#116932] transition-colors"
>
  <span>View Guide</span>
  <ArrowRight className="w-3.5 h-3.5" />
</Link>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>


        {/* Integrated Agricultural Services Header */}
        <section className="pt-2 space-y-1">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Integrated Agricultural Services
          </h2>
          <p className="text-xs text-slate-500">
            Connected operational telemetry and expert extension networks.
          </p>
        </section>
      </div>
    </div>
  )
}

export default CropGuides