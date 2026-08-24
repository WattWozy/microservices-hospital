import { useState } from 'react'
import { Calendar, Plus } from 'lucide-react'
import { useAppointments, useDeleteAppointment } from '../api/useAppointments'
import type { AppointmentWithDetails } from '../types'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/ui/EmptyState'

const STATUS_LABELS: Record<string, string> = {
  scheduled: 'Scheduled',
  confirmed: 'Confirmed',
  checked_in: 'Checked In',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No Show',
}

const STATUS_CLASS: Record<string, string> = {
  scheduled: 'badge-info',
  confirmed: 'badge-success',
  checked_in: 'badge-warning',
  in_progress: 'badge-warning',
  completed: 'badge-muted',
  cancelled: 'badge-danger',
  no_show: 'badge-danger',
}

export function AppointmentList() {
  const [page, setPage] = useState(1)

  const { data, isLoading, isError, error } = useAppointments({
    page,
    pageSize: 15,
  })

  const deleteMutation = useDeleteAppointment()

  if (isLoading) {
    return (
      <div className="page-loading">
        <Spinner />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="page-error">
        Failed to load appointments: {(error as Error).message}
      </div>
    )
  }

  const appointments = data?.data ?? []
  const totalPages = data?.totalPages ?? 1

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Appointments</h1>
          <p className="page-subtitle">Schedule and track patient visits</p>
        </div>
        <Button>
          <Plus size={18} />
          New Appointment
        </Button>
      </header>

      {appointments.length === 0 ? (
        <EmptyState
          icon={<Calendar size={40} />}
          title="No appointments"
          description="There are no appointments scheduled yet."
        />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th className="col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt: AppointmentWithDetails) => (
                  <tr key={appt.id}>
                    <td>
                      <div className="cell-primary">
                        {new Date(appt.startTime).toLocaleString(undefined, {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </div>
                    </td>
                    <td>{appt.patientName ?? appt.patientId}</td>
                    <td>{appt.doctorName ?? appt.doctorId}</td>
                    <td className="truncate">{appt.reason || '—'}</td>
                    <td>
                      <span className={`badge ${STATUS_CLASS[appt.status] ?? 'badge-muted'}`}>
                        {STATUS_LABELS[appt.status] ?? appt.status}
                      </span>
                    </td>
                    <td className="col-actions">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          if (appt.id && confirm('Cancel / delete this appointment?')) {
                            deleteMutation.mutate(appt.id)
                          }
                        }}
                      >
                        Cancel
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <Button
                variant="secondary"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <span className="pagination-info">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
