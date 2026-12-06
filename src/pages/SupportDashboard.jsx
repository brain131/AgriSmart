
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
} from 'lucide-react'
import {
  deleteTicket,
  getUserProfile,
  logoutUser,
  updateTicket,
  watchTickets,
} from '../firebase'
import AgronomyChat from './AgronomyChat'

function SupportDashboard({user}) {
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
          <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-4">
              <AgronomyChat/>

        </section>
      </div>
    </div>

  )
}

export default SupportDashboard