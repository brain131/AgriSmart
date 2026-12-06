
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home,
  Sprout,
  Sun,
  LayoutGrid,
  LogOut,
  Gauge,
  Send,
  Bot,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import {
  addTicket,
  getUserProfile,
  logoutUser,
  watchTickets,
} from '../firebase'
const CROP_CATEGORIES = [
  'Maize',
  'Tomatoes',
  'Beans',
  'Potatoes',
  'Avocado',
  'Bulb Onions',
]


function FarmerDashboard({user}) {
  const [profile, setProfile] = useState(null)
  const [issueTitle, setIssueTitle] = useState('')
  const [farmLocation, setFarmLocation] = useState('')
  const [cropCategory, setCropCategory] = useState('Maize')
  const [description, setDescription] = useState('')
  const [submittingTicket, setSubmittingTicket] = useState(false)
  const [ticketNotice, setTicketNotice] = useState('')
  const [ticketError, setTicketError] = useState('')

  const [aiQuestion, setAiQuestion] = useState('')
  const [aiAnswer, setAiAnswer] = useState('')

  const [tickets, setTickets] = useState([])
  const [loadingTickets, setLoadingTickets] = useState(true)
const [farmerName, setFarmerName] = useState('')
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
      const ownTickets = user?.uid
        ? items.filter((item) => item.farmerId === user.uid)
        : items
      setTickets(ownTickets)
      setLoadingTickets(false)
    })
    return unsubscribe
  }, [user?.uid])

  const displayName =
    profile?.fullName?.trim() ||
    user?.email?.split('@')[0] ||
    'Farmer'

  const handleTicketSubmit = async (e) => {
    e.preventDefault()
    setTicketNotice('')
    setTicketError('')

    if (!issueTitle.trim() || !farmLocation.trim() || !description.trim()) {
      setTicketError('Please fill in Issue Title, Farm Location, and Description.')
      return
    }

    setSubmittingTicket(true)
    try {
      const submittedName = farmerName.trim() || displayName
      await addTicket({
        title: issueTitle.trim(),
        location: farmLocation.trim(),
        cropCategory,
        description: description.trim(),
        farmerId: user?.uid || 'anonymous',
        farmerName: displayName,
        farmerEmail: user?.email || '',
      })

      setIssueTitle('')
      setFarmLocation('')
      setCropCategory('Maize')
      setDescription('')
      setTicketNotice('Support ticket submitted to agronomists.')
    } catch (err) {
      setTicketError(err?.message || 'Could not submit ticket.')
    } finally {
      setSubmittingTicket(false)
    }
  }

  const handleAiSubmit = (e) => {
    e.preventDefault()
    const q = aiQuestion.trim()
    if (!q) return

    const lower = q.toLowerCase()
    let reply =
      'Check soil moisture near the root zone first, inspect leaf undersides for pests or lesions, and avoid spraying during hot midday sun.'

    if (lower.includes('yellow') || lower.includes('nitrogen') || lower.includes('maize')) {
      reply =
        'Lower-leaf yellowing in maize or leafy crops often points to nitrogen deficiency or waterlogging. Verify drainage and top-dress with CAN once soil is moist.'
    } else if (lower.includes('blight') || lower.includes('tomato') || lower.includes('potato')) {
      reply =
        'Dark lesions on leaves or stems during cool, humid weather suggest blight. Prune affected foliage away from the field and apply an approved fungicide early.'
    } else if (lower.includes('water') || lower.includes('irrigat') || lower.includes('drip')) {
      reply =
        'Water early in the morning or late evening to reduce evaporation, targeting the root zone rather than wetting foliage overnight.'
    }

    setAiAnswer(reply)
    setAiQuestion('')
  }

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch (err) {
      console.error('Logout failed:', err)
    }
  }
  return (
<div className="w-full min-h-[calc(100vh-4rem)] bg-[#eaf8ea] text-slate-900 flex flex-col lg:flex-row">
      {/* Left Portal Sidebar */}
      <aside className="w-full lg:w-56 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-emerald-900/10 flex flex-col justify-between lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
        <div className="p-4 space-y-5">
          <div className="flex items-center gap-2.5 px-1">
            <span className="w-8 h-8 rounded-lg bg-[#157f3d] text-white flex items-center justify-center shrink-0">
              <Sprout className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-extrabold text-[#157f3d]">AgriSmart</p>
              <p className="text-[11px] font-medium text-slate-500">Farmer Portal</p>
            </div>
          </div>

          <nav aria-label="Farmer Portal Navigation" className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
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
              to="/FarmerDashboard"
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
        {/* Greeting Header */}
        <header className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            Welcome Back , {displayName}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Ask AgriSmart AI about your crops or submit a support ticket.
          </p>
        </header>

        {/* Submit a Ticket / Report Issue Card */}
        <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-md bg-[#e6f5ea] text-[#157f3d] flex items-center justify-center shrink-0">
              <Gauge className="w-4 h-4" />
            </span>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Submit a Ticket / Report Issue
            </h2>
          </div>

          <form onSubmit={handleTicketSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
  <label
    htmlFor="farmer-name"
    className="block text-xs font-semibold text-slate-800"
  >
    Your Name
  </label>
  <input
    id="farmer-name"
    type="text"
    value={farmerName}
    onChange={(e) => setFarmerName(e.target.value)}
    placeholder="e.g., Brian Obare"
    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
  />
</div>
              <div className="space-y-1.5">
                <label
                  htmlFor="issue-title"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Issue Title
                </label>
                <input
                  id="issue-title"
                  type="text"
                  value={issueTitle}
                  onChange={(e) => setIssueTitle(e.target.value)}
                  placeholder="e.g., Yellowing leaves on Plot A"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="farm-location"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Farm Location
                </label>
                <input
                  id="farm-location"
                  type="text"
                  value={farmLocation}
                  onChange={(e) => setFarmLocation(e.target.value)}
                  placeholder="e.g., Nakuru, Plot B"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="crop-category"
                className="block text-xs font-semibold text-slate-800"
              >
                Crop Category
              </label>
              <select
                id="crop-category"
                value={cropCategory}
                onChange={(e) => setCropCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#157f3d]"
              >
                {CROP_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="issue-description"
                className="block text-xs font-semibold text-slate-800"
              >
                Description
              </label>
              <textarea
                id="issue-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the farm issue, affected area, and any recent weather or irrigation changes..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d] resize-y"
              />
            </div>

            {ticketError && (
              <p className="text-xs font-medium text-red-600">{ticketError}</p>
            )}
            {ticketNotice && (
              <p className="text-xs font-medium text-[#157f3d]">{ticketNotice}</p>
            )}

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={submittingTicket}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0d6e32] hover:bg-[#095626] disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submittingTicket ? 'Submitting...' : 'Submit Ticket'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Ask AgriSmart AI Card */}
        <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="w-7 h-7 rounded-md bg-[#e6f5ea] text-[#157f3d] flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-snug">
                Ask AgriSmart AI
              </h2>
              <p className="text-xs text-slate-500">
                Ask anything about farming, pests, soil, or irrigation
              </p>
            </div>
          </div>

          <form
            onSubmit={handleAiSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <input
              type="text"
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              placeholder="Ask a farming question..."
              aria-label="Ask a farming question"
              className="flex-1 px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#157f3d]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0d6e32] hover:bg-[#095626] text-white text-xs font-semibold shrink-0 transition-colors cursor-pointer"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {aiAnswer && (
            <div className="p-3.5 rounded-lg bg-[#eaf8ea] border border-emerald-900/10 text-xs text-slate-800 leading-relaxed">
              {aiAnswer}
            </div>
          )}
        </section>

        {/* Live Submitted Tickets */}
        <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Your Submitted Tickets
            </h2>
            <span className="text-[11px] font-medium text-slate-500">
              {tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}
            </span>
          </div>

          {loadingTickets ? (
            <p className="text-xs text-slate-500">Loading tickets...</p>
          ) : tickets.length === 0 ? (
            <p className="text-xs text-slate-500">
              No tickets submitted yet. Use the form above to report a field issue.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {tickets.map((ticket) => (
                <li key={ticket.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">
                      {ticket.title}{' '}
                      <span className="text-[11px] font-medium text-[#157f3d]">
                        ({ticket.cropCategory})
                      </span>
                    </p>
                    <p className="text-xs text-slate-600">{ticket.description}</p>
                    <p className="text-[11px] text-slate-400">{ticket.location}</p>
                    {ticket.agronomyReply && (
                      <div className="mt-2 p-2.5 rounded-lg bg-[#eaf8ea] border border-emerald-900/10 text-xs text-slate-800">
                        <span className="font-bold text-[#157f3d]">
                          Agronomist Advice{ticket.respondedBy ? ` (${ticket.respondedBy})` : ''}:{' '}
                        </span>
                        <span>{ticket.agronomyReply}</span>
                      </div>
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 self-start sm:self-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      ticket.status === 'resolved'
                        ? 'bg-emerald-100 text-[#157f3d]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ticket.status === 'resolved' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                    <span className="capitalize">{ticket.status || 'open'}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default FarmerDashboard