
import React,{ useEffect, useState } from 'react'
import { Coins, Plus, Trash2 } from 'lucide-react'
import {
  watchLedgerEntries,
  addLedgerEntry,
  deleteLedgerEntry,
  getErrorMessage,
} from '../firebase'
const EXPENSE_CATEGORIES = [
  'Land Prep & Ploughing',
  'Seeds & Seedlings',
  'Fertilizer & Manure',
  'Pesticides & Fungicides',
  'Labor & Weeding',
  'Irrigation & Water',
  'Farm Tools & Equipment',
  'Harvesting & Threshing',
  'Storage, Packaging & Transport',
]
const INCOME_CATEGORIES = [
  'Harvest Sales (Wholesale)',
  'Harvest Sales (Retail)',
  'By-products / Residue Sales',
]
const CROPS = ['Maize', 'Tomatoes', 'Beans', 'Potatoes', 'Avocado', 'Bulb Onions']

function FarmerLedger({ user }) {

const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [type, setType] = useState('expense')
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0])
  const [crop, setCrop] = useState('Maize')
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user?.uid) {
      setEntries([])
      setLoading(false)
      return
    }

    setLoading(true)
    const unsubscribe = watchLedgerEntries(
      user.uid,
      (items) => {
        setEntries(items)
        setLoading(false)
      },
      (err) => {
        setError(getErrorMessage(err))
        setLoading(false)
      }
    )

    return unsubscribe
  }, [user?.uid])
  const handleTypeChange = (nextType) => {
    setType(nextType)
    setCategory(nextType === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0])
  }

  const handleAddEntry = (e) => {
    e.preventDefault()
    setError('')

    const numericAmount = Number(amount)
    if (!description.trim()) {
      setError('Enter a description.')
      return
    }
    if (!numericAmount || numericAmount <= 0) {
      setError('Enter an amount greater than 0.')
      return
    }

    setEntries((prev) => [
      {
        id: String(Date.now()),
        type,
        category,
        crop,
        description: description.trim(),
        amount: numericAmount,
        date,
      },
      ...prev,
    ])
    setDescription('')
    setAmount('')
  }

  const handleDeleteEntry = (id) => {
    setEntries((prev) => prev.filter((item) => item.id !== id))
  }

  const totalExpenses = entries
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0)

  const totalHarvestIncome = entries
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0)

  const profitAfterHarvest = totalHarvestIncome - totalExpenses

  const formatKes = (val) => `KES ${Number(val || 0).toLocaleString('en-KE')}`

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES




  return (
  <section className="bg-white rounded-xl border border-emerald-900/10 p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-lg bg-[#e6f5ea] text-[#157f3d] flex items-center justify-center shrink-0">
          <Coins className="w-4 h-4" />
        </span>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Planting-to-Harvest Profit Ledger
          </h2>
          <p className="text-xs text-slate-500">
            Log planting expenses and harvest sales to see net profit after harvest
          </p>
        </div>
      </div>

      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-3.5">
          <p className="text-[11px] font-bold uppercase text-amber-800">Total Expenses</p>
          <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
            {formatKes(totalExpenses)}
          </p>
        </div>

        <div className="rounded-xl bg-[#eaf8ea] border border-emerald-900/10 p-3.5">
          <p className="text-[11px] font-bold uppercase text-[#157f3d]">Harvest Income</p>
          <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
            {formatKes(totalHarvestIncome)}
          </p>
        </div>

        <div
          className={`rounded-xl border p-3.5 ${
            profitAfterHarvest >= 0
              ? 'bg-[#e6f5ea] border-emerald-900/15'
              : 'bg-red-50/80 border-red-200/80'
          }`}
        >
          <p
            className={`text-[11px] font-bold uppercase ${
              profitAfterHarvest >= 0 ? 'text-[#0d6e32]' : 'text-red-700'
            }`}
          >
            Profit After Harvest
          </p>
          <p
            className={`text-base sm:text-lg font-extrabold mt-1 ${
              profitAfterHarvest >= 0 ? 'text-[#0d6e32]' : 'text-red-700'
            }`}
          >
            {profitAfterHarvest < 0
              ? `- ${formatKes(Math.abs(profitAfterHarvest))}`
              : formatKes(profitAfterHarvest)}
          </p>
        </div>
      </div>

      {/* Simple Entry Form */}
      <form onSubmit={handleAddEntry} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          <select
            value={type}
            onChange={(e) => handleTypeChange(e.target.value)}
            aria-label="Entry type"
            className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm"
          >
            <option value="expense">Expense (-)</option>
            <option value="income">Harvest Income (+)</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Category"
            className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            aria-label="Crop"
            className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm"
          >
            {CROPS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label="Date"
            className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (e.g., DAP fertilizer 50kg or Sold 20 bags maize)"
            className="flex-1 px-3.5 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm"
          />

          <input
            type="number"
            min="1"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (KES)"
            className="sm:w-40 px-3.5 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm"
          />

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0d6e32] hover:bg-[#095626] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </form>

      {/* Simple Transaction Table */}
      {entries.length === 0 ? (
        <p className="text-xs text-slate-500">
          No records yet. Add a planting expense or harvest sale above.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#eaf8ea] text-[#0d6e32] font-bold uppercase text-[11px]">
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Description</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Crop</th>
                <th className="py-2.5 px-3 text-right">Amount</th>
                <th className="py-2.5 px-3 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {entries.map((item) => {
                const isIncome = item.type === 'income'
                return (
                  <tr key={item.id} className="hover:bg-[#f6fbf6]">
                    <td className="py-2.5 px-3 whitespace-nowrap text-slate-600">
                      {item.date}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">
                      {item.description}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap text-slate-600">
                      {item.category}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap font-medium text-[#157f3d]">
                      {item.crop}
                    </td>
                    <td
                      className={`py-2.5 px-3 whitespace-nowrap text-right font-bold ${
                        isIncome ? 'text-[#0d6e32]' : 'text-amber-800'
                      }`}
                    >
                      {isIncome
                        ? `+ ${formatKes(item.amount)}`
                        : `- ${formatKes(item.amount)}`}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(item.id)}
                        aria-label={`Delete ${item.description}`}
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>


  )
}
export default FarmerLedger






