import { useState } from 'react'
import { Plus, Search, Users } from 'lucide-react'
import { usePatients, useCreatePatient, useDeletePatient } from '../api/usePatients'
import type { Patient, CreatePatientInput } from '../types'
import { PatientForm } from './PatientForm'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/ui/EmptyState'

export function PatientList() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [createOpen, setCreateOpen] = useState(false)

  const { data, isLoading, isError, error } = usePatients({
    page,
    pageSize: 10,
    search: search || undefined,
  })

  const createMutation = useCreatePatient()
  const deleteMutation = useDeletePatient()

  const handleCreate = async (values: CreatePatientInput) => {
    await createMutation.mutateAsync(values)
    setCreateOpen(false)
  }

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
        Failed to load patients: {(error as Error).message}
      </div>
    )
  }

  const patients = data?.data ?? []
  const totalPages = data?.totalPages ?? 1

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Patients</h1>
          <p className="page-subtitle">Search, view and manage patient records</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus size={18} />
          Add Patient
        </Button>
      </header>

      <div className="toolbar">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <Input
            placeholder="Search by name, MRN or email…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="search-input"
          />
        </div>
      </div>

      {patients.length === 0 ? (
        <EmptyState
          icon={<Users size={40} />}
          title="No patients found"
          description={
            search
              ? 'Try adjusting your search.'
              : 'Register your first patient to get started.'
          }
          action={
            !search && (
              <Button onClick={() => setCreateOpen(true)}>
                <Plus size={16} /> Add Patient
              </Button>
            )
          }
        />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>MRN</th>
                  <th>DOB</th>
                  <th>Gender</th>
                  <th>Contact</th>
                  <th className="col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((p: Patient) => (
                  <tr key={p.id}>
                    <td>
                      <div className="cell-primary">
                        {p.firstName} {p.lastName}
                      </div>
                    </td>
                    <td>
                      <code>{p.mrn}</code>
                    </td>
                    <td>{p.dateOfBirth}</td>
                    <td className="capitalize">{p.gender}</td>
                    <td>
                      <div className="cell-secondary">{p.email || p.phone || '—'}</div>
                    </td>
                    <td className="col-actions">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          if (p.id && confirm('Delete this patient?')) {
                            deleteMutation.mutate(p.id)
                          }
                        }}
                      >
                        Delete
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

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Register New Patient"
        size="md"
      >
        <PatientForm onSubmit={handleCreate} loading={createMutation.isPending} />
      </Modal>
    </div>
  )
}
