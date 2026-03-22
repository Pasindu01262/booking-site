import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'

interface Booking {
  id: string
  date: string
  time: string
  service: string
  status: 'confirmed' | 'pending' | 'completed'
}

const mockBookings: Booking[] = [
  { id: '1', date: '2025-03-25', time: '10:00 AM', service: 'Consultation', status: 'confirmed' },
  { id: '2', date: '2025-03-28', time: '2:30 PM', service: 'Follow-up', status: 'pending' },
  { id: '3', date: '2025-03-15', time: '9:00 AM', service: 'Initial Meeting', status: 'completed' },
]

export default function Dashboard() {
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      setUser(JSON.parse(stored))
      setBookings(mockBookings)
    }
  }, [])

  const statusColors = {
    confirmed: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700',
    completed: 'bg-slate-100 text-slate-600',
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          {user ? `Welcome back, ${user.name || 'User'}!` : 'Dashboard'}
        </h1>
        <p className="mt-2 text-slate-600">
          Manage your bookings and schedule new appointments
        </p>
      </div>

      {!user ? (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
          <p className="text-amber-800">Please log in to view your dashboard.</p>
          <Link
            to="/login"
            className="inline-block mt-4 px-6 py-2 rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors"
          >
            Log in
          </Link>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Total Bookings</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{bookings.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Upcoming</p>
              <p className="mt-2 text-3xl font-bold text-emerald-600">
                {bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending').length}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Completed</p>
              <p className="mt-2 text-3xl font-bold text-slate-600">
                {bookings.filter((b) => b.status === 'completed').length}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Your Bookings</h2>
              <Link
                to="/booking"
                className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
              >
                + New booking
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div>
                    <p className="font-medium text-slate-900">{booking.service}</p>
                    <p className="text-sm text-slate-500">
                      {format(new Date(booking.date), 'EEEE, MMMM d')} at {booking.time}
                    </p>
                  </div>
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}
                  >
                    {booking.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
