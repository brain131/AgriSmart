// src/pages/CropGuideDetail.jsx
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, CheckCircle2 } from 'lucide-react'
import { cropGuides } from '../data/cropGuides'

function CropGuideDetail() {
  const { cropId } = useParams()
  const crop = cropGuides.find((item) => item.id === cropId)

  if (!crop) {
    return (
      <div className="w-full bg-[#eaf8ea] text-slate-900">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12">
          <div className="bg-white rounded-2xl border border-emerald-900/10 p-8 max-w-xl space-y-4">
            <h1 className="text-xl font-extrabold text-slate-900">Crop guide not found</h1>
            <p className="text-xs sm:text-sm text-slate-600">
              We could not find a guide matching &ldquo;{cropId}&rdquo;.
            </p>
            <Link
              to="/CropGuides"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#157f3d] text-white text-xs font-semibold hover:bg-[#116932] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Crop Guides</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const MetricIcon = crop.metricIcon

  return (
    <div className="w-full bg-[#eaf8ea] text-slate-900">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 pb-12 lg:pt-8 space-y-6">
        <Link
          to="/CropGuides"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#157f3d] hover:text-[#116932]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all Crop Guides</span>
        </Link>

        <article className="bg-white rounded-2xl border border-emerald-900/10 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="relative h-56 sm:h-72 w-full bg-slate-100">
            <img
              src={crop.image}
              alt={crop.title}
              className="w-full h-full object-cover"
            />
            {crop.badge && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#157f3d] text-white text-[11px] font-semibold">
                {crop.badge}
              </span>
            )}
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold tracking-wider uppercase text-[#157f3d]">
                  {crop.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#157f3d]" />
                  {crop.zone}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-[#157f3d]" />
                  {crop.duration}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <MetricIcon className="w-3.5 h-3.5 text-[#157f3d]" />
                  {crop.metricText}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {crop.title}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Recommended varieties: {crop.varieties}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                {crop.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#eaf8ea]/70 border border-emerald-900/10 space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#157f3d]">
                  Spacing &amp; Planting
                </h2>
                <p className="text-xs sm:text-sm text-slate-700">{crop.spacing}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#eaf8ea]/70 border border-emerald-900/10 space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#157f3d]">
                  Soil &amp; pH Requirement
                </h2>
                <p className="text-xs sm:text-sm text-slate-700">{crop.soil}</p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Field Management Steps
              </h2>
              <ul className="space-y-2.5">
                {crop.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#157f3d] shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default CropGuideDetail