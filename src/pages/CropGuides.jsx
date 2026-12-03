import React, { useState } from 'react'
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

import avocadoImg from '../assets/avocado.jpeg'
import beansImg from '../assets/beans.jpeg'
import maizeImg from '../assets/maize.jpeg'
import onionImg from '../assets/onion.jpeg'
import potatoesImg from '../assets/potatoes.jpeg'
import tomatoesImg from '../assets/tomatoes.jpeg'

function CropGuides() {
  const [searchQuery, setSearchQuery] = useState('')
  const [assistantQuestion, setAssistantQuestion] = useState('')
  const [submittedNotice, setSubmittedNotice] = useState('')

  const cropGuides = [
    {
      id: 'maize',
      badge: 'Currently Inspected',
      duration: '120-150 Days',
      category: 'CEREALS & GRAINS',
      zone: 'Highland & Medium',
      title: 'Maize (Mahindi)',
      varieties: 'H614 / Katumani / SC Duma 43',
      description:
        'National food security staple. Optimized for 30-40 bags per acre with high-tilth seedbed preparation.',
      metricIcon: Droplets,
      metricText: '600-1200mm',
      image: maizeImg,
    },
    {
      id: 'tomatoes',
      badge: '',
      duration: '75-90 Days',
      category: 'VEGETABLES',
      zone: 'Open & Greenhouse',
      title: 'Tomatoes (Nyanya)',
      varieties: 'Anna F1 / Rio Grande / Rambo F1',
      description:
        'High commercial value vegetable requiring precision stake trellising, nursery hygiene, and preventative...',
      metricIcon: Thermometer,
      metricText: '20-27°C',
      image: tomatoesImg,
    },
    {
      id: 'beans',
      badge: '',
      duration: '65-80 Days',
      category: 'LEGUMES & PULSES',
      zone: 'Short Rains Ready',
      title: 'Beans (Maharagwe)',
      varieties: 'Rosecoco / GLP 2 / Mwitemania',
      description:
        'Essential nitrogen-fixing crop for intercropping rotations. Highly responsive to phosphorus fertilizer...',
      metricIcon: Sprout,
      metricText: 'Biofix Inoculant',
      image: beansImg,
    },
    {
      id: 'potatoes',
      badge: '',
      duration: '90-120 Days',
      category: 'TUBERS',
      zone: 'Nyandarua & Meru',
      title: 'Potatoes (Viazi Mviringo)',
      varieties: 'Shangi / Dutch Robijn / Unica',
      description:
        'Top highland commercial crop. Requires certified disease-free seed tubers, rigorous earthing up...',
      metricIcon: Mountain,
      metricText: '1,600-2,800m',
      image: potatoesImg,
    },
    {
      id: 'avocado',
      badge: '',
      duration: 'Perennial Tree',
      category: 'EXPORT FRUITS',
      zone: 'Central & Rift Valley',
      title: 'Avocado (Parachichi)',
      varieties: 'Hass Export Grade / Fuerte',
      description:
        'Global export powerhouse. Strict adherence to 5m x 5m or 6m x 6m spacing, certified rootstock grafting...',
      metricIcon: Award,
      metricText: 'Export Grade A',
      image: avocadoImg,
    },
    {
      id: 'onions',
      badge: '',
      duration: '120-160 Days',
      category: 'VEGETABLES',
      zone: 'Kajiado & Naivasha',
      title: 'Bulb Onions (Kitunguu)',
      varieties: 'Red Bombay / Red Creole / Jambar F1',
      description:
        'Profitable bulb production using precision raised beds, nursery transplant curing, drip fertigation, and...',
      metricIcon: Layers,
      metricText: 'Drip Preferred',
      image: onionImg,
    },
  ]


  const filteredGuides = cropGuides.filter((guide) => {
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
                const MetricIcon = crop.metricIcon
                return (
                  <article
                    key={crop.id}
                    className="bg-white rounded-xl border border-emerald-900/10 overflow-hidden flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#157f3d]/40 transition-colors"
                  >
                    <div>
                      <div className="relative h-44 sm:h-40 w-full bg-slate-100 overflow-hidden">
                        <img
                          src={crop.image}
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

                      <a
                        href="#ai-assistant"
                        className="inline-flex items-center gap-1 font-bold text-[#157f3d] hover:text-[#116932] transition-colors"
                      >
                        <span>View Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* Need Help With Your Crop? Banner */}
        <section id="ai-assistant">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0f5129] via-[#176b36] to-[#28823e] text-white p-6 sm:p-8 lg:p-10 shadow-md">
            <div
              aria-hidden="true"
              className="hidden sm:flex w-36 h-36 rounded-full border-4 border-white/10 text-white/10 text-6xl font-extrabold items-center justify-center absolute -right-4 top-1/2 -translate-y-1/2 pointer-events-none select-none"
            >
              ?
            </div>

            <div className="relative z-10 max-w-2xl space-y-3.5">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Need Help With Your Crop?
                </h2>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed max-w-xl">
                  Ask our AI Farming Assistant for instant, field-specific guidance on crop diseases, pest outbreak treatments, fertilizer balancing, and ecological compliance.
                </p>
              </div>

              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/90 pt-1">
                RECOMMENDED INQUIRIES FOR YOUR REG
              </p>

              <form
                onSubmit={handleAssistantSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
              >
                <div className="relative flex-1">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={assistantQuestion}
                    onChange={(e) => setAssistantQuestion(e.target.value)}
                    placeholder="Type your agronomy question... (e.g. Can I mix foliar fertilizer with p"
                    aria-label="Type your agronomy question"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0b3d1e] hover:bg-[#082e17] text-white text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                >
                  <span>Ask AI Assistant</span>
                  <Play className="w-3 h-3 fill-white" />
                </button>
              </form>

              {submittedNotice && (
                <p className="text-[11px] text-emerald-100 font-medium pt-0.5">
                  {submittedNotice}
                </p>
              )}
            </div>
          </div>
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