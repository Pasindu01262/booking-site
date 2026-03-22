import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { format, addDays, startOfDay } from 'date-fns'

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
]

const services = [
  { id: 'consultation', name: 'Consultation', duration: '30 min' },
  { id: 'follow-up', name: 'Follow-up', duration: '15 min' },
  { id: 'meeting', name: 'Initial Meeting', duration: '60 min' },
]

export default function Booking() {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const minDate = startOfDay(new Date())
  const maxDate = addDays(new Date(), 60)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDate || !selectedTime || !selectedService) {
      alert('Please select date, time, and service')
      return
    }
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setSuccess(true)
      setIsSubmitting(false)
      setTimeout(() => navigate('/dashboard'), 2000)
    }, 1000)
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 mb-6">
          <span className="text-3xl">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Booking confirmed!</h2>
        <p className="mt-2 text-slate-600">
          Your appointment for {selectedDate && format(selectedDate, 'MMMM d')} at {selectedTime} has been scheduled.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Book an appointment</h1>
        <p className="mt-2 text-slate-600">
          Select your preferred date, time, and service
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Service selection */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Select service</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service.id)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedService === service.id
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <p className="font-medium text-slate-900">{service.name}</p>
                <p className="text-sm text-slate-500">{service.duration}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Date picker */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Select date</h2>
          <div className="inline-block">
            <DatePicker
              selected={selectedDate}
              onChange={(date: Date | null) => {
                setSelectedDate(date)
                setSelectedTime(null)
              }}
              minDate={minDate}
              maxDate={maxDate}
              inline
              className="react-datepicker-custom"
            />
          </div>
        </div>

        {/* Time slots */}
        {selectedDate && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Select time</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                    selectedTime === time
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Contact info */}
        <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Your details</h2>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-8 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Booking...' : 'Confirm booking'}
        </button>
      </form>
    </div>
  )
}
