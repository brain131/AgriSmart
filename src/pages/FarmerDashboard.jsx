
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
function FarmerDashboard() {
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
    <div>FarmerDashboard</div>
  )
}

export default FarmerDashboard