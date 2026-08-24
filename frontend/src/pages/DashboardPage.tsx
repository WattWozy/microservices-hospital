import { Users, Stethoscope, Calendar, Activity } from 'lucide-react'
import { Link } from 'react-router-dom'

const CARDS = [
  {
    title: 'Patients',
    description: 'View and manage patient records',
    to: '/patients',
    icon: Users,
    color: 'card-blue',
  },
  {
    title: 'Doctors',
    description: 'Clinical staff & specialties',
    to: '/doctors',
    icon: Stethoscope,
    color: 'card-green',
  },
  {
    title: 'Appointments',
    description: 'Today’s schedule and upcoming visits',
    to: '/appointments',
    icon: Calendar,
    color: 'card-purple',
  },
  {
    title: 'Activity',
    description: 'Recent changes and audit trail',
    to: '#',
    icon: Activity,
    color: 'card-orange',
  },
]

export function DashboardPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back. Here’s a quick overview.</p>
        </div>
      </header>

      <div className="dashboard-grid">
        {CARDS.map((card) => (
          <Link key={card.title} to={card.to} className={cnCard(card.color)}>
            <div className="dash-card-icon">
              <card.icon size={24} />
            </div>
            <h2 className="dash-card-title">{card.title}</h2>
            <p className="dash-card-desc">{card.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

function cnCard(color: string) {
  return `dash-card ${color}`
}
