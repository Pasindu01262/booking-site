import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Easy Booking',
    description: 'Book appointments in seconds with our intuitive calendar interface.',
    icon: '📅',
  },
  {
    title: 'Smart Scheduling',
    description: 'View available slots in real-time and choose what works best for you.',
    icon: '⏰',
  },
  {
    title: 'Manage Anytime',
    description: 'Access your dashboard to view, reschedule, or cancel bookings.',
    icon: '📋',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/40">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%2310b981\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
              Book your next{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                appointment
              </span>{' '}
              with ease
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              A modern booking platform that saves you time. Schedule, manage, and
              stay organized—all in one place.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/25"
              >
                Book Now
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why choose Bookify?</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              Everything you need for seamless scheduling
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-slate-50/80 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300"
              >
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to get started?
          </h2>
          <p className="mt-4 text-emerald-100">
            Join thousands of users who book smarter.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center mt-8 px-8 py-3 text-base font-medium rounded-xl bg-white text-emerald-600 hover:bg-emerald-50 transition-colors"
          >
            Sign up free
          </Link>
        </div>
      </section>
    </div>
  )
}
