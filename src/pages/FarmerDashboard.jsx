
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
  return (
    <div>FarmerDashboard</div>
  )
}

export default FarmerDashboard