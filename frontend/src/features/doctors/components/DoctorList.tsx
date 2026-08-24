import { useState } from 'react'
import { Plus, Search, Stethoscope } from 'lucide-react'
import { useDoctors, useCreateDoctor, useDeleteDoctor } from '../api/useDoctors'
import type { Doctor, CreateDoctorInput } from '../types'
import { DoctorForm } from './DoctorForm'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/ui/EmptyState'

export function DoctorList() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [createOpen, setCreateOpen] = useState(false)

  const { data, isLoading, isError, error } = useDoctors({
    page,
    pageSize: 10,
    search: search || undefined,
  })

  const createMutation = useCreateDoctor()
  const deleteMutation = useDeleteDoctor()

  const handleCreate = async (values: CreateDoctorInput) => {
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
        Failed to load doctors: {(error as Error).message}
      </div>
    )
  }

  const doctors = data?.data ?? []
  const totalPages = data?.totalPages ?? 1

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Doctors</h1>
          <p className="page-subtitle">Manage clinical staff and specialties</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus size={18} />
          Add Doctor
        </Button>
      </header>

      <div className="toolbar">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <Input
            placeholder="Search by name, email or license…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="search-input"
          />
        </div>
      </div>

      {doctors.length === 0 ? (
        <EmptyState
          icon={<Stethoscope size={40} />}
          title="No doctors found"
          description={
            search
              ? 'Try adjusting your search.'
              : 'Get started by adding your first doctor.'
          }
          action={
            !search && (
              <Button onClick={() => setCreateOpen(true)}>
                <Plus size={16} /> Add Doctor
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
                  <th>Specialty</th>
                  <th>Email</th>
                  <th>License</th>
                  <th>Status</th>
                  <th className="col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doc: Doctor) => (
                  <tr key={doc.id}>
                    <td>
                      <div className="cell-primary">
                        {doc.firstName} {doc.lastName}
                      </div>
                    </td>
                    <td>{doc.specialty}</td>
                    <td>{doc.email}</td>
                    <td>
                      <code>{doc.licenseNumber}</code>
                    </td>
                    <td>
                      <span className={doc.isActive ? 'badge badge-success' : 'badge badge-muted'}>
                        {doc.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="col-actions">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          if (doc.id && confirm('Delete this doctor?')) {
                            deleteMutation.mutate(doc.id)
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
        title="Add New Doctor"
        size="md"
      >
        <DoctorForm onSubmit={handleCreate} loading={createMutation.isPending} />
      </Modal>
    </div>
  )
}
