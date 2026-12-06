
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

function SupportDashboard() {
  return (
    <div>SupportDashboard</div>
  )
}

export default SupportDashboard