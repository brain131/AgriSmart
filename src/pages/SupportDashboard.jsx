
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home,
  Sprout,
  Sun,
  LayoutGrid,
  LogOut,
  MessageSquareReply,
  CheckCircle2,
  Clock,
  Trash2,
  MapPin,
  User,
  PlusCircle,
  ImagePlus,
  X,
} from 'lucide-react'
import {
  deleteTicket,
  getUserProfile,
  logoutUser,
  updateTicket,
  watchTickets,
  
} from '../firebase'
import {
  addCropGuide,
  uploadCropGuideImage,
} from '../firebase'
import AgronomyChat from './AgronomyChat'
import { METRIC_ICONS, DEFAULT_CROP_IMAGE } from '../data/cropGuides'

const CROP_CATEGORIES = [
  'CEREALS & GRAINS',
  'VEGETABLES',
  'LEGUMES & PULSES',
  'TUBERS',
  'EXPORT FRUITS',
  'CASH CROPS',
]

function slugifyCropId(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
function SupportDashboard({user}) {
  // Add Crop Guide state
  const [guideTitle, setGuideTitle] = useState('')
  const [guideId, setGuideId] = useState('')
  const [guideCategory, setGuideCategory] = useState(CROP_CATEGORIES[0])
  const [guideZone, setGuideZone] = useState('')
  const [guideDuration, setGuideDuration] = useState('')
  const [guideBadge, setGuideBadge] = useState('')
  const [guideVarieties, setGuideVarieties] = useState('')
  const [guideMetricIconName, setGuideMetricIconName] = useState('Droplets')
  const [guideMetricText, setGuideMetricText] = useState('')
  const [guideDescription, setGuideDescription] = useState('')
  const [guideSpacing, setGuideSpacing] = useState('')
  const [guideSoil, setGuideSoil] = useState('')
  const [guideStepsText, setGuideStepsText] = useState('')
  const [guidePhotoFile, setGuidePhotoFile] = useState(null)
  const [guidePhotoPreview, setGuidePhotoPreview] = useState('')
  const [savingGuide, setSavingGuide] = useState(false)
  const [guideNotice, setGuideNotice] = useState('')
  const [guideError, setGuideError] = useState('')


   const [profile, setProfile] = useState(null)
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [repliesDraft, setRepliesDraft] = useState({})
  const [savingId, setSavingId] = useState('')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user?.uid) return
    getUserProfile(user.uid)
      .then((data) => {
        if (data) setProfile(data)
      })
      .catch((err) => console.error(err))
  }, [user?.uid])

  useEffect(() => {
    const unsubscribe = watchTickets((items) => {
      setTickets(items)
      setRepliesDraft((prev) => {
        const next = { ...prev }
        items.forEach((ticket) => {
          if (next[ticket.id] === undefined) {
            next[ticket.id] = ticket.agronomyReply || ''
          }
        })
        return next
      })
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const displayName =
    profile?.fullName?.trim() ||
    user?.email?.split('@')[0] ||
    'Agronomist'

  const filteredTickets = tickets.filter((ticket) => {
    if (statusFilter === 'all') return true
    return (ticket.status || 'open') === statusFilter
  })

  const openCount = tickets.filter((t) => (t.status || 'open') === 'open').length
  const resolvedCount = tickets.filter((t) => t.status === 'resolved').length

  const handleSaveReply = async (ticket) => {
    setNotice('')
    setError('')
    setSavingId(ticket.id)
    try {
      const replyText = (repliesDraft[ticket.id] ?? '').trim()
      await updateTicket(ticket.id, {
        agronomyReply: replyText,
        respondedBy: displayName,
        status: 'resolved',
      })
      setNotice(`Saved response and marked "${ticket.title}" as resolved.`)
    } catch (err) {
      setError(err?.message || 'Could not update ticket.')
    } finally {
      setSavingId('')
    }
  }

  const handleToggleStatus = async (ticket) => {
    setNotice('')
    setError('')
    setSavingId(ticket.id)
    const nextStatus = ticket.status === 'resolved' ? 'open' : 'resolved'
    try {
      await updateTicket(ticket.id, {
        status: nextStatus,
        respondedBy: displayName,
      })
      setNotice(`Ticket "${ticket.title}" marked as ${nextStatus}.`)
    } catch (err) {
      setError(err?.message || 'Could not update status.')
    } finally {
      setSavingId('')
    }
  }

  const handleDeleteTicket = async (ticket) => {
    setNotice('')
    setError('')
    setSavingId(ticket.id)
    try {
      await deleteTicket(ticket.id)
      setNotice(`Deleted ticket "${ticket.title}".`)
    } catch (err) {
      setError(err?.message || 'Could not delete ticket.')
    } finally {
      setSavingId('')
    }
  }

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch (err) {
      console.error('Logout failed:', err)
    }
  }
const handleGuideTitleChange = (val) => {
    setGuideTitle(val)
    setGuideId(slugifyCropId(val))
  }

  const handleGuidePhotoChange = (e) => {
    const file = e.target.files?.[0]
    setGuideError('')
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setGuideError('Please select a valid image file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setGuideError('Image must be 5 MB or smaller.')
      return
    }
    setGuidePhotoFile(file)
    setGuidePhotoPreview(URL.createObjectURL(file))
  }

  const clearGuidePhoto = () => {
    if (guidePhotoPreview) URL.revokeObjectURL(guidePhotoPreview)
    setGuidePhotoFile(null)
    setGuidePhotoPreview('')
  }

  const handleCreateCropGuide = async (e) => {
    e.preventDefault()
    setGuideNotice('')
    setGuideError('')

    const finalId = slugifyCropId(guideId || guideTitle)
    if (!guideTitle.trim() || !finalId || !guideDescription.trim()) {
      setGuideError('Please enter Crop Title and Description.')
      return
    }

    const steps = guideStepsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)

    setSavingGuide(true)
    try {
      let imageUrl = DEFAULT_CROP_IMAGE
      if (guidePhotoFile) {
        imageUrl = await uploadCropGuideImage(guidePhotoFile, user?.uid || 'agronomist')
      }

      await addCropGuide({
        id: finalId,
        title: guideTitle.trim(),
        category: guideCategory,
        zone: guideZone.trim() || 'All Agro-Ecological Zones',
        duration: guideDuration.trim() || '90-120 Days',
        badge: guideBadge.trim(),
        varieties: guideVarieties.trim() || 'Certified local varieties',
        description: guideDescription.trim(),
        metricIconName: guideMetricIconName,
        metricText: guideMetricText.trim() || 'Standard Care',
        image: imageUrl,
        spacing: guideSpacing.trim() || 'Follow standard extension row spacing',
        soil: guideSoil.trim() || 'Well-drained fertile loam (pH 5.5 - 6.8)',
        steps:
          steps.length > 0
            ? steps
            : ['Prepare a clean seedbed and plant certified seed at the onset of rains.'],
        authorName: displayName,
      })

      setGuideTitle('')
      setGuideId('')
      setGuideZone('')
      setGuideDuration('')
      setGuideBadge('')
      setGuideVarieties('')
      setGuideMetricText('')
      setGuideDescription('')
      setGuideSpacing('')
      setGuideSoil('')
      setGuideStepsText('')
      clearGuidePhoto()
      setGuideNotice(`Published "${guideTitle.trim()}" to Crop Guides.`)
    } catch (err) {
      setGuideError(err?.message || 'Could not publish crop guide.')
    } finally {
      setSavingGuide(false)
    }
  }

  return (
   <div className="w-full min-h-[calc(100vh-4rem)] bg-[#eaf8ea] text-slate-900 flex flex-col lg:flex-row">
      {/* Left Portal Sidebar (matches FarmerDashboard) */}
      <aside className="w-full lg:w-56 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-emerald-900/10 flex flex-col justify-between lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
        <div className="p-4 space-y-5">
          <div className="flex items-center gap-2.5 px-1">
            <span className="w-8 h-8 rounded-lg bg-[#157f3d] text-white flex items-center justify-center shrink-0">
              <Sprout className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-extrabold text-[#157f3d]">AgriSmart</p>
              <p className="text-[11px] font-medium text-slate-500">Support Portal</p>
            </div>
          </div>

          <nav aria-label="Support Portal Navigation" className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            <Link
              to="/"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-emerald-50 whitespace-nowrap transition-colors"
            >
              <Home className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Home</span>
            </Link>

            <Link
              to="/CropGuides"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-emerald-50 whitespace-nowrap transition-colors"
            >
              <Sprout className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Crop Guide</span>
            </Link>

            <Link
              to="/Weather"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-emerald-50 whitespace-nowrap transition-colors"
            >
              <Sun className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Weather</span>
            </Link>

            <Link
              to="/SupportDashboard"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#e6f5ea] text-[#157f3d] whitespace-nowrap"
            >
              <LayoutGrid className="w-4 h-4 text-[#157f3d] shrink-0" />
              <span>Dashboard</span>
            </Link>
          </nav>
        </div>

        <div className="p-3 lg:p-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 px-4 sm:px-7 lg:px-10 py-6 lg:py-8 space-y-6 max-w-5xl">
        {/* Header & Summary Counts */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              Agronomy Support Desk, {displayName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Review farmer field reports, provide agronomic guidance, and update ticket statuses.
            </p>
          </div>

          <div className="flex items-center gap-2.5 text-xs font-semibold shrink-0">
            <span className="px-3 py-1.5 rounded-lg bg-white border border-emerald-900/10 text-slate-800">
              Total: {tickets.length}
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900">
              Open: {openCount}
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#e6f5ea] text-[#157f3d]">
              Resolved: {resolvedCount}
            </span>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: 'all', label: 'All Tickets' },
            { key: 'open', label: 'Open' },
            { key: 'resolved', label: 'Resolved' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === tab.key
                  ? 'bg-[#0d6e32] text-white'
                  : 'bg-white border border-emerald-900/10 text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
        {notice && <p className="text-xs font-medium text-[#157f3d]">{notice}</p>}

        {/* Live Tickets List */}
        {loading ? (
          <div className="bg-white rounded-xl border border-emerald-900/10 p-6 text-xs text-slate-500">
            Loading incoming farmer tickets...
          </div>
        ) : filteredTickets.length === 0 ? (
          <div className="bg-white rounded-xl border border-emerald-900/10 p-8 text-center space-y-1">
            <p className="text-sm font-bold text-slate-900">No tickets in this view</p>
            <p className="text-xs text-slate-500">
              Tickets submitted from the Farmer Dashboard appear here automatically.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTickets.map((ticket) => {
              const isResolved = ticket.status === 'resolved'
              const isBusy = savingId === ticket.id

              return (
                <article
                  key={ticket.id}
                  className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                        <span className="text-[#157f3d]">{ticket.cropCategory || 'Crop'}</span>
                        <span className="inline-flex items-center gap-1 text-slate-500 font-medium normal-case">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          {ticket.farmerName || 'Farmer'}
                        </span>
                        {ticket.location && (
                          <span className="inline-flex items-center gap-1 text-slate-500 font-medium normal-case">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {ticket.location}
                          </span>
                        )}
                      </div>

                      <h2 className="text-base font-bold text-slate-900">
                        {ticket.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {ticket.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                          isResolved
                            ? 'bg-emerald-100 text-[#157f3d]'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {isResolved ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        <span className="capitalize">{ticket.status || 'open'}</span>
                      </span>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggleStatus(ticket)}
                        className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                      >
                        {isResolved ? 'Reopen' : 'Mark Resolved'}
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDeleteTicket(ticket)}
                        aria-label={`Delete ticket ${ticket.title}`}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Agronomist Response Box */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <label
                      htmlFor={`reply-${ticket.id}`}
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Agronomist Advice / Treatment Note
                    </label>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                      <input
                        id={`reply-${ticket.id}`}
                        type="text"
                        value={repliesDraft[ticket.id] ?? ''}
                        onChange={(e) =>
                          setRepliesDraft((prev) => ({
                            ...prev,
                            [ticket.id]: e.target.value,
                          }))
                        }
                        placeholder="Write diagnosis, fertilizer/spray guidance, or next steps..."
                        className="flex-1 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
                      />
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleSaveReply(ticket)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0d6e32] hover:bg-[#095626] disabled:opacity-60 text-white text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                      >
                        <MessageSquareReply className="w-3.5 h-3.5" />
                        <span>{isBusy ? 'Saving...' : 'Send & Resolve'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
{/* Add Crop Guide Form */}
        <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#e6f5ea] text-[#157f3d] flex items-center justify-center shrink-0">
              <Sprout className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Add New Crop Guide
              </h2>
              <p className="text-xs text-slate-500">
                Add spacing, soil pH, varieties, and field management steps for Crop Guides and Crop Details.
              </p>
            </div>
          </div>

          <form onSubmit={handleCreateCropGuide} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={guideTitle}
                onChange={(e) => handleGuideTitleChange(e.target.value)}
                placeholder="Crop Title (e.g., Sukuma Wiki / Kale)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
              <input
                type="text"
                value={guideId}
                onChange={(e) => setGuideId(slugifyCropId(e.target.value))}
                placeholder="URL Slug (e.g., sukuma-wiki)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
              <select
                value={guideCategory}
                onChange={(e) => setGuideCategory(e.target.value)}
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#157f3d]"
              >
                {CROP_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={guideZone}
                onChange={(e) => setGuideZone(e.target.value)}
                placeholder="Zone (e.g., Central & Rift Valley)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
              <input
                type="text"
                value={guideDuration}
                onChange={(e) => setGuideDuration(e.target.value)}
                placeholder="Duration (e.g., 45-60 Days)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
              <input
                type="text"
                value={guideBadge}
                onChange={(e) => setGuideBadge(e.target.value)}
                placeholder="Badge (optional, e.g., High Demand)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={guideVarieties}
                onChange={(e) => setGuideVarieties(e.target.value)}
                placeholder="Varieties (e.g., Thousand Headed / Collards)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
              <select
                value={guideMetricIconName}
                onChange={(e) => setGuideMetricIconName(e.target.value)}
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#157f3d]"
              >
                {Object.keys(METRIC_ICONS).map((iconName) => (
                  <option key={iconName} value={iconName}>
                    Icon: {iconName}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={guideMetricText}
                onChange={(e) => setGuideMetricText(e.target.value)}
                placeholder="Metric Label (e.g., 500-800mm or 18-24°C)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
            </div>

            <textarea
              rows={2}
              value={guideDescription}
              onChange={(e) => setGuideDescription(e.target.value)}
              placeholder="Crop overview description..."
              className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={guideSpacing}
                onChange={(e) => setGuideSpacing(e.target.value)}
                placeholder="Spacing & Planting (e.g., 60cm between rows x 45cm between plants)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
              <input
                type="text"
                value={guideSoil}
                onChange={(e) => setGuideSoil(e.target.value)}
                placeholder="Soil & pH Requirement (e.g., Well-drained loam, pH 6.0 - 6.8)"
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">
                Field Management Steps (one step per line)
              </label>
              <textarea
                rows={4}
                value={guideStepsText}
                onChange={(e) => setGuideStepsText(e.target.value)}
                placeholder={`Prepare a fine seedbed with well-decomposed manure.\nTransplant vigorous seedlings at 4 weeks old.\nTop-dress with CAN 3 weeks after transplanting.\nHarvest lower mature leaves weekly.`}
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="guide-photo"
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#f6fbf6] border border-dashed border-emerald-900/25 text-xs font-semibold text-[#157f3d] hover:bg-[#eaf8ea] cursor-pointer"
              >
                <ImagePlus className="w-4 h-4 shrink-0" />
                <span>{guidePhotoFile ? guidePhotoFile.name : 'Upload crop cover photo (optional)'}</span>
              </label>
              <input
                id="guide-photo"
                type="file"
                accept="image/*"
                onChange={handleGuidePhotoChange}
                className="sr-only"
              />
              {guidePhotoPreview && (
                <div className="relative inline-block mt-1">
                  <img
                    src={guidePhotoPreview}
                    alt="Crop guide cover preview"
                    className="h-28 w-auto rounded-lg border border-emerald-900/15 object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearGuidePhoto}
                    aria-label="Remove crop photo"
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center shadow cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {guideError && <p className="text-xs font-medium text-red-600">{guideError}</p>}
            {guideNotice && <p className="text-xs font-medium text-[#157f3d]">{guideNotice}</p>}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingGuide}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0d6e32] hover:bg-[#095626] disabled:opacity-60 text-white text-xs font-semibold shrink-0 transition-colors cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{savingGuide ? 'Publishing...' : 'Publish Crop Guide'}</span>
              </button>
            </div>
          </form>
        </section>  
          <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-4">
              <AgronomyChat/>

        </section>
      </div>
    </div>

  )
}

export default SupportDashboard