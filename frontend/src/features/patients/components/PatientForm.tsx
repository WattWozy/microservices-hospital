import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { PatientSchema, type CreatePatientInput } from '../types'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'

interface PatientFormProps {
  defaultValues?: Partial<CreatePatientInput>
  onSubmit: (data: CreatePatientInput) => void | Promise<void>
  loading?: boolean
  submitLabel?: string
}

export function PatientForm({
  defaultValues,
  onSubmit,
  loading,
  submitLabel = 'Save Patient',
}: PatientFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(PatientSchema),
    defaultValues: {
      gender: 'unknown',
      isActive: true,
      ...defaultValues,
    },
  })

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data as CreatePatientInput))} className="form-grid">
      <Input
        label="First name"
        {...register('firstName')}
        error={errors.firstName?.message}
      />
      <Input
        label="Last name"
        {...register('lastName')}
        error={errors.lastName?.message}
      />
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
      />
      <Input
        label="Phone"
        type="tel"
        {...register('phone')}
        error={errors.phone?.message}
      />
      <Input
        label="Date of birth"
        type="date"
        {...register('dateOfBirth')}
        error={errors.dateOfBirth?.message}
      />
      <Select
        label="Gender"
        {...register('gender')}
        error={errors.gender?.message}
        options={[
          { value: 'male', label: 'Male' },
          { value: 'female', label: 'Female' },
          { value: 'other', label: 'Other' },
          { value: 'unknown', label: 'Unknown' },
        ]}
      />
      <Input
        label="Medical Record Number (MRN)"
        {...register('mrn')}
        error={errors.mrn?.message}
        hint="Unique identifier used across the system"
      />

      <div className="form-actions">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}