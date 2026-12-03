import React from 'react'
import {
  ArrowRight,
  Star,
  Sparkles,
  Check,
  Calendar,
} from 'lucide-react'
import farmImg from '../assets/farm.jpg'
import diagonise from '../assets/diagonise.jpg'
function Home() {
  const diagnosticSteps = [
    {
      number: '1',
      title: 'Snap photo or sync drone feed',
      description:
        'Capture photos directly with our mobile app or stream multispectral cameras mounted on autonomous scouting drones.',
    },
    {
      number: '2',
      title: 'AI model analyzes in 1.2s',
      description:
        'Over 850,000 classified pathology samples instantly match spot symptoms, rust patterns, and micro-deficiencies.',
    },
    {
      number: '3',
      title: 'Receive exact agronomic treatment protocol',
      description:
        'Get custom fertigation adjustments, targeted spot-spray GPS boundaries, and biological treatment recipes.',
    },
  ]

  const metrics = [
    { value: '12.4M+', label: 'Acres Monitored Globally' },
    { value: '99.4%', label: 'Forecast Accuracy' },
    { value: '32%', label: 'Average Water Saved' },
    { value: '45,000+', label: 'Farm Producers' },
  ]

  const testimonials = [
    {
      id: 'marcus',
      quote:
        '“The 48-hour frost prediction alone saved our central 450-acre apple orchard from a devastating freeze in early April. AgriSmart’s automated micro-sprinklers triggered on time without requiring me to wake up at 2 AM.”',
      name: 'Marcus Lindqvist',
      role: 'Valley Green Co-op · 3,200 Acres',
      initials: 'ML',
    },
    {
      id: 'elena',
      quote:
        '“We managed to slash our irrigation electricity bills by $64,000 this season while actually improving corn yield by 14 bushels per acre. Knowing live from the soil moisture probes gives our agronomists absolute confidence.”',
      name: 'Elena Rostova',
      role: 'Sunburn Agronomy · Chief Operations',
      initials: 'ER',
    },
    {
      id: 'david',
      quote:
        '“The AI leaf scanner detected southern corn leaf blight two weeks before our scouting team noticed visual symptoms. We spot-treated 80 acres instead of blanketing 1,200. Paid for itself in month two.”',
      name: 'David K. Miller',
      role: 'Prairie Horizon Farms · 4th Gen Farmer',
      initials: 'DM',
    },
  ]

  return (
    <div id="top" className="w-full bg-[#eaf7ea] text-slate-900">
      {/* Hero Section */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 pb-8 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-3.5 lg:space-y-4">
            <h1 className="text-[34px] sm:text-[42px] lg:text-[44px] xl:text-[50px] font-extrabold tracking-tight leading-[1.1] text-slate-900">
              Intelligent Farming for{' '}
              <span className="text-[#157f3d]">Higher Yields</span> &amp;
              Sustainable Fields
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 max-w-md">
              Empowering modern farmers and enterprise agricultural producers with real-time field telemetry, predictive microclimate weather alerts, and autonomous AI crop diagnostics.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl shadow-md border border-emerald-950/10 bg-white aspect-[16/10]">
              <img
                src={farmImg}
                alt="Green cultivated agricultural rows under morning sunlight"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Diagnose Crop Pathogens Split Section */}
      <section id="diagnostics" className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="p-2 bg-white rounded-2xl border border-emerald-900/10 shadow-sm">
              <div className="overflow-hidden rounded-xl aspect-[16/11]">
                <img
                  src={diagonise}
                  alt="Field canopy analyzed by AgriSmart diagnostics"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 space-y-3.5 lg:space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#157f3d]">
              EDGE-NATIVE AI DIAGNOSTICS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Diagnose Crop Pathogens in Seconds, Not Days
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 max-w-xl">
              Traditional tissue tests take two weeks at offsite testing labs. AgriSmart’s leaf scanner operates on-device to prescribe precision interventions immediately.
            </p>

            <div className="space-y-3 pt-1">
              {diagnosticSteps.map((step) => (
                <div key={step.number} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded bg-[#157f3d] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {step.number}
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-bold text-slate-900">{step.title}</h3>
                    <p className="text-xs sm:text-[11px] leading-relaxed text-slate-600 max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1.5">
              <a
                href="#cta"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#157f3d] hover:text-[#116932] transition-colors"
              >
                <span>Explore AI Agronomist Capabilities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section id="metrics" className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-6 lg:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-5">
          {metrics.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-[#daf0da] border border-emerald-900/10 py-5 lg:py-6 px-4 text-center space-y-1"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-[#157f3d] tracking-tight">
                {item.value}
              </div>
              <div className="text-[11px] font-medium text-slate-600">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-6 lg:space-y-7">
        <div className="text-center space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#157f3d]">
            FIELD PROVEN RESULTS
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            What Leading Growers Are Saying
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {testimonials.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-xl border border-emerald-900/10 p-5 lg:p-6 flex flex-col justify-between gap-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-0.5 text-slate-700">
                  <Star className="w-3 h-3" />
                  <Star className="w-3 h-3" />
                  <Star className="w-3 h-3" />
                  <Star className="w-3 h-3" />
                  <Star className="w-3 h-3" />
                </div>
                <p className="text-xs italic leading-relaxed text-slate-700">
                  {review.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <span className="w-8 h-8 rounded-full bg-[#daf0da] text-[#157f3d] text-xs font-bold flex items-center justify-center shrink-0">
                  {review.initials}
                </span>
                <div>
                  <div className="text-xs font-bold text-slate-900">{review.name}</div>
                  <div className="text-[10px] text-slate-500">{review.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section id="cta" className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-2 pb-10 lg:pt-4 lg:pb-14">
        <div className="rounded-2xl bg-gradient-to-b lg:bg-gradient-to-r from-[#14532d] via-[#1b6e37] to-[#2e8540] text-white p-6 sm:p-8 lg:p-11 shadow-md">
          <div className="max-w-xl space-y-4">
            

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Ready to elevate your harvest and cut operational costs?
            </h2>

            <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
              Get 30 days of full telemetry access with complimentary wireless node calibration assistance from an AgriSmart certified agronomist.
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <a
                href="#top"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-white text-[#14532d] hover:bg-emerald-50 text-xs font-bold shadow-xs transition-colors"
              >
                <span>Create Your Free Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#diagnostics"
                className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 px-4 py-2.5 sm:px-0 sm:py-0 rounded-md border border-white/25 sm:border-0 text-xs font-semibold text-white/95 hover:text-white transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 lg:hidden" />
               
              </a>
            </div>

          
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home