import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { DoctorSchema, SPECIALTIES, type CreateDoctorInput } from '../types'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'

interface DoctorFormProps {
  defaultValues?: Partial<CreateDoctorInput>
  onSubmit: (data: CreateDoctorInput) => void | Promise<void>
  loading?: boolean
  submitLabel?: string
}

export function DoctorForm({
  defaultValues,
  onSubmit,
  loading,
  submitLabel = 'Save Doctor',
}: DoctorFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(DoctorSchema),
    defaultValues: {
      isActive: true,
      ...defaultValues,
    },
  })

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data as CreateDoctorInput))} className="form-grid">
      <Input
        label="First name"
        {...register('firstName')}
        error={errors.firstName?.message}
        autoComplete="given-name"
      />
      <Input
        label="Last name"
        {...register('lastName')}
        error={errors.lastName?.message}
        autoComplete="family-name"
      />
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        autoComplete="email"
      />
      <Input
        label="Phone"
        type="tel"
        {...register('phone')}
        error={errors.phone?.message}
        autoComplete="tel"
      />
      <Select
        label="Specialty"
        {...register('specialty')}
        error={errors.specialty?.message}
        placeholder="Select specialty"
        options={SPECIALTIES.map((s) => ({ value: s, label: s }))}
      />
      <Input
        label="License number"
        {...register('licenseNumber')}
        error={errors.licenseNumber?.message}
      />

      <div className="form-actions">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}