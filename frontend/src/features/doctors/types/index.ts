import { z } from 'zod'

export const DoctorSchema = z.object({
  id: z.string().uuid().optional(),
  firstName: z.string().min(1, 'First name is required').max(80),
  lastName: z.string().min(1, 'Last name is required').max(80),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(7, 'Phone number is too short').max(20).optional().or(z.literal('')),
  specialty: z.string().min(1, 'Specialty is required'),
  licenseNumber: z.string().min(3, 'License number is required'),
  isActive: z.boolean().default(true),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
})

export type Doctor = z.infer<typeof DoctorSchema>

export type CreateDoctorInput = z.infer<typeof DoctorSchema>
export type UpdateDoctorInput = Partial<CreateDoctorInput> & { id: string }

export const SPECIALTIES = [
  'General Practice',
  'Cardiology',
  'Dermatology',
  'Endocrinology',
  'Gastroenterology',
  'Neurology',
  'Obstetrics & Gynecology',
  'Oncology',
  'Ophthalmology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Radiology',
  'Surgery',
  'Urology',
] as const
